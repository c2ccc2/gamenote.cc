# -*- coding: utf-8 -*-
"""校验 B站 opus 离线归档：图片完整性 / 文本保真 / 图片尺寸"""
import sys, os, re, glob, struct

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
BASE = os.path.dirname(os.path.abspath(__file__))

md_files = [f for f in glob.glob(os.path.join(BASE, "*.md"))]
imgs = sorted(glob.glob(os.path.join(BASE, "images", "*")))

print("=" * 70)
print("【1】文件清单")
print("  md: %d  images: %d  合计 %.1f MB" %
      (len(md_files), len(imgs),
       sum(os.path.getsize(p) for p in imgs) / 1024 / 1024))

print("=" * 70)
print("【2】图片引用完整性")
used = set()
for f in md_files:
    txt = open(f, encoding="utf-8").read()
    for ref in re.findall(r"!\[[^\]]*\]\(([^)]+)\)", txt):
        p = os.path.join(BASE, ref.replace("/", os.sep))
        used.add(os.path.basename(ref))
        if not os.path.exists(p):
            print("  !! 引用缺失:", ref)
print("  md 引用图 %d 张，images/ 实际 %d 张" % (len(used), len(imgs)))
print("  未被引用(孤儿):", sorted(set(os.path.basename(p) for p in imgs) - used) or "无")

print("=" * 70)
print("【3】图片是原图还是缩略图（读取尺寸）")
for p in imgs:
    d = open(p, "rb").read()
    w = h = None
    if d[:2] == b"\xff\xd8":                      # JPEG
        i = 2
        while i < len(d) - 9:
            if d[i] != 0xFF:
                i += 1
                continue
            m = d[i + 1]
            if m in (0xC0, 0xC1, 0xC2, 0xC3):
                h, w = struct.unpack(">HH", d[i + 5:i + 9])
                break
            if m in (0xD8, 0xD9) or 0xD0 <= m <= 0xD7:
                i += 2
                continue
            seg = struct.unpack(">H", d[i + 2:i + 4])[0]
            i += 2 + seg
    print("  %-20s %8.1f KB  %sx%s" % (os.path.basename(p), len(d) / 1024, w, h))

print("=" * 70)
print("【4】正文文本保真（HTML 正文块 -> md）")
from lxml import html as LH
h = open(os.path.join(BASE, "source", "opus.html"), encoding="utf-8").read()
tree = LH.fromstring(h)
body = tree.xpath('//div[contains(@class,"opus-module-content")]')[0]
mdtxt = open(md_files[0], encoding="utf-8").read()


def norm(s):
    s = re.sub(r"!\[[^\]]*\]\([^)]*\)", " ", s)
    s = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", s)
    s = re.sub(r"[*_`]", "", s)
    return re.sub(r"\s+", "", s)


mdn = norm(mdtxt)
miss = 0
for el in body:
    if not isinstance(el.tag, str):
        continue
    if "opus-para-pic" in (el.get("class") or "").split():
        continue
    t = norm(el.text_content())
    if len(t) < 2:
        continue
    if t not in mdn:
        miss += 1
        print("  !! 缺失:", t[:70])
print("  正文文本块缺失: %d" % miss)

print("=" * 70)
print("【5】原站正文图数量对照")
src_imgs = body.xpath('.//img[contains(@src,"hdslb")]/@src')
print("  原站正文 img 数: %d" % len(src_imgs))
print("  md 图片引用数: %d" % len(re.findall(r"!\[", mdtxt)))
