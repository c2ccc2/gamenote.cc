# 血污：夜之仪式 · 优先攻略

- [x] 米莉娅姆普通剧情中英文首版，含真结局、关键碎片、001–127 号原版图鉴双语筛选、常用掉落与首领位置、高跳和加速、7 件武器配方、22 件防具配方、6 种回复药、14 种料理与饮料、四把隐藏房钥匙。
- [x] 首页、攻略列表、图鉴、站点地图及 Pagefind 搜索接入。
- [ ] 对照中文版游戏核对区域、材料和碎片译名，补核饮料的即时回复量与食谱解锁条件。
- [ ] 补齐各怪物剩余掉落、料理与装备配方，按区域补隐藏墙和地图标记。
- [x] Chrome 模拟 375、768、1366 像素宽度检查页面溢出、目录开合和语言锚点。

维护入口为 scripts/build-bloodstained.cjs。修改后依次运行 node scripts/build-bloodstained.cjs、node scripts/build-html-routes.cjs --bloodstained、node scripts/verify-bloodstained.cjs 和 node scripts/build-search.cjs。

资料核对记录：塞莱斯特钥匙的箱子序号在 Shacknews 和 Bloodstained Wiki 中不同，暂只标密室。怪物与装备中文译名待实机对照。新增资料维护于 scripts/bloodstained-data.cjs、scripts/bloodstained-waterway.cjs、scripts/bloodstained-late.cjs 和 scripts/bloodstained-recipes.cjs。

配方表按英文材料名关联图鉴中编号最小的掉落来源，编号顺序不代表最高掉率。饮料即时回复量在 GameFAQs 和 Supplies 页面记录不一致，暂列首次加成。
