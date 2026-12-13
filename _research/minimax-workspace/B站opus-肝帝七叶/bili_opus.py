# -*- coding: utf-8 -*-
"""
B 站 opus（动态/专栏）-> Markdown，正文图片本地化

用法:
    python bili_opus.py <opusURL> [-o 输出目录]

例:
    python bili_opus.py https://www.bilibili.com/opus/217709109096137623

产出:
    <输出目录>/<标题>.md       正文 md（图片引用 images/xxx.jpg）
    <输出目录>/images/           正文 + 封面图片本地化
    <输出目录>/source/           原始 HTML
"""
import sys, os, re, time, json, hashlib, argparse
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import urljoin, urlparse

import requests
from lxml import html as LH

UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36")
HEADERS = {"User-Agent": UA, "Accept-Language": "zh-CN,zh;q=0.9",
           "Referer": "https://www.bilibili.com/"}
IMG_EXT = (".jpg", ".jpeg", ".png", ".gif", ".webp", ".avif", ".bmp")


# ============================================================ 抓取 ==
def fetch(url, tries=3):
    last = None
    for i in range(tries):
        try:
            r = requests.get(url, headers=HEADERS, timeout=30)
            r.encoding = "utf-8"
            if r.status_code == 200:
                return r.text
            last = "HTTP %d" % r.status_code
        except Exception as e:
            last = repr(e)[:120]
        time.sleep(2 * (i + 1))
    raise RuntimeError("抓取失败 %s (%s)" % (url, last))


# ============================================================ 图片 ==
def norm_img_url(u):
    """协议相对补全 + 去掉缩放后缀取原图"""
    if u.startswith("//"):
        u = "https:" + u
    u = u.split("#")[0]
    u = re.sub(r"@\d+w(?:_\d+h)?(?:_\d+c)?$", "", u)     # @1192w / @1416w_798h_1c
    u = re.sub(r"@\d+w_\d+h_\d+c$", "", u)
    return u


def img_name(url):
    ext = os.path.splitext(urlparse(url).path)[1].lower()
    if ext not in IMG_EXT:
        ext = ".jpg"
    return hashlib.sha1(url.encode()).hexdigest()[:12] + ext


def dl_one(args):
    src, imgdir = args
    url = norm_img_url(src)
    name = img_name(url)
    path = os.path.join(imgdir, name)
    try:
        if not os.path.exists(path) or os.path.getsize(path) < 512:
            r = requests.get(url, headers=HEADERS, timeout=40)
            if r.status_code == 200 and len(r.content) >= 512:
                with open(path, "wb") as f:
                    f.write(r.content)
            else:
                return {"src": src, "url": url, "file": None,
                        "err": "http=%d len=%d" % (r.status_code, len(r.content))}
        return {"src": src, "url": url, "file": name,
                "bytes": os.path.getsize(path)}
    except Exception as e:
        return {"src": src, "url": url, "file": None, "err": repr(e)[:120]}


# ============================================================ 解析 ==
def clean_text(s):
    s = re.sub(r"[ \t\u3000]+", " ", s)
    return s.strip()


def inline_md(el):
    """把行内元素转成 md 文本（strong/em/code/a）"""
    out = []
    if el.text:
        out.append(el.text)
    for ch in el:
        if not isinstance(ch.tag, str):
            if ch.tail:
                out.append(ch.tail)
            continue
        if ch.tag in ("script", "style", "svg"):
            pass
        elif ch.tag == "strong" or ch.tag == "b":
            out.append("**%s**" % inline_md(ch))
        elif ch.tag == "em" or ch.tag == "i":
            out.append("*%s*" % inline_md(ch))
        elif ch.tag == "code":
            out.append("`%s`" % inline_md(ch))
        elif ch.tag == "a":
            href = ch.get("href") or ""
            txt = clean_text(inline_md(ch))
            out.append("[%s](%s)" % (txt, href) if href else txt)
        else:
            out.append(inline_md(ch))
        if ch.tail:
            out.append(ch.tail)
    return "".join(out)


def parse_body(body):
    """正文容器 -> block 列表（顺序保持）"""
    blocks = []
    for ch in body:
        if not isinstance(ch.tag, str):
            continue
        cls = ch.get("class") or ""
        if "opus-para-pic" in cls.split():
            srcs = []
            for im in ch.xpath(".//img"):
                s = im.get("src") or im.get("data-src") or ""
                if s and "hdslb" in s:
                    srcs.append(s)
            if srcs:
                blocks.append({"t": "pic", "srcs": srcs})
        elif ch.tag in ("h1", "h2", "h3", "h4", "h5", "h6"):
            txt = clean_text(inline_md(ch))
            if txt:
                blocks.append({"t": "h%d" % int(ch.tag[1]), "text": txt})
        elif ch.tag in ("ul", "ol"):
            items = []
            for li in ch.xpath("./li"):
                t = clean_text(inline_md(li))
                if t:
                    items.append(t)
            if items:
                blocks.append({"t": "list", "ordered": ch.tag == "ol",
                               "items": items})
        elif ch.tag == "p":
            txt = clean_text(inline_md(ch))
            if txt:
                blocks.append({"t": "p", "text": txt})
        else:
            txt = clean_text(inline_md(ch))
            if txt:
                blocks.append({"t": "p", "text": txt})
    return blocks


def parse_page(html_text):
    tree = LH.fromstring(html_text)

    def one(xp):
        r = tree.xpath(xp)
        return r[0] if r else None

    title_el = one('//div[contains(@class,"opus-module-title")]')
    title = clean_text(inline_md(title_el)) if title_el is not None else ""
    if not title:
        t = tree.xpath("//title/text()")
        title = re.sub(r"\s*-\s*哔哩哔哩\s*$", "", t[0]).strip() if t else "untitled"

    author_el = one('//div[contains(@class,"opus-module-author__center")]')
    author = clean_text(inline_md(author_el)) if author_el is not None else ""
    pub = ""
    if author_el is not None:
        m = re.search(r"(\d{4}年\d{2}月\d{2}日\s*\d{2}:\d{2})", author_el.text_content())
        if m:
            pub = m.group(1)
        author = author.replace(pub, "").strip()

    cover = ""
    cov = tree.xpath('//div[contains(@class,"opus-module-top")]//img/@src')
    if cov:
        cover = cov[0]

    cv = ""
    cvs = tree.xpath('//div[contains(@class,"opus-module-copyright")]//text()')
    for c in cvs:
        m = re.search(r"cv(\d+)", c)
        if m:
            cv = m.group(1)
            break

    coll = ""
    cel = one('//div[contains(@class,"opus-module-collection")]')
    if cel is not None:
        coll = clean_text(inline_md(cel))

    body_el = one('//div[contains(@class,"opus-module-content")]')
    if body_el is None:
        raise RuntimeError("找不到正文容器 opus-module-content")
    blocks = parse_body(body_el)
    return {"title": title, "author": author, "pub": pub, "cover": cover,
            "cv": cv, "coll": coll, "blocks": blocks}


# ============================================================ 输出 ==
def render(blocks, imgmap, n):
    md = []
    for b in blocks:
        t = b["t"]
        if t.startswith("h") and t[1:].isdigit():
            md.append("%s %s" % ("#" * int(t[1]), b["text"]))
            md.append("")
        elif t == "pic":
            for i, s in enumerate(b["srcs"]):
                f = imgmap.get(norm_img_url(s))
                if not f:
                    continue
                cap = "图%d" % (n[0]) if len(b["srcs"]) == 1 else "图%d-%d" % (n[0], i + 1)
                md.append("![%s](images/%s)" % (cap, f))
                md.append("")
                n[0] += 1
        elif t == "list":
            for i, it in enumerate(b["items"]):
                md.append("%s %s" % ("%d. " % (i + 1) if b["ordered"] else "- ", it))
            md.append("")
        else:
            md.append(b["text"])
            md.append("")
    return md


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("url", help="opus URL")
    ap.add_argument("-o", "--out", default=None)
    args = ap.parse_args()
    url = args.url.rstrip("/") + "/"

    here = os.path.dirname(os.path.abspath(__file__))
    # 脚本若放在某个归档目录内，默认输出到其同级目录，避免再套一层
    if os.path.isdir(os.path.join(here, "images")) and os.path.isdir(os.path.join(here, "source")):
        here = os.path.dirname(here)
    base = args.out or os.path.join(
        here, "B站opus-" + url.rstrip("/").split("/")[-1])
    imgdir = os.path.join(base, "images")
    srcdir = os.path.join(base, "source")
    os.makedirs(imgdir, exist_ok=True)
    os.makedirs(srcdir, exist_ok=True)

    print(">> 抓取:", url)
    html_text = fetch(url)
    open(os.path.join(srcdir, "opus.html"), "w", encoding="utf-8").write(html_text)

    info = parse_page(html_text)
    print("   标题:", info["title"])
    print("   作者:", info["author"], "|", info["pub"])
    print("   正文 block:", len(info["blocks"]))

    # ---- 收集图片 ----
    srcs = []
    for b in info["blocks"]:
        if b["t"] == "pic":
            srcs += b["srcs"]
    if info["cover"]:
        srcs.append(info["cover"])
    uniq, seen = [], set()
    for s in srcs:
        u = norm_img_url(s)
        if u not in seen:
            seen.add(u)
            uniq.append(s)
    print(">> 下载图片 %d 张 …" % len(uniq))
    with ThreadPoolExecutor(max_workers=8) as ex:
        results = list(ex.map(dl_one, [(s, imgdir) for s in uniq]))
    ok = 0
    imgmap = {}
    for r in results:
        if r["file"]:
            ok += 1
            imgmap[r["url"]] = r["file"]
        else:
            print("   [失败]", r["src"][-60:], r.get("err", ""))
    print("   成功 %d / 失败 %d" % (ok, len(results) - ok))

    # ---- 生成 md ----
    n = [1]
    body = render(info["blocks"], imgmap, n)
    head = ["# %s" % info["title"], ""]
    if info["cover"] and norm_img_url(info["cover"]) in imgmap:
        head.append("![封面](images/%s)" % imgmap[norm_img_url(info["cover"])])
        head.append("")
    meta = []
    if info["author"]:
        meta.append("作者: %s" % info["author"])
    if info["pub"]:
        meta.append("发布: %s" % info["pub"])
    meta.append("离线抓取: %s" % time.strftime("%Y-%m-%d %H:%M"))
    head.append("> 来源: <%s>  |  %s" % (url, "  |  ".join(meta)))
    extra = []
    if info["cv"]:
        extra.append("原专栏: cv%s" % info["cv"])
    if info["coll"]:
        extra.append(info["coll"])
    if extra:
        head.append(">")
        head.append("> " + "  |  ".join(extra))
    head.append("")
    head.append("---")
    head.append("")

    md = "\n".join(head + body).rstrip() + "\n"
    md = re.sub(r"\n{3,}", "\n\n", md)
    fn = re.sub(r'[\\/:*?"<>|]', "_", info["title"]).strip() or "index"
    fp = os.path.join(base, fn + ".md")
    with open(fp, "w", encoding="utf-8", newline="\n") as f:
        f.write(md)
    print(">> 已生成: %s  (%.1f KB)" % (fp, os.path.getsize(fp) / 1024))
    print("   输出目录:", os.path.abspath(base))


if __name__ == "__main__":
    main()
