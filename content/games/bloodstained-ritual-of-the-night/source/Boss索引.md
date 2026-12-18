# Boss 索引

> 目标：按游玩阶段、区域和机制快速查询 Boss；每条 Boss 后续可生成独立详情页。
>
> 页面状态：v1.4 已同步 `data/bosses.json` 的 23 条记录；Gremory、Dominique、Bael、OD、8bit Nightmare、Revenant、Millionaire’s Bane 已补机制/位置/掉落线索，其余 Boss 仍需逐条核验。
>
> 更新日期：2026-12-17

## 一、筛选维度

正式站点可支持以下筛选：

- **游玩阶段**：开场 / 早期 / 中期 / 后期 / 终局 / 隐藏 / 支线 / DLC
- **区域**：密涅瓦号、阿文特村、城堡入口、幽静花园、大教堂、双龙塔、里弗人工意识等
- **类型**：主线 Boss、隐藏 Boss、精英敌人、剧情战、特殊模式 Boss
- **前置能力**：二段跳、反射器射线、鲜血钢铁、水流、反转、次元转移等
- **掉落类型**：碎片、武器、道具、钥匙、剧情道具

## 二、Boss 索引表（P0 名单）

| ID | 标准中文名 | 英文名 | 区域 | 阶段 | 类型 | 核心机制/线索 | 主要掉落/奖励 | 状态 |
|---|---|---|---|---|---|---|---|---|
| boss-vepar | 威沛/海妖（译名待核） | Vepar | 密涅瓦号帆船 | 开场 | 主线 Boss | 水系/触手攻击线索 | 推进村庄；Cerulean Splash 来源需区分 | partial |
| boss-zangetsu | 斩月（第一次） | Zangetsu | 城堡入口 | 早期 | 主线/剧情 Boss | 高速斩击、刀波线索 | 推进剧情 | partial |
| boss-craftwork | 工艺作品/工艺品 | Craftwork | 狄恩司赫特大教堂 | 早期 | 能力 Boss | 大型物体搬运机关 | Craftwork 碎片 | partial |
| boss-andrealphus | 安德雷斐斯 | Andrealphus | 里弗人工意识 | 中期 | 能力 Boss | 踢击/冲刺/追踪弹/蓝色俯冲；约 Lv.17 线索 | Double Jump；战后 Feather Crown | partial |
| boss-valac | 华列克/瓦拉克（译名待核） | Valac | 双龙之塔 | 中期 | 主线 Boss | 双头咬击、舌头、喷火、红眼撞击；弱穿刺/冰/光线索 | 战后金箱 Silver Bromide | partial |
| boss-glutton-train | 暴食火车 | Glutton Train | 邪恶之桥/列车 | 中期 | 主线 Boss | 弹幕、地面火焰、机械爪扫击；斩月协同 | Hammer Knuckle；列车路线推进 | partial |
| boss-bathin | 巴钦/巴辛（译名待核） | Bathin | 地下巫术实验室 | 中期 | 主线/能力 Boss | 绿色路径冲刺、尾光束、炸弹、尖刺；约 Lv.22 线索 | Reflector Ray | partial |
| boss-bloodless | 无血 | Bloodless | 狄恩司赫特大教堂右上 | 中期 | 主线/能力 Boss | 雨伞斩击、血波、血涡、追踪伞、低血量吸血 | Blood Steal；战后 Red Umbrella | partial |
| boss-deeseama | 迪塞玛/德塞玛（译名待核） | Deeseama | 禁忌地下水道水洞 | 中期 | 精英怪/碎片来源 | 水中游动、可反复刷新 | Aqua Stream（掉落率待核） | partial |
| boss-alfred | 阿尔弗雷德 | Alfred | 隐藏沙漠顶层环形 Boss 房 | 中后期 | 主线 Boss | 毒/火/冰地面区域、诅咒追踪弹、减速球、冰柱、瞬移；约 Lv.35/HP3500 线索 | 战后电梯下层取得 Deep Sinker | partial |
| boss-doppelganger | 分身 | Doppelganger | 秘密巫术实验室存档房左侧 | 中后期 | 主线 Boss | 太刀连招、跳踢、火焰吐息、召唤龙；约 Lv.38/HP4000 线索 | Shadow Tracer；无伤奖章线索 | partial |
| boss-orobas | 欧若博司 | Orobas | 地狱炎窟传送房右侧 | 中后期 | 能力 Boss | 倒置房间、火焰流、跳扑、半血光束；打击弱点线索 | Invert 100% 掉落线索；Rodeo Star 成就线索 | partial |
| boss-zangetsu-2 | 斩月（第二次） | Zangetsu | 东方实验室 | 后期 | 关键武器 Boss | Lv45/HP5963 线索；普通、火、雷、冰四阶段；钩索、火柱、雷击、冰爆；毒武器天花板打法 | 斩月刀；His Blade 成就线索 | partial |
| boss-master-carpenter | 木匠大师（译名待核） | Master Carpenter | 东方实验室 | 后期可选 | 隐藏 Boss | 传送房上方房间左侧门；需 Carpenter's Key | 待核验 | draft |
| boss-gebel | 吉贝尔 | Gebel | 终焉之间 | 后期 | 结局分支 Boss | Lv25/HP2800 线索；抓取、冲刺斩、火冰雷法术、召唤地狱犬；红月事件 | 无碎片掉落；斩月推进真结局，击杀进入坏结局 | partial |
| boss-valefar | 华利弗/瓦列弗（译名待核） | Valefar | 巨兽之巢 | 后期 | 主线 Boss | Lv40/HP3000 线索；筹码、砸击、扫手、金币、吸金回血；Aegis Plate+Invert 天花板打法 | Gold Bullet；All Bets Are Off；Valefar Medal 线索 | partial |
| boss-gremory | 格莫瑞 | Gremory | 冰墓 | 终局前 | 能力 Boss | Lv44/HP6666 线索；月相阶段、地面手、符咒、镰刀、剪刀、旋转激光 | Dimension Shift；Gremory Medal/Moonscraper 线索 | partial |
| boss-dominique | 多米尼克 | Dominique | 冰墓 | 终局 | 连续 Boss | Lv42/HP4989 线索；鞭击、火柱、冰锥、肘击、激光、召唤龙；战后无缝 Bael | 无传统碎片掉落；推进 Bael | partial |
| boss-bael | 巴尔 | Bael | 冰墓 | 最终 | 最终 Boss | 三头旋转、火雨、绿色电波、猫头激光、熔岩平台；HP 结构来源冲突 | 真结局演出与通关存档 | conflict |
| boss-od | O.D. | O.D. / Orlok Dracule | 冰墓传送房左侧房间；平时在里弗人工意识图书馆 | 通关后 | 隐藏 Boss | 星星通关存档、99% 探索率、借《征服之卷》；P1 Standstill/火柱/冰刺，P2 烟雾/Gieremund | Standstill、#127 恶魔档案、图书馆多本书 | partial |
| boss-8bit-nightmare | 8bit 噩梦/8 位霸主（译名待核） | 8-bit Nightmare / Eight Bit Overlord | 终焉之间 8bit 肖像隐藏房/书架进入 | 通关后 | 隐藏 Boss/彩蛋 | 调查暗光环书架进入 8bit 世界；具体招式待核 | 8-bit Nightmare 道具，用于 32 位 BIT 武器 | draft |
| boss-revenant | Revenant（译名待核） | Revenant | 幽静花园桥侧 Boss 门；需战马钥匙 | 通关后 | 隐藏 Boss | 战马钥匙来自冰墓 Gusion Cannon 绿箱；招式待核 | Ruinous Rood 等掉落线索待核 | draft |
| boss-millionaires-bane | 百万富翁之祸（译名待核） | Millionaire’s Bane | 终焉之间传送房右侧底层 Boss 门；需百万富翁钥匙 | 通关后 | 隐藏 Boss | 百万富翁钥匙来自巨兽之巢 Invert 绿箱线索；招式待核 | Jackpot 等奖励线索待核 | draft |

> 上表只保留公开攻略中出现的关键名称线索，不代表译名已最终确认。正式采集时应从游戏内 Boss 名、Steam 成就、英文 Wiki 和中文攻略交叉核对。

## 三、重点 Boss 速查

### 0. 中期三连：Andrealphus → Valac → Glutton Train

#### Andrealphus（安德雷斐斯）

- **位置**：里弗人工意识左下 Boss 房，存档房左侧。
- **前置**：书架机关、OD 房间路线；建议携带 Welcome Company/远程碎片与回复药。
- **核心机制**：一阶段以快速踢击、冲刺踢、风车踢为主；半血后增加追踪弹和蓝色俯冲。
- **奖励**：Double Jump 二段跳；战后右上绿箱拿 Feather Crown。
- **状态**：partial；等级/HP/EXP 数值来自 GameFAQs 摘要，需实机复核。

#### Valac（华列克/瓦拉克）

- **位置**：双龙塔第二座塔外侧走道；二段跳返回并激活电梯/传送房后更顺。
- **前置**：Double Jump；建议 Riding Habit、Feather Crown、Welcome Company、True Arrow 等。
- **核心机制**：双头沿塔道移动，招式包括撕咬、舌头抽打、双头喷火和红眼合拢撞击。
- **奖励**：战后斜坡底部金箱取得 Silver Bromide；Inferno Breath 掉落线索待核。
- **后续**：银溴化物交给 Dominique 拍照，再到 OD 处换 Passplate。
- **状态**：partial；弱点与抗性来自 IGN 摘要，需游戏内图鉴复核。

#### Glutton Train（暴食火车）

- **位置**：邪恶之桥列车末端 Boss 房；登车后有约 5 分钟限时抵达。
- **前置**：Passplate；建议战前拿 Honebami，准备远程/高攻速碎片和药水。
- **核心机制**：子弹弹幕、地面火焰、机械爪横扫；低血量时斩月用锁链固定 Boss。
- **奖励**：Hammer Knuckle 碎片；无伤 Medal 与 Loco Motive 成就线索待核。
- **后续**：战后下车进入地下巫术实验室。
- **状态**：partial；GameFAQs 记录约 Lv.20、HP 2200、EXP 1978，需实机复核。

### 0.5 中期后半：Bathin → Bloodless → Deeseama

#### Bathin（巴钦/巴辛）

- **位置**：地下巫术实验室深层 Boss 房；列车战后进入实验室，经 Dominique 剧情和毒蛙房间到达。
- **前置**：Passplate、Hammer Knuckle、二段跳；建议 Welcome Company、远程碎片、回复药。
- **核心机制**：冲刺拳、绿色网格高速冲刺、近身掌拳、尾光束、定时炸弹、蜷缩尖刺。
- **奖励**：Reflector Ray；战后可拿 HP/MP Max Up、Skull Necklace、Silver Power Ring。
- **状态**：partial；GameFAQs 记录约 Lv.22、HP 2400、EXP 2181，需实机复核。

#### Bloodless（无血）

- **位置**：狄恩司赫特大教堂右上区域，需 Reflector Ray 经镜面/高处路线进入；房间内掀开窗帘触发。
- **前置**：击败 Bathin 并取得 Reflector Ray。
- **核心机制**：雨伞斩击、Scarlet Thrust 血波、Scarlet Cyclone 血涡、追踪伞；低血量会吸血回复并释放血雨/血柱。
- **奖励**：Blood Steal/Blood Steel；战后右侧绿箱拿 Red Umbrella。
- **后续**：回城堡入口血池使用 Blood Steal 抽干血池，开启禁忌地下水道。
- **状态**：partial；游侠目录章节名把无血放在水道页，但 IGN/Nintendo Life/GameFAQs 均指向大教堂。

#### Deeseama（迪塞玛/德塞玛）

- **位置**：禁忌地下水道 Deeseama 水洞右侧水域；可进出房间刷新。
- **类型**：精英怪/碎片来源，不是传统区域 Boss。
- **奖励**：Aqua Stream；GameFAQs 合集摘要记录约 10% 掉落率，IGN 仅说明需反复刷取，正式概率待核。
- **状态**：partial。

### 0.6 中后期：Alfred → Doppelganger

#### Alfred（阿尔弗雷德）

- **位置**：隐藏沙漠顶层电梯右侧圆形环形 Boss 房；需先穿过禁忌地下水道尖刺水路。
- **前置**：Aqua Stream、Reflector Ray；建议抗毒/抗诅咒装备、回复药和 Holy Water。
- **核心机制**：毒/火/冰瓶形成地面危险区，冰柱坠落，紫色诅咒追踪弹，减速时之球，瞬移拉开距离；二阶段减速领域和石化/冰雨线索增多。
- **奖励**：Boss 本体未列碎片掉落；战后返回电梯下一层，蓝色魔法阵消失后取得 Deep Sinker。
- **状态**：partial；等级/HP/抗性来自攻略摘要，需实机复核。

#### Doppelganger（分身）

- **位置**：秘密巫术实验室存档房左侧 Boss 房；需先取得 Deep Sinker，并从禁忌地下水道左下深水路线用 Reflector Ray 穿狭缝进入。
- **前置**：Deep Sinker、Reflector Ray；建议毒武器/毒碎片、回复药和绕后机动。
- **核心机制**：跳踢、斩击、突刺、冲刺斩、头盔粉碎、绯红风暴、火焰吐息、新月斩；半血后召唤 Hellgate Dragon 并追加地面能量波。
- **奖励**：Shadow Tracer（攻略摘要标注 100%）；无伤击败有 Doppelganger Medal 线索；战后可拿 Spiked Breastplate、Cutpurse’s Ring。
- **状态**：partial；中文正式名、碎片机制和数值需游戏内复核。

### 0.7 中后期：Orobas 与 Invert

#### Orobas（欧若博司）

- **位置**：地狱炎窟传送房右侧 Boss 房；从秘密巫术实验室战后出口经熔岩房间、存档房和书架到达。
- **前置**：Reflector Ray、回复药与抗火准备；战前不需要 Invert。
- **核心机制**：Orobas 会起跳旋转并落到天花板，使房间上下反转；招式包括紫色火焰弹、大跳扑、背部四条火焰流，半血后追加窄幅紫色光束。
- **打法**：优先打击属性输出，也可使用火/雷/光元素；贴近绕背，在火焰流间隙移动，天花板状态可二段跳贴近攻击。
- **奖励**：Invert 反转碎片（GameFAQs 碎片表标注 100%）；Rodeo Star 成就/奖杯线索待核。
- **后续**：战后用 Invert 回收地狱炎窟倒置宝箱，并返回双龙塔拿 Aegis Plate、经城堡入口进入东方实验室。
- **状态**：partial；等级、HP、抗性和成就名需游戏内复核。

### 1. 吉贝尔与红月（v1.1）

- **位置**：终焉之间 Boss 房；经终焉之间传送房/存档房路线到达。
- **前置**：真结局路线需先在东方实验室击败斩月二战并取得斩月刀；早期可由 Reflector Ray 路线进入，但无斩月刀时击杀会进入早期坏结局。
- **数值线索**：Lv25、HP 2800、EXP 2486（GameFAQs 摘要）；抗性为 Slash 0、Strike 20、Thrust 0、Fire 0、Ice 0、Lightning 50、Light 0、Dark -25、Poison 0、Curse 100、Petrify 100。
- **核心机制**：
  1. **Grabbing Leap**：下蹲带紫电后扑抓，命中后连续雷击并投掷玩家。
  2. **Dash & Slash**：短/长距离冲刺斩击。
  3. **Fire Balls / Riga Dohin**：连发小火球或在施法位置生成火焰球领域。
  4. **Teps Salrenda**：周围生成垂直雷击领域，硬直较长，适合远程输出。
  5. **Va Ischa**：依次发射四枚高度递增的冰锥。
  6. **Summon Hellhound**：全屏魔法阵后在中央召唤地狱犬。
  7. **Riga Ischa**：火焰球领域吸收冰锥形成大型暗火球，需高跳躲第一颗、下落躲第二颗。
- **红月判定**：战斗后期背景月亮变红；GameFAQs 摘要称约 10% HP，另有攻略摘要称约 500 HP，阈值需实机复核。红月出现后不要击杀吉贝尔，装备斩月刀跳跃斩月；若高度不足，可按攻略提示用 Invert 倒置接近。
- **结局分支**：
  - **Just A Flicker / The End**：未取得斩月刀时直接击杀吉贝尔，进入早期 Game Over 分支。
  - **Usurper**：取得斩月刀后仍击杀吉贝尔而不斩红月，进入坏结局/成就线索。
  - **Dethroned / 真结局路线**：斩红月后回幽静花园斩第二红月，进入巨兽之巢，再经冰墓击败 Gremory、Dominique、Bael。
- **后续**：[终焉之间区域页](../02-主线流程/17-终焉之间.md)；[FAQ 结局分支](../13-FAQ卡点/FAQ与卡点排查.md)。
- **状态**：partial；红月阈值、Invert 是否必需、无伤奖章条件待核。


### 1.6 华利弗 Valefar（v1.2）

- **位置**：巨兽之巢 Boss 房；存档房向左两个屏幕的大型房间，战前可先拿 2000G 红箱与 Valkyrie Tiara。
- **前置**：花园第二红月漩涡进入巨兽之巢；建议装备 Aegis Plate，并准备 Invert、Reflector Ray、回复药和远程/高攻速输出。
- **数值线索**：Lv40、HP 3000、EXP 4009（GameFAQs 摘要）；抗性摘要为 Slash 25、Strike 20、Thrust 25、Fire 25、Ice 25、Lightning 25、Light -25、Dark 0、Poison 0、Curse 50、Stone Immune。
- **核心机制**：
  1. **Casino Chips / Full Stack**：堆叠筹码后向中央砸合，可站在筹码堆或移动到另一侧躲避。
  2. **Clasped Smash**：双手合十砸向玩家位置；二阶段连续三次砸击。
  3. **Floor Sweep / Grab**：双手从底部两角合拢抓取并挤压；二阶段更快、挤压三次。
  4. **Coin Flick**：双手发射反弹金币，可跳跃、攻击击碎或用护盾碎片防御。
  5. **Plunder**：吸收玩家金币回复 HP；金币越少回复越少，余额为 0 时可跳过吸金阶段；击败后金币返还说法仍需实机复核。
- **推荐打法**：开战即 Invert 到天花板，装备 Aegis Plate 抵消黄色尖刺伤害，攻击头部；重点躲避砸击、扫手和金币，不要长时间停在筹码中央。
- **奖励**：Gold Bullet 碎片（GameFAQs 标注 100%）；All Bets Are Off 成就/奖杯线索、Valefar Medal 无伤奖章线索。
- **后续**：战后向左进入大房间拿 HP Max Up，继续向冰墓推进；详见 [巨兽之巢区域页](../02-主线流程/18-巨兽之巢.md)。
- **状态**：partial；阶段触发点、金币返还、补丁数值和无伤条件待核。

### 1.7 冰墓终局三连：Gremory → Dominique → Bael（v1.3）

#### Gremory（格莫瑞）

- **位置**：冰墓深层 Boss 房；经冰墓前段传送房、书架、Reflector Ray 狭缝和 Gremory 战前存档房到达。
- **前置**：建议装备斩月刀、Welcome Company、Invert、回复药和暗/诅咒抗性准备；Dimension Shift 是战后奖励，不是战前能力。
- **数值线索**：GameFAQs 摘要记录 Lv44、HP 6666、EXP 4444；弱点 Light -25，Poison 0；Slash/Strike/Thrust 40，Fire/Ice/Lightning 25，Dark 50，Curse/Stone 免疫。毒属性有效性在另一攻略摘要中存在冲突，需实机复核。
- **核心机制**：
  1. **新月/初始阶段**：地面手 Dimension Reach、追踪符咒 Shadow Ofuda、黄色月牙弹。
  2. **三日月阶段**：黄色 Sickle Blades 可破坏，红色 Sickle Blades 更大更快且不可破坏。
  3. **半月阶段**：Giant Scissors 巨型剪刀朝玩家当前位置突刺。
  4. **满月阶段**：Laser Blast 大型旋转激光，可用 Invert 到天花板并蹲滑穿过。
- **推荐打法**：近距离 Welcome Company 持续削血，斩月刀在安全窗口暴击；地面手和激光用 Invert 规避，红色镰刀不要硬砍。
- **奖励**：Dimension Shift（GameFAQs 摘要标注 100%）；Gremory Medal 无伤奖章与 Moonscraper 成就线索待核对。
- **页面**：[冰墓与终局](../02-主线流程/19-冰墓与终局.md)。
- **状态**：partial；月相 HP 阈值、毒属性、奖章和成就名待核。

#### Dominique（多米尼克）

- **位置**：Dimension Shift 通道后最终存档房左侧 Boss 门。
- **前置**：Gremory 战后取得 Dimension Shift；最终存档房补满 HP/MP、食物和装备耐久。
- **数值线索**：GameFAQs 摘要记录 Lv42、HP 4989、EXP 4212；弱点 Dark -25、Poison 0；Fire/Ice/Lightning 50、Light 75、Curse 80、Stone 免疫。Classic II 合集页面出现另一组低等级数值，疑似模式/DLC 差异，不并入本体定稿。
- **核心机制**：长发鞭击、地面火焰圈、冰柱坠落、紫色肘击冲刺、双面激光、召唤龙；低血量阶段招式衔接更快。
- **推荐打法**：快速武器绕背输出，不贪刀；火焰圈和冰柱提前离开，双面激光到角落蹲下，肘击用侧向闪避。
- **关键流程**：击败 Dominique 后立即进入 Bael，没有存档、商店或补给窗口；失败通常从 Dominique 重新开始。
- **奖励**：无传统碎片掉落；推进 Bael 与真结局。
- **状态**：partial；二阶段 HP 阈值和正式中文招式名待核。

#### Bael（巴尔）

- **位置**：Dominique 战后无缝进入的最终 Boss 房。
- **核心机制**：红色人头吐火雨/火球，绿色蜥蜴/蛙头释放绿色电波、气泡或尖舌，猫头发射激光/能量环；三头旋转，Dominique 会在不同头上出现并强化该头攻击。后期熔岩上涨，需跳上紫色/粉色移动平台，猫头大口光束可用二段跳、高位平台或 Invert 规避。
- **伤害规则冲突**：GameWith 称三头共享一条 HP 槽，可攻击最近的头；游侠称应攻击 Dominique 所在头，其他头被打倒后会复活。Gamer Walkthroughs 称三头各约 8000 HP，游侠则提示 Bael HP 会动态变化、固定数值参考价值有限。正式页面保留冲突，不合并为官方机制。
- **推荐打法**：中距离或空中范围武器，沿旋转方向移动；优先判断 Dominique 所在头和施法方向，利用平台、二段跳与 Invert 规避熔岩和激光。
- **奖励**：无传统碎片掉落；击败后进入真结局演出并生成通关存档。
- **状态**：conflict；固定 HP、共享血条、单体有效目标和阶段阈值需实机/图鉴复核。


### 2. 斩月二战与斩月刀

- **位置**：东方实验室存档房左侧 Boss 房；需先取得 Invert、Aegis Plate，并经城堡入口铁处女/尖刺走廊进入。
- **数值线索**：Lv45、HP 5963、EXP 4516（GameFAQs 与游侠摘要一致，仍需游戏内图鉴复核）。
- **阶段机制**：
  1. **普通阶段**：斩击、冲刺、火柱、钩索等；钩索可能把玩家拉下。
  2. **火阶段（约 75% HP 以下）**：剑附火，火焰手里剑与 Split 火焰扩散更危险。
  3. **雷阶段（约 50% HP 以下）**：剑附雷，Split 产生更大范围雷击柱。
  4. **冰阶段（约 25% HP 以下）**：剑附冰，Split 产生地面冰纹，手里剑爆炸后释放冰弹。
- **打法要点**：开局 Invert 到天花板，用毒武器维持中毒，只在安全窗口补毒和攻击；优先闪避钩索、火柱、雷击与冰爆，可带治疗碎片、防御装备和回复药。
- **奖励**：击败后走近斩月对话取得 **斩月刀 Zangetsuto**；另有 His Blade 成就/奖杯线索。
- **关联**：终焉之间红月、幽静花园红月传送门、真结局路线。
- **页面**：[东方实验室](../02-主线流程/16-东方实验室.md)。
- **状态**：partial。

### 2.5 木匠大师 Master Carpenter（可选隐藏 Boss）

- **位置**：东方实验室传送房正上方房间左侧门。
- **前置**：Carpenter's Key；GameFAQs 摘要称钥匙可在狄恩斯赫特大教堂 Bloodless 战前存档房用 Invert 到天花板、西北绿箱取得，具体房间待核。
- **奖励/招式**：隐藏 Boss 素材/战利品线索；不与早期 Craftwork 水晶巨手 Boss 混淆。
- **状态**：draft；已补 SRC-082 线索。

### 3. O.D. 隐藏 Boss（v1.4 已扩写）

- **触发线索**：击败 Bael 并保存星星通关存档；主流攻略要求地图探索率 99% 以上；回里弗人工意识图书馆找 O.D. 借《征服之卷》，传送冰墓后进入传送房左侧房间。
- **战斗线索**：P1 注意 Standstill 冰碎片、Flame Towers 火柱和火球墙；P2 烟雾化后以 Gieremund 形态高速抓取。推荐定向护盾、快速/远程武器、回复药和食物。
- **奖励线索**：Standstill/静止水晶碎片、#127 恶魔档案；战后返回图书馆可借阅多本书，SuperSoluce 称 21 本，中文攻略多写“所有书籍”，数量待核。
- **冲突与待核**：99% 门槛存在玩家报告 98%/99.8% 可触发的差异；OD 等级、HP、抗性、阶段阈值和掉落率需实机或完整英文攻略复核。
- **详细页面**：[通关后与 OD](../02-主线流程/20-通关后与OD.md)。
- **状态**：partial。

### 4. 无血位置与水道入口

- **多源收敛**：IGN、Nintendo Life Part 7、GameFAQs Bosses 页均指向狄恩司赫特大教堂右上区域，需 Reflector Ray 到达；击败后获得 Blood Steal。
- **游侠目录差异**：游侠第 20 页目录标题写作“禁忌地下水道 Boss 战-无血”，但正文描述的是大教堂无血战后回入口血池抽干血液，再进入水道。
- **入库处理**：`bosses.json` 已将 `boss-bloodless.region` 收敛为大教堂，同时在 notes 保留游侠章节命名差异；禁忌地下水道的传统 Boss 位不放置无血，Deeseama 按精英怪/碎片来源处理。

## 四、Boss 详情页统一结构

每个 Boss 独立页面建议使用以下结构：

```markdown
# 【Boss 中文名】

> 英文名 / 别名 / 所在区域 / 阶段 / 类型 / 核验状态

## 基本信息
- 位置：
- 触发条件：
- 推荐等级：
- 前置能力：
- 推荐装备/碎片：
- 掉落/奖励：

## 战前准备
- 武器：
- 防具：
- 碎片：
- 消耗品：
- 料理：
- 注意事项：

## 招式与阶段
### 第一阶段
1. 招式名称：
   - 前摇：
   - 应对：
   - 安全输出窗口：
2. ...

### 第二阶段
- 变化：
- 新增招式：
- 应对：

## 打法要点
- 核心思路：
- 弱点/属性：
- 容易翻车点：
- 可利用地形/能力：

## 掉落与后续影响
- 碎片/武器/道具：
- 解锁路线：
- 关联支线/成就：

## 资料来源
- 来源 URL / 访问日期 / 核验状态
```

模板文件：`Boss详情模板.md`

## 五、Boss 战通用准备清单

- [ ] 确认 Boss 所在区域与触发条件。
- [ ] 检查推荐等级、武器、防具和饰品。
- [ ] 装备适合的攻击、防御、移动和恢复碎片。
- [ ] 准备足够药水、料理和恢复道具。
- [ ] 确认是否需要特定探索能力进入或躲避机制。
- [ ] 记录 Boss 招式前摇、阶段变化和安全输出窗口。
- [ ] 击败后检查掉落、剧情道具、传送点和后续路线。
- [ ] 若失败，先升级装备/碎片/料理，再研究机制，不必硬打。

## 六、隐藏 Boss 与特殊战

| Boss | 触发条件线索 | 位置线索 | 奖励线索 | 关联成就 | 状态 |
|---|---|---|---|---|---|
| O.D. | 通关后、99% 探索率、借《征服之卷》 | 里弗图书馆借书；冰墓传送房左侧房间开战 | Standstill、#127 恶魔档案、图书馆多本书 | 待核验 | partial |
| 火车隐藏恶魔 Kunekune | 列车座椅望窗外约 70–100 秒；方向不同时间可能变化 | 邪恶之桥列车乘客车厢 | #044 档案、Resist Curses 类碎片线索 | 待核验 | partial |
| 8bit Nightmare | 终焉之间暗光环书架进入 8bit 世界 | 终焉之间 8bit 肖像隐藏房 | 8-bit Nightmare 道具，用于 32 位 BIT 武器 | 待核验 | draft |
| Revenant | 战马钥匙开启幽静花园桥侧 Boss 门 | 幽静花园马车/桥区域 | Ruinous Rood 等掉落线索 | 待核验 | draft |
| Millionaire’s Bane | 百万富翁钥匙开启终焉之间右侧 Boss 门 | 终焉之间传送房右侧底层 | Jackpot 等奖励线索 | 待核验 | draft |
| 忍者赛跑 | 巨兽之巢赛道挑战 | 巨兽之巢 | Accelerator Shard | 待核验 | partial |
| 其他隐藏 Boss | 待从游戏内/Wiki 采集 | 待填 | 待填 | 待填 | draft |

## 七、资料来源

- 游侠网完整图文攻略目录：<https://gl.ali213.net/html/2019-6/342847.html>
- 游侠网 OD 隐藏 Boss 页：<https://gl.ali213.net/html/2019-6/342847_36.html>
- 游民星空隐藏房间/秘密关卡页：<https://wap.gamersky.com/gl/Content-1195298_30.html>
- Ludo.guide 完整指南：<https://origin.ludo.guide/guide/bloodstained-ritual-of-the-night>
- Nintendo Life Part 4：里弗人工意识/Andrealphus：<https://www.nintendolife.com/guides/bloodstained-walkthrough-part-4-livre-ex-machina-and-forbidden-underground-waterway>
- Nintendo Life Part 5：双龙塔/Valac/Passplate：<https://www.nintendolife.com/guides/bloodstained-walkthrough-part-5-tower-of-twin-dragons-boss-fight-valac>
- Nintendo Life Part 6：邪恶之桥/暴食火车：<https://www.nintendolife.com/guides/bloodstained-walkthrough-part-6-bridge-of-evil-and-underground-sorcery-lab>
- GameFAQs：Bathin and the Reflector Rays：<https://gamefaqs.gamespot.com/iphone/304332-bloodstained-ritual-of-the-night/faqs/77450/bathin-and-the-reflector-rays>
- IGN Wiki：Boss Bathin / Boss Bloodless：<https://www.ign.com/wikis/bloodstained-ritual-of-the-night/Boss%3A_Bathin>
- Nintendo Life Part 7：大教堂无血战：<https://www.nintendolife.com/guides/bloodstained-walkthrough-part-7-dian-cecht-cathedrals-bloodless-boss-fight>
- Nintendo Life Part 9：禁忌地下水道/Deeseama/Alfred：<https://www.nintendolife.com/guides/bloodstained-walkthrough-part-9-hidden-deserts-alfred-boss-fight>
- IGN Wiki：Boss Alfred：<https://www.ign.com/wikis/bloodstained-ritual-of-the-night/Boss:_Alfred>
- GameFAQs：Double Dealings / Doppelganger：<https://gamefaqs.gamespot.com/vita/165481-bloodstained-ritual-of-the-night/faqs/77450/double-dealings>
- Nintendo Life Part 10：Secret Sorcery Lab/Doppelganger：<https://www.nintendolife.com/guides/bloodstained-walkthrough-part-10-secret-sorcery-lab-inferno-cave-and-the-invert-shard>
- GameFAQs Disco Inferno（Orobas/Invert）：<https://gamefaqs.gamespot.com/ps4/158368-bloodstained-ritual-of-the-night/faqs/77450/disco-inferno>
- GameFAQs Inferno Cave 物品与返回路线：<https://gamefaqs.gamespot.com/iphone/304332-bloodstained-ritual-of-the-night/faqs/77450/secret-lab-inferno-oriental-lab-den-tomb>
- GameFAQs PS4：Demon of the Orient：<https://gamefaqs.gamespot.com/ps4/158368-bloodstained-ritual-of-the-night/faqs/77450/demon-of-the-orient>
- GameFAQs PC：Oriental Sorcery Lab：<https://gamefaqs.gamespot.com/wii-u/165409-bloodstained-ritual-of-the-night/faqs/77487/oriental-sorcery-lab>
- Nintendo Life Part 11：Zangetsu And Gabel：<https://www.nintendolife.com/guides/bloodstained-walkthrough-part-11-zangetsu-and-gabel-boss-fights-good-ending>
- IGN Wiki：Endings：<https://www.ign.com/wikis/bloodstained-ritual-of-the-night/Endings>
- GameFAQs：Hall of Termination：<https://gamefaqs.gamespot.com/switch/206895-bloodstained-ritual-of-the-night/faqs/77586/hall-of-termination>
- GameFAQs Iga's Back Pack：Hall of Termination：<https://gamefaqs.gamespot.com/switch/267049-bloodstained-ritual-of-the-night-igas-back-pack/faqs/77487/hall-of-termination>
- GameWith：Endings Guide：<https://gamewith.net/bloodstained-ritual-of-the-night/article/show/9778>
- 游侠网：斩月第二次打法技巧：<https://gl.ali213.net/html/2019-6/344943.html>
- IGN Wiki：禁忌地下水道：<https://www.ign.com/wikis/bloodstained-ritual-of-the-night/Forbidden_Underground_Waterway_(With_Blood_Steal)>
- IGN Wiki：Andrealphus / Valac / Bridge of Evil 搜索摘要：<https://www.ign.com/wikis/bloodstained-ritual-of-the-night/Bridge_of_Evil>
- GameFAQs Draken70：Towers II / Bridge / Crazy Train：<https://gamefaqs.gamespot.com/android/304333-bloodstained-ritual-of-the-night/faqs/77487/towers-of-the-twin-dragons-ii>
- 日文 Seesaa Wiki 流程页：<https://seesaawiki.jp/blst-roTN/d/%B9%B6%CE%AC%A5%C1%A5%E3%A1%BC%A5%C8>
- GameFAQs：Den of Behemoths（Classic II / Mac）：<https://gamefaqs.gamespot.com/switch/468647-bloodstained-ritual-of-the-night-classic-ii-dominiques/faqs/77487/den-of-behemoths>
- Nintendo Life Part 12：Den of Behemoths / Valefar：<https://www.nintendolife.com/guides/bloodstained-walkthrough-part-12-den-of-behemoths-valefar-boss-fight>
- Nintendo Life Part 13：Gremory / Dominique / Bael：<https://www.nintendolife.com/guides/bloodstained-walkthrough-part-13-gremory-dominique-and-bael-boss-fights>
- GameFAQs Iga’s Back Pack：Glacial Tomb：<https://gamefaqs.gamespot.com/switch/267049-bloodstained-ritual-of-the-night-igas-back-pack/faqs/77586/glacial-tomb>
- GameFAQs PS4：Bosses 117-127：<https://gamefaqs.gamespot.com/ps4/158368-bloodstained-ritual-of-the-night/faqs/77450/bosses-117-127>
- GameWith：Dominique vs. Bael：<https://gamewith.net/bloodstained-ritual-of-the-night/article/show/9748>
- 游侠网第 35 页：冰墓 Boss 战-巴尔：<https://gl.ali213.net/html/2019-6/342847_35.html>
- Gamer Walkthroughs：Glacial Tomb / Final Bosses：<https://gamerwalkthroughs.com/bloodstained-ritual-of-the-night/>
- 游侠网：隐藏 BOSS 图书管理员 OD：<https://gl.ali213.net/html/2019-6/342855_57.html>
- SuperSoluce：Orlok Dracule (Démon 127)：<https://www.supersoluce.com/soluce/bloodstained-ritual-night/orlok-dracule-demon-127>
- Gamers Heroes：Tome of Conquest and OD：<https://www.gamersheroes.com/game-guides/how-to-get-tome-of-conquest-and-fight-od-in-bloodstained/>
- GameFAQs：Secret Bosses：<https://gamefaqs.gamespot.com/mac/255046-bloodstained-ritual-of-the-night/faqs/77450/secret-bosses>
- StrategyWiki：Bridge of Evil / Kunekune：<https://strategywiki.org/wiki/Bloodstained:_Ritual_of_the_Night/Bridge_of_Evil>
- GameRevolution：Demon 44 Kunekune：<https://www.gamerevolution.com/guides/556933-bloodstained-ritual-of-the-night-demon-44-kunekune>
- 游侠网：8 位关卡和 BIT 武器：<https://3g.ali213.net/gl/html/342855_59.html>
- Neoseeker：Extra modes：<https://www.neoseeker.com/bloodstained-ritual-of-the-night/walkthrough/Extra_modes>

> 采集时应区分“主线 Boss”“隐藏 Boss”“精英敌人”和“剧情战”，避免把普通怪物或可重复遭遇敌人误标为 Boss。

> （注：部分内容由豆包 AI 生成）