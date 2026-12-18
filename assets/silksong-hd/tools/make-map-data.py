# -*- coding: utf-8 -*-
"""重新生成 interactive-map.html 用的 map-data.js 与 tiles.json

用法（在 丝之歌地图-高清底图/ 目录下）：
    python tools/make-map-data.py

数据来源：
  silksong_map_data_current.json  —— 现网 ssMap.js 内嵌的 Rr JSON（1419 个 POI）
  tiles/<layer>/                 —— 本地已下载的瓦片，用来生成瓦片清单

输出：
  map-data.js   window.SS_DATA（地图数据）+ window.SS_TILES（每层每级的瓦片坐标）
  tiles.json    扁平瓦片索引 [{layer,n,x,y}, ...]
"""
import json
import os
import sys
import collections

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)

DATA = json.load(open(os.path.join(ROOT, "silksong_map_data_current.json"), encoding="utf-8"))
TILES = os.path.join(ROOT, "tiles")

manifest = {}
for layer in ("ss_v4", "ss_sketch_v2"):
    d = os.path.join(TILES, layer)
    byn = collections.defaultdict(list)
    if os.path.isdir(d):
        for f in os.listdir(d):
            if not f.endswith(".webp"):
                continue
            n, x, y = f[:-5].split("_")
            byn[int(n)].append([int(x), int(y)])
    manifest[layer] = {str(n): sorted(v) for n, v in sorted(byn.items())}

out = os.path.join(ROOT, "map-data.js")
with open(out, "w", encoding="utf-8") as f:
    f.write("// 丝之歌地图数据（自动生成，勿手改）\n")
    f.write("window.SS_DATA = ")
    json.dump(DATA, f, ensure_ascii=False, separators=(",", ":"))
    f.write(";\nwindow.SS_TILES = ")
    json.dump(manifest, f, ensure_ascii=False, separators=(",", ":"))
    f.write(";\n")

flat = []
for layer, m in manifest.items():
    for n, lst in m.items():
        for x, y in lst:
            flat.append({"layer": layer, "n": int(n), "x": x, "y": y})
tj = os.path.join(ROOT, "tiles.json")
with open(tj, "w", encoding="utf-8") as f:
    json.dump(flat, f, ensure_ascii=False, separators=(",", ":"))

print("map-data.js  %d bytes" % os.path.getsize(out))
print("tiles.json   %d bytes / %d 条" % (os.path.getsize(tj), len(flat)))
for layer, m in manifest.items():
    print("  %-14s %s  共 %d 张" % (layer, {k: len(v) for k, v in m.items()},
                                   sum(len(v) for v in m.values())))
