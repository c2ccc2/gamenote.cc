# DQB2 武器与服装配方数量核对

本文件记录资料之间曾出现不同数量的配方。网站页面只展示采用的配方；这里保留核对依据，供后续取得游戏内配方截图或解出配方表时复核。当前四项均未直接从本地游戏文件读出数量。

| 条目 | 网站采用的数量 | 有分歧的记载 | 核对结论 |
| --- | --- | --- | --- |
| 羽毛球拍（Pretty Paddle） | 木材 ×10 | 个别资料将追加内容和配方混淆 | [Neoseeker 配方表](https://www.neoseeker.com/dragon-quest-builders-2/errata/recipes)明确记为木材 ×10，并列出免费 Knickknack Pack。保留 ×10。 |
| 屠龙剑（Dragonsbane） | 铁锭 ×4、金锭 ×2、龙鳞 ×1 | 部分汇总表记金锭 ×1 | [GameFAQs 配方表](https://gamefaqs.gamespot.com/switch/215336-dragon-quest-builders-2/faqs/77597/recipes)、[Neoseeker 配方表](https://www.neoseeker.com/dragon-quest-builders-2/errata/recipes)和[独立条目](https://www.dragonquest-wiki.com/Dragonsbane_%28Weapon%29)都记金锭 ×2。保留 ×2。 |
| 巨人棒（Gigantes's Club） | 魔法结晶 ×3、木材 ×10 | [Dragon Quest Wiki 装备表](https://dragon-quest.org/wiki/List_of_battle_equipment_in_Dragon_Quest_Builders_2)记木材 ×3 | [日文单件配方页](https://gamepedia.jp/dqb2/items/1952)、[GameWith 单件页](https://gamewith.jp/builders2/article/show/136127)和[GameFAQs 配方表](https://gamefaqs.gamespot.com/switch/215336-dragon-quest-builders-2/faqs/77597/recipes)均记木材 ×10。多份独立记录支持网站现值，保留 ×10。 |
| 修女服（Nun's Habit） | 棉花 ×3、银锭 ×2 | [GameFAQs 配方表](https://gamefaqs.gamespot.com/switch/215336-dragon-quest-builders-2/faqs/77597/recipes)记银锭 ×1 | [日文单件配方页](https://cour89.com/dqb2/items/armors/23.php)和[Dragon Quest Wiki 装备表](https://dragon-quest.org/wiki/List_of_battle_equipment_in_Dragon_Quest_Builders_2)均记银锭 ×2。保留 ×2。 |

本地安装目录含 `LINKDATA.BIN` 和 `LINKDATA.IDX`；现有解包检查只定位到物品名称资源（英文条目 91），未定位到可解读的配方数量表。因此以上是资料交叉核对结果，不是游戏文件验证。若日后取得同一游戏版本内的制作界面或解出的配方数据，应以其为最终依据，并同步修改 `dragon-quest-builders-2-building.cjs` 中的 `equipment` 数组和本表。
