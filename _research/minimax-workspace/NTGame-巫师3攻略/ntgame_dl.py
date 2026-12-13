# -*- coding: utf-8 -*-
"""
NTGame 攻略栏目 -> Markdown（图片本地化）

用法:
    python ntgame_dl.py <栏目URL> [-o 输出目录]

例:
    python ntgame_dl.py https://ntgame.com/witcher3/

产出:
    <输出目录>/index.md          栏目总目录
    <输出目录>/<页面名>.md        每个页面一个 md
    <输出目录>/images/            本地化图片
    <输出目录>/source/            原始 HTML
"""
import sys, os, re, json, time, hashlib, argparse
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import urljoin, urlparse

import requests
from lxml import html as LH

UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36")
HEADERS = {"User-Agent": UA, "Accept-Language": "zh-CN,zh;q=0.9"}
IMG_EXT = (".jpg", ".jpeg", ".png", ".gif", ".webp", ".avif", ".bmp")
SITE_ORIGIN = ""            # 站内链接转绝对地址用，main() 里赋值


# ============================================================ 抓取 ==
def fetch(sess, url, tries=3):
    last = None
    for i in range(tries):
        try:
            r = sess.get(url, timeout=30)
            if r.status_code == 200:
                r.encoding = "utf-8"
                return r
            last = "HTTP %s" % r.status_code
        except Exception as e:
            last = repr(e)[:120]
        time.sleep(2 * (i + 1))
    raise RuntimeError("抓取失败 %s (%s)" % (url, last))


# ============================================================ 解析 ==
BLOCK = {"p", "ul", "ol", "table", "hr", "blockquote", "pre", "dl",
         "h1", "h2", "h3", "h4", "h5", "h6"}
SKIP_TAGS = {"script", "style", "noscript", "svg", "form", "button",
             "iframe", "nav", "aside", "input", "select", "textarea"}
BLOCKISH_A = {"div", "p", "ul", "ol", "table", "section", "article", "blockquote"}


def _norm(s):
    return re.sub(r"[ \t\u3000]+", " ", s)


def inline_lines(el, subs=None):
    """把元素的行内内容拆成若干行；每行是 [[text, href|None], ...]

    - <a> 内的文字带链接；同一个 <a> 只把第一段文字作为链接文字
      （卡片：标题是链接，描述留白）
    - <div> / <br> 触发换行
    - 块级子元素（p/div…）的内容单独成行，不再丢弃
    - <ul>/<ol> 收进 subs，交给列表渲染器
    """
    lines = [[]]

    def push(txt, ctx):
        if not txt:
            return
        t = _norm(txt)
        if not t.strip():
            return
        lk = ctx["link"]
        if lk is not None and not ctx["used"]:
            ctx["used"] = True
            lines[-1].append([t, lk])
        else:
            lines[-1].append([t, None])

    def brk():
        if lines[-1]:
            lines.append([])

    def rec(node, ctx):
        if node.text:
            push(node.text, ctx)
        for ch in node:
            if not isinstance(ch.tag, str):
                if ch.tail:
                    push(ch.tail, ctx)
                continue
            if ch.tag in SKIP_TAGS:
                if ch.tail:
                    push(ch.tail, ctx)
                continue
            if ch.tag in ("ul", "ol"):
                if subs is not None:
                    subs.append(make_list(ch))
                if ch.tail:
                    push(ch.tail, ctx)
                continue
            if ch.tag in BLOCK:
                brk()
                rec(ch, ctx)
                brk()
                continue
            if ch.tag == "a":
                blockish = any(isinstance(g.tag, str) and g.tag in BLOCKISH_A
                               for g in ch.iter() if g is not ch)
                sub = {"link": {"href": ch.get("href") or ""}, "used": False}
                if blockish:
                    brk()
                rec(ch, sub)
                if blockish:
                    brk()
            elif ch.tag == "div":
                brk()
                rec(ch, ctx)
                brk()
            elif ch.tag == "br":
                brk()
            else:
                rec(ch, ctx)
            if ch.tail:
                push(ch.tail, ctx)

    if el.tag == "a":                      # 以 <a> 自身为根：href 即链接上下文
        root_ctx = {"link": {"href": el.get("href") or ""}, "used": False}
    else:
        root_ctx = {"link": None, "used": False}
    rec(el, root_ctx)
    return [ln for ln in lines if ln]


def imgs_of(el):
    out = []
    for x in el.xpath(".//img"):
        s = x.get("src") or x.get("data-src") or ""
        if s:
            out.append(s)
    return out


def make_list(el):
    """ul/ol -> list block（支持 li 内嵌 p 与嵌套列表）"""
    items = []
    for li in el.xpath("./li"):
        subs = []
        lines = inline_lines(li, subs)
        if lines or subs:
            items.append({"lines": lines, "imgs": imgs_of(li), "subs": subs})
    start = el.get("start")
    return {"t": "list", "ordered": el.tag == "ol",
            "start": int(start) if (start and start.isdigit()) else None,
            "items": items}


def parse_article(html_text):
    """article.book-article -> (title, blocks)"""
    soup = LH.fromstring(html_text)
    art = soup.xpath('//article[contains(@class,"book-article")]') or soup.xpath("//article")
    if not art:
        raise RuntimeError("找不到 article 容器")
    a = art[0]
    title = ""
    h1 = a.xpath(".//h1")
    if h1:
        title = re.sub(r"\s+", " ", h1[0].text_content()).strip().rstrip("#").strip()

    blocks = []
    pending = []                      # 尚未遇到块级元素的行内内容

    def flush():
        lines = [ln for ln in pending if ln]
        if lines:
            blocks.append({"t": "p", "lines": lines, "imgs": []})
        del pending[:]

    def push_text(txt):
        if not txt or not txt.strip():
            return
        t = _norm(txt)
        if pending and not any(tok[1] for tok in pending[-1]):
            pending[-1].append([t, None])
        else:
            pending.append([[t, None]])

    def push_lines(lines):
        for i, ln in enumerate(lines):
            if i == 0 and pending and not any(tok[1] for tok in pending[-1]):
                pending[-1].extend(ln)
            else:
                pending.append(ln)

    def add_p(el):
        lines = inline_lines(el)
        if lines:
            blocks.append({"t": "p", "lines": lines, "imgs": imgs_of(el)})

    def add_list(el):
        b = make_list(el)
        if b["items"]:
            blocks.append(b)

    def add_table(el):
        rows = []
        for tr in el.xpath(".//tr"):
            cells = tr.xpath("./td|./th")
            rows.append([inline_lines(c) for c in cells])
        if any(any(r) for r in rows):
            blocks.append({"t": "table", "rows": rows})

    def walk(el):
        """文档顺序遍历；行内内容先进 pending，遇到块级元素就 flush"""
        if el.text:
            push_text(el.text)
        for ch in el:
            if not isinstance(ch.tag, str):
                if ch.tail:
                    push_text(ch.tail)
                continue
            tag = ch.tag
            cls = ch.get("class") or ""
            if tag in SKIP_TAGS or "anchor" in cls.split():
                if ch.tail:
                    push_text(ch.tail)
                continue
            if tag in ("h1", "h2", "h3", "h4", "h5", "h6"):
                flush()
                txt = re.sub(r"\s+", " ", ch.text_content()).strip().rstrip("#").strip()
                if txt:
                    blocks.append({"t": "h%d" % int(tag[1]), "text": txt})
                if ch.tail:
                    push_text(ch.tail)
            elif tag == "p":
                flush()
                add_p(ch)
                if ch.tail:
                    push_text(ch.tail)
            elif tag in ("ul", "ol"):
                flush()
                add_list(ch)
                if ch.tail:
                    push_text(ch.tail)
            elif tag == "table":
                flush()
                add_table(ch)
                if ch.tail:
                    push_text(ch.tail)
            elif tag == "hr":
                flush()
                blocks.append({"t": "hr"})
                if ch.tail:
                    push_text(ch.tail)
            elif tag == "a":
                blockish = any(isinstance(g.tag, str) and g.tag in BLOCKISH_A
                               for g in ch.iter() if g is not ch)
                lines = inline_lines(ch)
                if blockish:
                    flush()
                    push_lines(lines)
                    flush()
                else:
                    push_lines(lines)
                if ch.tail:
                    push_text(ch.tail)
            else:
                walk(ch)
                if ch.tail:
                    push_text(ch.tail)

    walk(a)
    flush()
    return title, blocks


# ============================================================ 收集子页 ==
def collect_links(html_text, base_url):
    """收集同栏目下的子页路径"""
    soup = LH.fromstring(html_text)
    prefix = urlparse(base_url).path.rstrip("/")          # /witcher3
    found = set()
    for a in soup.xpath("//article//a[@href]"):
        h = a.get("href") or ""
        if not h.startswith("/"):
            continue
        p = urlparse(h).path
        segs = [s for s in p.split("/") if s]
        if len(segs) == 2 and segs[0] == prefix.strip("/"):
            found.add("/%s/" % "/".join(segs))
    return sorted(found)


# ============================================================ 图片 ==
def dl_one(args):
    url, imgdir, referer = args
    err = "fail"
    cands = []
    if url.startswith("//"):
        url = "https:" + url
    absu = urljoin(referer, url)
    cands = [absu, absu.split("?")[0]]
    if absu.startswith("https://ntgame.com"):
        cands.append(absu.replace("https://ntgame.com", ""))
    for cand in cands:
        try:
            r = requests.get(cand, headers={"User-Agent": UA, "Referer": referer},
                             timeout=30)
            if r.status_code != 200 or len(r.content) < 512:
                err = "http=%s len=%d" % (r.status_code, len(r.content))
                continue
            ct = r.headers.get("Content-Type", "").lower()
            ext = os.path.splitext(urlparse(cand).path)[1].lower()
            if ext not in IMG_EXT:
                ext = ".webp" if "webp" in ct else ".png" if "png" in ct else \
                      ".gif" if "gif" in ct else ".jpg"
            name = hashlib.sha1(cand.encode()).hexdigest()[:12] + ext
            path = os.path.join(imgdir, name)
            if not os.path.exists(path) or os.path.getsize(path) < 512:
                with open(path, "wb") as f:
                    f.write(r.content)
            return {"src": url, "abs": absu, "file": name, "bytes": len(r.content)}
        except Exception as e:
            err = repr(e)[:120]
    return {"src": url, "abs": url, "file": None, "bytes": 0, "err": err}


# ============================================================ 转 Markdown ==
def esc(s):
    return s.replace("\\", "\\\\").replace("[", "\\[").replace("]", "\\]")


def slug(text, used):
    s = text.strip().lower()
    s = re.sub(r"[\s\u3000]+", "-", s)
    s = re.sub(r"[!\"#$%&'()*+,./:;<=>?@\[\\\]^`{|}~·—–－、，。：；（）()【】《》]", "", s)
    s = s.strip("-")
    base = s or "sec"
    n, cand = 1, base
    while cand in used:
        n += 1
        cand = "%s-%d" % (base, n)
    used.add(cand)
    return cand


def link_md(lk, urlmap):
    href = lk.get("href") or ""
    txt = lk.get("text") or ""
    if not href or href.startswith("#"):
        return esc(txt)
    if href.startswith("/"):
        p = urlparse(href).path
        key = p if p in urlmap else (p.rstrip("/") + "/" if p.rstrip("/") + "/" in urlmap
                                     else p.rstrip("/"))
        if key in urlmap:
            return "[%s](%s)" % (esc(txt), urlmap[key])
        # 不在本栏目归档内的站内链接 -> 转成绝对地址，离线 md 里也能点开
        if SITE_ORIGIN:
            return "[%s](%s%s)" % (esc(txt), SITE_ORIGIN, href)
        return "[%s](%s)" % (esc(txt), href)
    return "[%s](%s)" % (esc(txt), href)


def render_tokens(tokens, urlmap):
    out = []
    for txt, lk in tokens:
        if lk is None:
            out.append(esc(txt))
        else:
            out.append(link_md({"text": txt.strip(),
                                 "href": (lk or {}).get("href") or ""}, urlmap))
    return "".join(out)


def render_lines(lines, urlmap):
    out = []
    for ln in lines or []:
        s = render_tokens(ln, urlmap).strip()
        if s:
            out.append(s)
    return out


def render_blocks(blocks, urlmap, used, imgmap, page_url):
    md = []
    for b in blocks:
        t = b["t"]
        if t.startswith("h") and t[1:].isdigit():
            lvl = int(t[1:])
            if lvl == 1:
                continue          # 页面 H1 已在文件头写过一次，跳过避免重复
            slug(b["text"], used)
            md.append("")
            md.append("%s %s" % ("#" * min(lvl, 6), b["text"]))
            md.append("")
        elif t == "hr":
            md.append("")
            md.append("---")
            md.append("")
        elif t == "p":
            for src in b.get("imgs") or []:
                f = lookup_img(imgmap, src, page_url)
                if f:
                    md.append("![%s](images/%s)" % (esc(os.path.basename(src)), f))
                    md.append("")
            ls = render_lines(b.get("lines"), urlmap)
            if ls:
                md.append("\n".join(ls))
                md.append("")
        elif t == "list":
            md.append("")
            n0 = b.get("start") or 1
            for i, item in enumerate(b.get("items") or []):
                marker = "%d. " % (n0 + i) if b.get("ordered") else "- "
                for src in item.get("imgs") or []:
                    f = lookup_img(imgmap, src, page_url)
                    if f:
                        md.append("![%s](images/%s)" % (esc(os.path.basename(src)), f))
                ls = render_lines(item.get("lines"), urlmap)
                if ls:
                    md.append(marker + ls[0])
                    pad = " " * len(marker)
                    for extra in ls[1:]:
                        md.append(pad + extra)
                for sub in item.get("subs") or []:
                    for l in render_blocks([sub], urlmap, used, imgmap, page_url):
                        md.append(("   " + l) if l.strip() else l)
            md.append("")
        elif t == "table":
            rows = []
            for r in b.get("rows") or []:
                cells = []
                for c in r:
                    s = " ".join(render_lines(c, urlmap))
                    cells.append(s.replace("|", "\\|").replace("\n", " "))
                rows.append(cells)
            if not rows:
                continue
            w = max(len(r) for r in rows)
            rows = [r + [""] * (w - len(r)) for r in rows]
            md.append("")
            md.append("| " + " | ".join(rows[0]) + " |")
            md.append("|" + "|".join([" --- "] * w) + "|")
            for r in rows[1:]:
                md.append("| " + " | ".join(r) + " |")
            md.append("")
    return md


def lookup_img(imgmap, src, page_url):
    for k in (src, urljoin(page_url, src)):
        if k in imgmap and imgmap[k]:
            return imgmap[k]
    return None


# ============================================================ 主流程 ==
def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("url", help="栏目首页 URL")
    ap.add_argument("-o", "--out", default=None)
    ap.add_argument("--delay", type=float, default=0.4)
    args = ap.parse_args()

    url = args.url.rstrip("/") + "/"
    global SITE_ORIGIN
    SITE_ORIGIN = "%s://%s" % (urlparse(url).scheme or "https", urlparse(url).netloc)
    sess = requests.Session()
    sess.headers.update(HEADERS)
    out = args.out or os.path.join(
        os.path.dirname(os.path.abspath(__file__)),
        "NTGame-" + urlparse(url).path.strip("/").replace("/", "-"))
    imgdir = os.path.join(out, "images")
    srcdir = os.path.join(out, "source")
    os.makedirs(imgdir, exist_ok=True)
    os.makedirs(srcdir, exist_ok=True)

    print(">> 抓取栏目首页:", url)
    r = fetch(sess, url)
    open(os.path.join(srcdir, "_index.html"), "w", encoding="utf-8").write(r.text)
    home_title, home_blocks = parse_article(r.text)

    subpaths = collect_links(r.text, url)
    print("   发现子页 %d 个" % len(subpaths))

    pages = [{"path": urlparse(url).path, "url": url,
              "title": home_title, "blocks": home_blocks}]
    for i, p in enumerate(subpaths):
        u = urljoin(url, p)
        slugname = p.strip("/").split("/")[-1]
        try:
            rr = fetch(sess, u)
            open(os.path.join(srcdir, slugname + ".html"), "w",
                 encoding="utf-8").write(rr.text)
            t, b = parse_article(rr.text)
            pages.append({"path": p, "url": u, "title": t or slugname, "blocks": b})
            print("   [%2d/%d] %-40s %s" % (i + 1, len(subpaths), p, t[:28]))
        except Exception as e:
            sys.stderr.write("   x %s (%s)\n" % (p, e))
        time.sleep(args.delay)

    # ---- URL -> 本地 md ----
    urlmap = {}
    for pg in pages:
        fn = re.sub(r'[\\/:*?"<>|]', "_", pg["title"]).strip() or "index"
        pg["file"] = fn + ".md"
        urlmap[pg["path"]] = pg["file"]
        urlmap[pg["path"].rstrip("/") + "/"] = pg["file"]

    # ---- 收集并下载图片 ----
    tasks = []
    for pg in pages:
        for b in pg["blocks"]:
            if b["t"] == "p":
                tasks += [(s, imgdir, pg["url"]) for s in b.get("imgs") or []]
            elif b["t"] == "list":
                for it in b.get("items") or []:
                    tasks += [(s, imgdir, pg["url"]) for s in it.get("imgs") or []]
    m = re.search(r'<meta property="og:image" content="([^"]+)"', r.text)
    if m:
        tasks.append((m.group(1), imgdir, url))
    uniq, seen = [], set()
    for t in tasks:
        if t[0] not in seen:
            seen.add(t[0])
            uniq.append(t)
    print(">> 下载图片 %d 张 …" % len(uniq))
    with ThreadPoolExecutor(max_workers=8) as ex:
        results = list(ex.map(dl_one, uniq))
    nok = sum(1 for x in results if x["file"])
    print("   成功 %d / 失败 %d" % (nok, len(results) - nok))
    for x in results:
        if not x["file"]:
            print("   [失败]", x["src"][-70:], x.get("err", ""))
    imgmap = {}
    for x in results:
        if x["file"]:
            imgmap[x["src"]] = x["file"]
            imgmap[x["abs"]] = x["file"]

    # ---- 生成 md ----
    print(">> 生成 Markdown …")
    cover_file = None
    m = re.search(r'<meta property="og:image" content="([^"]+)"', r.text)
    if m:
        cover_file = lookup_img(imgmap, m.group(1), url)
    for gi, pg in enumerate(pages):
        used = set()
        body = render_blocks(pg["blocks"], urlmap, used, imgmap, pg["url"])
        head = ["# %s" % pg["title"], ""]
        if gi == 0 and cover_file:
            head.append("![%s](images/%s)" % (pg["title"], cover_file))
            head.append("")
        head.append("> 来源: <%s>  |  离线抓取: %s" % (pg["url"],
                                                      time.strftime("%Y-%m-%d %H:%M")))
        head.append("")
        head.append("---")
        head.append("")
        md = "\n".join(head + body).rstrip() + "\n"
        md = re.sub(r"\n{3,}", "\n\n", md)      # 收敛多余空行
        fp = os.path.join(out, pg["file"])
        with open(fp, "w", encoding="utf-8", newline="\n") as fh:
            fh.write(md)
        print("   %-42s %6.1f KB" % (pg["file"], os.path.getsize(fp) / 1024))

    # ---- 栏目 index.md ----
    L = ["# %s · 离线归档" % home_title, "",
         "> 来源: <%s>  |  抓取时间: %s  |  页面: %d  |  图片: %d 张" %
         (url, time.strftime("%Y-%m-%d %H:%M"), len(pages), nok), "",
         "| # | 页面 | 原文 |", "|---|---|---|"]
    for i, pg in enumerate(pages, 1):
        L.append("| %d | [%s](%s) | <%s> |" % (i, pg["title"], pg["file"], pg["url"]))
    L.append("")
    with open(os.path.join(out, "index.md"), "w", encoding="utf-8", newline="\n") as fh:
        fh.write("\n".join(L) + "\n")
    print(">> index.md 已生成")
    print("\n输出目录: %s" % os.path.abspath(out))


if __name__ == "__main__":
    main()
