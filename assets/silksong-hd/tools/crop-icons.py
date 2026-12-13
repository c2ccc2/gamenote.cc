# -*- coding: utf-8 -*-
"""从站点图标表 ssIconSheet.png 裁出全部图标

站点把图标打包成一张 TexturePacker 图集（2016 × 96，48×48 一格，共 83 格），
frame 坐标写在 ssMap.js 里内嵌的 `const ja=JSON.parse('{...}')` 那一段。

用法：
    1) 下载图集到本脚本同目录（或改 SHEET 变量指到别处）：
       https://scripterswar.com/webpackAssets/ssIconSheet@6fca861c5f6d2f56caf9.png
    2) 把 ssMap.js 也放到同目录（可选，只用来读 frame 坐标）
    3) python tools/crop-icons.py

输出：icons/<name>.png（83 个）
"""
import json
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
SHEET = os.path.join(HERE, "ssIconSheet.png")
SSMAPJS = os.path.join(HERE, "ssMap.js")
OUT = os.path.join(ROOT, "icons")


def load_atlas():
    """优先从同目录的 ssMap.js 取 frame 坐标；没有就退回读 atlas.json"""
    js = None
    if os.path.exists(SSMAPJS):
        s = open(SSMAPJS, encoding="utf-8").read()
        i = s.index("const ja=JSON.parse('")
        j = s.index("');", i)
        return json.loads(s[i + 21:j])
    p = os.path.join(HERE, "atlas.json")
    return json.load(open(p, encoding="utf-8"))


def main():
    if not os.path.exists(SHEET):
        print("找不到图集：%s" % SHEET)
        print("请先下载：https://scripterswar.com/webpackAssets/ssIconSheet@6fca861c5f6d2f56caf9.png")
        return 1
    atlas = load_atlas()
    sheet = Image.open(SHEET).convert("RGBA")
    os.makedirs(OUT, exist_ok=True)
    n = 0
    for fr in atlas["frames"]:
        if fr.get("rotated"):
            print("  !! 旋转帧，跳过：%s" % fr["filename"])
            continue
        f = fr["frame"]
        img = sheet.crop((f["x"], f["y"], f["x"] + f["w"], f["y"] + f["h"]))
        img.save(os.path.join(OUT, fr["filename"]))
        n += 1
    print("已裁出 %d 个图标 → %s" % (n, OUT))
    return 0


if __name__ == "__main__":
    sys.exit(main())
