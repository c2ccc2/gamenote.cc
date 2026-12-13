# tools/

这两个脚本只是为了说明「这些东西是怎么来的」，日常用地图不需要跑它们。

## make-map-data.py

重新生成 `../map-data.js` 和 `../tiles.json`。

- 输入：`../silksong_map_data_current.json` + `../tiles/` 下实际存在的瓦片
- 输出：`../map-data.js`（`window.SS_DATA` + `window.SS_TILES`）、`../tiles.json`（扁平索引）

```powershell
cd 丝之歌地图-高清底图
python tools/make-map-data.py
```

## crop-icons.py

从站点图标表裁出全部图标。

站点把图标打包成一张 TexturePacker 图集（同目录的 `ssIconSheet.png`，2016 × 96，
48×48 一格共 83 格），每格的坐标写在 `atlas.json` 里。GitHub 仓 `icons/` 只有
59 个，缺的 16 个都在图集里。

```powershell
python tools/crop-icons.py
```

输出：`../icons/<name>.png`（83 个）

图集原件地址：
https://scripterswar.com/webpackAssets/ssIconSheet@6fca861c5f6d2f56caf9.png

（`atlas.json` 是从现网 `ssMap.js` 里内嵌的 `const ja=JSON.parse('{...}')` 那段提取的。）

## 想自己抓更新版数据

现网的地图数据是内嵌在
`https://scripterswar.com/compiled/hollowknight/ssMap/ssMap.js` 里的：

```python
import re, json
s = open("ssMap.js", encoding="utf-8").read()
m = re.search(r"const Rr=JSON\.parse\('(.+?)'\);", s, re.S)
j = json.loads(m.group(1).encode().decode("unicode_escape"))
```

抽出来就是含 `categories` / `locations` / `groups` / `interactiveMap` 的完整地图数据。
注意里面瓦片地址已经是 `ss_v4` + `.webp`，且文件名首段是 `n = maxZoom - z`，
不是 Leaflet 的 `z`。
