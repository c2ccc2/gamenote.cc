# 碎片 Rank9 转换与堆叠

> 目标：整理黄色被动碎片在 Rank 9 后生成技能版、被动版与技能版共存/叠加的规则，以及 36 条被动碎片的转换记录。
>
> 页面状态：v1.8 已在 `data/shard_rank_transformations.json` 中补入 36 条被动碎片的基础效果、Rank/Grade、来源敌人、掉落率、出售价和部分合成材料；机制与数值来自 GameFAQs/IGN/StrategyWiki 搜索摘要，具体数值和叠加公式仍待游戏内复核。
>
> 更新日期：2026-12-17

## 一、先看结论

1. **触发条件是 Rank 9，不是 Grade 9。** Rank 由约翰内斯炼金强化提升；Grade 由重复获得同名碎片提升。
2. **Rank 9 后不是被动碎片消失，而是额外获得同名技能版。** 原被动碎片仍可继续装备，技能版可在碎片菜单中开启或关闭。
3. **多数被动版与技能版可以同时生效。** GameFAQs ExtremePhobia 明确称技能版开启后再装备被动版会叠加，通常形成 doubled effect；Draken70 被动专页使用 “in most cases” 的限定。因此本库采用“多数可叠加，具体公式、上限和例外待核”，不把所有碎片写成固定双倍。
4. **技能版与被动版共享 Rank/Grade。** GameFAQs 合成强化索引摘要称，被动碎片的 Rank/Grade 提升后，生成的技能版也会同步提升；该点建议以当前版本游戏内说明复核。
5. **不要把 126 条基础碎片表直接等同于全碎片图鉴。** StrategyWiki 基础表为 126 条；GameFAQs 摘要中的约 161/162 条口径可能包含被动 Rank9 转换技能、DLC/联动或其他统计差异。

## 二、玩家最容易混淆的点

| 问题 | 当前整理结论 | 待核点 |
|---|---|---|
| Rank 9 和 Grade 9 有什么区别？ | Rank 是炼金强化层级，Rank 9 触发被动转技能；Grade 是重复碎片积累的级别，主要影响基础效果 | 两者上限、材料和具体数值以游戏内为准 |
| 转成技能版后被动还在吗？ | 在。被动版仍保留，技能版是额外获得的可开关版本 | 是否存在例外或替换提示需实机确认 |
| 两个版本能同时用吗？ | 多数被动可同时启用；GameFAQs 称通常叠加为双倍效果 | 加算/乘算、同类上限、抗性概率和侦探之眼等例外 |
| 技能版会单独升级吗？ | 搜索摘要称共享 Rank/Grade，不单独培养 | 升级被动版后技能版是否即时同步 |
| 所有被动都能转吗？ | 本地 36 条黄色被动均已建立转换记录 | 个别 DLC/联动/特殊被动是否适用需核对 |
| 侦探之眼是否完全叠加？ | 被动版负责隐藏墙高亮，Rank9 技能版额外自动拾取；两者更像功能互补 | 探测范围是否按普通叠加扩大仍需实机或更权威来源确认 |

## 三、推荐使用方式

- **开荒期**：优先把常用属性、武器专精、抗性和炼金/掉落类被动升到 Rank 9，先获得常驻技能版，再决定是否同时装备被动版。
- **后期配装**：若技能版与被动版可叠加，可围绕同一类效果做双版本组合，例如属性强化、武器专精、抗性、炼金丰收或金钱相关碎片；但不要在未验证公式前把摘要中的“翻倍”写成官方数值。
- **刷碎片时**：Grade 影响重复碎片积累的基础效果，Rank 影响转换和强化；刷同名碎片与炼金强化材料应分开规划。
- **New Game+**：剧情碎片和部分道具会重置，但非剧情碎片及其 Rank 等继承规则需按 `12-DLC与模式/DLC与模式总览.md` 继续核对。

## 四、v1.8 被动效果核对表

> 下表由 `data/shard_rank_transformations.json` 生成。出售价为 GameFAQs Switch FAQ 摘要中的 guide sale value，不是商店买入价；掉落率和 Grade 效果均为第三方攻略口径。

| 转换 ID | 被动碎片 | 基础效果 | Rank 效果 | Grade / 来源敌人 | 出售 / 合成 | 状态 |
|---|---|---|---|---|---|---|
| `transform-resist-strike` | 打击抗性（暂译）<br>Resist Strike | 提升打击抗性。 | 偶尔无效化打击伤害。 | 待核；旧指南通常标注为抗性提升，需完整 Rank/Grade 表复核。<br>敌人/来源：Puppy / Rocky（本地旧表） | 300G | 部分核验 |
| `transform-resist-fire` | 火焰抗性（暂译）<br>Resist Fire | 提升火焰抗性。 | 偶尔无效化火焰伤害。 | 待核；旧指南通常标注为抗性提升。<br>敌人/来源：Fire Elemental（火元素） | 300G | 部分核验 |
| `transform-resist-ice` | 冰霜抗性（暂译）<br>Resist Ice | 提升冰霜抗性。 | 偶尔无效化冰霜伤害。 | 待核；旧指南通常标注为抗性提升。<br>敌人/来源：Ice Elemental（冰元素） | 300G | 部分核验 |
| `transform-resist-thunder` | 雷电抗性（暂译）<br>Resist Thunder | 提升雷电抗性。 | 偶尔无效化雷电伤害。 | 待核；旧指南通常标注为抗性提升。<br>敌人/来源：Thunder Elemental（雷元素） | 300G | 部分核验 |
| `transform-resist-light` | 光属性抗性（暂译）<br>Resist Light | 提升光属性抗性。 | 偶尔无效化光伤害。 | 更大属性提升（SRC-096 摘要）。<br>敌人/来源：Light Elemental（光元素） | 300G | 部分核验 |
| `transform-resist-darkness` | 暗属性抗性（暂译）<br>Resist Darkness | 提升暗属性抗性。 | 偶尔无效化暗伤害。 | 待核；旧指南通常标注为抗性提升。<br>敌人/来源：Dark Elemental（暗元素） | 300G | 部分核验 |
| `transform-resist-poison` | 中毒抗性（暂译）<br>Resist Poison | 提升中毒抗性。 | 偶尔无效化中毒。 | 待核；旧指南通常标注为抗性提升。<br>敌人/来源：Poison Toad（毒蟾蜍） | 500G | 部分核验 |
| `transform-resist-curses` | 诅咒抗性<br>Resist Curses | 提升诅咒抗性。 | 偶尔无效化诅咒。 | 待核；SRC-096 强调 Rank 提升的是无效化概率，不是完全免疫。<br>敌人/来源：Kunekune（水银扭扭怪） | 500G | 部分核验 |
| `transform-resist-petrification` | 石化抗性（暂译）<br>Resist Petrification | 提升石化抗性。 | 偶尔无效化石化。 | 待核；旧指南通常标注为抗性提升。<br>敌人/来源：Malediction（诅咒头颅/石化怪，名称待核） | 500G | 部分核验 |
| `transform-detectives-eye` | 侦探之眼（暂译）<br>Detective's Eye | 使隐藏墙可见。 | Rank 9 解锁范围内自动拾取。 | 提升探测/拾取范围（SRC-096、SRC-094 摘要）。<br>敌人/来源：Seeker（探索者/监视怪）；掉落率：4%（SRC-096/SRC-094 摘要） | 500G | 部分核验 |
| `transform-sword-expertise` | 剑专精（暂译）<br>Sword Expertise | 提升单手剑与棍棒伤害。 | 加快单手剑/棍棒攻击。 | 伤害提升（SRC-086/SRC-094）。<br>敌人/来源：Sabnock（斯伯纳克） | 500G | 部分核验 |
| `transform-whip-expertise` | 鞭专精（暂译）<br>Whip Expertise | 提升鞭伤害。 | 加快鞭攻击。 | 伤害提升（SRC-086/SRC-094）。<br>敌人/来源：Lamashtu（拉玛什图） | 500G | 部分核验 |
| `transform-alchemic-bounty` | 炼金丰收（暂译）<br>Alchemic Bounty | 偶尔增加炼金制作获得的物品数量。 | 提高获得额外物品的概率。 | SRC-086 举例：最高 Grade 时每次炼金额外获得 2 个物品（总计 3 个）；该例子为第三方攻略口径。<br>敌人/来源：Zagan（扎甘） | 500G | 部分核验 |
| `transform-pickpocket` | 偷窃（暂译）<br>Pickpocket | 有时从敌人身上偷取物品。 | 偶尔偷取金币。 | 待核。<br>敌人/来源：Gusion（古辛） | 500G | 部分核验 |
| `transform-optimizer` | 优化器（暂译）<br>Optimizer | 提升武器攻击速度。 | 提升武器伤害。 | 进一步提升攻击速度（SRC-096）。<br>敌人/来源：Ocypete（俄克皮特）；掉落率：4%（SRC-096） | 1000G | 部分核验 |
| `transform-augment-str` | 力量强化（暂译）<br>Augment STR | 提升 STR。 | 加快攻击速度。 | 更大属性提升（SRC-086/SRC-094）。<br>敌人/来源：Gaap（伽普） | 300G | 部分核验 |
| `transform-augment-con` | 体质强化（暂译）<br>Augment CON | 提升 CON。 | 提高最大 HP。 | 更大属性提升（SRC-086/SRC-094）。<br>敌人/来源：Allocer（阿洛塞）；掉落率：4%（SRC-096） | 300G | 部分核验 |
| `transform-augment-int` | 智力强化（暂译）<br>Augment INT | 提升 INT。 | 加快施法速度。 | 更大属性提升（SRC-086/SRC-094）。<br>敌人/来源：Demon（恶魔） | 300G | 部分核验 |
| `transform-augment-mnd` | 精神强化（暂译）<br>Augment MND | 提升 MND。 | 提高最大 MP。 | 更大属性提升（SRC-086/SRC-094）。<br>敌人/来源：Titania（泰坦妮亚）；掉落率：4%（SRC-096） | 300G | 部分核验 |
| `transform-augment-lck` | 幸运强化（暂译）<br>Augment LCK | 提升 LCK。 | 提高暴击率。 | 更大属性提升（SRC-086/SRC-094）。<br>敌人/来源：Deathtrap（死亡陷阱，SRC-087/SRC-094） | 500G | 部分核验 |
| `transform-augment-gold` | 金币强化（暂译）<br>Augment Gold | 使更高价值的金钱道具更常出现。 | 使敌人掉落金币。 | 概率提升口径待核；SRC-086 标注为 “Increases odds?”。<br>敌人/来源：炼金合成（SRC-094） | 300G<br>炼金合成：Augment Luck + Gold ×1（SRC-094） | 部分核验 |
| `transform-kick-expertise` | 踢技专精（暂译）<br>Kick Expertise | 提升鞋类攻击伤害。 | 加快踢击攻击。 | 伤害提升（SRC-086/SRC-094）。<br>敌人/来源：Gamigin（加米基）；掉落率：4%（SRC-096） | 500G | 部分核验 |
| `transform-dagger-expertise` | 匕首专精（暂译）<br>Dagger Expertise | 提升匕首与刺剑伤害。 | 加快匕首/刺剑攻击。 | 伤害提升（SRC-086/SRC-094）。<br>敌人/来源：Killer Barber（杀手理发师，本地旧表拼写待核） | 500G | 部分核验 |
| `transform-spear-expertise` | 长枪专精（暂译）<br>Spear Expertise | 提升长枪伤害。 | 加快长枪攻击。 | 伤害提升（SRC-086/SRC-094）。<br>敌人/来源：Lance Armor（长枪铠甲） | 500G | 部分核验 |
| `transform-firearm-expertise` | 火器专精（暂译）<br>Firearm Expertise | 提升火器伤害。 | 加快火器攻击。 | 伤害提升（SRC-086/SRC-094）。<br>敌人/来源：Carriage Morte / Chariot Buer / Gusion Cannon（SRC-086） | 500G | 部分核验 |
| `transform-greatsword-expertise` | 大剑专精（暂译）<br>Greatsword Expertise | 提升双手剑伤害。 | 加快双手剑攻击。 | 伤害提升（SRC-086/SRC-094）。<br>敌人/来源：炼金合成（SRC-094） | 500G<br>炼金合成：Sword Expertise + Greatsword ×1（SRC-094） | 部分核验 |
| `transform-katana-expertise` | 武士刀专精（暂译）<br>Katana Expertise | 提升武士刀伤害。 | 加快武士刀攻击。 | 伤害提升（SRC-086/SRC-094）。<br>敌人/来源：炼金合成（SRC-094） | 500G<br>炼金合成：Sword Expertise + Dull Blade ×1（SRC-094） | 部分核验 |
| `transform-resist-slash` | 斩击抗性（暂译）<br>Resist Slash | 提升斩击抗性。 | 偶尔无效化斩击伤害。 | 待核；SRC-096 记来源为 Scylla。<br>敌人/来源：Scylla（斯库拉） | 300G | 部分核验 |
| `transform-resist-thrust` | 突刺抗性（暂译）<br>Resist Thrust | 提升突刺抗性。 | 偶尔无效化突刺伤害。 | 待核。<br>敌人/来源：Living Fossil（活化石，本地旧表） | 300G | 部分核验 |
| `transform-resist-magic` | 魔法抗性（暂译）<br>Resist Magic | 提升魔法抗性。 | 偶尔无效化魔法伤害。 | 待核。<br>敌人/来源：炼金合成（SRC-094/SRC-095） | 500G<br>炼金合成：Resist Ice + Resist Fire + Resist Thunder + Fiend Heart ×1（SRC-094） | 部分核验 |
| `transform-money-is-power` | 金钱即力量（暂译）<br>Money Is Power | 按持有金币比例提升属性。 | 提高道具出售价格。 | 待核；SRC-096 称持有超过 100,000G 时除 LCK 外全属性提升，这是基础效果阈值而非 Grade 效果。<br>敌人/来源：Mimic（模仿怪，SRC-087/SRC-095） | 500G | 部分核验 |
| `transform-red-remembrance` | 红色追忆（暂译）<br>Red Remembrance | HP 越低，属性提升越多。 | 影响更多参数。 | 待核。<br>敌人/来源：Blood Bug（血虫，SRC-095） | 500G | 部分核验 |
| `transform-words-of-wisdom` | 智慧之言（暂译）<br>Words of Wisdom | 降低 MP 消耗。 | 偶尔 0 MP 消耗。 | 进一步降低 MP 消耗；SRC-096 称最高可到 50% 削减，需版本实测。<br>敌人/来源：Archdemon（大恶魔，SRC-095/SRC-096）；掉落率：5%（SRC-096） | 500G | 部分核验 |
| `transform-regenerate` | 再生（暂译）<br>Regenerate | 周期性恢复 HP。 | 加快回复速度。 | 待核。<br>敌人/来源：炼金合成（SRC-094/SRC-095） | 500G<br>炼金合成：Healing + High Potion + Faerie Wing ×1 + Demon Tail ×1（SRC-094） | 部分核验 |
| `transform-amphibian-speed` | 两栖速度（暂译）<br>Amphibian Speed | 提升水下移动速度。 | 水下逐渐恢复 HP。 | 进一步提升水下速度（SRC-096）。<br>敌人/来源：Glashtyn（格拉什廷）；掉落率：5%（SRC-096） | 500G | 部分核验 |
| `transform-drain` | 吸血汲取（暂译）<br>Drain | 攻击敌人时有时吸收 HP。 | 提高回复率。 | 待核。<br>敌人/来源：Marbas（马巴斯） | 500G | 部分核验 |

## 五、Rank 数值与典型第三方例子

### 1. Augment CON / MND 数值表

| 碎片 | Rank1–9 表列增量 | Rank9 合计 | 被动+技能叠加 | 来源 |
|---|---|---|---|---|
| 体质强化（暂译）（Augment CON） | +10/+11/+11/+11/+12/+11/+11/+11/+12 | +100 Max HP | +200 Max HP（被动版+技能版） | SRC-095 |
| 精神强化（暂译）（Augment MND） | +5/+5/+6/+5/+6/+6/+5/+6/+6 | +50 Max MP | +100 Max MP（被动版+技能版） | SRC-095 |

> 上表来自 SRC-095（PC v1.45 第三方攻略），表内数值口径可能是每级增量或累计值，需用游戏内碎片菜单复核；不得直接当作官方数值。

### 2. 叠加强化例子

- **Alchemic Bounty**：SRC-086 举例称，最高 Grade 时被动版每次炼金额外获得 2 个物品（总计 3 个）；被动版与技能版同时启用时最多额外 4 个（总计 5 个）。这是第三方攻略示例，不是官方固定概率或数量。
- **Detective's Eye**：SRC-096 称 Grade 提升探测范围；SRC-094 称 Rank9 技能版额外自动拾取范围内物品。被动版仍可显示隐藏墙裂纹。
- **Words of Wisdom**：SRC-096 称 Grade 进一步降低 MP 消耗，最高可能达到 50% 削减；该比例需版本实测。
- **Augment CON**：SRC-096 称其可能同时提升除 LCK 外全部属性，疑似 bug 或设计如此；需游戏内验证。
- **Money Is Power**：SRC-096 称持有超过 100,000G 时除 LCK 外全属性提升；这是基础效果阈值，不应与 Rank 出售价格效果混写。

## 六、待补全清单

1. **逐条 Rank1–9 数值**：补全 36 条被动碎片的 Rank 1–9 效果、技能版说明和游戏内中文正式名。
2. **Grade 效果**：当前仅部分碎片有 Grade 摘要；抗性、偷窃、再生、吸血等仍需完整表核对。
3. **叠加公式**：确认被动版与技能版同时生效时是加算、乘算、独立判定还是存在上限；重点验证 Augment STR/CON/INT/MND/LCK、武器专精、抗性、Alchemic Bounty、Money Is Power。
4. **例外机制**：复核 Detective's Eye 范围是否叠加，以及是否还有其他不叠加或覆盖类被动。
5. **技能槽与菜单规则**：确认技能版是否占用技能碎片槽、是否受装备数量限制、能否在战斗中开关。
6. **Rank/Grade 同步**：用游戏内碎片菜单或可访问 Wiki 验证技能版是否与被动版共享 Rank/Grade。
7. **炼金材料与价格**：把被动碎片 Rank 1–9 材料链写入 `recipes.json`，区分普通强化、合成新碎片和 Rank9 转换；出售价需与商店买入价分开。
8. **来源冲突**：Words of Wisdom 的敌人来源存在 Poison Toad 与 Archdemon 两种说法；Augment LCK、Augment Gold、Money Is Power、Resist Magic、Greatsword/Katana Expertise 的获取方式需回游戏内图鉴或多源核对。
9. **版本与 DLC 口径**：核对 IGA Pack、8bit 内容、联动碎片和后续补丁是否改变被动转换或全碎片计数。

## 七、来源

- SRC-086：GameFAQs《Shards》全碎片表，被动 Rank9、技能版开关、叠加与 Alchemic Bounty 示例。
- SRC-087：IGN Wiki《Shards》，被动基础描述、Rank Bonus 与敌人来源。
- SRC-089：GameFAQs《A quick guide to Shards》，Rank/Grade、被动转技能与总数口径。
- SRC-090：StrategyWiki《Bloodstained Shards》，基础碎片表与“Rank 9 converts to skill shard”机制。
- SRC-092：GameFAQs《Skill Shards》，技能碎片开关、被动 Rank9 生成技能版、两版共存。
- SRC-093：GameFAQs《Shard Crafting and Enhancement Index》，技能版与被动版共享 Rank/Grade。
- SRC-094：GameFAQs Switch FAQ（Mrfft），被动/技能表、Rank 效果、出售价与部分合成材料。
- SRC-095：GameFAQs Passive Shards（Draken70，PC v1.45），被动来源、叠加规则与 CON/MND 数值表。
- SRC-096：GameFAQs Iga's Back Pack Passive Shards（Otakun3000，v1.1），来源、掉落率、Grade 效果与配装评价。

> （注：部分内容由豆包 AI 生成）