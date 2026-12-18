# data 目录说明

本目录用于存放攻略库的结构化资料表。v2.5 已在成就 P1 基础上补入 57 条多平台中文译名、名称状态、Epic 可见性与 12 项 DLC 分支字段；v2.4 已补入 57 条英文条件、阈值状态、平台文案差异与社区阈值字段；v2.3 已完成成就奖杯 P1：sources 138、regions 17、walkthrough_steps 16、abilities 23、bosses 23、chests 168、hidden_rooms 43、quests 28、faq 60、shards 126、shard_rank_transformations 36、weapons 93、equipment 75、items 24、foods 67、recipes 16、recipe_books 11、achievements 57。后续可由 Markdown 页面、静态网站或表格工具读取。

## 一、文件规划

| 文件 | 对应页面 | 内容 |
|---|---|---|
| `regions.json` | 主线流程、地图 | 区域、顺序、入口、传送点、Boss、能力、状态 |
| `walkthrough_steps.json` | 主线流程 | 区域步骤、目标、道具、能力、Boss、检查项 |
| `abilities.json` | 关键能力 | 能力中英文名、类型、获取位置、前置、用途 |
| `bosses.json` | Boss 索引 | Boss 名称、区域、招式、阶段、掉落、打法、来源 |
| `shards.json` | 碎片图鉴 | 碎片名称、类别、效果、等级、Rank、掉落、合成 |
| `shard_rank_transformations.json` | 碎片 Rank9 转换 | 被动碎片 Rank9 技能版、开关、共享 Rank/Grade 与叠加规则 |
| `weapons.json` | 武器装备 | 武器类型、攻击、招式、获取、强化、分解 |
| `equipment.json` | 武器装备 | 防具、饰品、槽位、防御、抗性、效果 |
| `items.json` | 道具炼金料理 | 消耗品、材料、贵重品、副武器 |
| `recipes.json` | 道具炼金料理 | 炼金配方、材料、解锁、制作位置 |
| `foods.json` | 道具炼金料理 | 料理配方、食材、效果、食谱来源 |
| `chests.json` | 地图宝箱 | 宝箱 ID、区域、坐标/位置、内容、备注 |
| `hidden_rooms.json` | 地图宝箱 | 隐藏房间、破墙、入口、奖励 |
| `quests.json` | 支线任务 | NPC、前置、目标、交付、奖励、后续 |
| `achievements.json` | 成就奖杯 | 成就名、分类、条件、前置、关联页面 |
| `faq.json` | FAQ 卡点 | 高频问题、答案、关联页面、来源 |
| `sources.json` | 资料来源 | 来源 URL、等级、用途、采集日期、状态 |

## 一·补、v2.3 当前记录数

| 文件 | 记录数 | 当前重点 |
|---|---:|---|
| `sources.json` | 138 | 官方、英文 Wiki/攻略、中文媒体、日文 Wiki、碎片专题、被动效果、武器 P1、装备 P1、道具料理 P1、食谱任务、成就 P1、中文译名对照与通关后来源 |
| `regions.json` | 17 | 区域骨架、入口、传送点、Boss、能力与状态 |
| `walkthrough_steps.json` | 16 | 主线阶段、前置、目标、Boss、宝箱/隐藏房/任务关联；通关后 OD/Kunekune/BIT 阶段已扩写 |
| `abilities.json` | 23 | 探索能力、钥匙、通行证、关键碎片、Time Stop 与 Tome of Conquest |
| `bosses.json` | 23 | 主线 Boss、OD、8bit Nightmare、Revenant、Millionaire’s Bane 等机制线索 |
| `chests.json` | 168 | 前十七个区域与通关后宝箱/拾取、钥匙和关键奖励 |
| `hidden_rooms.json` | 43 | 破墙、隐藏房间、隐藏 Boss 门与奖励 |
| `quests.json` | 28 | 早期村庄任务、Benjamin、水道、Lamashtu 线索，以及苏西 21 项料理委托 |
| `faq.json` | 60 | 高频卡点、能力路线、Boss、结局、通关后与收集问题 |
| `shards.json` | 126 | 六大类基础条目：StrategyWiki 基础表已补齐，主线/Boss/常用战斗、被动、使魔与技能碎片均已入表；被动 Rank/Grade、来源敌人、掉落率、出售价与部分合成材料已回链，MP、精确数值和掉落率仍待核 |
| `shard_rank_transformations.json` | 36 | 黄色被动碎片 Rank9 转换记录；触发条件、技能版开关、共享 Rank/Grade、Rank/Grade 效果、来源敌人、掉落率、出售价与部分合成材料已入表，精确数值和公式待核 |
| `weapons.json` | 93 | 剑、大剑、钝器、匕首、刺剑、鞭、枪矛、刀、火器、鞋类 P1 记录；ATK、属性、获取方式与来源已入表，招式/材料/分解待核 |
| `equipment.json` | 75 | 头部、身体、饰品、围巾 P1 记录；防御/属性、抗性、效果、获取方式与来源已入表，价格/材料/掉落率待核 |
| `items.json` | 24 | 恢复药、状态药、回城石、使魔消耗品、永久强化与贵重品 P1 |
| `foods.json` | 67 | 全量餐食恢复量、首次加成、食材与来源；GameFAQs 差异保留 |
| `recipes.json` | 16 | 补给炼金配方、材料、解锁条件；武器/碎片/装备配方待补 |
| `recipe_books.json` | 11 | 料理食谱书名称、区域位置、前置能力与关联菜品 |
| `achievements.json` | 57 项 | 本体 45 项、Classic II DLC 12 项；含奖杯等级、中文条件、英文条件、阈值状态、平台差异、社区阈值、Epic/PS9/3DM/篝火译名、DLC 分支、方法、关联页与来源 |

## 二、统一字段

所有记录建议包含：

```json
{
  "id": "稳定英文 ID",
  "name_zh": "简体中文标准名",
  "name_en": "英文名",
  "category": "分类",
  "region": "所属区域",
  "location": "具体位置",
  "obtain_method": "获取方式",
  "prerequisites": ["前置条件"],
  "related_pages": ["页面路径"],
  "source_ids": ["SRC-001"],
  "verified": "draft",
  "updated_at": "2026-12-16",
  "notes": "版本差异、冲突或易错过点"
}
```

成就表额外使用：

- `official_description_en`：公开英文成就/奖杯条件；平台差异可在句内标注。
- `threshold_status`：`official_exact` 表示官方条件含明确数值；`official_qualitative` 表示官方仅定性描述。
- `official_text_source_ids`：英文条件或平台文案的来源 ID。
- `platform_variants`：PS、Steam/Epic 等平台的文案差异。
- `community_thresholds`：第三方社区指南给出的数值或口径，必须保留 `status: community_only`，不得写成官方数值。
- `localized_names`：分平台/来源保存中文译名，如 `epic_zh_cn`、`ps9_zh_hant`、`ps9_alt_zh`、`a9vg_zh_cn`、`gamebonfire_zh_cn`；不要把不同来源译名强行合并。
- `name_zh_status`：译名来源状态，如 `epic_ps9_a9vg_crosschecked`、`epic_ps9_listed`、`ps9_a9vg_listed`、`ps9_listed`；`name_zh` 仍可作为库内工作译名。
- `epic_page_visibility`：Epic 成就页是否直接显示名称，`visible` 或 `hidden`；隐藏成就不代表无中文。
- `dlc_branch`：Classic II DLC 成就的分组、关卡/事件、分支类型、中文条件线索与核验状态。

## 三、核验状态

| 状态 | 含义 |
|---|---|
| `draft` | 仅有线索，未完成核验 |
| `partial` | 部分字段已确认，仍有缺口 |
| `verified` | 多源交叉或实机确认 |
| `conflict` | 来源之间存在冲突 |
| `outdated` | 可能受版本更新影响 |

## 四、数据录入原则

1. **不要把搜索摘要直接当成定稿**：每条记录保留来源 ID。
2. **中文名优先使用游戏内简体中文**：旧译、别名放入 `aliases`。
3. **位置要可执行**：写清区域、房间、传送点、入口方向和前置能力。
4. **数值必须带版本和来源**：攻击力、掉落率、材料数量、价格等不得无来源。
5. **JSON 与 Markdown 同步**：JSON 是机器可读数据，Markdown 是阅读页面；两者字段应保持一致。
6. **先 P0 后全量**：优先录入主线区域、关键能力、Boss、宝箱、FAQ 和成就，再补全碎片、武器、道具、料理。

## 五、推荐录入顺序

1. `sources.json`：先登记来源。
2. `regions.json`：建立区域骨架。
3. `abilities.json`：建立能力路线。
4. `walkthrough_steps.json`：按区域填流程。
5. `bosses.json`：补 Boss 详情。
6. `chests.json` / `hidden_rooms.json`：补地图收集。
7. `shards.json` / `weapons.json` / `equipment.json`：补战斗养成。
8. `items.json` / `recipes.json` / `foods.json`：补制作料理。
9. `quests.json` / `achievements.json` / `faq.json`：补任务、成就和卡点。

> （注：部分内容由豆包 AI 生成）