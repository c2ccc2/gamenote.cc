const fs = require('node:fs');
const path = require('node:path');
const slug = 'salt-and-sanctuary';
const official = 'https://ska-studios.com/games/salt-and-sanctuary/';
const cover = '/assets/catalog/salt-and-sanctuary.jpg';
// Cache-bust the map assets whenever their content changes.
const ssmapVersion = ['assets/ssmap/ssmap.js', 'assets/ssmap/ssmap.css', 'assets/ssmap/markers.js']
  .map(file => {
    const target = path.join(__dirname, '..', file);
    return fs.existsSync(target) ? fs.statSync(target).mtimeMs.toString(36) : '0';
  })
  .join('');

const pages = [
  ['','盐与避难所攻略','Salt and Sanctuary guide',
    [['开荒顺序','从颤抖海岸建立第一个避难所，穿过溃烂宴厅，击败沉醉骑士后再进入微笑村一带。打首领前先找最近的避难所，见到能从另一侧打开的门或梯子就顺路解锁。遇到现阶段无法通过的平台，记下位置等取得对应能力再回来。'],['第一次玩先查什么','开荒路线包含沉醉骑士与微笑女王的实战建议。避难所与配装页说明如何选服务、花盐和规划技能树。']],
    [['Early priorities','Start near the Village of Smiles and get comfortable with stamina, dodging and recovering salt before pushing toward the Watching Woods. Find the nearest sanctuary and open shortcuts before attempting bosses. Mark inaccessible platforms for later.']]],
  ['walkthrough','开荒路线与首领','Early route and bosses',
    [['海滩到第一座避难所','登岸后沿路寻找空避难所，使用初始信仰的圣物建立据点。补齐回复道具，再往 溃烂宴厅所在的建筑群推进。看到新平台先观察落点，避免带着盐盲跳。'],['沉醉骑士','先在中距离等挥击落空，闪过后回打一两下，留足耐力退开。对方跳起时先离开落点，落地后再靠近。掉盐后先稳住走位，别为了抢回盐连续翻滚。'],['微笑村与微笑女王','进村先找休息点。女王连续出刀时拉开，等整组攻击收尾再靠近打一两下。她离开地面时先移动，看到落点再闪避。微笑女王属于可选战。想先推进主线，可经强盗隘口向守望森林探索。']],
    [['Beach to first sanctuary','Claim an empty sanctuary with your creed’s symbol. Refill healing before exploring the Festering Banquet. Check the landing before jumping into an unfamiliar drop.'],['The Sodden Knight','Bait a swing at mid-range, dodge, then punish with one or two hits. Save stamina to disengage and move away from his landing when he jumps.'],['Village of Smiles and Queen of Smiles','Find a resting point first. Let her full chain finish before punishing. When she leaves the ground, move first and dodge once you can judge her landing.']]],
  ['systems','避难所与配装','Sanctuaries and builds',
    [['避难所服务','空避难所可以献上信仰圣物建立据点。想在新区域补给，优先考虑商人和铁匠；要方便回访，再布置向导。准备改变信仰前，先确认常用的补给据点属于哪个信仰。'],['技能树与主武器','先定主武器，检查武器类别和技能阶级要求，再用升级获得的黑珍珠朝对应路线点。还在试手感时，优先强化一把稳定使用的武器，避免把前期资源分给多个流派。'],['带盐探索','带大量盐时，先回避难所升级或开捷径。死亡后沿熟悉路线找回盐，取回前避免再死。']],
    [['Sanctuary services','Claim an empty sanctuary with your creed’s symbol. A merchant and blacksmith support local resupply and upgrades. A guide helps with revisits and travel. Check the creed of your usual sanctuaries before switching allegiance.'],['Skill tree and weapons','Choose a primary weapon, check its class requirements and spend Black Pearls along the relevant branch. Upgrade one reliable weapon while experimenting with other movesets.'],['Exploring with salt','Spend a large reserve of salt or open a shortcut before exploring. After death, use a familiar route to recover it before dying again.']]],
  ['midgame','守望森林至遗忘穹顶','Watching Woods to the Dome',
    [['守望森林 → 沉没要塞','从森林高处找石根信仰的避难所，补给后可打疯狂炼金师拿苔藓钥匙。通往要塞的低处路线会碰到克拉肯独眼巨人。进要塞先向右上找避难所，再向左上打假小丑。战后经过小祭坛，上去找真正的小丑，交谈取得重力反转烙印。看到黑色方尖碑再用它改变上下方向。'],['风暴城堡 → 红笼大厅','回强盗隘口，向上进城堡。先开左上避难所，从右上去打克拉肯飞龙。遇到喷火先脱离正面，落地后再上前。战后拿钥匙，再往下找失意小偷拿蹬墙烙印。回城堡中段，用蹬墙越过护卫身后的地形并开门，向下进红笼大厅。'],['红笼大厅的两条路','大厅先向下找避难所。向右可去遗忘穹顶，往下打人树则可接海格洞窟的长路线。打人树需要踩侧面平台处理吊着的人形目标，跳之前看平台是否正在喷火。第一次通关如果先走穹顶，可以把洞窟一线留到回访。'],['遗忘穹顶 → 硬光烙印','先补给，再击败不可触碰的审判官。继续往上打开升降梯，回头补给后再挑战第三羔羊。战后向左找贤者卢娜取得硬光烙印。回到蓝色光块附近点亮火把，确认平台显形再跳。']],
    [['Watching Woods → Sunken Keep','Find the upper sanctuary. The Mad Alchemist drops the Mossy Key, and the lower route meets the Kraekan Cyclops. In the Keep, find the sanctuary, fight the False Jester, then speak to the real jester beyond the shrine for the Vertigo Brand.'],['Castle of Storms','Return to Bandit’s Pass and climb to the castle. Claim the upper-left sanctuary before fighting the Kraekan Wyrm. Move out of the fire line, then punish its landing. After the fight, descend to the thief for Shadowflip and open the gate behind the armor guardian.'],['Red Hall → Dome','Rest in the Red Hall, then go right to the Dome or down toward the Tree of Men and Hager’s Cavern. In the Dome, defeat the Inquisitor, activate the lift, and defeat the Third Lamb. Speak to Luna Sage on the left and light a torch to use the Hardlight platforms.']]],
  ['endgame','尘埃金字塔至最终决战','Ziggurat to the final boss',
    [['尘埃金字塔上层','先找本区避难所。点火把踩硬光平台，进入竖井用蹬墙向上。看到升起的墙先找机关，再借重力反转继续爬升。击败干枯之王后继续往上找黑沙术士，拿到空中冲刺烙印。下去回避难所前，先在安全平台练习跳起后冲刺。'],['金字塔下层 → 废弃神殿 → 暹罗湖','从金字塔下层借方尖碑通过阶梯房，拨机关开捷径后挑战无血王子。进入神殿先开避难所和回红笼大厅的近路，再往下处理受觊觎者。竞技场里先躲持武器的敌人，把输出集中在武器本体。神殿下部往左到暹罗湖，右边先休息，再向左挑战湖之女巫。女巫施法时先跑出弹道密集处，等一整轮结束再接近。'],['炼盐工坊 → 死神墓穴','循管道到工坊避难所。先走向上的管道，在上方右侧开捷径，再用蹬墙进下一根管道下行。双首领战尽量让两者保持在同侧，避免同时承受远程与近战夹击。进墓穴后先找左侧避难所，再走右下路线挑战克拉肯龙。想体验两个结局的玩家，进终战前先确认稻草人对话是否已补齐。'],['寂静宫殿与结局','先从右侧上行找小祭坛，再下行往右进无名之神的场地。进入场地有坠落伤害，先拉开距离再找空档回血。打赢后向右进入结局房，想离岛就走井的路线，想选统治结局就与稻草人交互。选之前先检查本周目的收集和支线。']],
    [['Upper Ziggurat','Rest at the sanctuary. Use torch-lit blocks, wall jumps and gravity inversion to climb. After the Dried King, speak to the sorcerer above the arena for the Dart Brand. Practice the air dash over safe ground.'],['Lower Ziggurat → Siam Lake','Use the gravity obelisk in the stair chamber, open the shortcut and fight the Bloodless Prince. In the Ruined Temple, open the route back to the Red Hall before fighting the Coveted. At Siam Lake, claim the sanctuary on the right before fighting the Witch to the left. Wait out a full spell pattern before moving in.'],['Alkymancery → Still Palace','Use the factory pipes to reach the sanctuary and open the upper shortcut before fighting the Architect and the Unskinned. In the Crypt, rest before descending to the dragon. In the Still Palace, find the shrine above and right before facing the Nameless God. Complete any remaining errands before making the ending choice.']]],
  ['brands','烙印与回访','Brands and revisits',
    [['重力反转与蹬墙','假小丑之后找真正的小丑取得重力反转。它作用于特定方尖碑。飞龙之后找失意小偷取得蹬墙，先用它打开风暴城堡往红笼大厅的下行门。回访时优先查以前看得到出口却爬不上的竖井。'],['硬光与空中冲刺','第三羔羊战后找贤者卢娜。硬光烙印要配合点亮的火把才会让蓝色平台显形。干枯之王战后继续向上找黑沙术士拿空中冲刺。两种能力都有后，再去查风暴城堡与穹顶之间通往浮空城的支路。'],['可选区域与顺序','浮空城与深林可以留到空中冲刺后再去。在废弃神殿底部先和无主骑士交谈，再决定是否深入深林挑战残忍者。想追他的任务时，不要先杀掉深林首领。']],
    [['Vertigo and Shadowflip','Speak to the real jester for Vertigo and the thief after the castle wyrm for Shadowflip. Vertigo works at marked obelisks. Use Shadowflip first to open the way from the castle to the Red Hall.'],['Hardlight and Dart','Luna Sage grants Hardlight after the Third Lamb. Use a lit torch to reveal blue platforms. The sorcerer above the Dried King grants Dart. With both, revisit the route between the castle and Dome for Mal’s Floating Castle. Talk to the Masterless Knight at the bottom of the Ruined Temple before fighting the Pitchwoods boss if following his quest.']]],
  ['creeds','教派','Creeds',
    [['如何选教派、换教与提升虔诚','开局在颤抖海岸与老人交谈，可选三神、德瓦拉之光或铁之民。其余教派找到对应避难所后向祭坛宣誓。入会后给避难所献上石制领袖，再交指定战利品提升虔诚度，逐级选择可在休息时补充的教派奖励。换教前先想好常用的补给和传送点，离开教派会失去原教派虔诚等级。'],
    ['三神','开局可直接选择，后续也可在三神所属的避难所宣誓。提升虔诚度后，可选火焰或雷电武器附魔道具，使用后短时间附加对应属性伤害。'],
    ['德瓦拉之光','开局可选，也可到强盗隘口的所属避难所入会。教派补给偏向回复和防护，能获得祝福书页作为神圣附魔道具，适合祈祷与稳健开荒。'],
    ['铁之民','开局可选，后续可在沼泽外要塞的所属避难所宣誓。这个教派以金属武器和装备为主，想走近战、挑选武器和防具时可以优先考虑。'],
    ['石根','到守望森林上层的石根避难所宣誓。特色是毒系附魔和毒相关补给，适合能持续命中、快速叠毒的武器。面对抗毒敌人时备一套普通输出方案。'],
    ['辉煌家族','从红笼大厅的隐藏墙进入克兰隘口，找到教派避难所后宣誓。核心奖励是黄金酒，能提升物理输出、防御表现和金币收益。靠近战推进或想刷金币时值得优先考虑。'],
    ['火与天守护者','从废弃神殿底部向右进漆黑森林，用点燃火把后出现的硬光平台抵达避难所，带上空中冲刺更容易走完平台段。适合元素施法流，进阶奖励包括回复专注的道具和强化元素伤害的空晶石。'],
    ['背叛教团','先在一个敌对教派避难所休息，再使用染污书页亵渎，并故意败给守卫，取得血腥文书。从暹罗湖避难所向右下抵达最黑暗的地窖，用文书进入并宣誓。提升虔诚需要清剿避难所取得的抹除心脏。特色是奥术补给和能削弱敌人抗性的亵渎药瓶。建议选不常用的避难所做入会试验，避免丢掉常用服务。']],
    [['Joining and devotion','Choose one of the three starting creeds on the Shivering Shore. To join a later creed, take its oath at its sanctuary. Offer a Stone Leader and turn in requested drops to raise devotion and choose replenishing rewards. Check your usual supply stops before changing allegiance.'],
    ['The Three','Starting creed. Join at the shore or at one of its sanctuaries. Raise your devotion to choose a fire or lightning weapon buff. Using it temporarily adds the corresponding damage type to your weapon.'],
    ['Devara’s Light','Starting creed, also found at Bandit’s Pass. Its healing and protective supplies and Blessed Pages suit cautious play and prayer builds.'],
    ['The Iron Ones','Starting creed, also found at Fort Beyond the Mire. A weapon- and armor-oriented option for physical builds.'],
    ['The Stone Roots','Take the oath at the upper Watching Woods sanctuary. Poison supplies and weapon buffs suit fast attacks that build up poison.'],
    ['The House of Splendor','Find the hidden passage from the Red Hall of Cages to Cran’s Pass and take the oath there. Goldenwine boosts physical combat and gold gains.'],
    ['Keepers of Fire and Sky','Reach the Pitchwoods sanctuary via torch-lit Hardlight platforms. Dart helps with the jumps. Focus supplies and the Sky Crystal are useful for elemental casters.'],
    ['Order of the Betrayer','Rest at a rival sanctuary, defile it with a Stained Page, then lose to obtain the Bloody Writ. Present it in the Blackest Vault below Siam Lake. Expunged Hearts raise devotion. The creed offers arcane supplies and Flasks of Defilement, which weaken enemy defenses.']]],
  ['equipment','武器、防具与战斗机制','Weapons, armor and combat',
    [['武器与技能要求','先看武器详情里的类别、阶级与属性补正，再决定技能树走向。黑珍珠优先用来满足常用武器的要求，之后才投入适合它的属性。对比攻击力前，先用同一组敌人试攻击距离、出招时间和耐力消耗。'],['防具、耐久属性与负重','装备负重是当前装备重量占上限的比例，耐久属性提高负重上限。低于 25% 时翻滚较快，25% 到不足 50% 是中等档，50% 到不足 75% 更慢，75% 起翻滚明显笨重。卡首领时先试着脱掉一件重甲，降到 50% 以下，再用同一招比较躲避和反击的时间。跳平台前也可以换轻装。'],['道具、装备与物品怎么分','回复药留给安全空档，给武器临时附魔的道具可在开战前使用。附魔按面对的敌人选，装备则按长期用途选。钥匙和烙印这类推进物品按主线路线查，教派可以补充哪些消耗品则去教派页查。'],['耐力与翻滚','攻击和翻滚都消耗耐力。打一两下之后确认还有余量再决定追击。遇到连续攻击可以先走位退出范围，留一次翻滚处理最后一击。冲到敌人身边后耐力已经见底时，先拉开等回复。']],
    [['Weapons and skills','Check weapon class, rank and scaling before spending Black Pearls. Test reach, attack commitment and stamina cost before choosing which weapon to upgrade.'],['Armor and equip load','Endurance increases your load allowance. Rolls are fastest below 25%, moderate below 50%, slower below 75%, and especially heavy at 75% or higher. If a boss is catching your recovery, try removing a heavy piece and compare under 50%.'],['Items and stamina','Use weapon buffs before combat and heal during a safe opening. Save enough stamina to evade after attacking. Check the walkthrough for keys and brands and the Creeds page for replenishing supplies.']]],
  ...[
    [
      "bosses/the-sodden-knight",
      "沉醉骑士",
      "The Sodden Knight",
      [
        [
          "推荐武器伤害类型",
          "钝击。优先试锤、钉头锤等以钝击为主的武器。"
        ],
        [
          "推荐附魔属性",
          "火焰。开打前可给武器附火。"
        ],
        [
          "打法",
          "等挥击落空后打一次到两次。跳砸先避开落点，站稳后再回击。"
        ]
      ],
      [
        [
          "Recommended weapon damage",
          "Strike, such as hammers and maces."
        ],
        [
          "Recommended elements",
          "Fire. Apply a fire buff before the fight."
        ],
        [
          "Strategy",
          "Punish a missed swing with one or two hits. Move clear of the jumping slam before countering."
        ]
      ]
    ],
    [
      "bosses/the-queen-of-smiles",
      "微笑女王",
      "The Queen of Smiles",
      [
        [
          "推荐武器伤害类型",
          "斩击。优先试出手快的剑或其他以斩击为主的武器。"
        ],
        [
          "推荐附魔属性",
          "神圣。可用神圣附魔。"
        ],
        [
          "打法",
          "这场是可选战。连续挥刀时先退开，等最后一刀结束再进身，留耐力撤离。"
        ]
      ],
      [
        [
          "Recommended weapon damage",
          "Slash, ideally with a fast sword or another slash weapon."
        ],
        [
          "Recommended elements",
          "Holy. Use a holy weapon buff if available."
        ],
        [
          "Strategy",
          "This fight is optional. Back away through the blade chain and punish its recovery."
        ]
      ]
    ],
    [
      "bosses/kraekan-wyrm",
      "克拉肯飞龙",
      "Kraekan Wyrm",
      [
        [
          "推荐武器伤害类型",
          "钝击比斩击有利，可选锤或钉头锤。"
        ],
        [
          "推荐附魔属性",
          "火焰、雷电、神圣、奥术都是低抗性选项。有现成附魔即可用，避开毒。"
        ],
        [
          "打法",
          "喷火先离开正面，等落地再追击。看清下一步动作，避免站在正前方持续输出。"
        ]
      ],
      [
        [
          "Recommended weapon damage",
          "Strike is preferable to slash."
        ],
        [
          "Recommended elements",
          "Fire, lightning, holy and arcane all face low defense. Avoid poison."
        ],
        [
          "Strategy",
          "Get out of the fire lane and punish after it lands."
        ]
      ]
    ],
    [
      "bosses/the-tree-of-men",
      "人树",
      "The Tree of Men",
      [
        [
          "推荐武器伤害类型",
          "悬挂人形优先斩击，人树本体换钝击。"
        ],
        [
          "推荐附魔属性",
          "悬挂人形可用毒。本体的火焰、雷电、神圣和奥术抗性都较低。"
        ],
        [
          "打法",
          "先沿侧台清掉悬挂目标，本体才能受伤。起跳前检查喷火和落脚平台，宁可等一轮。"
        ]
      ],
      [
        [
          "Recommended weapon damage",
          "Slash for the chained men, strike for the Tree itself."
        ],
        [
          "Recommended elements",
          "Poison helps against the chained men. Fire, lightning, holy and arcane face low defense on the Tree."
        ],
        [
          "Strategy",
          "Destroy the chained men first, then attack the Tree. Check flames and falling platforms before jumping."
        ]
      ]
    ],
    [
      "bosses/the-witch-of-the-lake",
      "湖之女巫",
      "The Witch of the Lake",
      [
        [
          "推荐武器伤害类型",
          "斩击。快速剑类更容易抓到短窗口，钝击抗性很高。"
        ],
        [
          "推荐附魔属性",
          "火焰或神圣，两项防御值都为 −50。"
        ],
        [
          "打法",
          "施法时先横向走位，等一整轮弹幕结束再贴近。每次少打一两下，确保能退出下一轮弹道。"
        ]
      ],
      [
        [
          "Recommended weapon damage",
          "Slash. Fast swords fit short openings; strike defense is high."
        ],
        [
          "Recommended elements",
          "Fire or holy. Both defense values are −50."
        ],
        [
          "Strategy",
          "Wait out a full spell pattern before moving close. Keep attacks short enough to leave before the next volley."
        ]
      ]
    ],
    [
      "bosses/the-nameless-god",
      "无名之神",
      "The Nameless God",
      [
        [
          "推荐武器伤害类型",
          "钝击优先，钝击防御为 0。可以选已经强化、出手熟悉的锤或钉头锤。"
        ],
        [
          "推荐附魔属性",
          "火焰、雷电、毒、神圣和奥术防御都高，优先依靠物理钝击。"
        ],
        [
          "打法",
          "进场会吃坠落伤害。先拉开距离再找机会回血。抓住收招窗口打短连段，留耐力退出。"
        ]
      ],
      [
        [
          "Recommended weapon damage",
          "Strike first. Strike defense is 0. Use an upgraded hammer or mace you know well."
        ],
        [
          "Recommended elements",
          "Fire, lightning, poison, holy and arcane defenses are all high. Prioritize physical strike damage."
        ],
        [
          "Strategy",
          "Create space to heal after the fall into the arena. Punish recovery with short strings and reserve stamina to leave."
        ]
      ]
    ]
  ],
  [
    "map",
    "岛屿地图",
    "Island map",
    [
      [
        "地图怎么用",
        "如需搜索标记，请打开交互式地图。下方按推进阶段列出区域名称，并可打开对应攻略。"
      ],
      [
        "前段 · 海岸到风暴城堡",
        "颤抖海岸、溃烂宴厅、微笑村、强盗隘口、守望森林、沉没要塞、风暴城堡。"
      ],
      [
        "中段 · 红笼大厅到金字塔",
        "红笼大厅、海格洞窟、遗忘穹顶、尘埃金字塔。"
      ],
      [
        "后段 · 神殿到宫殿",
        "废弃神殿、漆黑森林、暹罗湖、炼盐工坊、死神墓穴、寂静宫殿。"
      ]
    ],
    [
      [
        "Using the map",
        "Open the interactive map to search for markers. Use the list below to identify areas and open the relevant walkthrough."
      ],
      [
        "Early route",
        "Shivering Shore, Festering Banquet, Village of Smiles, Bandit’s Pass, Watching Woods, Sunken Keep and Castle of Storms."
      ],
      [
        "Middle route",
        "Red Hall of Cages, Hager’s Cavern, Dome of the Forgotten and Ziggurat of Dust."
      ],
      [
        "Late route",
        "Ruined Temple, Pitchwoods, Siam Lake, Salt Alkymancery, Crypt of the Dead Gods and the Still Palace."
      ]
    ]
  ],
];
pages.push([
  "side-routes",
  "支路与易错过事件",
  "Side routes and missable events",
  [
    [
      "红笼大厅分岔",
      "从大厅避难所向右，可直接进遗忘穹顶。要走海格洞窟与恶臭沼泽，从大厅往下挑战人树，战后继续向左。先决定是否要见无主骑士和失意小偷，找到人再深入下一段。"
    ],
    [
      "海格洞窟：钥匙和机关都要找",
      "入洞后先往上开避难所，再下到有落蛛和双剑敌人的区域拿地窖钥匙。回到洞窟中段，向左经过骸骨敌人，下梯找到反转方尖碑。利用反转从右侧折返，沿左边落到隐藏机关房拨开关。钥匙和机关都准备好后，去中段上方开门，向左挑战开膛躯壳。"
    ],
    [
      "恶臭沼泽与远岸",
      "开膛躯壳战后，拿带刺钥匙从洞窟中段往左上开门进沼泽。沿沼泽路线推进，经远沼堡垒抵达遥远海滩。抵达海岸先开避难所，给后续回金字塔的探索留一个补给点。"
    ],
    [
      "见到小偷时别选错",
      "追失意小偷支线时，在海格洞窟遇到她的提问选「是」。选「否」会中断这条支线。中期前往穹顶之前，建议先回查此前遇到她的城堡和大厅对话。"
    ],
    [
      "深林首领前先找无主骑士",
      "从废弃神殿底部向右可进漆黑森林。想完成无主骑士支线，先在神殿底部和他交谈，再去挑战卡索贾。先击败卡索贾可能导致后续会面及奖励错过。想找火与天守护者，则在深林的安全处向上走硬光平台，别沿下层一路冲向首领。"
    ],
    [
      "暹罗湖右下：最黑暗的地窖",
      "带上血腥文书，从暹罗湖避难所向右，遇到水流与落坑时逐层向下。到会塌的桥前先决定目的地：向右走见背叛教团，左侧另有沉没典籍，需要空中冲刺过去。没有文书时，先去教派页查取得条件。"
    ]
  ],
  [
    [
      "Red Hall junction",
      "Go right from the sanctuary for the Dome. To visit Hager’s Cavern and the Mire, descend to fight the Tree of Men and continue left. Check for the Knight and Thief before moving on."
    ],
    [
      "Hager’s Cavern: key and switch",
      "Activate the upper sanctuary. Descend for the Cellar’s Key near the dropspiders and Split Swordsmen. Go left from the middle, descend the ladder, use Vertigo, and work back to the hidden switch. With the key and switch ready, open the doors over the central area and go left for the Disemboweled Husk."
    ],
    [
      "Mire and Far Beach",
      "After the Husk, use the Spiked Key on the upper-left route out of the cavern. Follow the Mire route through Fort Beyond the Mire to the Far Beach. Unlock the beach sanctuary for later trips toward the Ziggurat."
    ],
    [
      "Missable dialogue",
      "Answer Yes to the Despondent Thief in Hager’s Cavern to continue her quest. Speak to the Masterless Knight at the bottom of the Ruined Temple before killing Carsejaw. To find the Keepers of Fire and Sky, take Hardlight platforms upward in Pitchwoods."
    ],
    [
      "Blackest Vault",
      "Carry the Bloody Writ, go right from the Siam Lake sanctuary and follow the water down. At the collapsing bridge, go right for the Order of the Betrayer or take the left dash route for the Drowned Tome."
    ]
  ]
]);
pages.push(['interactive-map','交互式地图','Interactive map',
  [['交互式地图','搜索地点、道具或首领，也可以按图层筛选地图标记。']],
  [['Interactive map','Search for locations, items and bosses, or filter markers by layer.']]]);
pages.push(...[
  [
    "bosses/the-mad-alchemist",
    "疯狂炼金师",
    "The Mad Alchemist",
    [
      [
        "位置与掉落",
        "守望森林上层。从林中避难所往右探索，击败首领可拿苔藓钥匙。"
      ],
      [
        "武器与属性",
        "优先用斩击武器。地图资料把属性伤害列为弱点，钝击列为较高抗性。"
      ],
      [
        "打法",
        "看到炼金瓶落地后先看危险区域，绕开再贴身。出手一两次就撤，不在重叠的效果里硬拼。"
      ]
    ],
    [
      [
        "Location and reward",
        "Upper Watching Woods. Explore to the right of the sanctuary; the boss drops the Mossy Key."
      ],
      [
        "Weapon and element",
        "Prefer slash and consider an elemental buff. Strike is less favorable."
      ],
      [
        "Strategy",
        "Watch where flasks land, move around the hazards, then punish with one or two attacks and disengage."
      ]
    ]
  ],
  [
    "bosses/kraekan-cyclops",
    "克拉肯独眼巨人",
    "Kraekan Cyclops",
    [
      [
        "位置与掉落",
        "走守望森林下层通往沉没要塞的路线。击败独眼巨人后拿绿钥匙，可开门绕过假小丑。"
      ],
      [
        "武器与属性",
        "优先选斩击武器。属性附魔可作为补充，钝击表现相对较差。"
      ],
      [
        "打法",
        "留在武器尖端之外引出攻击，确认挥击结束再贴近。收到击退后先重整站位，避免急着回头补刀。"
      ]
    ],
    [
      [
        "Location and reward",
        "Approach Sunken Keep through the lower Watching Woods. The Green Key can open the way past the False Jester."
      ],
      [
        "Weapon and element",
        "Favor slash and consider an elemental buff. Strike is less effective."
      ],
      [
        "Strategy",
        "Bait attacks outside the weapon’s reach, then punish its recovery. Reset your position after knockback."
      ]
    ]
  ],
  [
    "bosses/the-false-jester",
    "假小丑",
    "The False Jester",
    [
      [
        "位置与分岔",
        "从沉没要塞避难所往左上可到首领场地。先打独眼巨人的玩家可以用绿钥匙绕过此战。重力反转烙印要向后面的真正小丑领取。"
      ],
      [
        "武器与属性",
        "斩击及火焰、雷电、毒、神圣、奥术防御均为 0，钝击防御为 300。用熟悉的斩击武器，有顺手的附魔就用。"
      ],
      [
        "打法",
        "连续突进时先拉开，等最后一次出招结束再反打。留出翻滚耐力，避免在墙边和首领交换伤害。"
      ]
    ],
    [
      [
        "Location and route choice",
        "Go up-left from the Sunken Keep sanctuary. The Cyclops’s Green Key can bypass the fight. Speak to the real jester afterward for the Vertigo Brand."
      ],
      [
        "Weapon and element",
        "Slash and all five nonphysical damage types have 0 defense; strike has 300. Favor a familiar slashing weapon."
      ],
      [
        "Strategy",
        "Give the rushes room and punish after the final attack. Save stamina to roll and avoid trading damage against a wall."
      ]
    ]
  ]
]);

const equipment = pages.find(([key])=>key==='equipment');
equipment[3].push(['强化与武器转化','铁匠负责强化，炼金术士负责转化。强化侧重提升当前武器，转化会变成另一把武器。确认配方材料、成品技能阶级和属性补正后再花资源。单手和双手持握都可以试，先确定自己能稳定把招式打出来。'],['出门前的配装检查','首领战准备两种物理伤害方案：一把常用斩击武器和一把能用的钝击武器。根据首领页选择附魔，按招式属性调整防具。换装后再查负重百分比，防止为了抗性跨进更慢的翻滚档。']);
equipment[4].push(['Upgrades and transmutation','Blacksmiths upgrade weapons; alchemists transmute them into other weapons. Check the recipe, class requirements and scaling before spending materials.'],['Boss loadout checklist','Keep viable slash and strike options. Match buffs to the boss and recheck equip load after changing armor.']);
const creeds = pages.find(([key])=>key==='creeds');
creeds[3].push(['虔诚奖励怎么选','如果首领战常因回复用完而失败，优先多拿回复。已经能稳定躲招时，再选配合主武器的附魔或增益。物理近战可考虑三神的火雷附魔或辉煌家族的黄金酒。毒流再考虑石根，元素施法流可考虑火与天守护者的专注补给。'],['换教之前','先记住当前教派的避难所和常用商人，尤其是你要频繁往返的地方。如果只是想试一种武器，先看现有商人能否提供合适装备。背叛教团需要主动亵渎避难所，建议等补给路线稳定后再决定。']);
creeds[4].push(['Choosing devotion rewards','If you run out of healing, take healing first. For physical builds, compare the Three’s elemental buffs and Splendor’s Goldenwine. Stone Roots favors poison; Keepers suit elemental casters who need Focus supplies.'],['Before changing creed','Check which sanctuaries and vendors you rely on. Leave the Betrayer route until you have reliable supplies elsewhere.']);
const additionalBosses = [
  [
    "the-unspeakable-deep",
    "不可言说之深渊",
    "The Unspeakable Deep",
    "序章船上",
    "Prologue ship",
    "物理斩击与钝击都不占优势。有属性手段可优先试；开局资源有限，先用手里熟悉的武器。",
    "Both physical types face resistance. Use elemental damage if available; otherwise use a familiar starting weapon.",
    "把跳砸当作移动信号，先避开落点，等它停住再回打一两次。想拿击败成就，要在这次序章战赢下来。",
    "Move away from the landing, then punish with one or two hits. For the achievement, win this prologue encounter."
  ],
  [
    "the-disemboweled-husk",
    "开膛躯壳",
    "The Disemboweled Husk",
    "海格洞窟",
    "Hager’s Cavern",
    "优先斩击，附火或神圣，避免用毒或钝击硬打。",
    "Favor slash with fire or holy; avoid poison and strike.",
    "等开枪或挥击结束再进身，枪口转向时先横移，把耐力留给下一次闪避。",
    "Approach after a shot or swing ends. Move when the gun tracks you and keep stamina for the next dodge."
  ],
  [
    "that-stench-most-foul",
    "那最恶臭之物",
    "That Stench Most Foul",
    "恶臭沼泽",
    "Mire of Stench",
    "优先斩击，附火焰或神圣。",
    "Favor slash with fire or holy.",
    "场上有毒弹和召唤物。先移出毒区，给自己留走位空间，等首领结束施放时再靠近。",
    "Move out of poison hazards and keep a clear route around summons. Approach after a casting sequence."
  ],
  [
    "the-untouched-inquisitor",
    "审判官",
    "The Untouched Inquisitor",
    "遗忘穹顶",
    "Dome of the Forgotten",
    "避开钝击与神圣。雷电、毒、火焰或奥术都可作为附魔选择。",
    "Avoid strike and holy. Try lightning, poison, fire or arcane.",
    "保持能看清首领起手的距离，等一整组动作收尾再前进。打完先开升降梯，回避难所整备后再打第三羔羊。",
    "Keep enough distance to read the windup. After the fight, open the lift and resupply before facing the Third Lamb."
  ],
  [
    "the-third-lamb",
    "第三羔羊",
    "The Third Lamb",
    "遗忘穹顶",
    "Dome of the Forgotten",
    "优先试斩击，附火焰或奥术。钝击和毒的表现较差。",
    "Try slash with fire or arcane. Strike and poison are less favorable.",
    "雷电阶段留出撤离距离，等突进或放电结束再反击。战后向左找贤者卢娜领硬光烙印。",
    "Keep an escape lane during lightning attacks. Punish after a charge or discharge and speak to Luna Sage afterward."
  ],
  [
    "the-dried-king",
    "干枯之王",
    "The Dried King",
    "尘埃金字塔上层",
    "Upper Ziggurat of Dust",
    "神圣附魔优先，避开毒。物理武器优先选出招短、容易撤离的。",
    "Prioritize holy and avoid poison. Favor a physical weapon with short attack recovery.",
    "观察火柱落点，在空隙之间移动。火焰一轮结束再近身。打赢后继续上行找黑沙术士取得空中冲刺。",
    "Move through gaps between the flames, then approach after the pattern. Find the sorcerer above for the Dart Brand."
  ],
  [
    "ronin-cran",
    "浪人克兰",
    "Ronin Cran",
    "克兰隘口，可选",
    "Cran’s Pass, optional",
    "斩击抗性较高，可以试钝击，配合手头已有的属性附魔。",
    "Slash defense is high. Try strike with an elemental buff you already have.",
    "先等大剑整段连击结束，再打一两下。收招前预留翻滚耐力，避免被后续挥砍追上。",
    "Wait for the full greatsword chain, punish briefly, and save stamina to leave."
  ],
  [
    "murdiella-mal",
    "玛尔迪亚·马尔",
    "Murdiella Mal",
    "马尔浮空城，可选",
    "Mal’s Floating Castle, optional",
    "优先斩击。属性附魔可用，钝击抗性较高。",
    "Favor slash with an elemental buff. Strike defense is high.",
    "远程神圣攻击出现时先走位，等首领靠近地面再打，用短连段保住撤离余量。",
    "Evade the holy projectiles and punish while the boss is near the ground. Keep combos short."
  ],
  [
    "the-bloodless-prince",
    "无血王子",
    "The Bloodless Prince",
    "尘埃金字塔下层",
    "Lower Ziggurat of Dust",
    "优先斩击。可附火、雷、神圣或奥术。避开毒和钝击。",
    "Favor slash with fire, lightning, holy or arcane. Avoid poison and strike.",
    "巨大的身体容易挡视线。留意起跳和落点，等砸地结束后侧面反击，别指望每次都靠重击打断。",
    "Watch the jump and landing, then punish from the side. Do not rely on staggering each attack."
  ],
  [
    "the-coveted",
    "觊觎者",
    "The Coveted",
    "废弃神殿",
    "Ruined Temple",
    "以钝击替代高抗性的斩击，可优先试奥术。",
    "Prefer strike over slash and consider arcane.",
    "输出目标是场上的斧头。幽灵挥舞斧头时先躲，等它脱手再靠近打斧头。",
    "Damage the axe itself. Evade while the ghosts wield it, then attack when it is free."
  ],
  [
    "carsejaw-the-cruel",
    "残酷的卡索贾",
    "Carsejaw the Cruel",
    "漆黑森林，可选",
    "Pitchwoods, optional",
    "优先钝击，可附火、雷、神圣或奥术。斩击和毒抗性较高。",
    "Favor strike with fire, lightning, holy or arcane. Slash and poison face higher defense.",
    "打之前先确认无主骑士的神殿对话。首领改变位置时先找它的落点，等挥砍结束再贴近。",
    "Finish the Masterless Knight’s temple dialogue before the fight. Locate the boss after it moves, then punish after the swing."
  ],
  [
    "the-unskinned",
    "被剥皮者与建筑师",
    "The Unskinned and the Architect",
    "炼盐工坊",
    "Salt Alkymancery",
    "打被剥皮者优先试斩击与属性附魔，钝击抗性较高。双目标的抗性各自计算。",
    "Try slash and elemental buffs against the Unskinned; strike defense is high. Assess the two enemies separately.",
    "尽量让两人处在视野同侧。远程攻击逼近时先停手走位，等近战目标攻击落空再回打。",
    "Keep both enemies on one side of the screen. Move when projectiles approach and punish the melee target after a miss."
  ],
  [
    "kraekan-dragon-skourzh",
    "克拉肯巨龙鳞甲",
    "Kraekan Dragon Skourzh",
    "死神墓穴",
    "Crypt of the Dead Gods",
    "物理优先斩击。雷电和钝击抗性较高，附魔可试火焰或神圣。",
    "Favor slash. Strike and lightning defenses are high; consider fire or holy.",
    "把龙头朝向当作吐息提示。退出正面后再找侧面出手，不要在雷电吐息中强行换血。",
    "Read the head direction for breath, leave the front, and punish from the side."
  ],
  [
    "the-forgotten-king",
    "遗忘之王、骑士与审判官",
    "The Forgotten King, Knight and Judge",
    "死神墓穴的可选战。王、骑士和审判官从开战起就在同一个场地，各有独立血量，要全部击败才算打完。",
    "Optional encounter in the Crypt of the Dead Gods. The King, Knight and Judge share one arena from the start, have separate health pools, and must all be defeated.",
    "王和骑士优先用钝击与火焰，两者的钝击防御均为 0，火焰防御均为 −50。审判官则优先用斩击与奥术，斩击防御为 0，奥术防御为 −50，钝击防御高达 500。",
    "Use strike and fire against the King and Knight: both have 0 strike and −50 fire defense. Against the Judge, use slash or arcane: 0 slash, −50 arcane and 500 strike defense.",
    "推荐先处理会飞、追得快的审判官。跑向场地一端，把它从王和骑士身边拉开，再用斩击或奥术输出。看见地面亮起符文就先离开，再找反击窗口。审判官倒下后，换钝击或给武器附火，拉开两个近战敌人的距离，再逐个处理。",
    "Run to one end of the arena to draw the faster, floating Judge away from the others. Leave glowing ground runes before attacking. Once the Judge falls, switch to strike or fire and separate the two melee enemies."
  ]
];
pages.push(...additionalBosses.map(([id,zh,en,area,areaEn,weak,weakEn,tips,tipsEn])=>['bosses/'+id,zh,en,[['武器与属性弱点',weak],['位置',area],['打法',tips]],[['Weapons and weaknesses',weakEn],['Location',areaEn],['Strategy',tipsEn]]]));
const bossDetailNotes = {
  "the-witch-of-the-lake": {
    "defense": [
      500,
      50,
      -50,
      50,
      50,
      -50,
      50
    ],
    "zh": [
      [
        "进场配装",
        "用熟悉的斩击武器，优先附火或神圣。准备奥术防护，同时检查换装后负重是否跨入较慢的翻滚档。"
      ],
      [
        "看抬手分辨三类招式",
        "悬空放出一团追踪弹时，可以跳起接空中冲刺，尽快穿过弹道。飞过头顶的红球会持续放箭，先移动避开追踪，再考虑进身。贴身看到上挑，等下劈也落完再反打。"
      ],
      [
        "残血后的追击陷阱",
        "女巫血量降低后，近战连段后可能紧接地面追踪弹。打完一刀后先看她是否在身边聚起弹群，再决定是否追击。"
      ]
    ],
    "en": [
      [
        "Loadout",
        "Use a familiar slash weapon with fire or holy. Bring arcane protection and check that the new gear keeps your roll comfortable."
      ],
      [
        "Read the openings",
        "Air-dash past the aerial homing cluster. Keep moving when the orb sends repeated arrows, and wait for the downward follow-up after her close-range uppercut."
      ],
      [
        "Low-health follow-up",
        "Her melee chain can lead into homing projectiles at ground level. Check for the cluster before extending a punish."
      ]
    ]
  },
  "the-nameless-god": {
    "defense": [
      0,
      180,
      500,
      500,
      500,
      500,
      500
    ],
    "zh": [
      [
        "进场配装",
        "带已经强化的锤或钉头锤，优先靠物理钝击。进场坠落后先走位，等首领收招再回血。若已加入辉煌家族，可以用黄金酒强化物理输出。"
      ],
      [
        "长距离突刺",
        "看到持剑蓄势时留出翻滚余量。等他真正前冲再向来势方向翻过，站稳后只打一两下，别一路追到场边。"
      ],
      [
        "远程攻击后的反击",
        "看到投射物起手先拉开并观察落点，等最后一轮结束再进身。耐力不足时放弃这次补刀，留到下一次收招。"
      ]
    ],
    "en": [
      [
        "Loadout",
        "Bring an upgraded hammer or mace. Create space after the entrance fall before healing. Goldenwine is an option for physical damage if you already belong to Splendor."
      ],
      [
        "Long lunge",
        "Wait for the actual forward movement, then roll through. Punish briefly instead of chasing toward the far edge."
      ],
      [
        "Projectiles",
        "Read the trajectory and wait for the last volley before approaching. Skip the punish if you are out of stamina."
      ]
    ]
  },
  "the-tree-of-men": {
    "defense": [
      100,
      500,
      50,
      50,
      50,
      50,
      50
    ],
    "zh": [
      [
        "第一阶段：悬挂人形",
        "先打挂在本体上的人形目标。优先带出手快的斩击武器，有毒附魔也可用。每换一层先找稳固落脚点，避开即将喷火的管口。"
      ],
      [
        "第二阶段：人树本体",
        "清完悬挂目标后，换钝击或属性输出。从侧面平台够到本体再打。看到正前方抬手或喷火预兆，向上跳或下落换层，别在原平台硬扛。"
      ],
      [
        "平台比多打一刀更重要",
        "会下坠的平台上只停到出手结束。落点不确定就等下一次窗口，别为了补刀往场地下方盲跳。"
      ]
    ],
    "en": [
      [
        "Phase one: chained men",
        "Use quick slash attacks or poison against the hanging targets. Check the platforms and flame pipes before changing levels."
      ],
      [
        "Phase two: the Tree",
        "Switch to strike or elemental damage once the chained men are gone. Attack from a side platform, then change levels to avoid telegraphed swings and fire."
      ],
      [
        "Platform discipline",
        "Leave crumbling platforms immediately after attacking. Skip an opening if you cannot see a safe landing."
      ]
    ]
  }
};
function renderBossDetail(section,en){
  const note = bossDetailNotes[section.split('/')[1]];
  if (!section.startsWith('bosses/') || !note) return '';
  const labels = en ? ['Strike','Slash','Fire','Lightning','Poison','Holy','Arcane'] : ['钝击','斩击','火焰','雷电','毒','神圣','奥术'];
  const table = '<section><h2>'+(en?'Defense values':'防御数值')+'</h2><p>'+(en?'Lower values are better for your attacks. The Tree values apply to its main body.':'数值越低，越适合用对应伤害。人树表内数值为本体防御。')+'</p><dl>'+labels.map((label,i)=>'<dt>'+label+'</dt><dd>'+note.defense[i]+'</dd>').join('')+'</dl></section>';
  return table + note[en?'en':'zh'].map(([heading,body])=>'<section><h2>'+heading+'</h2><p>'+body+'</p></section>').join('');
}

pages.push([
  "weapon-buffs",
  "附魔",
  "Weapon buffs",
  [
    [
      "附魔怎么用",
      "附魔是给当前武器短时间增加指定属性伤害。先选好武器，把附魔道具放在快捷栏，临进首领房或有安全空档时使用。武器原有的斩击或钝击仍然重要。比如湖之女巫弱斩击和火焰，先选斩击武器，再附火。"
    ],
    [
      "火焰",
      "使用火油给武器附加火焰伤害。对付沉醉骑士时可优先试火。三神教派提升虔诚度后可选补充型火焰附魔。"
    ],
    [
      "雷电",
      "使用震石给武器附加雷电伤害。三神教派提升虔诚度后也可选补充型雷电附魔。"
    ],
    [
      "神圣",
      "使用祝福书页给武器附加神圣伤害，可向避难所的石制牧师购买。"
    ],
    [
      "奥术",
      "使用染污书页给武器附加奥术伤害。染污书页也可用来亵渎其他教派的避难所，打首领时请在进场前、离开祭坛的位置使用。"
    ],
    [
      "毒附魔与法术附魔",
      "对容易中毒的目标，可以用毒附魔配合快速连击叠毒。走施法或祈祷路线，也可以查技能要求后选择奥术武器或神圣祝福武器。"
    ],
    [
      "什么时候优先换武器",
      "如果首领明显抗斩击，优先换钝击，再考虑附魔。无名之神的属性防御普遍很高，用已强化的钝击武器更合适。也不要只看附魔加了多少伤害，换装后记得确认负重和翻滚速度。"
    ]
  ],
  [
    [
      "How weapon buffs work",
      "A weapon buff temporarily adds a damage type. Choose your weapon, put the consumable on your quick bar and use it shortly before a fight or during a safe opening. The weapon’s own slash or strike damage still matters."
    ],
    [
      "Fire",
      "Pitchfire adds fire damage. Try fire against the Sodden Knight. The Three offers replenishing fire buffs as devotion rewards."
    ],
    [
      "Lightning",
      "Shockstone adds lightning damage. The Three also offers a replenishing lightning buff as a devotion reward."
    ],
    [
      "Holy",
      "Blessed Pages add holy damage and can be bought from a Stone Cleric."
    ],
    [
      "Arcane",
      "Stained Pages add arcane damage and are also used to desecrate rival sanctuaries. Apply the buff away from the altar."
    ],
    [
      "Poison and spell buffs",
      "Fast hits can build poison against susceptible targets. Spell and prayer users can also check the requirements for buffs such as Arcane Weapon or Divine Blessed Weapon."
    ],
    [
      "When to swap weapons",
      "Use a strike weapon against slash-resistant targets before choosing the buff. The Nameless God has high elemental defenses, so an upgraded strike weapon is a better starting point. Recheck equip load after swapping."
    ]
  ]
]);
pages.push([
  'weapons', '武器与质变', 'Weapons and transmutation',
  [
    ['基础武器', '大剑可先到微笑村避难所右侧探索拾取。巨锤可在沉没要塞探索拾取，适合需要钝击的战斗。两类武器都能用作下列配方的底材。'],
    ['质变怎么做', '在避难所供奉石制炼金师，再与炼金师对话选择质变。也可以加入守望森林的石根教派，使用该避难所已有的炼金师。提前确认目标武器的技能树等级要求。质变会替换底材、降低一级强化，并可能改变武器子类别。'],
    ['壁垒巨剑', '任意大剑 + 沉醉骑士的骨灰 + 琥珀人偶 + 3500 盐。', ['大剑：微笑村避难所右侧拾取。', '沉醉骑士的骨灰：溃烂宴厅的沉醉骑士掉落。', '琥珀人偶：在海格洞窟与石制向导同一处洞室拾取。']],
    ['死亡之颚', '任意大剑或巨剪 + 怨愤亡者的缚带 + 琥珀人偶 + 3500 盐。成品属于巨剪。', ['大剑：微笑村避难所右侧拾取。', '怨愤亡者的缚带：海格洞窟的怨愤亡者掉落。进洞后可反复击杀这种悬吊的敌人。', '琥珀人偶：在海格洞窟与石制向导同一处洞室拾取。']],
    ['黑曜石之柱', '任意巨锤 + 装甲守护者的骨灰 + 琥珀人偶 + 3500 盐。成品造成纯钝击伤害。', ['巨锤：沉没要塞拾取。', '装甲守护者的骨灰：风暴城堡或遗忘穹顶的装甲守护者掉落。', '琥珀人偶：在海格洞窟与石制向导同一处洞室拾取。']],
    ['太刀', '任意单手剑 + 呕噬者的胃囊 + 琥珀人偶 + 3500 盐。需要二级剑术，造成纯斩击伤害。红笼大厅也能直接拾取成品。', ['单手剑：可向石制铁匠购买基础单手剑作为底材。', '呕噬者的胃囊：沉没要塞或红笼大厅的呕噬者掉落。', '琥珀人偶：在海格洞窟与石制向导同一处洞室拾取。']],
    ['铁蜈蚣鞭剑', '任意鞭 + 宫廷术士的耳朵 + 琥珀人偶 + 3500 盐。成品归类为二级鞭剑。铁之民虔诚度达到二级后，也可向该教派的石制铁匠购买成品。', ['皮鞭：猎人初始装备，也可在守望森林拾取。', '宫廷术士的耳朵：风暴城堡的宫廷术士掉落。', '琥珀人偶：在海格洞窟与石制向导同一处洞室拾取。']],
    ['培斯毒爪', '任意匕首 + 毒胞浆凝胶 + 琥珀人偶 + 10000 盐。成品是三级匕首，自带毒伤，适合用连续攻击给弱毒的敌人叠毒。石根教派虔诚度达到五级后，也可向该教派的石制铁匠购买成品。', ['匕首：盗贼或牧师可直接用初始短刀，也可击杀溺亡农民刷取。', '毒胞浆凝胶：守望森林的毒胞浆掉落。', '琥珀人偶：在海格洞窟与石制向导同一处洞室拾取。']],
    ['卫兵长戟', '任意长柄斧 + 狱卒的耳朵 + 琥珀人偶 + 3500 盐。成品是二级长柄斧，出招偏慢，可在敌人收招时用长柄距离反击。马尔浮空城也能直接拾取成品。', ['步兵钺：在强盗隘口拾取，可用作长柄斧底材。', '狱卒的耳朵：红笼大厅的狱卒掉落。', '琥珀人偶：在海格洞窟与石制向导同一处洞室拾取。']],
  ],
  [
    ['Base weapons', 'Find the Kureimoa to the right of the Village of Smiles sanctuary. Find the Warhammer in the Sunken Keep for strike damage. Both can serve as bases for the recipes below.'],
    ['How to transmute', 'Offer a Stone Alchemist at a sanctuary and choose Transmute when speaking to the alchemist. You can also join the Stone Roots in the Watching Woods and use the alchemist already at their sanctuary. Check the target weapon’s skill requirement first. Transmutation replaces the base, lowers its upgrade level by one, and can change its subtype.'],
    ['Shrouded Bulwark', 'Any greatsword + Sodden Knight’s Ashes + Amber Idol + 3,500 salt.', ['Greatsword: Pick it up to the right of the Village of Smiles sanctuary.', 'Sodden Knight’s Ashes: Defeat the Sodden Knight in the Festering Banquet.', 'Amber Idol: Pick it up in the same cave as the Stone Guide in Hager’s Cavern.']],
    ['Jaws of Death', 'Any greatsword or greatscissor + Wrathful Dead’s Bindings + Amber Idol + 3,500 salt. The result is a greatscissor.', ['Greatsword: Pick it up to the right of the Village of Smiles sanctuary.', 'Wrathful Dead’s Bindings: Dropped by the hanging Wrathful Dead in Hager’s Cavern. You can farm these enemies for the drop.', 'Amber Idol: Pick it up in the same cave as the Stone Guide in Hager’s Cavern.']],
    ['Obsidian Pillar', 'Any greathammer + Armored Guardian’s Ashes + Amber Idol + 3,500 salt. The result deals pure strike damage.', ['Greathammer: Pick up the Warhammer in the Sunken Keep.', 'Armored Guardian’s Ashes: Dropped by Armor Guardians in the Castle of Storms or the Dome of the Forgotten.', 'Amber Idol: Pick it up in the same cave as the Stone Guide in Hager’s Cavern.']],
    ['Tachi', 'Any sword + Retchfeeder Maw + Amber Idol + 3,500 salt. It requires class 2 sword skill and deals pure slash damage. You can also pick up a Tachi in the Red Hall of Cages.', ['Sword: Buy an Arming Sword from a Stone Blacksmith to use as the base.', 'Retchfeeder Maw: Dropped by Retchfeeders in the Sunken Keep or Red Hall of Cages.', 'Amber Idol: Pick it up in the same cave as the Stone Guide in Hager’s Cavern.']],
    ['Steel Centipede', 'Any whip + Court Sorcerer’s Ear + Amber Idol + 3,500 salt. The result is a class 2 sword whip. The Iron Ones’ Stone Blacksmith also sells it at devotion level 2.', ['Bullwhip: Starting equipment for the Hunter. You can also pick one up in the Watching Woods.', 'Court Sorcerer’s Ear: Dropped by Court Sorcerers in the Castle of Storms.', 'Amber Idol: Pick it up in the same cave as the Stone Guide in Hager’s Cavern.']],
    ['Pessklaw', 'Any dagger + Poison Cytoplasm Gel + Amber Idol + 10,000 salt. This class 3 dagger deals poison damage, so use quick consecutive hits to build poison against susceptible enemies. The Stone Roots’ Stone Blacksmith also sells it at devotion level 5.', ['Dagger: Use the Thief or Cleric starting dirk, or farm Drowned Peasants for one.', 'Poison Cytoplasm Gel: Dropped by Poison Cytoplasms in the Watching Woods.', 'Amber Idol: Pick it up in the same cave as the Stone Guide in Hager’s Cavern.']],
    ['Guardsman’s Halberd', 'Any poleaxe + Gaoler’s Ear + Amber Idol + 3,500 salt. This class 2 poleaxe swings slowly, so use its reach to punish enemies during recovery. You can also pick one up in Mal’s Floating Castle.', ['Infantry Pollaxe: Pick it up in Bandit’s Pass and use it as the base.', 'Gaoler’s Ear: Dropped by Gaolers in the Red Hall of Cages.', 'Amber Idol: Pick it up in the same cave as the Stone Guide in Hager’s Cavern.']],
  ],
]);

const groups = [
  ['主线','Walkthrough',['walkthrough','midgame','endgame','side-routes','brands']],
  ['地图','Maps',['map','interactive-map']],
  ['首领','Bosses',pages.filter(([key])=>key.startsWith('bosses/')).map(([key])=>key)],
  ['装备','Equipment',['equipment','weapons','weapon-buffs']],
  ['教派','Creeds',['creeds']],
];
// The breadcrumb links the boss segment to a directory page, so publish one.
const bossIndex = {
  zh: {
    title: 'BOSS 图鉴',
    lead: '按推进顺序整理盐与避难所的主要首领，附推荐武器类型、附魔属性与打法要点。',
    entries: pages.filter(([key])=>key.startsWith('bosses/')).map(([key, zhTitle])=>[key, zhTitle])
  },
  en: {
    title: 'Boss index',
    lead: 'The main bosses of Salt and Sanctuary in progression order, with recommended weapon types, elements and strategies.',
    entries: pages.filter(([key])=>key.startsWith('bosses/')).map(([key,, enTitle])=>[key, enTitle])
  }
};
for (const en of [false,true]) {
  const prefix = en ? '/en' : '';
  const base = `${prefix}/games/${slug}/`;
  const name = en ? 'Salt and Sanctuary' : '盐与避难所';
  const link = (section, label) => `<a href="${base}${section ? section+'/' : ''}"${section==='interactive-map'?' target="_blank" rel="noopener noreferrer"':''}>${label}</a>`;
  const catalog = `${prefix}/catalog/${slug}/`;
  const directoryLabel = en ? 'Guide directory' : '攻略目录';
  const pageTitle = key => pages.find(([id])=>id===key)[en?2:1];
  const styles = ['styles.css', ...['classic','classic-menu','khazan','astlibra','salt-guide'].map(file=>'assets/'+file+'.css')].map(file=>`<link rel="stylesheet" href="/${file}">`).join('');
  for (const [section, zhTitle, enTitle, zhBody, enBody] of pages) {
    const title = en ? enTitle : zhTitle;
    const route = base + (section ? section+'/' : '');
    const suffix = `/games/${slug}/${section ? section+'/' : ''}`;
    const alt = lang => 'https://gamenote.cc'+lang+suffix;
    const intro = (en ? enBody : zhBody).map(([heading, body, acquisition]) =>
      `<section><h2>${heading}</h2><p>${body}</p>${acquisition ? `<p><strong>${en ? 'Where to get the materials' : '材料获取'}</strong></p><ul>${acquisition.map(item => `<li>${item}</li>`).join('')}</ul>` : ''}</section>`
    ).join('');
    const home = !section;
    const sidebar = `<aside class="classic-sidebar" data-pagefind-ignore="all">
      <a class="classic-brand" href="${prefix}/">GAME NOTE CLASSIC</a>
      <details open><summary>${directoryLabel}</summary><nav class="classic-nav" aria-label="${directoryLabel}">
        <a href="${base}"${home?' aria-current="page"':''}>${en?'Guide home':'专题首页'}</a>
        ${groups.map(([zh,english,keys])=>keys.length===1
          ? `<section class="classic-nav-group"><h2><a href="${base+keys[0]}/"${section===keys[0]?' aria-current="page"':''}>${en?english:zh}</a></h2></section>`
          : `<section class="classic-nav-group"><div class="classic-nav-group-heading"><h2>${en?english:zh}</h2><button class="classic-group-toggle" type="button" aria-expanded="true" aria-controls="salt-menu-${keys[0].split('/')[0]}" aria-label="${en?'Collapse ':'收起'}${en?english:zh}">−</button></div><div class="classic-nav-group-items" id="salt-menu-${keys[0].split('/')[0]}">${keys.map(key=>`<a href="${base+key}/"${key==='interactive-map'?' target="_blank" rel="noopener noreferrer"':''}${section===key?' aria-current="page"':''}>${pageTitle(key)}</a>`).join('')}</div></section>`).join('')}
      </nav></details>
    </aside>`;
    const hero = home ? `<section class="astlibra-hero salt-hero" aria-labelledby="salt-title">
      <img class="astlibra-hero-scene" src="${cover}" alt="" width="460" height="215" fetchpriority="high">
      <div class="astlibra-hero-copy">
        <p class="astlibra-hero-edition">${en?'GAME NOTE CLASSIC':'Salt and Sanctuary'}</p>
        <h1 id="salt-title">${name}</h1>
        <p class="astlibra-hero-tagline">${en?'Route, boss and sanctuary guide':'主线路线、首领与避难所攻略'}</p>
        <div class="astlibra-hero-actions">${link('walkthrough',en?'Start the walkthrough →':'从海岸开始 →')}${link('brands',en?'Find brands →':'查烙印与回访 →')}</div>
      </div>
    </section>` : '';
    const directory = home ? `<section class="salt-guide-library"><h2>${directoryLabel}</h2><div class="salt-guide-nav">${groups.map(([zh,english,keys])=>`<section><h3>${en?english:zh}</h3><ul>${keys.map(key=>'<li>'+link(key,pageTitle(key))+'</li>').join('')}</ul></section>`).join('')}</div></section>` : '';
    const mapUrl = 'https://kaszub09.github.io/SSMap/';
    const mapPanel = section==='interactive-map' ? `<section aria-label="${en?'Interactive island map':'岛屿交互地图'}"><div class="ssmap-root" data-ssmap="${en?'en':'zh'}">
      <div class="ssmap-panel" data-ssmap-panel>
        <header class="ssmap-panel-header"><img class="ssmap-panel-logo" src="${cover}" width="460" height="215" alt=""><h1 class="ssmap-panel-brand">${name}</h1><nav class="ssmap-panel-links" aria-label="${en?'Site home':'网站主页'}"><a target="_blank" rel="noopener noreferrer" href="${base}">${en?'Guide home':'攻略主页'}</a><a target="_blank" rel="noopener noreferrer" href="${prefix}/">${en?'Site home':'网站主页'}</a><a href="${en?suffix:'/en'+suffix}" hreflang="${en?'zh-CN':'en'}">${en?'简体中文':'English'}</a></nav></header>
        <h2>${en?'Search':'搜索'}</h2>
        <div class="ssmap-search"><input type="search" data-ssmap-search placeholder="${en?'Search a location, item or boss…':'搜索地点、道具或首领…'}" autocomplete="off" aria-label="${en?'Search the map':'在地图中搜索'}"></div>
        <ul class="ssmap-results" data-ssmap-results data-open="false"></ul>
        <p class="ssmap-status" data-ssmap-status role="status" aria-live="polite"></p>
        
        <div class="ssmap-actions">
          <button type="button" data-ssmap-show-all>${en?'Show All':'全部显示'}</button>
          <button type="button" data-ssmap-hide-all>${en?'Hide All':'全部隐藏'}</button>
          <button type="button" data-ssmap-reset>${en?'Reset view':'重置视野'}</button>
        </div>
        <h2>${en?'Layers':'图层'}</h2>
        <div class="ssmap-layers" data-ssmap-layers>
          <label class="ssmap-group"><input type="checkbox" data-ssmap-locations-toggle checked><span>${en?'Locations':'主要地点'}</span></label>
        </div>
      </div>
      <div class="ssmap-map"><div class="ssmap-canvas" data-ssmap-canvas></div><div class="ssmap-loading" data-ssmap-loading>${en?'Loading map…':'正在加载地图…'}</div></div>
    </div>
    <p>${en?'The interactive map is hosted on GAME NOTE and uses the same bilingual labels as this guide.':'交互地图已托管在 GAME NOTE，标签与本页攻略保持一致的中英文对照。'} <a href="${mapUrl}" target="_blank" rel="noopener noreferrer">${en?'Open the original map':'打开原版地图'} ↗</a></p><nav aria-label="${en?'Walkthrough links':'流程攻略入口'}">${['walkthrough','midgame','endgame','brands'].map(key=>link(key,pageTitle(key))).join(' · ')}</nav></section>` : '';
    const mapAssets = section==='interactive-map'
      ? `<link rel="stylesheet" href="/assets/ssmap/scripts/leaflet/leaflet.css"><link rel="stylesheet" href="/assets/ssmap/ssmap.css?v=${ssmapVersion}"><script src="/assets/ssmap/scripts/leaflet/leaflet.js" defer></script><script src="/assets/ssmap/markers.js?v=${ssmapVersion}" defer></script><script src="/assets/ssmap/ssmap.js?v=${ssmapVersion}" defer></script>`
      : '';
    const staticMap = section==='map' ? `<figure class="salt-overview-map"><a href="/assets/salt-island-overview.jpg"><img src="/assets/salt-island-overview.jpg" alt="${en?'Bilingual overview of the island with 23 numbered regions':'盐与避难所全岛地图，标出 23 个区域的中英文名称'}" width="1920" height="960"></a><figcaption>${en?'Select the image for full size. Credits retained on the image.':'点击查看原图，图中保留原有署名。'} · ${link('interactive-map',en?'Interactive map':'交互式地图')}</figcaption></figure>` : '';
    const html = `<!doctype html><html lang="${en?'en':'zh-CN'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | GAME NOTE</title><meta name="description" content="${(en?enBody:zhBody)[0][1]}"><link rel="canonical" href="${alt(prefix)}"><link rel="alternate" hreflang="zh-CN" href="${alt('')}"><link rel="alternate" hreflang="en" href="${alt('/en')}">${styles}${mapAssets}<script src="/assets/classic.js" defer></script></head>
      <body data-theme="classic" class="khazan-classic salt-guide${home?' astlibra-home':''}${section==='map'?' salt-map-page':''}">
      <a class="classic-skip" href="#main">${en?'Skip to content':'跳到正文'}</a><div class="classic-shell khazan-classic-shell">${sidebar}
      <main class="classic-main" id="main"><nav class="salt-guide-language" aria-label="${en?'Language':'语言'}"><a href="${suffix}" hreflang="zh-CN"${en?'':' aria-current="page"'}>简体中文</a> · <a href="/en${suffix}" hreflang="en"${en?' aria-current="page"':''}>English</a></nav>
      ${home?'':`<header><h1>${title}</h1></header>`}
      <article class="khazan-classic-content" data-pagefind-body>${hero}${directory}${staticMap}${intro}${section==='weapon-buffs'?`<p>${link('creeds',en?'Creed rewards':'教派奖励')} · ${link('equipment',en?'Equipment and combat':'武器与战斗机制')} · <a href="https://sites.google.com/prod/view/saltandsanctuarywiki/items/consumable-items">${en?'Consumable reference':'消耗品资料'}</a></p>`:''}${renderBossDetail(section,en)}${section==='side-routes'?`<p>${link('midgame',en?'Middle route':'中期路线')} · ${link('creeds',en?'Creeds':'教派加入条件')} · ${link('interactive-map',en?'Interactive map':'交互式地图')} · <a href="https://sites.google.com/view/saltandsanctuarywiki/guides/suggested-route">${en?'Suggested route reference':'支路资料'} </a></p>`:''}${section.startsWith('bosses/')?`<p><a href="https://sites.google.com/view/saltandsanctuarywiki/bestiary/bosses${additionalBosses.some(([id])=>'bosses/'+id===section && id!=='the-forgotten-king')?'':'/'+section.split('/')[1]}">${en?'Defense data reference':'防御数值参考'}</a></p>`:''}${section==='equipment'?`<p><a href="https://sites.google.com/view/saltandsanctuarywiki/character-info/player-mechanics">${en?'Equip load reference':'负重与翻滚参考'}</a></p>`:''}${section==='creeds'?`<p><a href="https://sites.google.com/prod/view/saltandsanctuarywiki/world-info/creeds">${en?'Devotion and rewards reference':'虔诚度与奖励参考'}</a></p>`:''}</article>
      <footer class="classic-footer">${link('',en?'Guide home':'攻略首页')} · <a href="${catalog}">${en?'Game profile':'游戏图鉴'}</a> · <a href="${official}">${en?'Developer overview':'开发商资料'}</a> · <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=3741131352">${en?'Route reference':'路线参考'}</a></footer></main></div></body></html>`;
    const standalone = `<!doctype html><html lang="${en?'en':'zh-CN'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | GAME NOTE</title><link rel="canonical" href="${alt(prefix)}"><link rel="alternate" hreflang="zh-CN" href="${alt('')}"><link rel="alternate" hreflang="en" href="${alt('/en')}">${mapAssets}<link rel="stylesheet" href="/assets/salt-guide.css"></head><body class="salt-map-page salt-map-standalone"><main><article>${mapPanel}</article></main></body></html>`;
    const dir = path.join(__dirname,'..',route);
    fs.mkdirSync(dir,{recursive:true});
    fs.writeFileSync(path.join(dir,'index.html'),(section==='interactive-map'?standalone:html)+'\n');
  }

  // Publish the boss directory page the breadcrumb links to.
  const boss = bossIndex[en ? 'en' : 'zh'];
  const bossRoute = base + 'bosses/';
  const bossSuffix = `/games/${slug}/bosses/`;
  const bossAlt = lang => 'https://gamenote.cc' + lang + bossSuffix;
  const bossSidebar = `<aside class="classic-sidebar" data-pagefind-ignore="all">
      <a class="classic-brand" href="${prefix}/">GAME NOTE CLASSIC</a>
      <details open><summary>${directoryLabel}</summary><nav class="classic-nav" aria-label="${directoryLabel}">
        <a href="${base}">${en?'Guide home':'专题首页'}</a>
        ${groups.map(([zh,english,keys])=>keys.length===1
          ? `<section class="classic-nav-group"><h2><a href="${base+keys[0]}/">${en?english:zh}</a></h2></section>`
          : `<section class="classic-nav-group"><div class="classic-nav-group-heading"><h2>${en?english:zh}</h2><button class="classic-group-toggle" type="button" aria-expanded="true" aria-controls="salt-menu-${keys[0].split('/')[0]}" aria-label="${en?'Collapse ':'收起'}${en?english:zh}">−</button></div><div class="classic-nav-group-items" id="salt-menu-${keys[0].split('/')[0]}">${keys.map(key=>`<a href="${base+key}/"${key==='interactive-map'?' target="_blank" rel="noopener noreferrer"':''}>${pageTitle(key)}</a>`).join('')}</div></section>`).join('')}
      </nav></details>
    </aside>`;
  const bossList = boss.entries.map(([key,label])=>`<li><a href="${base}${key}/">${label}</a></li>`).join('');
  const bossHtml = `<!doctype html><html lang="${en?'en':'zh-CN'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${boss.title} | GAME NOTE</title><meta name="description" content="${boss.lead}"><link rel="canonical" href="${bossAlt(prefix)}"><link rel="alternate" hreflang="zh-CN" href="${bossAlt('')}"><link rel="alternate" hreflang="en" href="${bossAlt('/en')}">${styles}<script src="/assets/classic.js" defer></script></head>
      <body data-theme="classic" class="khazan-classic salt-guide">
      <a class="classic-skip" href="#main">${en?'Skip to content':'跳到正文'}</a><div class="classic-shell khazan-classic-shell">${bossSidebar}
      <main class="classic-main" id="main"><nav class="salt-guide-language" aria-label="${en?'Language':'语言'}"><a href="${bossSuffix}" hreflang="zh-CN"${en?'':' aria-current="page"'}>简体中文</a> · <a href="/en${bossSuffix}" hreflang="en"${en?' aria-current="page"':''}>English</a></nav>
      <header><h1>${boss.title}</h1></header>
      <article class="khazan-classic-content" data-pagefind-body><section><p>${boss.lead}</p><ul>${bossList}</ul></section>
      <nav aria-label="${en?'Boss pages':'首领页面'}">${boss.entries.map(([key,label])=>`<a href="${base}${key}/">${label}</a>`).join(' · ')}</nav></article>
      <footer class="classic-footer">${link('',en?'Guide home':'攻略首页')} · <a href="${catalog}">${en?'Game profile':'游戏图鉴'}</a> · <a href="${official}">${en?'Developer overview':'开发商资料'}</a></footer></main></div></body></html>`;
  const bossDir = path.join(__dirname,'..',bossRoute);
  fs.mkdirSync(bossDir,{recursive:true});
  fs.writeFileSync(path.join(bossDir,'index.html'),bossHtml+'\n');
}
