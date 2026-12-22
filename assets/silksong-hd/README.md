# 丝之歌 · 法洛姆高清底图（离线归档）

> 由 `scripterswar.com/silksong/map` 的公开底图资源镜像而来，完全离线可用。
> 双击 `index.html` 进目录页，或直接开 `interactive-map.html`。

## 一、这里有什么

```
丝之歌地图-高清底图/
├─ index.html                        ← 入口页（目录 + 用法）
├─ interactive-map.html                          ← 【主】离线交互地图：瓦片 + POI + 筛选 + 搜索 + 进度
├─ viewer.html                        ← 整图 PNG 看图器（拖拽/缩放）
├─ serve.py                           ← 可选：起一个本地静态服务
├─ 整图/
│  └─ Silksong Map by RainingChain and IdoManti Zoom 25.png
│                                    20500 × 15000 px，113 MB
├─ tiles/
│  ├─ ss_v4/                          实拍截图主底图，3624 张 webp
│  └─ ss_sketch_v2/                   游戏内「素描图」层，85 张 webp
├─ icons/                            83 个图标（48×48 png，从站点图标表裁切）
├─ map-data.js                        数据 + 瓦片清单（给 interactive-map.html 用，双击即可打开）
├─ tiles.json                         瓦片索引 3709 条（供自建离线地图服务）
├─ silksong_map_data_current.json     原始地图数据（1419 个 POI）
└─ tools/                            脚本与站点原件
   ├─ make-map-data.py                重新生成 map-data.js / tiles.json
   ├─ crop-icons.py                   从 ssIconSheet.png 裁图标
   ├─ ssIconSheet.png / atlas.json    站点图标表原件 + 每格坐标
   └─ raw/                            站点原件（ssMap.js / ssMap.css / 仓内旧数据…）
      └─ 坐标验证-区域轮廓对齐.png      坐标映射的自证图（黄点=区域标签，青线=区域轮廓）
```

## 二、高清到什么程度

底图是按真实游戏截图逐块拼接的，分 8 个金字塔层级：

| 层级 n | 张数 | 网格 | 覆盖像素 |
|---:|---:|---|---|
| **1** | **2547** | 80 × 59 | **81920 × 60416** ← 最高分辨率 |
| 2 | 763 | 40 × 30 | 40960 × 30720 |
| 3 | 222 | 20 × 15 | 20480 × 15360 |
| 4 | 65 | 10 × 8 | 10240 × 7680 |
| 5 | 18 | 5 × 4 | 5120 × 3840 |
| 6 | 6 | 3 × 2 | 3072 × 2048 |
| 7 | 2 | 2 × 1 | 2048 × 1024 |
| 8 | 1 | 1 × 1 | 1024 × 512 |

每张瓦片 1024 × 1024 px。**n=1 层是真正的最高分辨率（81920 × 60416）**，
是那张 20500 × 15000 整图的四倍像素量；整图只是把它缩到了方便浏览的尺寸。

「素描图」层（游戏内那套手绘风地图）分辨率低一档：n=1 是 8 × 8 共 64 张，
整层 8192 × 8192 px。

## 三、⚠️ 重要：GitHub 仓里的瓦片地址已失效

`RainingChain/silksong-map-data` 仓里的 `silksong_map_data.json` 写的是：

```json
"url": "https://scripterswarmap.b-cdn.net/ss_v3/{z}_{x}_{y}.png?v=1"
```

**这条路径现在 100% 404**（实测 `ss_v3/1_0_39.png` → 404）。现网早已切到：

```json
"url": "https://scripterswarmap.b-cdn.net/ss_v4/{z}_{x}_{y}.webp?v=1"
```

两点差异，改的时候别漏：

1. 目录 `ss_v3` → `ss_v4`
2. 扩展名 `.png` → `.webp`

**并且文件名第一段不是 Leaflet 的 z，而是 `n = maxZoom - z`**。
所以 `{z}` 实际要填 `n`：数据里 `validImages` 的 `1_0_39` 对应文件 `ss_v4/1_0_39.webp`，
而不是 `ss_v4/6_0_39.webp`。直接拿仓里的 JSON 建图会全图空白。

## 四、坐标是怎么对上的

站点 `ssMap.js` 里有两个 overlay，各自一套坐标和一套瓦片：

| | 实拍截图 ss_v4 | 游戏内素描 ss_sketch_v2 |
|---|---|---|
| POI 坐标字段 | `pos` | `pos2` |
| n=1 每单位像素 | 64 px | 4 px |
| 内容范围 lng | 2 … 1264 | 14 … 2018 |
| 内容范围 lat | −934 … −4 | −1730 … −310 |
| 瓦片层级 | n=1…8 | n=1…4 |

换算关系（**已用区域轮廓交叉验证过**，见下）：

```
实拍截图  n=1：pixel_x = lng × 64      pixel_y = −lat × 64
          瓦片号  = floor(pixel / 1024)
素描层    n=1：pixel_x = lng × 4       pixel_y = −lat × 4
```

**注意两套坐标不是仿射关系**：素描图里各个区域的排布和实拍图不一样，
所以同一个 POI 的 `pos` 和 `pos2` 之间没有简单的线性变换（最小二乘拟合残差
仍有 194 / 334 个单位）。切图层时必须换字段。

验证方法：把 `mapEdges` 里 34 个具名区域的轮廓线叠到底图上，再把 `locations`
里 51 个区域标签点叠上去 —— 每个标签点都正好落在同名区域轮廓内（The Abyss、
Whispering Vaults、Moss Grotto、The Marrow… 全部对上），说明映射没错。

## 五、数据：仓里的那份已经过时

| | GitHub 仓 | 现网内嵌（本次归档） |
|---|---|---|
| 底图版本 | ss_v3 png（已死） | ss_v4 webp |
| POI 总数 | 1276 | **1419** |
| 分类数 | 33 | **35** |
| 区域标签 | 50 | **51** |
| 有效瓦片清单 | 旧 | 3624 条 |

`silksong_map_data_current.json` 是从现网 `ssMap.js` 里内嵌的 `Rr` 完整 JSON 提取的，
可直接用于自建离线地图。

图标：站点用的是一张 TexturePacker 图集 `ssIconSheet.png`（2016 × 96，48×48 一格），
83 格全部裁成了 `icons/*.png`。GitHub 仓里只有 59 个，缺的那 16 个
（`craftingkit` / `toolpouch` / `paleoil` / `silkheart` / `wishitem` …）都在图集里。

## 六、怎么用

1. **交互地图**：双击 `interactive-map.html`
   - 底图瓦片 + 1419 个 POI 叠加，可切「实拍截图 / 游戏内素描」两层
   - 左栏按 9 个分组 / 35 个分类勾选显示，右上显示每个分类的收集进度
   - 搜索框支持名称、分类、flag（游戏内存档标记）
   - 点标记弹详情：分类、uid、flag、wiki 链接，可勾「已获取」——**进度存在本机浏览器**
   - 「导出进度 / 导入进度」可以备份成 JSON
   - 区域名、区域框可以单独开关；低倍缩放时同格标记会显示为叠放图标，点一下放大
2. **看整图**：双击 `viewer.html`，滚轮缩放、拖拽平移、方向键移动、`0` 键适应窗口
3. **自建地图服务**：用 `tiles/ss_v4/` + `tiles.json` 喂给任何瓦片服务器
   （注意第三节的 `n` 命名规则），数据用 `silksong_map_data_current.json`
4. **本机起服务**（可选，交互地图双击也能用）：
   ```
   python serve.py          # http://127.0.0.1:8765/index.html
   ```
5. **拿最高分辨率**：直接取 `tiles/ss_v4/1_x_y.webp`（n=1 层），
   或用 `GenericMapTools` 把 n=1 层重新拼成一张 81920 × 60416 的整图

## 七、来源与版权

- 底图作者：**RainingChain & IdoManti**（全图文件署名即此）
  资源托管：`https://scripterswarmap.b-cdn.net/`
- 原始站点：https://scripterswar.com/silksong/map
- 图鉴站（基于同一份数据、带真实截图）：https://screenshots.mapsilksong.com/
- 地图数据仓：https://github.com/RainingChain/silksong-map-data

底图内容取自《空洞骑士：丝之歌》游戏截图，属 Team Cherry / Hollow Knight 系列作品素材，
仅供个人学习与离线查阅，请勿用于商业用途。
