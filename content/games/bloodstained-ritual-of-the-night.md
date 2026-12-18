# 血污：夜之仪式 · 优先攻略

## 2026-12-18 本地资料合并

- [x] 读取 247 份 Markdown 和 106 份 JSON。忽略下载副本的末尾数字括号，按实际修改时间选取 70 份最新资料。source/manifest.json 记录各版本文件名、时间与 SHA-256。source/history-deltas.json 保留旧版独有行及差异字段，以最新资料为准。
- [x] 新增 17 个区域、通关后、支线和成就页面。中文详文含 168 条宝箱记录、43 条隐藏区域记录、60 条问答及 21 道苏西委托。英文为路线摘要、可用英文收集名称和任务索引。
- [x] 原配方表保留来源链接，中文扩充 93 条武器、75 条装备、67 条料理、126 条碎片与 36 条 Rank 9 记录。这些数量包含原配方涵盖的物品。
- [x] 历史版本中的 15 个旧流程 ID 按阶段归并。斩月刀保留新版招式与旧版红月操作。开局 Seama 为小怪，船尾 Boss 采用区域详文的 Vepar。历史资料中已更新的 Bloodless 位置采用大教堂上层。
- [ ] 英文区域详文及扩充图鉴翻译、本地草稿数值和暂译名实机校对。

生成和合并逻辑见 scripts/bloodstained-local.cjs 与 scripts/build-bloodstained.cjs。

- [x] 首页、攻略列表、图鉴、站点地图及 Pagefind 搜索接入。
- [ ] 对照中文版游戏核对区域、材料和碎片译名，补核饮料的即时回复量与食谱解锁条件。
- [ ] 补齐各怪物剩余掉落、料理与装备配方，按区域补隐藏墙和地图标记。
- [x] Chrome 模拟 375、768、1366 像素宽度检查页面溢出、目录开合和语言锚点。

维护入口为 scripts/build-bloodstained.cjs。修改后依次运行 node scripts/build-bloodstained.cjs、node scripts/build-html-routes.cjs --bloodstained、node scripts/verify-bloodstained.cjs 和 node scripts/build-search.cjs。

资料核对记录：塞莱斯特钥匙的箱子序号在 Shacknews 和 Bloodstained Wiki 中不同，暂只标密室。怪物与装备中文译名待实机对照。新增资料维护于 scripts/bloodstained-data.cjs、scripts/bloodstained-waterway.cjs、scripts/bloodstained-late.cjs 和 scripts/bloodstained-recipes.cjs。

配方表按英文材料名关联图鉴中编号最小的掉落来源，编号顺序不代表最高掉率。饮料即时回复量在 GameFAQs 和 Supplies 页面记录不一致，暂列首次加成。

## 支线、配方、英文及地图补图完善

- 林赛 19 项讨伐、阿比盖尔 15 项纪念任务、本杰明 3 次救援与苏西 21 项料理委托采用独立卡片，关联怪物和道具图鉴。具体任务表见 scripts/bloodstained-quest-chains.cjs。
- 93 件武器中 76 件、84 件防具与饰品中 47 件已列合成材料。新增配方数量来自 GameFAQs Equipment / Protective Gear Recipe Index，具体配方书解锁条件未确认者在条目中注明。
- 英文 18 篇区域及通关后攻略增加逐步路线，未翻译的完整宝箱位置和复杂首领机制仍需继续扩充。
- 已用现有交互地图生成水流、神盾胸甲、本杰明第三次救援、O.D. 四处定位预览（双语共 8 张），见 assets/bloodstained-map/guide-previews。它们是地图截图，实际游戏内画面仍待提供或实机截取。
- 已根据地图数据与 GameWith / Game of Guides 对照，东方实验室大挑战房对应发型书 VIII；发型书 II 位于大教堂。冰墓食材/水晶蓝箱的内容仍待实机核验。巴尔优先攻击多米尼克所在头，固定血量继续标记为待核。
- 原始资料保留在 source/，发布调整由构建脚本完成。中文正式译名及最终掉率仍待实机逐项核对。

参考来源：
- https://strategywiki.org/wiki/Bloodstained:_Ritual_of_the_Night/Quests
- https://gamefaqs.gamespot.com/pc/158361-bloodstained-ritual-of-the-night/faqs/77586/equipment
- https://gamefaqs.gamespot.com/ps4/158368-bloodstained-ritual-of-the-night/faqs/77450/protective-gear-recipe-index
- https://gamewith.net/bloodstained-ritual-of-the-night/article/show/9739
- https://video-game-guide-walkthrough.supersoluce.com/solution/bloodstained-ritual-of-the-night-guide-walkthrough/hair-apparent-locations/
