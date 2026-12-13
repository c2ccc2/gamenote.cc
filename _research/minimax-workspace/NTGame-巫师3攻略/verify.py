# -*- coding: utf-8 -*-
"""严格校验：HTML 正文文本是否完整出现在对应 md 中 + 链接/图片是否有效"""
import sys, os, re, glob
from lxml import html as LH

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
HERE = os.path.dirname(os.path.abspath(__file__))

# md 文件名 <-> source html 的映射（从 md 头部的“来源”行取）
MD = {}
for f in glob.glob(os.path.join(HERE, "*.md")):
    if os.path.basename(f) == "index.md":
        continue
    head = open(f, encoding="utf-8").read()[:400]
    m = re.search(r"来源: <([^>]+)>", head)
    t = open(f, encoding="utf-8").read().split("\n", 1)[0].strip("# ")
    MD[t] = {"file": f, "url": m.group(1) if m else None}

# source html -> title
SRC = {}
for f in glob.glob(os.path.join(HERE, "source", "*.html")):
    tree = LH.fromstring(open(f, encoding="utf-8").read())
    art = tree.xpath('//article[contains(@class,"book-article")]')
    if not art:
        continue
    h1 = art[0].xpath(".//h1")
    ti = re.sub(r"\s+", " ", h1[0].text_content()).strip().rstrip("#").strip() if h1 else ""
    SRC[ti] = f


def norm(s):
    s = re.sub(r"!\[[^\]]*\]\([^)]*\)", " ", s)          # 图片
    s = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", s)        # 链接 -> 文字
    s = s.replace("\\|", "|")                             # 转义竖线还原
    s = re.sub(r"^\s*\|[\s:|-]*\|\s*$", " ", s, flags=re.M)  # 表格分隔行
    s = s.replace("|", " ")
    s = re.sub(r"^#{1,6}\s*", "", s, flags=re.M)
    s = re.sub(r"^\s*[-*]\s+", "", s, flags=re.M)
    s = re.sub(r"^\s*\d+\.\s+", "", s, flags=re.M)
    s = re.sub(r"^\s*(---|>|\*\*).*$", " ", s, flags=re.M)
    s = re.sub(r"[*_`]", "", s)
    s = re.sub(r"\s+", "", s)
    return s


def html_chunks(art):
    """按文档顺序取正文文本块，跳过 anchor / script"""
    out = []
    for el in art.iter():
        if not isinstance(el.tag, str):
            continue
        cls = (el.get("class") or "").split()
        if "anchor" in cls or el.tag in ("script", "style"):
            continue
        if el.tag in ("h1", "h2", "h3", "h4", "h5", "h6", "p", "li", "td", "th"):
            t = re.sub(r"[ \t\u3000]+", " ", el.text_content()).strip()
            if el.tag.startswith("h"):
                t = t.rstrip("#").strip()       # 去掉锚点 # 标记
            if t:
                out.append(t)
    return out


print("=" * 78)
print("【1】正文文本保真（HTML 文本块 -> 是否出现在 md）")
print("=" * 78)
total_missing = 0
for title, info in sorted(MD.items()):
    srcf = SRC.get(title)
    if not srcf:
        print("  [跳过] 找不到对应 source html:", title)
        continue
    tree = LH.fromstring(open(srcf, encoding="utf-8").read())
    art = tree.xpath('//article[contains(@class,"book-article")]')[0]
    mdtext = norm(open(info["file"], encoding="utf-8").read())
    missing = []
    for c in html_chunks(art):
        cn = norm(c)
        if len(cn) < 4:
            continue
        if cn not in mdtext:
            missing.append(c[:70])
    total_missing += len(missing)
    flag = "OK " if not missing else "!! "
    print("%s%-40s 块缺失=%d" % (flag, title[:40], len(missing)))
    for m in missing[:4]:
        print("        缺: %s" % m)
print("\n正文缺失块合计: %d" % total_missing)

print()
print("=" * 78)
print("【2】md 链接有效性（本地文件是否存在 / 站外是否保留）")
print("=" * 78)
bad_local, ext, anchor = [], 0, []
for title, info in sorted(MD.items()):
    txt = open(info["file"], encoding="utf-8").read()
    for label, target in re.findall(r"\[([^\]]*)\]\(([^)]*)\)", txt):
        if target.startswith("http"):
            ext += 1
            continue
        if target.startswith("#"):
            anchor.append((title, target))
            continue
        p = os.path.join(HERE, target.replace("/", os.sep))
        if not os.path.exists(p):
            bad_local.append((title, label, target))
print("  站外链接: %d 条" % ext)
print("  锚点链接: %d 条" % len(anchor))
print("  失效本地链接: %d 条" % len(bad_local))
for b in bad_local[:15]:
    print("     ", b)

print()
print("=" * 78)
print("【3】图片引用有效性")
print("=" * 78)
miss_img, used = [], set()
for title, info in sorted(MD.items()):
    for m in re.findall(r"!\[[^\]]*\]\(([^)]+)\)", open(info["file"], encoding="utf-8").read()):
        used.add(os.path.basename(m))
        if not os.path.exists(os.path.join(HERE, m.replace("/", os.sep))):
            miss_img.append((title, m))
imgs = set(os.path.basename(p) for p in glob.glob(os.path.join(HERE, "images", "*")))
print("  md 引用图片: %d 张，images/ 实际: %d 张" % (len(used), len(imgs)))
print("  引用但文件缺失: %d" % len(miss_img))
for m in miss_img:
    print("     ", m)
print("  存在但未被引用(孤儿): %d %s" % (len(imgs - used), sorted(imgs - used)))
