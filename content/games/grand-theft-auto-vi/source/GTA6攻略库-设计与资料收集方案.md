# GTA 6（Grand Theft Auto VI）攻略库设计与资料收集方案

- 版本 v0.1，设计稿
- 基准日期 2026-12-19
- 专题标识 grand-theft-auto-vi
- 依据 [攻略专题页面规范](../../../../攻略专题页面规范.md)
- Rockstar 官方公告显示游戏于 2026 年 11 月 19 日发售，故事聚焦 Jason、Lucia 以及 Leonida 州的犯罪事件。任务顺序、玩法数值与全收集数量待建立实机资料库后确认。

## 一、定位与阅读路径

面向首次游玩、卡关、地图探索、载具与武器查询及 100% 完成度玩家。首页优先提供主线入口、入门指南、地图及收集查询。首次游玩按剧情顺序浏览；补全进度时可按区域、任务条件、物品类型查找。

默认以故事模式为专题范围。若官方推出独立线上模式并有足够资料，再规划单独专题，避免混用单机与线上数据。涉及结局、人物命运的详细内容在相应页面标题下标记剧透范围。

## 二、菜单与双语路由

中文首页 /games/grand-theft-auto-vi.html，英文首页 /en/games/grand-theft-auto-vi.html。下表的相对路径均接在 /games/grand-theft-auto-vi/ 后，英文统一增加 /en 前缀。目录路由与 .html 路由同步生成。菜单使用 GAME NOTE CLASSIC，分组默认展开；表中所列为规划，内容通过核验后才加入公开目录。

| 一级分组 / Group | 中文页面 | English page | 相对路径 | 内容 |
| --- | --- | --- | --- | --- |
| 攻略首页 / Guide Home | 攻略首页 | Guide Home | 专题首页 | 主视觉、进度、入门、主线与资料入口 |
| 主线流程 / Story | 主线任务总览 | Story Missions | missions.html | 实际剧情顺序、任务前置、分支、奖励 |
| 主线流程 / Story | 单个任务 | Mission Detail | missions/{id}.html | 目标、逐步路线、失败条件、可选目标 |
| 地图 / Maps | 区域地图 | Region Maps | regions.html | 区域索引、交通、地点与任务 |
| 地图 / Maps | 单个区域 | Region Detail | regions/{id}.html | 区域地图、地点列表、收集路线 |
| 地图 / Maps | 总地图 | World Map | world-map.html | Leonida 全局地图与区域关系 |
| 地图 / Maps | 交互地图 ↗ | Interactive Map ↗ | interactive-map.html | 独立全屏地图 |
| 介绍 / Basics | 新手指南 | Beginner's Guide | beginner.html | 操作、保存、开局路线 |
| 介绍 / Basics | 战斗与通缉 | Combat & Wanted Levels | combat-wanted.html | 射击、生命、防护、通缉与追捕机制 |
| 介绍 / Basics | 驾驶与交通 | Driving & Transport | driving.html | 车辆操作、交通与载具使用 |
| 介绍 / Basics | 金钱与资源 | Money & Resources | money.html | 经过验证的收入、消费与解锁条件 |
| 资料图鉴 / Database | 武器图鉴 | Weapons | weapons.html | 类型、属性、价格、获取方式 |
| 资料图鉴 / Database | 载具图鉴 | Vehicles | vehicles.html | 类别、性能、价格、地点与获取方式 |
| 资料图鉴 / Database | 物品与装备 | Items & Equipment | items.html | 用途、效果、取得条件 |
| 支线与收集 / Side Content | 支线任务 | Side Missions | side-missions.html | 委托人、触发地点、前置和奖励 |
| 支线与收集 / Side Content | 随机事件与活动 | Events & Activities | events.html | 触发条件、地点、完成方法 |
| 支线与收集 / Side Content | 收集品 | Collectibles | collectibles.html | 类别、数量、位置、路线及核对状态 |
| 支线与收集 / Side Content | 成就与完成度 | Achievements & Completion | completion.html | 平台成就、游戏内统计与补全清单 |

主线任务按实测推进顺序直接列在侧栏分组中，分支通过正文链接表达；地区按主线首次抵达顺序排列。数量较多时，详细任务从总览的静态链接进入。武器、载具等条目不塞入侧栏。独立详情使用 weapons/{id}.html、vehicles/{id}.html、side-missions/{id}.html、collectibles/{id}.html 等路径，仅当有足够完整内容时建立。游戏如有独立首领系统，再按实证增设首领栏。

## 三、首页及页面模板

- 首页复用站内经典双栏，侧栏 225px，包含面包屑和经典语言切换。考虑载具属性表及区域列表，专题统一采用最大宽度 1500px。
- 主视觉使用获准展示的官方封面，游戏简介两三句，主按钮直达已完成的开局攻略。
- 头图下展示攻略状态、真实更新时间、更新摘要与更新详情。正文先列剧情进度，再列武器、载具、支线、收集与完成度入口。页尾集中放开发商、发行信息、平台、来源和版权说明。
- 主线详情：前置任务、触发地点、控制人物（如确有切换要求）、任务目标、操作步骤、地图定位图、失败条件、可选目标、奖励、后续任务及相关收集。
- 图鉴索引：正文顶部分类锚点与可选筛选，逐条展示名称、主要属性、用途、价格及获取方式。详情链接为真实 href；未获得证据的字段标注待核，避免用 GTA V 的属性推定。
- 支线与活动：触发条件、时间窗口（如有）、可重复性、是否计入完成度、完成步骤、奖励和关联地点。
- 收集品：先列区域路线和可核实的总数，再提供逐条位置描述、地面/楼层位置、解锁要求及地图定位。成就区区分平台奖杯与游戏内 100% 统计，记录易错过项目与补救方法。

## 四、地图设计

采用规范中的全屏交互地图。底图优先核查 Rockstar 发布的官方可打印 Leonida 地图的适用许可、版本及分辨率。区域界线、地图比例与可进入地点以实测为准。

- 地图索引按区域列出地名、通路、地标、任务及收集位置，首批官方已知地图范围以 Vice City 和 Leonida 为基础。
- 图层规划：任务（主线、支线、事件）、设施（商店、交通、服务）、探索（地标、收集品）、资源（武器、载具、其他）。实际游戏中确认存在的类型方可启用。
- 独立地图提供双语切换、搜索、分类计数、缩放、平移、筛选、重置、聚合和点位详情；桌面、移动端图层均为两列。
- 标记尺寸及点击范围严格遵循页面规范，缩放至 1/2/4 倍后分别检查鼠标与触屏命中区域。点位详情关联静态攻略，地图失去脚本时仍有可用的攻略返回链接。
- 点位以稳定 ID 关联资料。保存地图版本、归一化坐标、楼层/高度描述及定位证据；底图替换需校验坐标。地图与静态收集数量必须一致。

## 五、数据及来源维护

建议目录 content/games/grand-theft-auto-vi/ 存放数据，source/ 存放采集与核验记录，scripts/build-grand-theft-auto-vi.cjs 生成双语页面。优先复用站内经典模板、语言切换与 assets/classic.js。

| 数据 | 主要字段 |
| --- | --- |
| missions | id、双语名称、流程顺序、前置 ID、地点 ID、目标、步骤、失败条件、奖励、后续 |
| regions / locations | id、双语名称、地图坐标、区域、位置描述、来源 |
| weapons / items | id、双语名称、类别、用途、属性与单位、价格、获取方式、关联地点 |
| vehicles | id、双语名称、车型、性能及测试条件、价格、获取方式、地点与任务关联 |
| side-missions / events | id、双语名称、触发条件、流程、奖励、重复性、完成度关系 |
| collectibles | id、类别、区域 ID、地图点位、获取步骤、前置任务、计数依据 |
| achievements | id、平台、双语名称、解锁要求、步骤、关联任务、易错过状态 |

每条数据同时记录来源 URL、采集日期、游戏版本、平台、核验状态。来源优先级为游戏内证据、官方手册及公告、可复现的实机记录、其他攻略资料。转述攻略步骤，图片记录授权及出处。中文正式名称在游戏中文版本中核对，暂译与英文原名在内部记录对应关系。

核验状态采用待核、官方已确认、实机已核、存在争议；仅发布能提供实际帮助且来源明确的内容。属性需注明单位及测试条件。资料总数由已核条目计算，区分缺失字段与实际为零。原始证据和争议数据留在 source/，版本变动维护于更新记录。

## 六、实施顺序与验收

| 阶段 | 交付 | 完成条件 |
| --- | --- | --- |
| P0 | 官方资料、路由表、双语术语、目录及模板 | 基本信息与地图资源来源核对完成 |
| P1 | 双语首页、入门、主线任务索引和开局攻略 | 实机核对任务前置、目标与步骤后上线 |
| P2 | 全主线、区域地图及支线 | 按剧情顺序核对，分支链接完整 |
| P3 | 武器、载具、物品、收集及成就图鉴 | 逐项属性与获取条件核验，数量可追溯 |
| P4 | 交互地图、版本更新与完成度补全 | 地图点位与图鉴互通，桌面手机验收通过 |

发布时让构建脚本直接生成可见 HTML 正文、实际表格与带 href 的详情链接；脚本只增强搜索、筛选、地图等交互。中英页面同构，设置 lang、canonical、hreflang、面包屑结构化数据及锚点。复用目录滚动和展开状态保存机制。

完成对应构建后执行 scripts/build-html-routes.cjs，检查中文与英文 .html 及目录路由，接入站点目录、站点地图及 Pagefind。对照数据核对生成 HTML 条目数、每项主要属性及路线；禁用 JavaScript 验证页面正文、列表、详情及分页。桌面、平板及手机分别检查侧栏状态、前进后退、语言锚点、长表横向滚动、地图操作及页面溢出。规划稿阶段暂不生成公开页面。

## 七、官方资料入口

- [Rockstar Games GTA VI 官网](https://www.rockstargames.com/VI) — 基本设定与官方媒体。
- [Rockstar Games 发售公告](https://www.rockstargames.com/newswire/article/39akk424a9oo53/grand-theft-auto-vi-now-available) — 发售日期、官方地图及相关公告。
- [Rockstar Support GTA VI](https://techsupport.rockstargames.com/VI) — 官方产品和支持信息。
- [Rockstar Store GTA VI](https://store.rockstargames.com/game/buy-gta-vi) — 产品版本及基础发行信息。
- [官方发售图库](https://www.rockstargames.com/VI/launch-gallery) — 截图资料与出处记录。

本稿为攻略库建设设计。具体任务、武器属性、载具性能、收集数量与获取方法需逐条核验后发布。
