# -*- coding: utf-8 -*-
"""
3DM 攻略批量下载为 Markdown（含图片本地化）

用法:
    python 3dm_guide_dl.py <攻略首页URL> [-o 输出目录] [--pages N] [--no-img] [--delay 0.5]

产出:
    <输出目录>/
        <标题>.md            全文合并版
        index.md             目录（页码 + 小节标题）
        pages/page_001.md    每页单独文件
        images/img_xxxx.jpg  正文图片
        <标题>.zip           打包（可选 --zip）

依赖: requests, lxml
"""

import argparse
import hashlib
import os
import re
import sys
import threading
import time
import zipfile
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import urljoin, urlparse

import requests
from lxml import html as LH

UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36")

BASE_HEADERS = {
    "User-Agent": UA,
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
    "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
    "Connection": "keep-alive",
}

CT_EXT = {
    "image/jpeg": ".jpg", "image/jpg": ".jpg", "image/png": ".png",
    "image/gif": ".gif", "image/webp": ".webp", "image/bmp": ".bmp",
    "image/avif": ".avif",
}


# --------------------------------------------------------------------------- #
# 基础工具
# --------------------------------------------------------------------------- #
def clean_text(s):
    if not s:
        return ""
    s = s.replace("\xa0", " ").replace("\u3000", " ")
    s = re.sub(r"[\r\n\t]+", " ", s)
    return re.sub(r" {2,}", " ", s).strip()


def md_escape(s):
    return s.replace("\\", "\\\\").replace("[", "\\[").replace("]", "\\]")


def safe_name(s, maxlen=60):
    s = re.sub(r'[\\/:*?"<>|\r\n\t]', "_", s).strip(" .")
    return (s or "untitled")[:maxlen]


class Session:
    def __init__(self, timeout=25, retries=3):
        self.s = requests.Session()
        self.s.headers.update(BASE_HEADERS)
        self.timeout = timeout
        self.retries = retries

    def get(self, url, referer=None, stream=False):
        h = {"Referer": referer} if referer else {}
        last = None
        for i in range(self.retries):
            try:
                r = self.s.get(url, headers=h, timeout=self.timeout, stream=stream)
                if r.status_code == 200:
                    return r
                last = "HTTP %s" % r.status_code
            except Exception as e:  # noqa: BLE001
                last = repr(e)
            time.sleep(1.2 * (i + 1))
        raise RuntimeError("请求失败 %s -> %s" % (url, last))


# --------------------------------------------------------------------------- #
# 图片本地化
# --------------------------------------------------------------------------- #
class ImageStore:
    def __init__(self, img_dir, enabled=True):
        self.dir = img_dir
        self.rel_dir = os.path.basename(img_dir)
        self.enabled = enabled
        self.collect = True          # 第一阶段只收集 URL，抓完页再并发下载
        self.pending = []            # 待下载 URL（有序去重）
        self.map = {}                # url -> 相对路径(正斜杠)
        self.ok = 0
        self.fail = 0
        os.makedirs(img_dir, exist_ok=True)

    def note(self, url):
        if url not in self.map and url not in self.pending:
            self.pending.append(url)
        return url

    @staticmethod
    def target(url):
        name = "img_" + hashlib.sha1(url.encode("utf-8")).hexdigest()[:12]
        ext = os.path.splitext(urlparse(url).path)[1].lower()
        if ext not in (".jpg", ".jpeg", ".png", ".gif", ".webp", ".bmp", ".avif"):
            ext = ".jpg"
        return name + ext, ext

    def _one(self, sess, url, referer):
        """下载单张，返回 (url, 相对路径 或 远程 url)"""
        fname, ext = self.target(url)
        path = os.path.join(self.dir, fname)
        rel = "%s/%s" % (self.rel_dir, fname)
        try:
            if not (os.path.exists(path) and os.path.getsize(path) > 0):
                h = {"Referer": referer} if referer else None
                r = sess.request("GET", url, headers=h, stream=True, timeout=30)
                ctype = r.headers.get("Content-Type", "").split(";")[0].strip().lower()
                if ext == ".jpg" and ctype in CT_EXT and ctype != "image/jpeg":
                    fname = fname[:-4] + CT_EXT[ctype]
                    path = os.path.join(self.dir, fname)
                    rel = "%s/%s" % (self.rel_dir, fname)
                with open(path, "wb") as f:
                    for chunk in r.iter_content(65536):
                        if chunk:
                            f.write(chunk)
            if not (os.path.exists(path) and os.path.getsize(path) > 0):
                raise IOError("空文件")
            self.ok += 1
            return url, rel
        except Exception as e:  # noqa: BLE001
            self.fail += 1
            sys.stderr.write("\n  [图片失败] %s (%s)\n" % (url, e))
            return url, url

    def fetch(self, sess, url, referer):
        if url in self.map:
            return self.map[url]
        if not self.enabled:
            self.map[url] = url
            return url
        u, rel = self._one(sess, url, referer)
        self.map[u] = rel
        return rel

    def download_all(self, referer, workers=8, progress=True):
        """并发下载 pending 里的全部图片"""
        if not self.enabled or not self.pending:
            self.collect = False
            return
        todo = list(self.pending)
        tls = threading.local()
        lock = threading.Lock()
        done = [0]

        def get_session():
            if not hasattr(tls, "s"):
                s = requests.Session()
                s.headers.update(BASE_HEADERS)
                tls.s = s
            return tls.s

        def work(url):
            u, rel = self._one(get_session(), url, referer)
            with lock:
                self.map[u] = rel
                done[0] += 1
                if progress and done[0] % 40 == 0:
                    sys.stdout.write("\r   图片下载中 %d/%d " % (done[0], len(todo)))
                    sys.stdout.flush()

        t0 = time.time()
        with ThreadPoolExecutor(max_workers=workers) as ex:
            list(ex.map(work, todo))
        self.pending = []
        self.collect = False
        if progress:
            el = time.time() - t0
            sys.stdout.write("\r   图片下载完成 %d 张，用时 %.1fs%s        \n"
                             % (self.ok, el, " " * 10))

    def apply(self, md):
        """把 md 里的远程图片地址替换为本地相对路径"""
        if self.collect or not self.map:
            return md
        for url, rel in self.map.items():
            if rel != url:
                md = md.replace(url, rel)
        return md


# --------------------------------------------------------------------------- #
# HTML -> Markdown
# --------------------------------------------------------------------------- #
SKIP_TAGS = {"script", "style", "noscript", "iframe", "input", "form", "button"}
INLINE_TAGS = {"strong", "b", "em", "i", "s", "strike", "del", "span", "font",
               "a", "code", "kbd", "sub", "sup", "small", "mark", "label", "u", "time"}


def render_table(node, ctx):
    rows = node.xpath(".//tr")
    grid = []
    for tr in rows:
        cells = tr.xpath("./td|./th")
        grid.append([render(c, ctx).strip().replace("\n", " ").replace("|", "\\|") for c in cells])
    if not grid:
        return ""
    width = max(len(r) for r in grid)
    grid = [r + [""] * (width - len(r)) for r in grid]
    out = ["| " + " | ".join(grid[0]) + " |",
           "|" + "|".join([" --- "] * width) + "|"]
    for r in grid[1:]:
        out.append("| " + " | ".join(r) + " |")
    return "\n".join(out) + "\n\n"


def render_list(node, ctx, depth=0):
    ordered = node.tag.lower() == "ol"
    idx = int(node.get("start") or 1)
    out = []
    for li in node.xpath("./li"):
        body = render(li, ctx)
        body = re.sub(r"^\s*", "", body).rstrip()
        marker = ("%d. " % idx) if ordered else "- "
        idx += 1
        indented = "\n".join(("  " * depth + l) if l.strip() else l for l in body.split("\n"))
        out.append("  " * depth + marker + indented)
    return "\n".join(out) + "\n\n"


def render_inner(node, ctx):
    """lxml 迭代子元素不会带出 .text / .tail，必须手工拼回去，否则正文会整段丢失"""
    out = []
    if node.text:
        out.append(clean_text(node.text))
    for c in node:
        out.append(render(c, ctx))
        if c.tail:
            out.append(clean_text(c.tail))
    return "".join(out)


def render(node, ctx):
    if isinstance(node, (str, bytes)):
        return clean_text(node)
    tag = node.tag
    if not isinstance(tag, str):        # 注释 / PI
        return ""
    tag = tag.lower()
    if tag in SKIP_TAGS:
        return ""

    if tag == "img":
        src = (node.get("src") or node.get("data-original") or
               node.get("data-src") or node.get("data-lazy-src") or "")
        if not src:
            return ""
        src = urljoin(ctx.page_url, src.strip())
        alt = clean_text(node.get("alt") or node.get("title") or "")
        if ctx.images.collect:                 # 先记 URL，等全部抓完再并发下
            local = ctx.images.note(src)
        else:
            local = ctx.images.fetch(ctx.sess, src, ctx.page_url)
        return "![%s](%s)" % (md_escape(alt), local)

    if tag == "br":
        return "\n"

    if tag == "table":
        return render_table(node, ctx)
    if tag in ("ul", "ol"):
        return render_list(node, ctx)

    inner = render_inner(node, ctx)

    if tag in ("h1", "h2", "h3", "h4", "h5", "h6"):
        t = inner.strip()
        return ("#" * int(tag[1]) + " " + t + "\n\n") if t else ""
    if tag == "p":
        t = inner.strip()
        return (t + "\n\n") if t else ""
    if tag in ("div", "section", "article", "blockquote", "main", "body"):
        return inner
    if tag in ("strong", "b"):
        t = inner.strip()
        return "**%s**" % t if t else ""
    if tag in ("em", "i"):
        t = inner.strip()
        return "*%s*" % t if t else ""
    if tag in ("s", "strike", "del"):
        t = inner.strip()
        return "~~%s~~" % t if t else ""
    if tag == "a":
        t = inner.strip()
        href = (node.get("href") or "").strip()
        if not t:
            return ""
        if not href or href.lower().startswith("javascript"):
            return t
        return "[%s](%s)" % (md_escape(t), urljoin(ctx.page_url, href))
    if tag == "hr" or tag == "pagebreak":
        return "\n\n---\n\n"
    if tag in INLINE_TAGS:
        return inner
    return inner


def tidy(md):
    md = re.sub(r"[ \t]+\n", "\n", md)
    md = re.sub(r"\n{3,}", "\n\n", md)
    return md.strip() + "\n"


def extract_content(soup, page_url):
    """定位正文容器，兼容 3DM / 通用页面"""
    for xp in ('//div[contains(@class,"news_warp_center")]',
               '//div[contains(@class,"news_warp_c")]',
               '//div[contains(@class,"news_content")]',
               '//article',
               '//div[@id="content"]'):
        nodes = soup.xpath(xp)
        if nodes and len("".join(n.text_content() for n in nodes)) > 200:
            return nodes[0]
    body = soup.xpath("//body")
    return body[0] if body else soup


def page_title(soup, fallback):
    for xp in ('//h1[contains(@class,"bt")]', '//h1', '//title'):
        t = soup.xpath(xp)
        if t:
            v = clean_text(t[0].text_content())
            if v:
                return v.split("-3DM")[0].split("_3DM")[0].strip()
    return fallback


NAV_PAGE_RE = re.compile(r"第\s*(\d+)\s*页")


def parse_nav_titles(soup):
    """从右侧'本文导航'解析 页码 -> 小节标题（通常只标奇数页）

    3DM 的导航项结构不统一，有三种形态：
      1. 标题是 <a> 的首个文本节点            （最常见）
      2. 标题被包在 <span> 里                  （第 58 / 99 页）
      3. 导航项里混进了正文片段（<pagebreak><p>…）（第 71 页）
    优先取首个文本节点，取不到再回退到 span，最后才用整段文本并截断。
    """
    titles = {}
    for a in soup.xpath('//div[contains(@class,"L_table1")]//li/a'):
        flat = re.sub(r"\s+", "", a.text or "")
        m = NAV_PAGE_RE.match(flat)
        if m:
            cand = re.sub(r"^第\s*\d+\s*页[：:]?", "", flat).strip()
        else:
            cand = ""

        if not cand or cand in ("：", ":"):
            # 形态 2：标题在 <span> 里
            for sp in a.xpath("./span"):
                t = re.sub(r"\s+", "", sp.text_content() or "")
                t = re.sub(r"^第\s*\d+\s*页[：:]?", "", t).strip()
                if t and t not in ("：", ":"):
                    cand = t
                    break

        if not cand or cand in ("：", ":"):
            # 形态 3：整段文本（可能被粘上正文），靠句子截断兜底
            cand = re.sub(r"\s+", "", a.text_content() or "")
            cand = re.sub(r"^第\s*\d+\s*页[：:]?", "", cand).strip()
            cand = re.split(r"[。！!？?]", cand)[0].strip()

        cand = cand.strip("：: ").strip()
        if len(cand) > 40:
            cand = cand[:40].rstrip() + "…"
        n_m = NAV_PAGE_RE.search(re.sub(r"\s+", "", a.text_content() or ""))
        if not n_m or not cand:
            continue
        n = int(n_m.group(1))
        if n not in titles:
            titles[n] = cand
    return titles


def resolve_title(titles, n):
    """导航只标了部分页，向前回溯继承最近的小节标题"""
    best = ""
    for k in sorted(titles):
        if k <= n:
            best = titles[k]
        else:
            break
    return best


def pagination_root(soup):
    """3DM 翻页容器是 ul.pagination（外层 div 是 pagewrap）"""
    nodes = soup.xpath(
        '//*[contains(concat(" ", normalize-space(@class), " "), " pagination ")]')
    if not nodes:
        nodes = soup.xpath('//div[contains(@class,"pagewrap")]')
    return nodes[0] if nodes else None


def discovered_max(soup):
    """返回最后一页的 data-page（0 基）"""
    root = pagination_root(soup)
    if root is None:
        return 0
    idxs = []
    for a in root.xpath(".//a/@data-page"):
        try:
            idxs.append(int(a))
        except ValueError:
            pass
    return max(idxs) if idxs else 0


def next_page_url(soup, cur_url):
    root = pagination_root(soup)
    if root is not None:
        for li in root.xpath('.//li[contains(@class,"next")]'):
            if "disabled" in (li.get("class") or ""):
                return None
            hrefs = [h.strip() for h in li.xpath(".//a/@href") if h.strip()]
            if hrefs:
                return hrefs[0]
    # 兜底：按 URL 规律推下一页，且不超过已发现的最后一页
    m = re.search(r"_(\d+)\.html$", cur_url)
    if m:
        idx = int(m.group(1))
        if idx < discovered_max(soup):
            return "%s_%d.html" % (cur_url[:m.start()], idx + 1)
    return None


# --------------------------------------------------------------------------- #
# 主流程
# --------------------------------------------------------------------------- #
class Ctx:
    def __init__(self, sess, images):
        self.sess = sess
        self.images = images
        self.page_url = ""


def main():
    ap = argparse.ArgumentParser(description="3DM 攻略 -> Markdown（含图片）")
    ap.add_argument("url", help="攻略首页 URL")
    ap.add_argument("-o", "--out", default=None, help="输出目录（默认 ./<标题>）")
    ap.add_argument("--pages", type=int, default=0, help="最多下载多少页，0=全部")
    ap.add_argument("--no-img", action="store_true", help="不下载图片，保留远程链接")
    ap.add_argument("--delay", type=float, default=0.45, help="每页间隔秒数")
    ap.add_argument("--no-split", action="store_true", help="不按页拆分，只出全文")
    ap.add_argument("--zip", action="store_true", help="结束后打包 zip")
    ap.add_argument("--workers", type=int, default=8, help="图片并发数，默认 8")
    args = ap.parse_args()

    sess = Session()
    print(">> 打开首页: %s" % args.url)
    r = sess.get(args.url, referer="https://www.3dmgame.com/")
    r.encoding = "utf-8"
    soup = LH.fromstring(r.text)

    title = page_title(soup, "3dm_guide")
    out_dir = args.out or safe_name(title)
    img_dir = os.path.join(out_dir, "images")
    pages_dir = os.path.join(out_dir, "pages")
    os.makedirs(out_dir, exist_ok=True)
    if not args.no_split:
        os.makedirs(pages_dir, exist_ok=True)

    images = ImageStore(img_dir, enabled=not args.no_img)
    ctx = Ctx(sess, images)

    meta = {
        "title": title,
        "time": clean_text("".join(soup.xpath('//div[contains(@class,"time")]/span//text()'))),
        "author": clean_text("".join(soup.xpath('//ul[contains(@class,"intem")]/li[1]//text()'))),
        "src": args.url,
    }
    nav_titles = parse_nav_titles(soup)
    if nav_titles:
        print(">> 导航小节: %d 个（最后一页 %d）" % (len(nav_titles), max(nav_titles)))

    pages = []          # (序号, url, md, 小节标题)
    seen_urls = set()
    url = args.url
    max_seen = discovered_max(soup)
    total_hint = str(max(nav_titles)) if nav_titles else "?"

    while url and url not in seen_urls:
        if args.pages and len(pages) >= args.pages:
            break
        seen_urls.add(url)
        ctx.page_url = url
        n = len(pages) + 1

        if url != args.url:
            print(">> 抓取第 %d 页: %s" % (n, url))
            try:
                rr = sess.get(url, referer=args.url)
                rr.encoding = "utf-8"
                soup = LH.fromstring(rr.text)
            except Exception as e:  # noqa: BLE001
                sys.stderr.write("  [页面失败] %s (%s)\n" % (url, e))
                break
        else:
            print(">> 抓取第 %d 页: %s" % (n, url))

        content = extract_content(soup, url)
        md = tidy(render(content, ctx))
        head = ""
        for h in content.xpath('.//p[b|strong]')[:1]:
            head = clean_text("".join(h.itertext()))
        sec = resolve_title(nav_titles, n) or head or ("第 %d 页" % n)
        sec = re.sub(r"^\s*", "", sec).strip()
        pages.append((n, url, md, sec))
        print("   [%3d/%s] 正文字符 %5d，待下图 %4d  | %s"
              % (n, total_hint, len(md), len(images.pending), sec[:26]))

        max_seen = max(max_seen, discovered_max(soup))
        nxt = next_page_url(soup, url)
        if not nxt:
            break
        nxt = urljoin(url, nxt)
        if nxt in seen_urls:
            break
        url = nxt
        time.sleep(args.delay)

    total = len(pages)
    if not total:
        sys.stderr.write("没有抓到任何页面内容。\n")
        return 1

    # --- 抓完所有页面后，并发下载图片，再回填本地路径 ---
    print("\n>> 页面抓取完成（%d 页），开始并发下载 %d 张图片…"
          % (total, len(images.pending)))
    images.download_all(referer=args.url, workers=args.workers)
    pages = [(n, u, images.apply(md), s) for n, u, md, s in pages]

    # --- 分页文件 ---
    if not args.no_split:
        for n, u, md, sec in pages:
            with open(os.path.join(pages_dir, "page_%03d.md" % n), "w",
                      encoding="utf-8", newline="\n") as f:
                f.write("## 第 %d/%d 页 · %s\n\n" % (n, total, sec))
                f.write("> 来源: <%s>\n\n" % u)
                f.write(md)

    # --- 全文 ---
    full = ["# %s\n" % title,
            "> 来源: <%s>  |  作者: %s  |  发布时间: %s  |  共 %d 页  |  抓取时间: %s\n" % (
                args.url, meta["author"] or "3DM攻略组", meta["time"] or "-", total,
                time.strftime("%Y-%m-%d %H:%M")),
            "\n---\n"]
    for n, u, md, sec in pages:
        full.append("\n## 第 %d/%d 页 · %s\n" % (n, total, sec))
        full.append("\n> 原页: <%s>\n\n" % u)
        full.append(md)
    full_path = os.path.join(out_dir, safe_name(title) + ".md")
    with open(full_path, "w", encoding="utf-8", newline="\n") as f:
        f.write("\n".join(full))

    # --- 目录 ---
    idx = ["# %s - 目录\n" % title,
           "> 来源: <%s>  |  共 %d 页  |  图片 %d 张\n" % (args.url, total, images.ok),
           "",
           "| 页 | 小节 | 原文 |", "|---|---|---|"]
    for n, u, md, sec in pages:
        cell = "pages/page_%03d.md" % n if not args.no_split else safe_name(title) + ".md"
        if args.no_split:
            idx.append("| %d | %s | <%s> |" % (n, sec, u))
        else:
            idx.append("| %d | [%s](%s) | <%s> |" % (n, sec, cell, u))
    index_path = os.path.join(out_dir, "index.md")
    with open(index_path, "w", encoding="utf-8", newline="\n") as f:
        f.write("\n".join(idx) + "\n")

    # --- 可选打包 ---
    zip_path = None
    if args.zip:
        zip_path = os.path.join(os.path.dirname(out_dir) or ".", safe_name(title) + ".zip")
        if os.path.exists(zip_path):
            os.remove(zip_path)
        with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as z:
            for root, _dirs, files in os.walk(out_dir):
                for fn in files:
                    fp = os.path.join(root, fn)
                    z.write(fp, os.path.join(os.path.basename(out_dir),
                                             os.path.relpath(fp, out_dir)))

    print("\n===== 完成 =====")
    print("页数        : %d" % total)
    print("图片        : 成功 %d / 失败 %d" % (images.ok, images.fail))
    print("输出目录    : %s" % os.path.abspath(out_dir))
    print("全文 md     : %s" % os.path.abspath(full_path))
    print("目录 md     : %s" % os.path.abspath(index_path))
    if zip_path:
        print("zip 包      : %s" % os.path.abspath(zip_path))
    return 0


if __name__ == "__main__":
    sys.exit(main())
