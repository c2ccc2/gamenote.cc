const fs = require('node:fs');
const path = require('node:path');
const classicLanguage = require('./lib/classic-language.cjs');
const {escape} = require('../assets/routes.js');
const {markers: inventoryMarkers} = require('../content/games/salt-and-sanctuary/map-upstream-markers.json');
const {locale: inventoryLocales} = require('../content/games/salt-and-sanctuary/map-markers.json');
const weaponDetails = require('../content/games/salt-and-sanctuary/weapon-details.json');
const inventoryDetails = require('../content/games/salt-and-sanctuary/inventory-details.json');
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

const walkthroughChapters = [
  ['earlygame','开荒路线与首领','Early route and bosses',
    [['海滩到第一座避难所','登岸后沿路寻找空避难所，使用初始信仰的圣物建立据点。补齐回复道具，再往 腐烂盛宴所在的建筑群推进。看到新平台先观察落点，避免带着盐盲跳。'],['浸湿骑士','先在中距离等挥击落空，闪过后回打一两下，留足耐力退开。对方跳起时先离开落点，落地后再靠近。掉盐后先稳住走位，别为了抢回盐连续翻滚。'],['微笑村庄与微笑王后','进村先找休息点。女王连续出刀时拉开，等整组攻击收尾再靠近打一两下。她离开地面时先移动，看到落点再闪避。微笑王后属于可选战。想先推进主线，可经土匪小道向窥伺森林探索。']],
    [['Beach to first sanctuary','Claim an empty sanctuary with your creed’s symbol. Refill healing before exploring the Festering Banquet. Check the landing before jumping into an unfamiliar drop.'],['The Sodden Knight','Bait a swing at mid-range, dodge, then punish with one or two hits. Save stamina to disengage and move away from his landing when he jumps.'],['Village of Smiles and Queen of Smiles','Find a resting point first. Let her full chain finish before punishing. When she leaves the ground, move first and dodge once you can judge her landing.']]],
  ['midgame','窥伺森林至遗忘者拱堂','Watching Woods to the Dome',
    [['窥伺森林 → 沉没要塞','从森林高处找磐石之根信仰的避难所，补给后可打疯狂炼金师拿苔藓钥匙。通往要塞的低处路线会碰到克拉肯独眼巨怪。进要塞先向右上找避难所，再向左上打伪弄臣。战后经过小祭坛，上去找真正的小丑，交谈取得晕眩烙印。看到黑色方尖碑再用它改变上下方向。'],['暴风城堡 → 牢笼红厅','回土匪小道，向上进城堡。先开左上避难所，从右上去打克拉肯巨龙。遇到喷火先脱离正面，落地后再上前。战后拿钥匙，再往下找绝望盗贼拿影跃烙印。回城堡中段，用蹬墙越过护卫身后的地形并开门，向下进牢笼红厅。'],['牢笼红厅的两条路','大厅先向下找避难所。向右可去遗忘者拱堂，往下打人体树则可接哈格的洞穴的长路线。打人体树需要踩侧面平台处理吊着的人形目标，跳之前看平台是否正在喷火。第一次通关如果先走穹顶，可以把洞窟一线留到回访。'],['遗忘者拱堂 → 光实烙印','先补给，再击败纯洁审问官。继续往上打开升降梯，回头补给后再挑战第三羔羊。战后向左找贤者卢娜取得光实烙印。回到蓝色光块附近点亮火把，确认平台显形再跳。']],
    [['Watching Woods → Sunken Keep','Find the upper sanctuary. The Mad Alchemist drops the Mossy Key, and the lower route meets the Kraekan Cyclops. In the Keep, find the sanctuary, fight the False Jester, then speak to the real jester beyond the shrine for the Vertigo Brand.'],['Castle of Storms','Return to Bandit’s Pass and climb to the castle. Claim the upper-left sanctuary before fighting the Kraekan Wyrm. Move out of the fire line, then punish its landing. After the fight, descend to the thief for Shadowflip and open the gate behind the armor guardian.'],['Red Hall → Dome','Rest in the Red Hall, then go right to the Dome or down toward the Tree of Men and Hager’s Cavern. In the Dome, defeat the Inquisitor, activate the lift, and defeat the Third Lamb. Speak to Luna Sage on the left and light a torch to use the Hardlight platforms.']]],
  ['endgame','沙尘庙塔至最终决战','Ziggurat to the final boss',
    [['沙尘庙塔上层','先找本区避难所。点火把踩硬光平台，进入竖井用蹬墙向上。看到升起的墙先找机关，再借重力反转继续爬升。击败干枯君王后继续往上找黑沙术士，拿到疾跃烙印。下去回避难所前，先在安全平台练习跳起后冲刺。'],['金字塔下层 → 颓圮神庙 → 暹罗湖','从金字塔下层借方尖碑通过阶梯房，拨机关开捷径后挑战无血王子。进入神殿先开避难所和回牢笼红厅的近路，再往下处理渴望之物。竞技场里先躲持武器的敌人，把输出集中在武器本体。神殿下部往左到暹罗湖，右边先休息，再向左挑战湖畔女巫。女巫施法时先跑出弹道密集处，等一整轮结束再接近。'],['盐之圣域 → 众神墓穴','循管道到工坊避难所。先走向上的管道，在上方右侧开捷径，再用蹬墙进下一根管道下行。双首领战尽量让两者保持在同侧，避免同时承受远程与近战夹击。进墓穴后先找左侧避难所，再走右下路线挑战克拉肯龙。想体验两个结局的玩家，进终战前先确认稻草人对话是否已补齐。'],['静默皇宫与结局','先从右侧上行找小祭坛，再下行往右进无名之神的场地。进入场地有坠落伤害，先拉开距离再找空档回血。打赢后向右进入结局房，想离岛就走井的路线，想选统治结局就与稻草人交互。选之前先检查本周目的收集和支线。']],
    [['Upper Ziggurat','Rest at the sanctuary. Use torch-lit blocks, wall jumps and gravity inversion to climb. After the Dried King, speak to the sorcerer above the arena for the Dart Brand. Practice the air dash over safe ground.'],['Lower Ziggurat → Siam Lake','Use the gravity obelisk in the stair chamber, open the shortcut and fight the Bloodless Prince. In the Ruined Temple, open the route back to the Red Hall before fighting the Coveted. At Siam Lake, claim the sanctuary on the right before fighting the Witch to the left. Wait out a full spell pattern before moving in.'],['Alkymancery → Still Palace','Use the factory pipes to reach the sanctuary and open the upper shortcut before fighting the Architect and the Unskinned. In the Crypt, rest before descending to the dragon. In the Still Palace, find the shrine above and right before facing the Nameless God. Complete any remaining errands before making the ending choice.']]],
];

const pages = [
  ['','盐与避难所攻略','Salt and Sanctuary guide',
    [['开荒顺序','从颤抖海岸建立第一个避难所，穿过腐烂盛宴，击败浸湿骑士后再进入微笑村庄一带。打首领前先找最近的避难所，见到能从另一侧打开的门或梯子就顺路解锁。遇到现阶段无法通过的平台，记下位置等取得对应能力再回来。']],
    [['Early priorities','Claim your first sanctuary at the Shivering Shore, cross the Festering Banquet, and defeat the Sodden Knight before heading toward the Village of Smiles. Find the nearest sanctuary and open shortcuts before attempting bosses. Mark inaccessible platforms for later.']]],
  ['walkthrough','主线流程','Main walkthrough',[],[]],
  ['systems','避难所与配装','Sanctuaries and builds',
    [['避难所服务','空避难所可以献上信仰圣物建立据点。想在新区域补给，优先考虑商人和铁匠；要方便回访，再布置向导。准备改变信仰前，先确认常用的补给据点属于哪个信仰。'],['技能树与主武器','先定主武器，检查武器类别和技能阶级要求，再用升级获得的黑珍珠朝对应路线点。还在试手感时，优先强化一把稳定使用的武器，避免把前期资源分给多个流派。'],['带盐探索','带大量盐时，先回避难所升级或开捷径。死亡后沿熟悉路线找回盐，取回前避免再死。']],
    [['Sanctuary services','Claim an empty sanctuary with your creed’s symbol. A merchant and blacksmith support local resupply and upgrades. A guide helps with revisits and travel. Check the creed of your usual sanctuaries before switching allegiance.'],['Skill tree and weapons','Choose a primary weapon, check its class requirements and spend Black Pearls along the relevant branch. Upgrade one reliable weapon while experimenting with other movesets.'],['Exploring with salt','Spend a large reserve of salt or open a shortcut before exploring. After death, use a familiar route to recover it before dying again.']]],
  ['brands','烙印与能力','Brands and abilities',
    [['回访路线', [
      '<strong>哈格的洞穴</strong>　用晕眩烙印绕到铁栅另一侧拉机关，用影跃爬右上竖井找绝望盗贼，用光实探索蓝色平台。',
      '<strong>恶臭沼泽与克朗小径</strong>　红移可打开通往沼地外塞的路，也能穿过克朗小径的红墙。绕过沼泽的玩家记得回去补领。',
      '<strong>遗忘者拱堂</strong>　从小祭坛附近踏上光实平台可去沙尘庙塔。想去马尔的飘浮城堡，从拱堂向左走光实平台，再用方尖碑上行。',
      '<strong>颓圮神庙与漆黑森林</strong>　用疾跃配合影跃爬上渴望之物战后的竖井找黑沙术士。用光实和疾跃从漆黑森林小祭坛向上可到火天守护者避难所。',
      '<strong>支线时限</strong>　打无血王子前完成黑沙术士在沙尘庙塔的对话。挑战漆黑森林的首领前，先在颓圮神庙底部找无主骑士。',
    ].join('<br>')]],
    [['Revisit routes', [
      '<strong>Hager’s Cavern</strong> · Use Vertigo to reach the gate lever, Shadowflip to find the thief in the upper-right shaft, and Hardlight to explore the blue platforms.',
      '<strong>Mire of Stench and Cran’s Pass</strong> · Redshift opens the route to Fort-Beyond-the-Mire and the red barriers in Cran’s Pass. Return to claim it if you bypassed the Mire.',
      '<strong>Dome of the Forgotten</strong> · Hardlight platforms near the shrine lead to the Ziggurat. For Mal’s Floating Castle, head left across the platforms and use the obelisk.',
      '<strong>Ruined Temple and Pitchwoods</strong> · Combine Dart and Shadowflip to reach the sorcerer above the shaft after the Coveted. Above the Pitchwoods shrine, Hardlight and Dart lead to the Keepers of Fire and Sky.',
      '<strong>Quest deadlines</strong> · Speak to the sorcerer in the Ziggurat before defeating the Bloodless Prince. Meet the Masterless Knight in the Ruined Temple before fighting the Pitchwoods boss.',
    ].join('<br>')]]],
  ['creeds','教派','Creeds',
    [['如何选教派、换教与提升虔诚','开局在颤抖海岸与老人交谈，可选三神、黛瓦拉之光或铁教。其余教派找到对应避难所后向祭坛宣誓。入会后给避难所献上石制领袖，再交指定战利品提升虔诚度，逐级选择可在休息时补充的教派奖励。换教前先想好常用的补给和传送点，离开教派会失去原教派虔诚等级。'],
    ['三神','开局可直接选择，后续也可在三神所属的避难所宣誓。提升虔诚度后，可选火焰或雷电武器附魔道具，使用后短时间附加对应属性伤害。'],
    ['黛瓦拉之光','开局可选，也可到土匪小道的所属避难所入会。教派补给偏向回复和防护，能获得祝福书页作为神圣附魔道具，适合祈祷与稳健开荒。'],
    ['铁教','开局可选，后续可在沼地外塞的所属避难所宣誓。这个教派以金属武器和装备为主，想走近战、挑选武器和防具时可以优先考虑。'],
    ['磐石之根','到窥伺森林上层的磐石之根避难所宣誓。特色是毒系附魔和毒相关补给，适合能持续命中、快速叠毒的武器。面对抗毒敌人时备一套普通输出方案。'],
    ['黄金教','从牢笼红厅的隐藏墙进入克朗小径，找到教派避难所后宣誓。核心奖励是黄金酒，能提升物理输出、防御表现和金币收益。靠近战推进或想刷金币时值得优先考虑。'],
    ['火天守护者','从颓圮神庙底部向右进漆黑森林，用点燃火把后出现的硬光平台抵达避难所，带上空中冲刺更容易走完平台段。适合元素施法流，进阶奖励包括回复专注的道具和强化元素伤害的空晶石。'],
    ['背叛者教团','先在一个敌对教派避难所休息，再使用浸染书页亵渎，并故意败给守卫，取得血腥文书。从暹罗湖避难所向右下抵达漆黑地窖，用文书进入并宣誓。提升虔诚需要清剿避难所取得的抹除心脏。特色是奥术补给和能削弱敌人抗性的亵渎药瓶。建议选不常用的避难所做入会试验，避免丢掉常用服务。']],
    [['Joining and devotion','Choose one of the three starting creeds on the Shivering Shore. To join a later creed, take its oath at its sanctuary. Offer a Stone Leader and turn in requested drops to raise devotion and choose replenishing rewards. Check your usual supply stops before changing allegiance.'],
    ['The Three','Starting creed. Join at the shore or at one of its sanctuaries. Raise your devotion to choose a fire or lightning weapon buff. Using it temporarily adds the corresponding damage type to your weapon.'],
    ['Devara’s Light','Starting creed, also found at Bandit’s Pass. Its healing and protective supplies and Blessed Pages suit cautious play and prayer builds.'],
    ['The Iron Ones','Starting creed, also found at Fort Beyond the Mire. A weapon- and armor-oriented option for physical builds.'],
    ['The Stone Roots','Take the oath at the upper Watching Woods sanctuary. Poison supplies and weapon buffs suit fast attacks that build up poison.'],
    ['The House of Splendor','Find the hidden passage from the Red Hall of Cages to Cran’s Pass and take the oath there. Goldenwine boosts physical combat and gold gains.'],
    ['Keepers of Fire and Sky','Reach the Pitchwoods sanctuary via torch-lit Hardlight platforms. Dart helps with the jumps. Focus supplies and the Sky Crystal are useful for elemental casters.'],
    ['Order of the Betrayer','Rest at a rival sanctuary, defile it with a Stained Page, then lose to obtain the Bloody Writ. Present it in the Blackest Vault below Siam Lake. Expunged Hearts raise devotion. The creed offers arcane supplies and Flasks of Defilement, which weaken enemy defenses.']]],
  ['equipment','机制','Mechanics',
    [['武器与技能要求','先看武器详情里的类别、阶级与属性补正，再决定技能树走向。黑珍珠优先用来满足常用武器的要求，之后才投入适合它的属性。对比攻击力前，先用同一组敌人试攻击距离、出招时间和耐力消耗。'],['防具、耐久属性与负重','装备负重是当前装备重量占上限的比例，耐久属性提高负重上限。低于 25% 时翻滚较快，25% 到不足 50% 是中等档，50% 到不足 75% 更慢，75% 起翻滚明显笨重。卡首领时先试着脱掉一件重甲，降到 50% 以下，再用同一招比较躲避和反击的时间。跳平台前也可以换轻装。'],['道具、装备与物品怎么分','回复药留给安全空档，给武器临时附魔的道具可在开战前使用。附魔按面对的敌人选，装备则按长期用途选。钥匙和烙印这类推进物品按主线路线查，教派可以补充哪些消耗品则去教派页查。'],['耐力与翻滚','攻击和翻滚都消耗耐力。打一两下之后确认还有余量再决定追击。遇到连续攻击可以先走位退出范围，留一次翻滚处理最后一击。冲到敌人身边后耐力已经见底时，先拉开等回复。']],
    [['Weapons and skills','Check weapon class, rank and scaling before spending Black Pearls. Test reach, attack commitment and stamina cost before choosing which weapon to upgrade.'],['Armor and equip load','Endurance increases your load allowance. Rolls are fastest below 25%, moderate below 50%, slower below 75%, and especially heavy at 75% or higher. If a boss is catching your recovery, try removing a heavy piece and compare under 50%.'],['Items and stamina','Use weapon buffs before combat and heal during a safe opening. Save enough stamina to evade after attacking. Check the walkthrough for keys and brands and the Creeds page for replenishing supplies.']]],
  ...[
    [
      "bosses/the-sodden-knight",
      "浸湿骑士",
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
      "微笑王后",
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
      "克拉肯巨龙",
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
      "人体树",
      "The Tree of Men",
      [
        [
          "推荐武器伤害类型",
          "悬挂人形优先斩击，人体树本体换钝击。"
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
      "湖畔女巫",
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
        "前段 · 海岸到暴风城堡",
        "颤抖海岸、腐烂盛宴、微笑村庄、土匪小道、窥伺森林、沉没要塞、暴风城堡。"
      ],
      [
        "中段 · 牢笼红厅到金字塔",
        "牢笼红厅、哈格的洞穴、遗忘者拱堂、沙尘庙塔。"
      ],
      [
        "后段 · 神殿到宫殿",
        "颓圮神庙、漆黑森林、暹罗湖、盐之圣域、众神墓穴、静默皇宫。"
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
      "牢笼红厅分岔",
      "从大厅避难所向右，可直接进遗忘者拱堂。要走哈格的洞穴与恶臭沼泽，从大厅往下挑战人体树，战后继续向左。先决定是否要见无主骑士和绝望盗贼，找到人再深入下一段。"
    ],
    [
      "哈格的洞穴：钥匙和机关都要找",
      "入洞后先往上开避难所，再下到有落蛛和双剑敌人的区域拿地窖钥匙。回到洞窟中段，向左经过骸骨敌人，下梯找到反转方尖碑。利用反转从右侧折返，沿左边落到隐藏机关房拨开关。钥匙和机关都准备好后，去中段上方开门，向左挑战开膛空壳。"
    ],
    [
      "恶臭沼泽与远岸",
      "开膛空壳战后，拿带刺钥匙从洞窟中段往左上开门进沼泽。沿沼泽路线推进，经远沼堡垒抵达遥远海滩。抵达海岸先开避难所，给后续回金字塔的探索留一个补给点。"
    ],
    [
      "见到小偷时别选错",
      "追绝望盗贼支线时，在哈格的洞穴遇到她的提问选「是」。选「否」会中断这条支线。中期前往穹顶之前，建议先回查此前遇到她的城堡和大厅对话。"
    ],
    [
      "深林首领前先找无主骑士",
      "从颓圮神庙底部向右可进漆黑森林。想完成无主骑士支线，先在神殿底部和他交谈，再去挑战卡司迦。先击败卡司迦可能导致后续会面及奖励错过。想找火天守护者，则在深林的安全处向上走硬光平台，别沿下层一路冲向首领。"
    ],
    [
      "暹罗湖右下：漆黑地窖",
      "带上血腥文书，从暹罗湖避难所向右，遇到水流与落坑时逐层向下。到会塌的桥前先决定目的地：向右走见背叛者教团，左侧另有沉没典籍，需要空中冲刺过去。没有文书时，先去教派页查取得条件。"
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
        "窥伺森林上层。从林中避难所往右探索，击败首领可拿苔藓钥匙。"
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
    "克拉肯独眼巨怪",
    "Kraekan Cyclops",
    [
      [
        "位置与掉落",
        "走窥伺森林下层通往沉没要塞的路线。击败独眼巨人后拿墨绿钥匙，可开门绕过伪弄臣。"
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
    "伪弄臣",
    "The False Jester",
    [
      [
        "位置与分岔",
        "从沉没要塞避难所往左上可到首领场地。先打独眼巨人的玩家可以用墨绿钥匙绕过此战。晕眩烙印要向后面的真正小丑领取。"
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
// Keep shop unlocks and replenishing rewards next to each creed's joining conditions.
const creedShops = [
  [
    [1, ["商人石像", "Stone Merchant"], [["毕利安炎瓮", "Birian Firepot"], ["火油", "Pitchfire"], ["烈焰箭矢", "Flame Arrow"]]],
  ],
  [
    [1, ["商人石像", "Stone Merchant"], [["祝福书页", "Blessed Page"], ["光明壶", "Lightvessel"]]],
    [5, ["僧侣石像", "Stone Cleric"], [["回春", "Rejuvenate"]]],
    [6, ["僧侣石像", "Stone Cleric"], [["神圣祝福武器", "Divine Blessed Weapon"]]],
  ],
  [
    [1, ["僧侣石像", "Stone Cleric"], [["战角", "Warhorn"]]],
    [2, ["铁匠石像", "Stone Blacksmith"], [["铁蜈蚣", "Steel Centipede"]]],
    [3, ["铁匠石像", "Stone Blacksmith"], [["燧发枪", "Flintlock Pistol"]]],
    [4, ["铁匠石像", "Stone Blacksmith"], [["龙骑兵雷筒", "Dragoon Espingole"]]],
    [5, ["铁匠石像", "Stone Blacksmith"], [["铁蝴蝶", "Iron Butterfly"]]],
  ],
  [
    [1, ["商人石像", "Stone Merchant"], [["佩斯泥", "Pessmud"], ["毒药箭矢", "Poison Arrow"], ["毒药弩箭", "Poison Bolt"]]],
    [2, ["铁匠石像", "Stone Blacksmith"], [["窃贼之刃", "Cutpurse Shiv"]]],
    [5, ["铁匠石像", "Stone Blacksmith"], [["佩斯爪", "Pessklaw"]]],
  ],
  [
    [2, ["商人石像", "Stone Merchant"], [["银叶", "Silver Leaf"]]],
    [3, ["商人石像", "Stone Merchant"], [["琥珀雕像", "Amber Idol"]]],
    [4, ["商人石像", "Stone Merchant"], [["钻石卵", "Diamond Cluster"]]],
  ],
  [
    [1, ["商人石像", "Stone Merchant"], [["焚天指环", "Burning Sky Ring"], ["风暴指环", "Storm Ring"]]],
    [4, ["铁匠石像", "Stone Blacksmith"], [["烙铁刀", "Branding Iron"]]],
    [7, ["铁匠石像", "Stone Blacksmith"], [["星尘尖刺", "Stardust Spire"]]],
  ],
  [
    [1, ["法师石像", "Stone Mage"], [["暗黑领域", "Dark Reach"], ["暗黑箭雨", "Dark Arrows"], ["暗黑缠绕", "Dark Coil"]]],
    [1, ["法师石像", "Stone Mage"], [["暗黑群魔", "Dark Swarm"]], ["经典战斗已确认。", "Confirmed in Classic Combat."]],
  ],
];
const creedRewards = [
  ["可选帝国火油或帝国电石。鲜红药罐回复生命，香料蜜酒回复耐力和专注。","Choose Imperial Pitchfire or Imperial Shockstone. Red Flask restores health, while Spiced Mead restores stamina and Focus."],
  ["可选橘色药瓶，用于回复生命、耐力和专注。祝福之水回复生命，祝福裹布回复耐力和专注，光明书页提供神圣附魔。","Choose Orange Phial for health, stamina and Focus recovery. Water of Blessing restores health, Cloth of Blessing restores stamina and Focus, and Page of Light adds holy damage."],
  ["可选金属电石或山脉战角。山脉战角可暂时提高耐力恢复速度。活力面包回复生命，蓝水晶回复耐力和专注。","Choose an upgraded lightning buff or Mountain Warhorn for faster stamina recovery. Hearty Roll restores health, while Blue Crystal restores stamina and Focus."],
  ["可选苔藓佩斯泥或强化毒投掷物。鲜红草回复生命，蔚蓝草回复耐力和专注。","Choose an upgraded poison weapon buff or an upgraded poison projectile. Red Grass restores health, while Blue Grass restores stamina and Focus."],
  ["交战利品提升虔诚度时可选金黄酒或净化方巾。金黄酒暂时提高物理攻击、抗性和金币掉落，短时间连喝会累积中毒。净化方巾可清除负面状态。红花酒回复生命，鸢尾酒回复耐力和专注。","Choose Goldenwine or Cleansing Cloth. Goldenwine temporarily boosts physical attack, defenses and gold drops. Drinking it repeatedly builds poison. Cleansing Cloth removes debuffs. Lilyred Wine restores health, while Iris Wine restores stamina and Focus."],
  ["可选天空水晶强化元素伤害，或选明晰瓶帮助恢复专注。火焰之瓶回复生命，瓶装天空回复耐力和专注。","Choose Sky Crystal to boost elemental damage or Clarity to help recover Focus. Flask of Fire restores health, while Bottled Sky restores stamina and Focus."],
  ["可选亵渎之瓶，投掷命中后削弱敌人的抗性。鲜血瓶回复生命，黑盐回复耐力和专注，苦痛书页提供奥术附魔。","Choose Flask of Defilement, a projectile that lowers enemy defenses. Blood Vial restores health, Black Salt restores stamina and Focus, and Page of Suffering adds arcane damage."],
];

function renderCreedShop(rows, en) {
  const locale = en ? 1 : 0;
  const headings = en ? ['Devotion', 'Vendor', 'Items'] : ['虔诚度', '商人', '商品'];
  const headers = headings.map(heading => `<th scope="col">${heading}</th>`).join('');
  const body = rows.slice().sort(([a], [b]) => a - b).map(([rank, vendor, items, availability]) => {
    const names = items.map(name => name[locale]).join(en ? ', ' : '、');
    return `<tr><td>${rank}</td><td>${vendor[locale]}</td><td>${names}${availability ? ` <small>${availability[locale]}</small>` : ''}</td></tr>`;
  }).join('');
  const warhorn = rows.some(([, , items]) => items.some(([, name]) => name === 'Warhorn'));
  const note = warhorn ? `<p>${en ? 'Warhorn temporarily speeds up stamina recovery.' : '使用战角后，耐力恢复速度会暂时提高。'}</p>` : '';
  return `<div class="salt-defense-scroll" role="region" aria-labelledby="creed-shop" tabindex="0"><table class="salt-defense-table salt-creed-shop" aria-labelledby="creed-shop"><thead><tr>${headers}</tr></thead><tbody>${body}</tbody></table></div>${note}`;
}
const creedLocations = [
  ['the-three', '微笑村庄的三神避难所。离开腐烂盛宴后沿下方支路进入微笑村庄，在祭坛宣誓。', 'The Three sanctuary in the Village of Smiles. After leaving the Festering Banquet, take the lower route into the village and swear at the altar.'],
  ['devaras-light', '土匪小道的黛瓦拉之光避难所。击败浸湿骑士后，用钥匙打开宴厅下方的出口，往前经过破桥即可到达。', 'Devara’s Light sanctuary in Bandit’s Pass. Defeat the Sodden Knight, unlock the lower exit from the banquet, and cross the crumbling bridge.'],
  ['the-iron-ones', '沼地外塞的铁教避难所。沿恶臭沼泽通往要塞的路线前进，在要塞祭坛宣誓。', 'The Iron Ones sanctuary at Fort-Beyond-the-Mire. Follow the route from the Mire of Stench into the fort and swear at its altar.'],
  ['the-stone-roots', '窥伺森林上层的磐石之根避难所。往森林右上方探索，找到有炼金师的避难所即可入教。', 'The upper Watching Woods sanctuary. Explore toward the upper right and swear at the sanctuary with the alchemist.'],
  ['the-house-of-splendor', '克朗小径的隐藏避难所。从牢笼红厅的旋转踏板区域往右找假墙，经隐藏通道进入。', 'The hidden Cran’s Pass sanctuary. Look for a false wall to the right of the rotating platforms in the Red Hall of Cages.'],
  ['keepers-of-fire-and-sky', '漆黑森林的高处避难所。从本区小祭坛附近向上，点火把踩硬光平台，带上疾跃烙印通过平台段。', 'The high sanctuary in the Pitchwoods. Climb from near the shrine using a torch to reveal Hardlight platforms and use the Dart Brand on the jumps.'],
  ['order-of-the-betrayer', '漆黑地窖。从暹罗湖避难所往右下走，带上血腥文书进入地窖，再向里面的教派成员表明要入教。', 'The Blackest Vault. Head down and right from the Siam Lake sanctuary, present a Bloody Writ at the vault, then agree to join.'],
];
const creedPages = creedLocations.map(([id, locationZh, locationEn], index) => {
  const [zh, joinZh] = creeds[3][index + 1];
  const [en, joinEn] = creeds[4][index + 1];
  const [rewardZh, rewardEn] = creedRewards[index];
  const key = 'creeds/' + id;
  pages.push([key, zh, en,
    [['首次入教地点', locationZh], ['加入条件', joinZh], ['特色售卖', renderCreedShop(creedShops[index], false)], ['虔诚奖励', rewardZh]],
    [['First sanctuary after the opening choice', locationEn], ['How to join', joinEn], ['Notable shop items', renderCreedShop(creedShops[index], true)], ['Devotion rewards', rewardEn]],
  ]);
  return key;
});
creeds[3].splice(1, creedPages.length);
creeds[4].splice(1, creedPages.length);
creeds[3].push(['虔诚奖励怎么选','如果首领战常因回复用完而失败，优先多拿回复。已经能稳定躲招时，再选配合主武器的附魔或增益。物理近战可考虑三神的火雷附魔或黄金教的黄金酒。毒流再考虑磐石之根，元素施法流可考虑火天守护者的专注补给。'],['换教之前','先记住当前教派的避难所和常用商人，尤其是你要频繁往返的地方。如果只是想试一种武器，先看现有商人能否提供合适装备。背叛者教团需要主动亵渎避难所，建议等补给路线稳定后再决定。']);
creeds[4].push(['Choosing devotion rewards','If you run out of healing, take healing first. For physical builds, compare the Three’s elemental buffs and Splendor’s Goldenwine. Stone Roots favors poison; Keepers suit elemental casters who need Focus supplies.'],['Before changing creed','Check which sanctuaries and vendors you rely on. Leave the Betrayer route until you have reliable supplies elsewhere.']);
const additionalBosses = [
  [
    "the-unspeakable-deep",
    "难言深渊",
    "The Unspeakable Deep",
    "序章船上",
    "Prologue ship",
    "斩击与钝击都不占优势。用当前职业的初始武器，等首领出招结束再反击。",
    "Both slash and strike face resistance. Use your starting weapon and punish after the boss finishes an attack.",
    "把跳砸当作移动信号，先避开落点，等它停住再回打一两次。想拿击败成就，要在这次序章战赢下来。",
    "Move away from the landing, then punish with one or two hits. For the achievement, win this prologue encounter."
  ],
  [
    "the-disemboweled-husk",
    "开膛空壳",
    "The Disemboweled Husk",
    "哈格的洞穴",
    "Hager’s Cavern",
    "优先斩击，附火或神圣，避免用毒或钝击硬打。",
    "Favor slash with fire or holy; avoid poison and strike.",
    "等开枪或挥击结束再进身，枪口转向时先横移，把耐力留给下一次闪避。",
    "Approach after a shot or swing ends. Move when the gun tracks you and keep stamina for the next dodge."
  ],
  [
    "that-stench-most-foul",
    "恶臭污秽兽",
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
    "纯洁审问官",
    "The Untouched Inquisitor",
    "遗忘者拱堂",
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
    "遗忘者拱堂",
    "Dome of the Forgotten",
    "优先试斩击，附火焰或奥术。钝击和毒的表现较差。",
    "Try slash with fire or arcane. Strike and poison are less favorable.",
    "雷电阶段留出撤离距离，等突进或放电结束再反击。战后向左找贤者卢娜领光实烙印。",
    "Keep an escape lane during lightning attacks. Punish after a charge or discharge and speak to Luna Sage afterward."
  ],
  [
    "the-dried-king",
    "干枯君王",
    "The Dried King",
    "沙尘庙塔上层",
    "Upper Ziggurat of Dust",
    "神圣附魔优先，避开毒。物理武器优先选出招短、容易撤离的。",
    "Prioritize holy and avoid poison. Favor a physical weapon with short attack recovery.",
    "观察火柱落点，在空隙之间移动。火焰一轮结束再近身。打赢后继续上行找黑沙术士取得空中冲刺。",
    "Move through gaps between the flames, then approach after the pattern. Find the sorcerer above for the Dart Brand."
  ],
  [
    "ronin-cran",
    "罗宁・克朗",
    "Ronin Cran",
    "克朗小径，可选",
    "Cran’s Pass, optional",
    "斩击抗性较高，可以试钝击，配合手头已有的属性附魔。",
    "Slash defense is high. Try strike with an elemental buff you already have.",
    "先等大剑整段连击结束，再打一两下。收招前预留翻滚耐力，避免被后续挥砍追上。",
    "Wait for the full greatsword chain, punish briefly, and save stamina to leave."
  ],
  [
    "murdiella-mal",
    "姆迪拉・马尔",
    "Murdiella Mal",
    "马尔的飘浮城堡，可选",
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
    "沙尘庙塔下层",
    "Lower Ziggurat of Dust",
    "优先斩击。可附火、雷、神圣或奥术。避开毒和钝击。",
    "Favor slash with fire, lightning, holy or arcane. Avoid poison and strike.",
    "巨大的身体容易挡视线。留意起跳和落点，等砸地结束后侧面反击，别指望每次都靠重击打断。",
    "Watch the jump and landing, then punish from the side. Do not rely on staggering each attack."
  ],
  [
    "the-coveted",
    "渴望之物",
    "The Coveted",
    "颓圮神庙",
    "Ruined Temple",
    "以钝击替代高抗性的斩击，可优先试奥术。",
    "Prefer strike over slash and consider arcane.",
    "输出目标是场上的斧头。幽灵挥舞斧头时先躲，等它脱手再靠近打斧头。",
    "Damage the axe itself. Evade while the ghosts wield it, then attack when it is free."
  ],
  [
    "carsejaw-the-cruel",
    "残酷卡司迦",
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
    "无皮者与创造者",
    "The Unskinned and the Architect",
    "盐之圣域",
    "Salt Alkymancery",
    "两名首领同时登场。斩击武器配奥术附魔，可以兼顾两个目标。",
    "Both bosses enter together. A slashing weapon with an arcane buff works against both.",
    "尽量让两人处在视野同侧。远程攻击逼近时先停手走位，等近战目标攻击落空再回打。",
    "Keep both enemies on one side of the screen. Move when projectiles approach and punish the melee target after a miss."
  ],
  [
    "kraekan-dragon-skourzh",
    "克拉肯龙怪司寇兹",
    "Kraekan Dragon Skourzh",
    "众神墓穴",
    "Crypt of the Dead Gods",
    "物理优先斩击。雷电和钝击抗性较高，附魔可试火焰或神圣。",
    "Favor slash. Strike and lightning defenses are high; consider fire or holy.",
    "把龙头朝向当作吐息提示。退出正面后再找侧面出手，不要在雷电吐息中强行换血。",
    "Read the head direction for breath, leave the front, and punish from the side."
  ],
  [
    "the-forgotten-king",
    "遗忘国王、遗忘骑士与遗忘判官",
    "The Forgotten King, Knight and Judge",
    "众神墓穴的可选战。国王、骑士和判官从开战起就在同一个场地，各有独立血量，要全部击败才算打完。",
    "Optional encounter in the Crypt of the Dead Gods. The King, Knight and Judge share one arena from the start, have separate health pools, and must all be defeated.",
    "王和骑士优先用钝击与火焰，两者的钝击防御均为 0，火焰防御均为 −50。判官则优先用斩击与奥术，斩击防御为 0，奥术防御为 −50，钝击防御高达 500。",
    "Use strike and fire against the King and Knight: both have 0 strike and −50 fire defense. Against the Judge, use slash or arcane: 0 slash, −50 arcane and 500 strike defense.",
    "推荐先处理会飞、追得快的判官。跑向场地一端，把它从王和骑士身边拉开，再用斩击或奥术输出。看见地面亮起符文就先离开，再找反击窗口。判官倒下后，换钝击或给武器附火，拉开两个近战敌人的距离，再逐个处理。",
    "Run to one end of the arena to draw the faster, floating Judge away from the others. Leave glowing ground runes before attacking. Once the Judge falls, switch to strike or fire and separate the two melee enemies."
  ]
];
pages.push(...additionalBosses.map(([id,zh,en,area,areaEn,weak,weakEn,tips,tipsEn])=>['bosses/'+id,zh,en,[['武器与属性弱点',weak],['位置',area],['打法',tips]],[['Weapons and weaknesses',weakEn],['Location',areaEn],['Strategy',tipsEn]]]));
const bossDetailNotes = {
  'the-sodden-knight': {
    defense: [0, 180, -50, 0, 150, 0, 0],
    zh: [['武器选择', '优先用锤或钉头锤。手头有火焰附魔时可以配合钝击武器使用。']],
    en: [['Weapon choice', 'Favor a hammer or mace. Add a fire buff if you have one.']],
  },
  'the-queen-of-smiles': {
    defense: [250, 50, 50, 50, 500, -50, 50],
    zh: [['武器选择', '优先用出手快的斩击武器，可配合神圣附魔。毒防御为 500，毒匕首可换成普通斩击武器。']],
    en: [['Weapon choice', 'Favor a fast slashing weapon with a holy buff. With 500 poison defense, a regular slashing weapon is a better choice than a poison dagger.']],
  },
  'kraekan-wyrm': {
    defense: [100, 250, 50, 50, 500, 50, 50],
    zh: [['武器选择', '优先用钝击武器。火焰、雷电、神圣和奥术防御都是 50，可按手头的附魔选。']],
    en: [['Weapon choice', 'Favor strike damage. Fire, lightning, holy and arcane defense are all 50, so use whichever buff you have.']],
  },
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
        "带已经强化的锤或钉头锤，优先靠物理钝击。进场坠落后先走位，等首领收招再回血。若已加入黄金教，可以用黄金酒强化物理输出。"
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
        "第二阶段：人体树本体",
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
function renderDuoDefense(en) {
  const labels = en ? ['Mode','Strike','Slash','Fire','Lightning','Poison','Holy','Arcane'] : ['模式','钝击','斩击','火焰','雷电','毒','神圣','奥术'];
  const modes = en ? ['Classic', 'Enhanced'] : ['经典', '增强'];
  const bosses = [
    [en ? 'The Unskinned' : '无皮者', en ? 'In Classic, use a slashing sword or greatsword with an elemental buff. In Enhanced, strike and slash are equally effective. All five nonphysical damage types are effective in both modes.' : '经典模式优先用剑或大剑等斩击武器。增强模式下，钝击和斩击效果相同。两种模式下，火焰、雷电、毒、神圣和奥术都有效。', [[500,0,-50,-50,-50,-50,-50],[50,50,-40,-40,-40,-40,-40]]],
    [en ? 'The Architect' : '创造者', en ? 'Favor a slashing sword or scythe with an arcane buff. Fire, lightning, poison and holy face 250 defense in both modes.' : '优先用剑或镰刀等斩击武器，搭配奥术附魔。两种模式下，火焰、雷电、毒和神圣抗性均为 250。', [[500,0,250,250,250,250,-50],[300,0,250,250,250,250,-40]]],
  ];
  const headers = labels.map(label => `<th scope="col">${label}</th>`).join('');
  return bosses.map(([name, recommendation, defenses], index) => {
    const heading = `boss-defense-${index + 1}`;
    const rows = defenses.map((values, mode) => `<tr><th scope="row">${modes[mode]}</th>${values.map(value => `<td>${value}</td>`).join('')}</tr>`).join('');
    return `<section><h2 id="${heading}">${name}</h2><p>${recommendation}</p><div class="salt-defense-scroll" role="region" aria-labelledby="${heading}" tabindex="0"><table class="salt-defense-table" aria-labelledby="${heading}"><thead><tr>${headers}</tr></thead><tbody>${rows}</tbody></table></div></section>`;
  }).join('');
}

function renderBossDetail(section,en){
  if (section === 'bosses/the-unskinned') return renderDuoDefense(en);
  const note = bossDetailNotes[section.split('/')[1]];
  if (!section.startsWith('bosses/') || !note) return '';
  const labels = en ? ['Strike','Slash','Fire','Lightning','Poison','Holy','Arcane'] : ['钝击','斩击','火焰','雷电','毒','神圣','奥术'];
  const bodyNote = section === 'bosses/the-tree-of-men' ? (en ? ' These values apply to the Tree’s main body.' : '表内数值为人体树本体防御。') : '';
  const title = en ? 'Defense values' : '防御数值';
  const headers = labels.map(label => `<th scope="col">${label}</th>`).join('');
  const values = note.defense.map(value => `<td>${value}</td>`).join('');
  const table = `<section><h2 id="boss-defense-heading">${title}</h2><p>${en ? 'Lower values are better for your attacks.' : '数值越低，越适合用对应伤害。'}${bodyNote}</p>
    <div class="salt-defense-scroll" role="region" aria-labelledby="boss-defense-heading" tabindex="0">
      <table class="salt-defense-table" aria-labelledby="boss-defense-heading"><thead><tr>${headers}</tr></thead><tbody><tr>${values}</tr></tbody></table>
    </div></section>`;
  return table + note[en?'en':'zh'].map(([heading,body])=>'<section><h2>'+heading+'</h2><p>'+body+'</p></section>').join('');
}

pages.push(['weapon-buffs', '附魔', 'Weapon buffs',
  [
    ["附魔怎么用", "先装备要附魔的武器，再从快捷栏使用道具，或在安全空档施法。附加攻击值与最终命中伤害不同，实伤还受敌人抗性影响。"],
    ["火焰", "使用火油，持续 30 秒。"],
    ["雷电", "使用电石，持续 30 秒。"],
    ["神圣", "使用祝福书页，持续 30 秒。"],
    ["奥术", "使用浸染书页，持续 30 秒。给武器附魔时远离其他教派的祭坛，以免亵渎避难所。"],
    ["毒附魔", "使用佩斯泥，持续 30 秒。用快速连击累积中毒。"],
    ["法术附魔", "施放奥术武器，持续 30 秒。毒刃术也能给武器附毒，下列倍率对应奥术武器。"],
    ["祈祷附魔", "施放祝福武器或神圣祝福武器，两者通常都持续 30 秒。"],
    ["什么时候优先换武器", "打抗斩击的首领时，先试钝击，再考虑附魔。换武器后检查负重和翻滚速度。"],
  ],
  [
    ["How weapon buffs work", "Equip the weapon, then use the buff from the quick bar or cast it during a safe opening. The values below are added attack, before enemy resistance."],
    ["Fire", "Use Pitchfire. Lasts 30 seconds."],
    ["Lightning", "Use Shockstone. Lasts 30 seconds."],
    ["Holy", "Use a Blessed Page. Lasts 30 seconds."],
    ["Arcane", "Use a Stained Page. Lasts 30 seconds. Apply it away from rival altars to avoid desecrating a sanctuary."],
    ["Poison buffs", "Use Pessmud. Lasts 30 seconds. Use quick hits to build poison."],
    ["Spell buffs", "Cast Arcane Weapon. Lasts 30 seconds. Venomous Blade also buffs weapons with poison. The values below refer to Arcane Weapon."],
    ["Prayer buffs", "Cast Blessed Weapon or Divine Blessed Weapon. Both normally last 30 seconds."],
    ["When to swap weapons", "Against slash-resistant bosses, try strike damage first. Recheck equip load and roll speed after swapping weapons."],
  ],
]);
pages.push([
  'weapons', '质变', 'Transmutation',
  [
    ['基础武器', '大剑可先到微笑村庄避难所右侧探索拾取。巨锤可在沉没要塞探索拾取，适合需要钝击的战斗。两类武器都能用作下列配方的底材。'],
    ['质变怎么做', '在避难所供奉石制炼金师，再与炼金师对话选择质变。也可以加入窥伺森林的磐石之根教派，使用该避难所已有的炼金师。提前确认目标武器的技能树等级要求。质变会替换底材、降低一级强化，并可能改变武器子类别。'],
    ['笼罩壁垒', '任意大剑 + 浸湿骑士的灰烬 + 琥珀雕像 + 3500 盐。', ['大剑：微笑村庄避难所右侧拾取。', '浸湿骑士的灰烬：腐烂盛宴的浸湿骑士掉落。', '琥珀雕像：在哈格的洞穴与石制向导同一处洞室拾取。']],
    ['死亡之颚', '任意大剑或巨剪 + 憎恨亡女的束带 + 琥珀雕像 + 3500 盐。', ['大剑：微笑村庄避难所右侧拾取。', '憎恨亡女的束带：哈格的洞穴的怨愤亡者掉落。进洞后可反复击杀这种悬吊的敌人。', '琥珀雕像：在哈格的洞穴与石制向导同一处洞室拾取。']],
    ['黑曜石之柱', '任意巨锤 + 护甲守卫的灰烬 + 琥珀雕像 + 3500 盐。', ['战争巨锤：沉没要塞拾取。', '护甲守卫的灰烬：暴风城堡或遗忘者拱堂的装甲守护者掉落。', '琥珀雕像：在哈格的洞穴与石制向导同一处洞室拾取。']],
    ['太刀', '任意单手剑 + 呕噬兽的胃囊 + 琥珀雕像 + 3500 盐。', ['单手剑：可向石制铁匠购买基础单手剑作为底材。', '呕噬兽的胃囊：沉没要塞或牢笼红厅的呕噬者掉落。', '琥珀雕像：在哈格的洞穴与石制向导同一处洞室拾取。'], '牢笼红厅也能直接拾取成品。'],
    ['铁蜈蚣', '任意鞭 + 宫廷术士的耳朵 + 琥珀雕像 + 3500 盐。', ['牛鞭：猎人初始装备，也可在窥伺森林拾取。', '宫廷术士的耳朵：暴风城堡的宫廷术士掉落。', '琥珀雕像：在哈格的洞穴与石制向导同一处洞室拾取。'], '铁教虔诚度达到二级后，也可向该教派的石制铁匠购买成品。'],
    ['佩斯爪', '任意匕首 + 毒化细胞质的软膏 + 琥珀雕像 + 10000 盐。', ['匕首：盗贼或牧师可直接用初始短刀，也可击杀溺水农夫刷取。', '毒化细胞质的软膏：窥伺森林的毒胞浆掉落。', '琥珀雕像：在哈格的洞穴与石制向导同一处洞室拾取。'], '磐石之根教派虔诚度达到五级后，也可向该教派的石制铁匠购买成品。'],
    ['护卫斧枪', '任意长柄斧 + 狱卒之耳 + 琥珀雕像 + 3500 盐。', ['步兵长柄斧：在土匪小道拾取，可用作长柄斧底材。', '狱卒之耳：牢笼红厅的狱卒掉落。', '琥珀雕像：在哈格的洞穴与石制向导同一处洞室拾取。'], '马尔的飘浮城堡也能直接拾取成品。'],
  ],
  [
    ['Base weapons', 'Find the Kureimoa to the right of the Village of Smiles sanctuary. Find the Warhammer in the Sunken Keep for strike damage. Both can serve as bases for the recipes below.'],
    ['How to transmute', 'Offer a Stone Alchemist at a sanctuary and choose Transmute when speaking to the alchemist. You can also join the Stone Roots in the Watching Woods and use the alchemist already at their sanctuary. Check the target weapon’s skill requirement first. Transmutation replaces the base, lowers its upgrade level by one, and can change its subtype.'],
    ['Shrouded Bulwark', 'Any greatsword + Sodden Knight’s Ashes + Amber Idol + 3,500 salt.', ['Greatsword: Pick it up to the right of the Village of Smiles sanctuary.', 'Sodden Knight’s Ashes: Defeat the Sodden Knight in the Festering Banquet.', 'Amber Idol: Pick it up in the same cave as the Stone Guide in Hager’s Cavern.']],
    ['Jaws of Death', 'Any greatsword or greatscissor + Wrathful Dead’s Bindings + Amber Idol + 3,500 salt.', ['Greatsword: Pick it up to the right of the Village of Smiles sanctuary.', 'Wrathful Dead’s Bindings: Dropped by the hanging Wrathful Dead in Hager’s Cavern. You can farm these enemies for the drop.', 'Amber Idol: Pick it up in the same cave as the Stone Guide in Hager’s Cavern.']],
    ['Obsidian Pillar', 'Any greathammer + Armored Guardian’s Ashes + Amber Idol + 3,500 salt.', ['Greathammer: Pick up the Warhammer in the Sunken Keep.', 'Armored Guardian’s Ashes: Dropped by Armor Guardians in the Castle of Storms or the Dome of the Forgotten.', 'Amber Idol: Pick it up in the same cave as the Stone Guide in Hager’s Cavern.']],
    ['Tachi', 'Any sword + Retchfeeder Maw + Amber Idol + 3,500 salt.', ['Sword: Buy an Arming Sword from a Stone Blacksmith to use as the base.', 'Retchfeeder Maw: Dropped by Retchfeeders in the Sunken Keep or Red Hall of Cages.', 'Amber Idol: Pick it up in the same cave as the Stone Guide in Hager’s Cavern.'], 'You can also pick up a Tachi in the Red Hall of Cages.'],
    ['Steel Centipede', 'Any whip + Court Sorcerer’s Ear + Amber Idol + 3,500 salt.', ['Bullwhip: Starting equipment for the Hunter. You can also pick one up in the Watching Woods.', 'Court Sorcerer’s Ear: Dropped by Court Sorcerers in the Castle of Storms.', 'Amber Idol: Pick it up in the same cave as the Stone Guide in Hager’s Cavern.'], 'The Iron Ones’ Stone Blacksmith also sells it at devotion level 2.'],
    ['Pessklaw', 'Any dagger + Poison Cytoplasm Gel + Amber Idol + 10,000 salt.', ['Dagger: Use the Thief or Cleric starting dirk, or farm Drowned Peasants for one.', 'Poison Cytoplasm Gel: Dropped by Poison Cytoplasms in the Watching Woods.', 'Amber Idol: Pick it up in the same cave as the Stone Guide in Hager’s Cavern.'], 'The Stone Roots’ Stone Blacksmith also sells it at devotion level 5.'],
    ['Guardsman’s Halberd', 'Any poleaxe + Gaoler’s Ear + Amber Idol + 3,500 salt.', ['Infantry Pollaxe: Pick it up in Bandit’s Pass and use it as the base.', 'Gaoler’s Ear: Dropped by Gaolers in the Red Hall of Cages.', 'Amber Idol: Pick it up in the same cave as the Stone Guide in Hager’s Cavern.'], 'You can also pick one up in Mal’s Floating Castle.'],
  ],
]);

const inventoryLists = {
  'weapon-list': ['武器', 'Weapons', ['Weapons']],
  'equipment-list': ['装备', 'Armor', ['Armors']],
  'shield-list': ['盾牌', 'Shields', ['Shields']],
  'ring-list': ['戒指', 'Rings', ['Rings']],
  'charm-list': ['护符', 'Charms', ['Charms']],
  'item-list': ['物品', 'Items', ['Keys', 'Key Items', 'Stone Figures', 'Black Pearls', 'Gray Pearls']],
  'magic-list': ['魔法', 'Magic', ['Spells', 'Incantations']],
  'prayer-list': ['祈祷', 'Prayers', ['Prayers']],
};
for (const [id, [zh, en]] of Object.entries(inventoryLists)) {
  pages.push([id, zh, en, [], []]);
}

const weaponTypes = {
  Sword: '单手剑', Greatsword: '大剑', Dagger: '匕首',
  Axe: '斧', Greataxe: '大斧', Hammer: '锤', Greathammer: '巨锤',
  Spear: '长矛', Poleaxe: '长柄斧', Reaper: '镰刀', Whip: '鞭',
  Staff: '法杖', Bow: '弓', Crossbow: '弩', Pistol: '手枪',
  Greatscissor: '巨剪', SwordWhip: '鞭剑',
};
const weaponLicenseGroups = [
  [['Sword', 'Greatsword', 'Greatscissor'], '剑士', 'Swordfighter'],
  [['Dagger'], '刺客', 'Assassin'],
  [['Axe', 'Hammer'], '狂战士', 'Berzerker'],
  [['Greataxe', 'Greathammer'], '重锤战士', 'Heavy Macefighter'],
  [['Spear', 'Poleaxe', 'Reaper'], '斧枪手', 'Halberdier'],
  [['Whip', 'SwordWhip'], '猎人', 'Hunter'],
  [['Staff'], '引导者', 'Channeler'],
  [['Bow'], '弓箭手', 'Archer'],
  [['Crossbow', 'Pistol'], '弩手', 'Marksman'],
];
const transmutationOnlyWeapons = new Set(['Shrouded Bulwark', 'Jaws of Death', 'Obsidian Pillar']);

function renderWeaponLicense(type, {rank, magicLicense}, en) {
  const [, zh, english] = weaponLicenseGroups.find(([types]) => types.includes(type));
  const license = rank ? (en ? `Class ${rank} ${english}` : `等级${rank}${zh}`) : (en ? 'None' : '无需牌照');
  const magic = magicLicense ? (en ? ` + Class ${magicLicense} Magic User` : ` + 等级${magicLicense}魔法使用者`) : '';
  return license + magic;
}

const weaponDamageLabels = {
  slash: ['斩击', 'Slash'],
  strike: ['钝击', 'Strike'],
  fire: ['火焰', 'Fire'],
  lightning: ['雷电', 'Lightning'],
  poison: ['毒', 'Poison'],
  holy: ['神圣', 'Holy'],
  arcane: ['奥术', 'Arcane'],
  ammo: ['取决于弹药', 'Depends on ammunition'],
  spell: ['取决于所用法术', 'Depends on the spell'],
};

const weaponSources = {
  Kureimoa: ['在微笑村庄避难所右侧拾取。\n三神或铁教虔诚度达到二级后，可向石制铁匠以1500金币购买。', 'Pick it up right of the Village of Smiles sanctuary.\nAt devotion 2, buy it for 1,500 gold from a Three or Iron Ones Stone Blacksmith.'],
  Warhammer: ['在沉没要塞拾取。', 'Pick it up in the Sunken Keep.'],
  Bullwhip: ['在窥伺森林拾取。\n选择猎人职业时随初始装备获得。', 'Pick it up in the Watching Woods.\nReceive it as starting equipment for the Hunter.'],
  'Infantry Pollaxe': ['在土匪小道拾取。', 'Pick it up in Bandits’ Pass.'],
  "Woodsman's Axe": ['虔诚度一级时，可向石制铁匠以500金币购买。', 'Buy it for 500 gold from a Stone Blacksmith at devotion 1.'],
  'Varangian Spatha': ['虔诚度一级时，可向石制铁匠以1500金币购买。', 'Buy it for 1,500 gold from a Stone Blacksmith at devotion 1.'],
  'Platoon Crossbow': ['虔诚度一级时，可向石制铁匠以1500金币购买。', 'Buy it for 1,500 gold from a Stone Blacksmith at devotion 1.'],
  'Bloodwood Crossbow': ['磐石之根虔诚度达到二级后，可向石制铁匠以5000金币购买。', 'Buy it for 5,000 gold from a Stone Roots Stone Blacksmith at devotion 2.'],
  'Kaltic Razor': ['磐石之根虔诚度达到四级后，可向石制铁匠以5000金币购买。', 'Buy it for 5,000 gold from a Stone Roots Stone Blacksmith at devotion 4.'],
  'Aster Monolith': ['火天守护者虔诚度达到五级后，可向石制铁匠以16500金币购买。', 'Buy it for 16,500 gold from a Keepers of Fire and Sky Stone Blacksmith at devotion 5.'],
  'Stardust Spire': ['火天守护者虔诚度达到七级后，可向石制铁匠以20000金币购买。\n用任意长矛、空刃的骨灰、琥珀雕像和3500盐质变。', 'Buy it for 20,000 gold from a Keepers of Fire and Sky Stone Blacksmith at devotion 7.\nTransmute any spear with Vacant Blades’ Ashes, an Amber Idol and 3,500 salt.'],
  Tachi: ['在牢笼红厅拾取。', 'Pick it up in the Red Hall of Cages.'],
  "Guardsman's Halberd": ['在马尔的飘浮城堡拾取。', 'Pick it up in Mal’s Floating Castle.'],
  'Steel Centipede': ['铁教虔诚度达到二级后，可向石制铁匠以5000金币购买。', 'Buy it for 5,000 gold from an Iron Ones Stone Blacksmith at devotion 2.'],
  Pessklaw: ['磐石之根虔诚度达到五级后，可向石制铁匠以15000金币购买。', 'Buy it for 15,000 gold from a Stone Roots Stone Blacksmith at devotion 5.'],
  'Outlaw Greataxe': ['完成费恩*基里昂的委托，两次回答依次选「否」「是」。', 'Complete Ferngilligan’s quest and answer No, then Yes.'],
};

function renderWeaponList(en, base) {
  const recipes = weaponRecipes(en);
  const catalog = new Map();
  for (const marker of inventoryMarkers.filter(entry => entry.group === 'Weapons')) {
    const [, name, type] = marker.tooltip.match(/^(.*?) - (\w+) \d+$/);
    if (!catalog.has(name)) catalog.set(name, {type: type === 'Pollaxe' ? 'Poleaxe' : type, markers: []});
    catalog.get(name).markers.push(marker.id);
  }
  for (const [index, [name]] of weaponRecipes(true).entries()) {
    const key = name.replaceAll('’', "'");
    if (!catalog.has(key)) catalog.set(key, {type: weaponRecipeTypes[index], markers: []});
    catalog.get(key).recipe = index;
  }
  const byType = new Map();
  for (const [name, entry] of catalog) {
    const data = weaponDetails[name];
    const label = en ? entry.type.replace('SwordWhip', 'Sword whip') : weaponTypes[entry.type];
    if (!byType.has(label)) byType.set(label, []);
    const pickup = entry.markers.map((id, index) =>
      `<a href="${base}interactive-map/?marker=${encodeURIComponent(id)}" target="_blank" rel="noopener noreferrer">${en ? 'Pickup location' : '拾取位置'}${entry.markers.length > 1 ? ` ${index + 1}` : ''}</a>`
    ).join(' · ');
    const shop = weaponSources[name]?.[en ? 1 : 0];
    const recipe = recipes[entry.recipe];
    const recipeLink = recipe ? ` <a href="${base}weapons/#recipe-${entry.recipe + 1}">${en ? 'Transmutation recipe' : '查看质变配方'} →</a>` : '';
    const headings = en
      ? ['Combat mode', 'Base attack', 'Damage type', 'Weight', 'Weapon class', 'Required license']
      : ['战斗模式', '基础攻击', '伤害类型', '重量', '武器等级', '牌照需求'];
    const stats = [[en ? 'Classic Combat' : '经典战斗', data.classic], [en ? 'Enhanced Combat' : '强化战斗', data.enhanced]];
    const statRows = stats.map(([mode, values]) => {
      const damageTypes = values.damageTypes.map(type => weaponDamageLabels[type][en ? 1 : 0]).join(en ? ' / ' : '、');
      return `<tr><th scope="row">${mode}</th><td><strong>${values.damage}</strong></td><td>${damageTypes}</td><td>${values.weight}</td><td>${values.rank}</td><td>${renderWeaponLicense(entry.type, values, en)}</td></tr>`;
    }).join('');
    const statPanel = `<div class="salt-weapon-stat-scroll"><table class="salt-weapon-stats" aria-label="${escape(en ? name : data.zh)}"><thead><tr>${headings.map(heading => `<th scope="col">${heading}</th>`).join('')}</tr></thead><tbody>${statRows}</tbody></table></div>`;
    const methods = shop ? shop.split('\n').map(escape) : [];
    if (pickup) {
      if (/^(在.+拾取|Pick it up)/.test(shop || '')) methods[0] += ` ${pickup}`;
      else methods.unshift(`${en ? 'Pick it up in the world.' : '在地图中拾取。'} ${pickup}`);
    }
    if (transmutationOnlyWeapons.has(name)) {
      methods.push(`${en ? 'Available only through transmutation.' : '只能通过质变获得。'}${recipeLink}`);
    } else if (recipe) {
      methods.push(`${en ? 'Available through transmutation.' : '可通过质变获得。'}${recipeLink}`);
    }
    const acquisition = methods.map((method, index) =>
      `<li><strong>${en ? 'Method' : '方式'}${methods.length > 1 ? ' ' + (index + 1) : ''}</strong> · ${method}</li>`
    ).join('');
    byType.get(label).push(`<div class="salt-weapon-detail salt-weapon-card"><h3>${escape(en ? name : data.zh)}</h3>${statPanel}<p>${escape(data.description[en ? 'en' : 'zh'])}</p><p><strong>${en ? 'How to obtain' : '获取方式'}</strong></p><ul class="salt-weapon-methods">${acquisition}</ul></div>`);
  }
  const groups = [...byType].sort(([a], [b]) => a.localeCompare(b, en ? 'en' : 'zh-CN'));
  const heading = en ? 'Browse weapon types' : '按武器类型查找';
  return `<nav class="salt-weapon-types" aria-label="${heading}">${groups.map(([name], index) => `<a href="#weapon-type-${index + 1}">${escape(name)}</a>`).join('')}</nav>${groups.map(([name, cards], index) => `<section id="weapon-type-${index + 1}"><h2>${escape(name)}</h2>${cards.join('')}</section>`).join('')}`;
}

const inventorySources = {
  'Fortress Key': ['击败腐烂盛宴的浸湿骑士后获得。', 'Defeat the Sodden Knight in the Festering Banquet.'],
  'Mossy Key': ['击败窥伺森林的疯狂炼金师后获得。', 'Defeat the Mad Alchemist in the Watching Woods.'],
  'Spiked Key': ['击败哈格的洞穴的开膛空壳后获得。', 'Defeat the Disemboweled Husk in Hager’s Cavern.'],
  'Vertigo Brand': ['在沉没要塞与真小丑交谈。', 'Speak to the real jester in Sunken Keep.'],
  'Shadowflip Brand': ['击败克拉肯巨龙后，在暴风城堡与绝望盗贼交谈。', 'After the Kraekan Wyrm, speak to the Despondent Thief in the Castle of Storms.'],
  'Redshift Brand': ['击败恶臭污秽兽后，在恶臭沼泽与猎人交谈。', 'After That Stench Most Foul, speak to the hunter in the Mire of Stench.'],
  'Hardlight Brand': ['击败第三羔羊后，在遗忘者拱堂与贤者卢娜交谈。', 'After the Third Lamb, speak to Luna Sage in the Dome of the Forgotten.'],
  'Dart Brand': ['击败干枯君王后，在沙尘庙塔与黑沙术士交谈。', 'After the Dried King, speak to the Black Sands Sorcerer in the Ziggurat of Dust.'],
  'Divine Blessed Weapon': ['在哈格的洞穴拾取。\n黛瓦拉之光虔诚度达到六级后，可向石制牧师购买。', 'Pick it up in Hager’s Cavern.\nBuy it from a Devara’s Light Stone Cleric at devotion 6.'],
  'Bell of Return': ['可在地图中拾取。\n可向避难所的石制商人购买。', 'Pick it up in the world.\nBuy it from a Stone Merchant.'],
  Torch: ['可在地图中拾取。\n可向避难所的石制商人购买。', 'Pick it up in the world.\nBuy it from a Stone Merchant.'],
};

const damageLabels = {
  zh: ['钝击','斩击','火焰','雷电','毒','神圣','奥术'],
  en: ['Strike','Slash','Fire','Lightning','Poison','Holy','Arcane'],
};
const resistanceRings = [null, 'Dancing Ring', 'Impen Crest Ring', 'Goldenstone Ring', 'Vile Vines Ring', 'Shroud Ring', 'Faithful Ring'];
const equipmentId = key => 'equipment-' + key.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');

function renderEquipmentStats(data, shield, en) {
  if (!data?.stats && !data?.parts) return '';
  const labels = damageLabels[en ? 'en' : 'zh'];
  const caption = en ? 'Classic mode · Before upgrades' : '经典模式 · 未强化';
  const stats = data.parts || [{...data.stats, zh: data.zh, en: ''}];
  const columns = [
    ...(data.parts ? [en ? 'Piece' : '部件'] : []),
    en ? 'Weight' : '重量',
    shield ? (en ? 'Block stability' : '格挡稳定性') : (en ? 'Poise' : '韧性'),
    ...labels,
  ];
  const headers = columns.map(label => `<th scope="col">${label}</th>`).join('');
  const rows = stats.map(part => {
    const best = Math.max(...part.defense);
    const defense = part.defense.map(value => `<td${value === best && best > 0 ? ' class="salt-stat-high"' : ''}>${value}${shield ? '%' : ''}</td>`).join('');
    return `<tr>${data.parts ? `<th scope="row">${escape(en ? part.en : part.zh)}</th>` : ''}<td>${part.weight}</td><td>${part.poise}</td>${defense}</tr>`;
  }).join('');
  return `<div class="salt-defense-scroll" role="region" aria-label="${caption}" tabindex="0"><table class="salt-defense-table salt-equipment-table"><caption>${caption}</caption><thead><tr>${headers}</tr></thead><tbody>${rows}</tbody></table></div>`;
}

const defensiveGear = inventoryMarkers.filter(marker => ['Armors', 'Shields'].includes(marker.group)).flatMap(marker => {
  const key = marker.tooltip.trim().replace(/ - [\w ]+ \d+$/, '');
  const data = inventoryDetails[key];
  if (!data?.parts && !data?.stats) return [];
  const shield = marker.group === 'Shields';
  return (data.parts || [{...data.stats, zh: data.zh, en: key}]).map(part => ({key, shield, ...part}));
});
const recommendationOrder = [4, 3, 2, 5, 6, 0, 1];
const recommendedGear = damageLabels.en.map((_, index) => {
  const sorted = defensiveGear.slice().sort((a, b) => b.defense[index] - a.defense[index] || a.weight - b.weight);
  return {
    armor: sorted.find(gear => !gear.shield),
    light: sorted.find(gear => !gear.shield && gear.weight <= 12),
    shield: sorted.find(gear => gear.shield),
    lightShield: sorted.find(gear => gear.shield && gear.weight <= 12),
  };
});

function recommendGear(damage, en, base, compact) {
  const link = (key, name, page) => {
    const path = compact || page !== 'equipment-list' ? base + page + '/' : '';
    return `<a href="${path}#${equipmentId(key)}">${escape(name)}</a>`;
  };
  const locale = en ? 'en' : 'zh';
  const amount = (gear, index) => `${gear.defense[index]}${gear.shield ? '%' : ''}`;
  const gearName = (gear, index) => `${link(gear.key, gear[locale], gear.shield ? 'shield-list' : 'equipment-list')} (${amount(gear, index)}${compact ? '' : (en ? ` · Wt. ${gear.weight}` : ` · 重量 ${gear.weight}`)})`;
  const rows = damage.map(index => {
    const {armor, light, shield, lightShield} = recommendedGear[index];
    const ring = resistanceRings[index];
    const ringLink = ring && inventoryDetails[ring] ? link(ring, en ? ring : inventoryDetails[ring].zh, 'ring-list') : '';
    const label = damageLabels[locale][index];
    if (compact) {
      const options = [gearName(light, index), gearName(lightShield, index), ringLink].filter(Boolean);
      return `<li><strong>${label}</strong> · ${options.join(' · ')}</li>`;
    }
    const armorOptions = [gearName(armor, index), light !== armor ? gearName(light, index) : ''].filter(Boolean).join('<br>');
    const shieldOptions = [gearName(shield, index), lightShield !== shield ? gearName(lightShield, index) : ''].filter(Boolean).join('<br>');
    return `<tr><th scope="row">${label}</th><td>${armorOptions}</td><td>${shieldOptions}</td><td>${ringLink || '—'}</td></tr>`;
  }).join('');
  const title = en ? 'Defensive gear recommendations' : '防御装备推荐';
  const note = compact
    ? (en ? 'Lighter options for the boss’s incoming damage. Check each item’s location and whether you can obtain it at this point. Shield percentages apply while blocking.' : '按首领招式推荐较轻的装备。点名称可确认当前进度能否取得。盾牌百分比在格挡时生效。')
    : (en ? 'Examples from gear with verified Classic stats. Where a second armor or shield is listed, it weighs 12 or less.' : '从已核对的经典模式装备中选取。防具和盾牌同栏第二件为重量 12 或以下的备选，盾牌数值为格挡百分比。');
  const headers = (en ? ['Damage', 'Armor', 'Shield', 'Ring'] : ['想防的伤害', '防具', '盾牌', '戒指']).map(label => `<th scope="col">${label}</th>`).join('');
  return `<section><h2>${title}</h2><p>${note}</p>${compact ? `<ul>${rows}</ul>` : `<table class="salt-defense-table salt-consumable-table"><thead><tr>${headers}</tr></thead><tbody>${rows}</tbody></table>`}</section>`;
}

const bossDamageOverrides = {
  'the-witch-of-the-lake': [6, 1],
  'the-unskinned': [0, 5],
  'the-forgotten-king': [0, 1, 6],
  'the-untouched-inquisitor': [0, 1],
  'ronin-cran': [0, 1],
  'carsejaw-the-cruel': [0, 1],
};

function renderBossGear(section, en, base) {
  if (!section.startsWith('bosses/')) return '';
  const id = section.slice('bosses/'.length);
  if (id === 'the-unspeakable-deep') return '';
  const marker = inventoryMarkers.find(entry => entry.group === 'Bosses' && entry.tooltip.trim().toLowerCase().replaceAll(' ', '-') === id);
  const attacks = marker?.popup?.match(/Attack Types:<\/b>([^<]*)/)?.[1] || '';
  const damage = bossDamageOverrides[id] || damageLabels.en.flatMap((label, index) =>
    attacks.includes(label) || (index < 2 && attacks.includes('Physical')) ? [index] : []
  );
  return damage.length ? recommendGear(damage, en, base, true) : '';
}

const consumableGroups = [
  ['附魔','Weapon buffs', [
    ['火油','Pitchfire','给当前武器附加火焰伤害。','Adds fire damage to the current weapon.'],
    ['电石','Shockstone','给当前武器附加雷电伤害。','Adds lightning damage to the current weapon.'],
    ['祝福书页','Blessed Page','给当前武器附加神圣伤害。','Adds holy damage to the current weapon.'],
    ['浸染书页','Stained Page','给武器附加奥术伤害。用在其他教派的圣所祭坛附近可触发亵渎。','Adds arcane damage to the weapon. Using it at a rival altar can trigger desecration.'],
    ['佩斯泥','Pessmud','给当前武器附加毒伤害。','Adds poison damage to the current weapon.'],
  ]],
  ['投掷','Throwables', [
    ['飞刀','Throwing Dagger','从远处投掷刀刃伤害敌人。','Hit enemies from a distance.'],
    ['投掷弹','Grenado','投出后爆炸，适合攻击聚在一起的敌人。','Thrown explosive for clustered enemies.'],
    ['毕利安炎瓮','Birian Firepot','投掷火瓮造成火焰伤害。','Throw the pot to deal fire damage.'],
    ['森林尖牙','Forestfang','投掷涂毒飞刀，可累积中毒。','Throw a poisoned blade to build poison.'],
    ['光明壶','Lightvessel','投掷后造成神圣伤害。','Throw it to deal holy damage.'],
  ]],
  ['直接使用','Direct use', [
    ['鲜红碎片','Red Shard','回复生命。','Restores health.'],
    ['解毒剂','Antidote','解除中毒。','Cures poison.'],
    ['火把','Torch','照明。持有对应烙印时，还能显现蓝色平台或穿过红墙。','Lights dark areas and interacts with blue platforms or red barriers if you have the relevant brand.'],
    ['归返铃铛','Bell of Return','回到上次去过的圣所或圣坛。','Returns you to the last sanctuary or shrine you visited.'],
    ['呼唤号角','Calling Horn','传送至有向导的圣所。','Travel to a sanctuary with a guide.'],
    ['战角','Warhorn','暂时加快耐力恢复。','Temporarily improves stamina recovery.'],
    ['金黄酒（黄金酒）','Goldenwine','暂时提升伤害、抗性和金币掉落。短时间连喝会累积中毒。','Temporarily boosts damage, defenses and gold drops. Repeated use builds poison.'],
  ]],
  ['盐包','Salt containers', [
    ['小包盐','Pouch of Salt','使用后获得盐。','Use to gain salt.'],
    ['中包盐','Bundle of Salt','使用后获得盐。','Use to gain salt.'],
    ['大包盐','Bag of Salt','使用后获得盐。','Use to gain salt.'],
    ['小袋盐','Sack of Salt','使用后获得盐。','Use to gain salt.'],
    ['中袋盐','Satchel of Salt','使用后获得盐。','Use to gain salt.'],
    ['大袋盐','Pack of Salt','使用后获得盐。','Use to gain salt.'],
    ['小箱盐','Case of Salt','使用后获得盐。','Use to gain salt.'],
    ['中箱盐','Box of Salt','使用后获得盐。','Use to gain salt.'],
    ['大箱盐','Crate of Salt','使用后获得盐。','Use to gain salt.'],
    ['一柜盐','Chest of Salt','使用后获得盐。','Use to gain salt.'],
  ]],
];
const consumableNames = new Set(consumableGroups.flatMap(([, , items]) => items.map(([, name]) => name)));
const consumableValues = {
  'Throwing Dagger': ['基础斩击 5，实伤受敌方斩击抗性影响。', '5 base slash damage before enemy mitigation.'],
  Grenado: ['投出后延迟爆炸。命中敌人时也要等引信燃尽，可提前投向敌人的移动路线。', 'Explodes after a delay, even if it strikes an enemy. Aim ahead of moving targets.'],
  'Birian Firepot': ['碰到敌人或障碍物即破裂，对落点附近造成火焰伤害。', 'Breaks on contact with an enemy or obstacle, dealing fire damage in a small area around the impact.'],
  Forestfang: ['命中时累积毒素。可连续命中同一目标，直到触发中毒。', 'Builds up poison on hit. Land successive throws on the same target to trigger poisoning.'],
  Lightvessel: ['碰到敌人或障碍物时破裂，在小范围内造成多段神圣伤害。', 'Breaks on contact with an enemy or obstacle and deals multiple hits of holy damage in a small area.'],
  'Red Shard': ['10 秒内回复最大生命值的 20%。', 'Restores 20% of maximum HP over 10 seconds.'],
  Antidote: ['一次解除当前中毒。', 'One dose clears current poisoning.'],
  Torch: ['点燃时消耗耐久，剩余量显示在屏幕左下角。收起会暂停消耗，下次点燃时继续使用同一支。', 'A lit torch consumes durability, shown in the lower-left HUD. Putting it away pauses consumption and preserves the remaining fuel.'],
  'Bell of Return': ['每次消耗 1 个，返回最近的圣所或圣坛。', 'Consumes one bell to return to the last sanctuary or shrine.'],
  'Calling Horn': ['每次消耗 1 个，传送到选定的圣所。', 'Consumes one horn to travel to the selected sanctuary.'],
  Warhorn: ['持续 30 秒。增强模式还提升 50% 韧性。', 'Lasts 30 seconds. Enhanced mode also grants +50% poise.'],
  Goldenwine: ['经典模式持续 60 秒：物理伤害 +50%，物理防御 +200，魔法防御 +100，金币掉落 +100%。', 'Classic mode, 60 seconds: +50% physical damage, +200 physical defense, +100 magic defense and +100% gold dropped.'],
};
const saltContainerAmounts = [100, 250, 500, 800, 1200, 2000, 3000, 5000, 7500, 10000];
const consumableSources = {
  "Pitchfire": [["购买","三神商人石像，虔诚度 1。","Buy","The Three’s Stone Merchant, devotion 1."],["掉落","余烬头骨。","Drop","Emberskull."]],
  "Shockstone": [["购买","三神商人石像，虔诚度 2。","Buy","The Three’s Stone Merchant, devotion 2."],["拾取","牢笼红厅上层，和一份大包盐在同一平台。","Pickup","Upper Red Hall of Cages, on the platform with a Bag of Salt."],["掉落","苍白女巫、低语女。","Drop","Pale Witch, Whisperlady."]],
  "Blessed Page": [["购买","黛瓦拉之光的商人石像，虔诚度 1。","Buy","Devara’s Light Stone Merchant, devotion 1."],["拾取","微笑村庄可拾取。","Pickup","Found in the Village of Smiles."],["掉落","宫廷魔法师、巫妖。","Drop","Court Sorcerer, Lietch."]],
  "Stained Page": [["购买","背叛者教团的商人石像，虔诚度 1。","Buy","Order of the Betrayer Stone Merchant, devotion 1."],["掉落","狱卒、黏土幻影、低语男。","Drop","Gaoler, Clay Phantom, Whisperman."]],
  "Pessmud": [["购买","磐石之根的商人石像，虔诚度 1。","Buy","Stone Roots Stone Merchant, devotion 1."],["掉落","溺水土匪、膨胀巨怪、狱卒、恶臭齿荚。","Drop","Drowned Bandit, Bloated Monstrosity, Gaoler, Stenchpod."]],
  "Throwing Dagger": [["购买","强化战斗中，各教派商人石像出售。","Buy","Stone Merchants in Enhanced Combat."],["掉落","溺水农夫。","Drop","Drowned Peasant."]],
  "Grenado": [["购买","铁教商人石像，虔诚度 2。","Buy","Iron Ones Stone Merchant, devotion 2."],["掉落","溺水袭击者。","Drop","Drowned Raider."]],
  "Birian Firepot": [["购买","三神商人石像，虔诚度 1。","Buy","The Three’s Stone Merchant, devotion 1."],["掉落","溺水狂战士、余烬头骨、头笼人等。","Drop","Drowned Berzerker, Emberskull, Caged Man, among others."]],
  "Forestfang": [["购买","磐石之根的商人石像，虔诚度 1。","Buy","Stone Roots Stone Merchant, devotion 1."],["拾取","沉没要塞避难所左侧建筑内，爬梯后拾取。","Pickup","Climb the ladder inside the building left of the Sunken Keep sanctuary."],["掉落","麻风信徒、床蛛、落蛛。","Drop","Lepris, Bedspider, Dropspider."]],
  "Lightvessel": [["购买","黛瓦拉之光的商人石像，虔诚度 1。","Buy","Devara’s Light Stone Merchant, devotion 1."],["掉落","头笼人。","Drop","Caged Man."]],
  "Red Shard": [["购买","三神商人石像，虔诚度 1。","Buy","The Three’s Stone Merchant, devotion 1."],["掉落","溺水士兵、溺水农夫、腐烂步行者等。","Drop","Drowned Soldier, Drowned Peasant, Rotten Walker, among others."]],
  "Antidote": [["购买","三神商人石像，虔诚度 1。","Buy","The Three’s Stone Merchant, devotion 1."],["掉落","麻风信徒。","Drop","Lepris."]],
  "Torch": [["购买","三神商人石像，虔诚度 1。","Buy","The Three’s Stone Merchant, devotion 1."],["掉落","溺水士兵、溺水农夫、余烬头骨等。","Drop","Drowned Soldier, Drowned Peasant, Emberskull, among others."]],
  "Bell of Return": [["购买","三神商人石像，虔诚度 1。","Buy","The Three’s Stone Merchant, devotion 1."]],
  "Calling Horn": [["购买","向避难所的向导购买。","Buy","Purchase from a sanctuary Guide."]],
  "Warhorn": [["购买","铁教僧侣石像，虔诚度 1。","Buy","Iron Ones Stone Cleric, devotion 1."],["掉落","腐坏袭击者。","Drop","Rotten Raider."]],
  "Goldenwine": [["虔诚奖励","向黄金教领袖交战利品提高虔诚度时选择，之后在黄金教避难所休息可补充。","Devotion reward","Select it when raising devotion with the House of Splendor leader. Replenishes when resting at its sanctuaries."]],
  "Pouch of Salt": [["购买","三神商人石像，虔诚度 1。","Buy","The Three’s Stone Merchant, devotion 1."],["掉落","经典战斗中，膨胀巨怪可掉落。","Drop","Bloated Monstrosity in Classic Combat."]],
  "Bundle of Salt": [["掉落","无盐者。","Drop","Saltless."]],
  "Bag of Salt": [["掉落","无盐者。","Drop","Saltless."]],
  "Sack of Salt": [["拾取","暴风城堡、哈格的洞穴等地。","Pickup","Castle of Storms and Hager’s Cavern, among other areas."],["掉落","银白骑士。","Drop","White Knight."]],
  "Satchel of Salt": [["拾取","土匪小道，用锈铜钥匙开小房间的门，和亡命者巨斧一起取得。","Pickup","Unlock the small room in Bandit’s Pass with the Bronze Key. It is beside the Outlaw Greataxe."]],
  "Pack of Salt": [["拾取","沉没要塞避难所左侧建筑内，打开左端假墙，到外侧平台拾取。","Pickup","Open the hidden wall inside the building left of the Sunken Keep sanctuary and check the outside ledge."]],
  "Case of Salt": [["拾取","漆黑森林，借疾跃烙印跨过高处平台，在屋顶拾取。","Pickup","Use Dart to cross the high platforms in Pitchwoods and collect it on the roof."]],
  "Box of Salt": [["拾取","漆黑森林，击败残酷卡司迦后继续向右，跳上高处平台。","Pickup","After Carsejaw in Pitchwoods, head right and climb onto the elevated platforms."]],
  "Crate of Salt": [["拾取","众神墓穴入口一带，从稻草人处向左越过大缺口后拾取。","Pickup","Near the entrance to the Crypt of Dead Gods, jump across the large gap past the Scarecrow."]],
  "Chest of Salt": [["拾取","静默皇宫，终战前用影跃和疾跃爬上悬空平台。","Pickup","In the Still Palace, use Shadowflip and Dart to reach the floating platforms before the final boss."]],
};
pages.push(['consumables', '道具', 'Consumables',
  [['道具用途', '按使用方式查找常用道具。']],
  [['Consumable uses', 'Find common items by how they are used.']],
]);

const weaponBuffItems = [
  ['Pitchfire', ['三神的虔诚奖励可选帝国火油。', 'The Three offers Imperial Pitchfire as a devotion reward.']],
  ['Shockstone', ['三神的虔诚奖励可选帝国电石。', 'The Three offers Imperial Shockstone as a devotion reward.']],
  ['Blessed Page'],
  ['Stained Page'],
  ['Pessmud', ['磐石之根的虔诚奖励可选苔藓佩斯泥。', 'The Stone Roots offers Mossy Pessmud as a devotion reward.']],
];

function renderWeaponBuffDetails(index, en) {
  const locale = en ? 1 : 0;
  const item = weaponBuffItems[index - 1];
  let effects;
  let sources;
  if (item) {
    const [name, reward] = item;
    effects = [
      en ? 'Adds 100% of the weapon’s base attack.' : '附加值为武器基础攻击的 100%。',
      en ? 'Normally adds 35% of the weapon’s total attack (including stat scaling).' : '通常附加武器总攻击（包含属性补正）的 35%。',
    ];
    if (name === 'Pessmud') effects[0] += en
      ? ' Mossy Pessmud adds the same amount and lasts 60 seconds.'
      : '苔藓佩斯泥的附加量相同，持续 60 秒。';
    sources = consumableSources[name].map(source => [source[en ? 2 : 0], source[en ? 3 : 1]]);
    if (reward) sources.push([en ? 'Devotion reward' : '虔诚奖励', reward[locale]]);
  } else if (index === 6) {
    effects = en
      ? ['Arcane Weapon adds base attack × 60% × (1 + Magic × 2%).', 'Arcane Weapon starts at 22.5% of total attack (including stat scaling) and reaches 45% at 50 Magic.']
      : ['奥术武器附加基础攻击 × 60% ×（1 + 魔法属性 × 2%）。', '奥术武器从总攻击（包含属性补正）的 22.5% 起算，魔法属性达到 50 时为 45%。'];
    sources = [[en ? 'Buy' : '购买', en
      ? 'Buy Arcane Weapon from The Three’s Stone Mage at devotion 1. Buy Venomous Blade from the Stone Roots’ Stone Mage at devotion 1.'
      : '奥术武器可向三神的法师石像购买。毒刃术可向磐石之根的法师石像购买，均为虔诚度 1。']];
  } else if (index === 7) {
    effects = en
      ? ['Blessed Weapon and Divine Blessed Weapon add 60% and 100% of base attack, respectively, multiplied by (1 + Wisdom × 2%).', 'The two prayers start at 22.5% and 30% of total attack (including stat scaling) and reach 45% and 60%, respectively, at 50 Wisdom.']
      : ['祝福武器、神圣祝福武器分别以基础攻击的 60%、100% 起算，再乘以（1 + 信仰属性 × 2%）。', '两种祈祷分别从总攻击（包含属性补正）的 22.5%、30% 起算，信仰达到 50 时分别为 45%、60%。'];
    sources = [
      [en ? 'Buy' : '购买', en ? 'Buy Blessed Weapon from a Stone Cleric at devotion 1. Devara’s Light sells Divine Blessed Weapon at devotion 6.' : '祝福武器可在虔诚度 1 时向僧侣石像购买。神圣祝福武器由黛瓦拉之光的僧侣石像在虔诚度 6 出售。'],
      [en ? 'Pickup' : '拾取', en ? 'Blessed Weapon is in the Sunken Keep. Divine Blessed Weapon is in Hager’s Cavern.' : '祝福武器可在沉没要塞拾取，神圣祝福武器可在哈格的洞穴拾取。'],
    ];
  } else return '';
  const modes = en ? ['Classic Combat', 'Enhanced Combat'] : ['经典战斗', '强化战斗'];
  return `<div class="salt-accessory-effect"><p><strong>${en ? 'Effect' : '效果'}</strong></p>${effects.map((effect, i) => `<p><strong>${modes[i]}</strong> · ${effect}</p>`).join('')}</div><p><strong>${en ? 'How to obtain' : '获取方式'}</strong></p><ul class="salt-weapon-methods">${sources.map(([method, detail]) => `<li><strong>${method}</strong> · ${detail}</li>`).join('')}</ul>`;
}

function renderConsumables(en, base) {
  const navigation = consumableGroups.map(([zh, english], index) => `<a href="#salt-consumables-${index}">${en ? english : zh}</a>`).join('');
  return `<nav class="salt-weapon-types" aria-label="${en ? 'Jump to category' : '跳转到分类'}">${navigation}</nav>` + consumableGroups.map(([zh, english, items], index) => {
    const id = `salt-consumables-${index}`;
    const heads = en ? ['Item', 'Use', 'Effect per use', 'How to obtain'] : ['道具', '用途', '单次效果', '获取方式'];
    if (index === 0) heads.splice(2, 1);
    const header = heads.map(label => `<th scope="col">${label}</th>`).join('');
    const rows = items.map((item, position) => {
      const name = item[1];
      const locations = inventoryMarkers.filter(marker => marker.tooltip.trim().replace(/ x\d+$/, '') === name);
      const links = locations.map((marker, i) =>
        `<a href="${base}interactive-map/?marker=${encodeURIComponent(marker.id)}" target="_blank" rel="noopener noreferrer">${en ? 'Location' : '位置'} ${i + 1}</a>`
      ).join(' · ');
      const methods = consumableSources[name].map(source => [source[en ? 2 : 0], source[en ? 3 : 1]]);
      if (links) {
        const pickup = en ? 'Pickup' : '拾取';
        const existing = methods.find(([label]) => label === pickup);
        if (existing) existing[1] += ` ${links}`;
        else methods.push([pickup, links]);
      }
      const acquisition = methods.map(([label, detail]) => `<li><strong>${label}</strong> · ${detail}</li>`).join('');
      const amount = index === 3 ? (en ? `+${saltContainerAmounts[position]} salt` : `获得 ${saltContainerAmounts[position]} 盐`) : consumableValues[name]?.[en ? 1 : 0];
      return `<tr><th scope="row">${item[en ? 1 : 0]}</th><td>${item[en ? 3 : 2]}</td>${index > 0 ? `<td class="salt-item-effect">${amount || "—"}</td>` : ''}<td><ul class="salt-weapon-methods">${acquisition}</ul></td></tr>`;
    }).join('');
    return `<section><h2 id="${id}">${en ? english : zh}</h2><div class="salt-defense-scroll" role="region" aria-labelledby="${id}" tabindex="0"><table class="salt-defense-table salt-consumable-table" aria-labelledby="${id}"><thead><tr>${header}</tr></thead><tbody>${rows}</tbody></table></div></section>`;
  }).join('');
}

const blackPearlLocations = [
  ['marker259', '序章船上，击败难言深渊后获得。', 'Prologue ship: defeat the Unspeakable Deep.'],
  ['marker255', '土匪小道，初遇无主骑士后继续向右，跳上断桥前的平台拾取。', 'Bandit’s Pass: go right past the Masterless Knight and jump onto the platform by the broken bridge.'],
  ['marker256', '微笑村庄，击败微笑王后后，沿下方通道前进，在打开避难所捷径的拉杆旁拾取。', 'Village of Smiles: after the Queen of Smiles, follow the lower passage to the lever that opens the sanctuary shortcut.'],
  ['marker257', '窥伺森林，击败疯狂炼金师后向左，在苔藓钥匙附近的木平台上拾取。', 'Watching Woods: go left after the Mad Alchemist and check the wooden platform near the Mossy Key.'],
  ['marker260', '腐烂盛宴，取得晕眩烙印后用方尖碑回到塔楼高处，在青铜骑士下方的平台拾取。', 'Festering Banquet: return with the Vertigo Brand and use the obelisks to reach the ledge below the Bronze Knight.'],
  ['marker258', '沼地外塞，从铁教避难所向右，用影跃烙印攀上塔楼屋顶拾取。', 'Fort-Beyond-the-Mire: go right from the Iron Ones sanctuary and use Shadowflip to reach the roof.'],
];

function renderBlackPearl(en, base, name) {
  const locations = blackPearlLocations.map(([id, zh, english]) =>
    `<li>${en ? english : zh} <a href="${base}interactive-map/?marker=${id}" target="_blank" rel="noopener noreferrer">${en ? 'Map location' : '地图位置'}</a></li>`
  ).join('');
  return `<div class="salt-weapon-detail salt-weapon-card" id="${equipmentId('Black Pearl')}"><h3>${escape(name)}</h3>
    <p class="salt-item-effect">${en ? 'Spend Black Pearls in the sanctuary skill tree to unlock skill nodes or raise attributes.' : '作用：在避难所的技能树里消耗黑珍珠，解锁技能节点或提高属性。'}</p>
    <p><strong>${en ? 'How to obtain' : '获取方式'}</strong></p>
    <ul class="salt-weapon-methods">
      <li><strong>${en ? 'Method 1' : '方式 1'}</strong> · ${en ? 'Level up at a sanctuary. Each level grants one Black Pearl.' : '升级获取。在避难所每升 1 级，获得 1 颗黑珍珠。'}</li>
      <li><strong>${en ? 'Method 2' : '方式 2'}</strong> · ${en ? 'Collect six Black Pearls from map locations, including the prologue boss reward.' : '地图收集，共 6 颗，其中 1 颗是序章首领奖励。'}<ol>${locations}</ol></li>
    </ul></div>`;
}

function itemListGroup(marker) {
  const name = marker.tooltip.trim().replace(/ x\d+$/, '');
  if (consumableNames.has(name)) return null;
  if (marker.group === 'Key Items') {
    if (name.endsWith(' Brand')) return null;
    if (name.endsWith(' Key')) return 'Keys';
  }
  if (marker.group === 'Other' && name.startsWith('Stone ')) return 'Stone Figures';
  return marker.group;
}

function renderInventory(section, en, base) {
  if (section === 'weapon-list') return renderWeaponList(en, base);
  const inventory = inventoryLists[section];
  if (!inventory) return '';
  const {groupLabels, markerLabels} = inventoryLocales[en ? 'en' : 'zh'];
  const names = new Map(Object.entries(markerLabels).map(([key, value]) => [key.trim(), value]));
  const sort = new Intl.Collator(en ? 'en' : 'zh-CN', {numeric: true});
  const categoryId = group => group.toLowerCase().replaceAll(' ', '-');
  const categoryLabel = group => {
    if (!en && group === 'Keys') return '钥匙';
    if (!en && group === 'Stone Figures') return '石像';
    return groupLabels[group] || group;
  };
  const categoryLinks = (inventory[2].length > 1 ? inventory[2] : []).map(group =>
    `<a href="#inventory-${categoryId(group)}">${escape(categoryLabel(group))}</a>`
  );
  if (section === 'item-list') categoryLinks.unshift(`<a href="${base}consumables/">${en ? 'Consumables by use' : '按用途查道具'}</a>`);
  const groups = inventory[2].map(group => {
    const entries = new Map();
    for (const marker of inventoryMarkers.filter(marker => (section === 'item-list' ? itemListGroup(marker) : marker.group) === group)) {
      const tooltip = marker.tooltip.trim();
      const key = tooltip.replace(/ - [\w ]+ \d+$| x\d+$/, '');
      const data = inventoryDetails[key];
      if (!entries.has(key)) {
        const label = names.get(tooltip) || tooltip;
        entries.set(key, {key, name: en ? key : data?.zh || label.replace(/ - .+ \d+$| x\d+$/, ''), data, markers: []});
      }
      entries.get(key).markers.push(marker);
    }
    const cards = [...entries.values()].sort((a, b) => sort.compare(a.name, b.name)).map(({key, name, data, markers}) => {
      if (group === 'Black Pearls') return renderBlackPearl(en, base, name);
      const locale = en ? 'en' : 'zh';
      const tooltip = markers[0].tooltip.trim();
      const label = names.get(tooltip) || tooltip;
      const rank = tooltip.match(/ - ([\w ]+) (\d+)$/);
      const attribute = rank ? (en ? `${rank[1]} ${rank[2]}` : label.split(' - ').at(-1)) : categoryLabel(group);
      const resistance = recommendationOrder.filter(index => {
        const {armor, light} = recommendedGear[index];
        return armor?.key === key || light?.key === key;
      });
      const recommendation = group === 'Armors' && data?.parts && resistance.length
        ? ` · <strong class="salt-resistance-note">${resistance.map(index => en ? `Recommended for ${damageLabels.en[index].toLowerCase()}` : `${damageLabels.zh[index]}抗推荐`).join(en ? ' / ' : '、')}</strong>`
        : '';
      const descriptionItem = data?.descriptionItem?.[locale];
      const description = data?.description ? `<p>${descriptionItem ? `<strong>${escape(descriptionItem)}</strong> · ` : ''}${escape(data.description[locale])}</p>` : '';
      const grayPearlEffect = en ? 'Refund a point spent on an attribute node in the sanctuary skill tree and recover one Black Pearl. Skill nodes cannot be refunded.' : '在避难所的技能树里撤销一个已加点的属性节点，并取回 1 颗黑珍珠。技能节点不能撤销。';
      const accessory = group === 'Rings' || group === 'Charms';
      const effectText = data?.effect?.[locale];
      const effectLines = accessory && effectText
        ? effectText.split(en ? /\s+(?=(?:Classic|Enhanced) Combat:)/ : /\s*(?=(?:经典|强化)战斗：)/)
          .filter(Boolean).map(line => `<p>${escape(line)}</p>`).join('')
        : '';
      const effect = group === 'Gray Pearls'
        ? `<p class="salt-item-effect"><strong>${en ? 'Use' : '作用'}</strong> · ${grayPearlEffect}</p>`
        : effectLines ? `<div class="salt-accessory-effect"><p><strong>${en ? 'Effect' : '效果'}</strong></p>${effectLines}</div>`
        : effectText ? `<p class="salt-item-effect"><strong>${en ? 'Special effect' : '特殊效果'}</strong> · ${escape(effectText)}</p>` : '';
      const locations = markers.map((marker, index) => {
        const quantity = marker.tooltip.trim().match(/ x(\d+)$/)?.[1];
        return `<a href="${base}interactive-map/?marker=${encodeURIComponent(marker.id)}" target="_blank" rel="noopener noreferrer">${en ? 'Map location' : '地图位置'}${markers.length > 1 ? ` ${index + 1}` : ''}${quantity ? ` ×${quantity}` : ''}</a>`;
      }).join(' · ');
      const source = inventorySources[key]?.[en ? 1 : 0];
      const methods = (source || (en ? 'Find it at the marked location.' : '前往地图标注的位置获取。')).split('\n').map(escape);
      methods[0] += ' ' + locations;
      if (group === 'Stone Figures') {
        methods.push(en ? 'In Enhanced Combat, this stone figure can drop from monsters.' : '强化战斗中，击败怪物有机会掉落此石像。');
      }
      const rows = methods.map((method, index) => `<li><strong>${en ? 'Method' : '方式'}${methods.length > 1 ? ' ' + (index + 1) : ''}</strong> · ${method}</li>`).join('');
      const stats = renderEquipmentStats(data, group === 'Shields', en);
      const summary = accessory ? description + effect : effect + description;
      return `<div class="salt-weapon-detail salt-weapon-card" id="${equipmentId(key)}"><h3>${escape(name)}</h3><p class="salt-item-category">${escape(attribute)}${recommendation}</p>${stats}${summary}<p><strong>${en ? 'How to obtain' : '获取方式'}</strong></p><ul class="salt-weapon-methods">${rows}</ul></div>`;
    }).join('');
    const count = group === 'Black Pearls' ? '' : ` <small>${entries.size}</small>`;
    return `<section id="inventory-${categoryId(group)}"><h2>${escape(categoryLabel(group))}${count}</h2><div class="${group === 'Armors' || group === 'Shields' ? 'salt-gear-stack' : 'salt-gear-grid'}">${cards}</div></section>`;
  }).join('');
  const recommendations = section === 'equipment-list' ? recommendGear(recommendationOrder, en, base, false) : '';
  const navigation = categoryLinks.length ? `<nav class="salt-weapon-types" aria-label="${en ? 'Jump to category' : '跳转到分类'}">${categoryLinks.join('')}</nav>` : '';
  return navigation + groups + recommendations;
}

const weaponRecipeTypes = ['Greatsword', 'Greatscissor', 'Greathammer', 'Sword', 'SwordWhip', 'Dagger', 'Poleaxe'];
const weaponRecipeTips = {
  Pessklaw: ['适合连续攻击易中毒的敌人，快速累积毒。', 'Use quick consecutive attacks to build poison on susceptible enemies.'],
  "Guardsman's Halberd": ['出招偏慢，适合利用攻击距离，在敌人收招后反击。', 'It swings slowly, so use its reach to punish enemies during recovery.'],
};

function weaponRecipes(en) {
  return pages.find(([id]) => id === 'weapons')[en ? 4 : 3].filter(([, , acquisition]) => acquisition);
}

function renderRecipeFeatures(index, en) {
  const [englishName] = weaponRecipes(true)[index];
  const key = englishName.replaceAll('’', "'");
  const type = weaponRecipeTypes[index];
  const {classic, enhanced} = weaponDetails[key];
  const locale = en ? 1 : 0;
  const weaponType = en ? type.replace('SwordWhip', 'Sword whip') : weaponTypes[type];
  const formatDamage = values => values.damageTypes.map(damage => weaponDamageLabels[damage][locale]).join(en ? ' / ' : '、');
  const byMode = (a, b) => a === b ? a : (en ? `Classic Combat · ${a}. Enhanced Combat · ${b}` : `经典战斗 · ${a}。强化战斗 · ${b}`);
  const license = byMode(renderWeaponLicense(type, classic, en), renderWeaponLicense(type, enhanced, en));
  const damage = byMode(formatDamage(classic), formatDamage(enhanced));
  const tip = weaponRecipeTips[key]?.[locale];
  const feature = tip ? damage + (en ? '. ' : '。') + tip : damage;
  return `<p><strong>${en ? 'Weapon type' : '武器类型'}</strong> · ${weaponType}</p><p><strong>${en ? 'Required weapon skill' : '武器使用等级'}</strong> · ${license}</p><p><strong>${en ? 'Features' : '特性'}</strong> · ${feature}</p>`;
}

const brandOverview = {
  zh: [
    ['反重力烙印', '晕眩烙印', '在黑色方尖碑按交互键翻转重力，可在平台底面行走。碰到紫色光标会恢复正常重力。', '沉没要塞击败伪弄臣后，去附近找倒坐的真小丑。'],
    ['蹬墙跳烙印', '影跃烙印', '贴墙时按跳跃键，蹬墙反弹向上爬。', '暴风城堡击败克拉肯巨龙后，去战斗场地下方找绝望盗贼。'],
    ['红移烙印', '', '点燃火把靠近红色光墙即可穿过，离开后光墙会恢复。', '击败恶臭沼泽的恶臭污秽兽后，继续往左，在苔藓戒指附近找猎人。'],
    ['硬光／蓝墙烙印', '光实烙印', '点燃火把靠近淡蓝色光块，让蓝色平台显形后再跳。', '遗忘者拱堂击败第三羔羊后，往左找贤者卢娜。'],
    ['空中冲刺烙印', '疾跃烙印', '在空中按翻滚键冲刺，落地前最多冲刺两次。可配合蹬墙跳继续向上。', '沙尘庙塔击败干枯君王后，往上找黑沙术士。'],
  ],
  en: [
    ['Vertigo Brand', '', 'Interact with a black obelisk to reverse gravity. Touch a purple gravity marker to return to normal.', 'After the False Jester in Sunken Keep, speak to the real jester nearby.'],
    ['Shadowflip Brand', '', 'Press jump against a wall to wall-jump upwards.', 'After the Kraekan Wyrm, find the Despondent Thief below the arena in the Castle of Storms.'],
    ['Redshift Brand', '', 'Bring a lit torch to pass through red barriers. The barrier returns when you leave.', 'After That Stench Most Foul, continue left through the Mire of Stench and speak to the hunter near the Mossy Ring.'],
    ['Hardlight Brand', '', 'Bring a lit torch near blue matter to reveal platforms you can stand on.', 'After the Third Lamb, go left to find Luna Sage in the Dome of the Forgotten.'],
    ['Dart Brand', '', 'Press dodge in midair to dash up to twice before landing. Combine it with wall jumps to climb.', 'After the Dried King, climb to the Black Sands Sorcerer in the Ziggurat of Dust.'],
  ],
};

function renderBrandOverview(en) {
  const title = en ? 'Brand overview' : '烙印速查';
  const headers = (en ? ['Brand', 'Effect', 'How to get it'] : ['烙印', '作用', '怎么拿'])
    .map(label => `<th scope="col">${label}</th>`).join('');
  const rows = brandOverview[en ? 'en' : 'zh'].map(([name, alias, effect, location]) =>
    `<tr><th scope="row">${name}${alias ? `<br><small>游戏内名称：${alias}</small>` : ''}</th><td>${effect}</td><td>${location}</td></tr>`
  ).join('');
  return `<section><h2 id="salt-brand-overview">${title}</h2><div class="salt-defense-scroll" role="region" aria-labelledby="salt-brand-overview" tabindex="0"><table class="salt-defense-table salt-brand-table" aria-labelledby="salt-brand-overview"><thead><tr>${headers}</tr></thead><tbody>${rows}</tbody></table></div></section>`;
}

const npcQuests = [
  ['masterless-knight', '无主骑士', 'Ronin Jaenke', [
    ['为什么叫屠龙哥', '「屠龙哥」是玩家对无主骑士的俗称。他初见时会说，自己要攻入暴风城堡、击败守卫并屠龙。沿途有六次会面。', 'Why players call him the dragon slayer', 'At the first meeting, the knight says he plans to enter the Castle of Storms, defeat its guardians and slay the dragon. His quest has six meetings.'],
    ['初遇 · 腐烂盛宴出口', '击败浸湿骑士后，从宴厅下方出口出去，在土匪小道入口附近遇见他。', 'First meeting · Banquet exit', 'After defeating the Sodden Knight, leave through the lower exit and look for him near the entrance to Bandits’ Pass.'],
    ['暴风城堡', '<strong>挑战克拉肯巨龙前</strong>，先去避难所左侧的崖边，在升降梯拉杆附近找他。', 'Castle of Storms', '<strong>Before fighting the Kraekan Wyrm</strong>, look for him on the ledge near the lift lever, left of the sanctuary.'],
    ['牢笼红厅', '从避难所向右走，往遗忘者拱堂方向找他。务必在人体树战前完成对话。', 'Red Hall of Cages', 'Go right from the sanctuary toward the Dome. Finish this meeting before defeating the Tree of Men.'],
    ['哈格的洞穴', '在避难所上方、红移墙附近找他。务必在开膛空壳战前完成对话。', 'Hager’s Cavern', 'Find him above the sanctuary by a Redshift wall before defeating the Disemboweled Husk.'],
    ['颓圮神庙', '从渴望之物的场地往下走，再朝暹罗湖方向往左。在挑战漆黑森林的卡司迦之前先交谈。', 'Ruined Temple', 'Below the Coveted’s arena, head left toward Siam Lake. Speak to him before defeating Carsejaw.'],
    ['漆黑森林 · 奖励', '击败卡司迦后继续沿路走，找到骑士并对话，获得国王令状 ×1。首次完成支线会解锁「睿智之言」成就。', 'Pitchwoods · Reward', 'Continue beyond Carsejaw’s arena and speak to the knight for one A King’s Orders. Completing the quest for the first time unlocks Wise Words.'],
  ]],
  ['despondent-thief', '绝望盗贼／盗贼妹', 'The Despondent Thief', [
    ['暴风城堡 · 影跃烙印', '击败克拉肯巨龙后，从屋顶左侧跳下，进右边的门，下楼到平台找她。与她交谈可领取影跃烙印。', 'Castle of Storms · Shadowflip Brand', 'After defeating the Kraekan Wyrm, drop from the left side of the rooftop, enter the door on the right and go downstairs to her platform. Speak to her to receive the Shadowflip Brand.'],
    ['牢笼红厅', '在黄金教隐藏入口附近用影跃爬上竖井找她。务必在人体树战前完成对话。', 'Red Hall of Cages', 'Wall-jump up the shaft near the House of Splendor’s hidden entrance. Speak to her before defeating the Tree of Men.'],
    ['哈格的洞穴', '往地图右上走，借影跃爬上竖井。她提问时选「是」，务必在开膛空壳战前完成对话。', 'Hager’s Cavern', 'Use Shadowflip to climb the shafts in the upper-right. Answer Yes when asked and finish before defeating the Disemboweled Husk.'],
    ['遥远沙滩 · 奖励', '前三处对话完成后，在码头靠岸的一端找她。聊完后获得冰冻书卷 ×1，首次完成支线解锁「岩岸地」成就。', 'The Far Beach · Reward', 'After the first three meetings, find her at the shore end of the pier. Finish the dialogue for a Frozen Tome and the Coastrock achievement.'],
  ]],
  ['black-sands-sorcerer', '黑沙术士', 'Black Sands Sorcerer', [
    ['沙尘庙塔 · 疾跃烙印', '击败干枯君王后，在战斗场地上方找他。领取疾跃烙印后还有对话，务必在无血王子战前聊完。', 'Ziggurat of Dust · Dart Brand', 'Find him above the Dried King’s arena. He has more dialogue after handing over the Dart Brand. Finish it before defeating the Bloodless Prince.'],
    ['颓圮神庙', '击败渴望之物后，用影跃和疾跃攀到竖井上方找他。务必在湖畔女巫战前完成对话。', 'Ruined Temple', 'After the Coveted, use Shadowflip and Dart to climb the shaft. Speak to him before defeating the Witch of the Lake.'],
    ['颤抖海岸 · 奖励', '击败湖畔女巫后回到开场的海岸，在水边找他，交谈获得烧焦书卷 ×1。', 'Shivering Shore · Reward', 'After the Witch of the Lake, return to the starting shore. Speak to him at the water’s edge for a Charred Tome.'],
  ]],
  ['fern', '费恩*基里昂', 'Ferngilligan', [
    ['微笑村庄 · 接取委托', '击败微笑王后后，到村庄避难所下方找费恩*基里昂。先聊完，再去找他要的一袋土。', 'Village of Smiles · Start', 'After defeating the Queen of Smiles, find Fern below the sanctuary. Finish the dialogue to learn about the Bag of Earth.'],
    ['沙尘庙塔 · 一袋土', '到庙塔外面右侧的塔基，从白骑士把守的位置取得一袋土，再回微笑村庄交付。', 'Ziggurat of Dust · Bag of Earth', 'Pick it up near the outside right base of the Ziggurat, guarded by a White Knight, then return to Fern.'],
    ['两次回答决定奖励', '是／是获得日落鸢盾。是／否获得银白板甲套装。否／是获得亡命者巨斧。否／否获得开膛器。每周目只能领取一项。', 'Two answers determine the reward', 'Yes / Yes gives the Sunset Kite Shield. Yes / No gives the White Armor Set. No / Yes gives the Outlaw Greataxe. No / No gives the Eviscerator. One reward per game cycle.'],
  ]],
  ['scarecrow', '稻草人', 'The Voice of the Nameless', [
    ['微笑村庄', '在避难所正上方第一次见到稻草人。', 'Village of Smiles', 'Meet the Scarecrow directly above the sanctuary.'],
    ['暴风城堡', '在通往牢笼红厅的下行阶梯交谈。', 'Castle of Storms', 'Speak on the stairs descending to the Red Hall of Cages.'],
    ['沙尘庙塔', '在无血王子场地左侧找它。', 'Ziggurat of Dust', 'Look just left of the Bloodless Prince’s arena.'],
    ['众神墓穴', '打完无皮者与创造者，往众神墓穴走，在入口处再交谈。', 'Crypt of Dead Gods', 'After the Unskinned and the Architect, speak at the entrance to the Crypt.'],
    ['静默皇宫 · 结局奖励', '击败无名之神后，到井右边和稻草人交互，进入统治结局并取得霸主套装。想走离岛结局则选择跳井。', 'The Still Palace · Ending reward', 'After the Nameless God, speak to the Scarecrow to the right of the well for the Dominion ending and Overlord’s Armor Set. Jump into the well for the escape ending.'],
  ]],
];

const questPages = npcQuests.map(([id, zh, en, steps]) => {
  const key = 'side-quests/' + id;
  pages.push([key, zh, en,
    [['对话检查', '<strong>每次见到 NPC 都要继续交谈，直到台词开始重复。领到烙印或物品后也一样。</strong>'], ...steps.map(([heading, body]) => [heading, body])],
    [['Dialogue check', '<strong>At every meeting, talk until the dialogue repeats. Keep talking after receiving a brand or item.</strong>'], ...steps.map(([, , heading, body]) => [heading, body])],
  ]);
  return key;
});
pages.push(['side-quests', '支线总览', 'Side quest index',
  [['对话检查', '<strong>每次见到 NPC 都要交谈到台词重复。领取道具后继续交谈到台词重复，并在挑战下一位首领前确认当前地点的对话已完成。</strong>']],
  [['Dialogue check', '<strong>Talk until the dialogue repeats at every meeting, including after receiving items. Check that you have finished the current meeting before taking on the next boss.</strong>']],
]);

const bossPages = [
  'the-unspeakable-deep',
  'the-sodden-knight',
  'the-queen-of-smiles',
  'the-mad-alchemist',
  'kraekan-cyclops',
  'the-false-jester',
  'kraekan-wyrm',
  'the-tree-of-men',
  'the-disemboweled-husk',
  'that-stench-most-foul',
  'the-untouched-inquisitor',
  'the-third-lamb',
  'murdiella-mal',
  'ronin-cran',
  'the-dried-king',
  'the-bloodless-prince',
  'the-coveted',
  'carsejaw-the-cruel',
  'the-witch-of-the-lake',
  'the-unskinned',
  'the-forgotten-king',
  'kraekan-dragon-skourzh',
  'the-nameless-god',
].map(id => 'bosses/' + id);

pages.push(
  ['classes', '职业', 'Starting classes',
    [
      ['开局职业怎么选', '职业决定初始装备、属性和已学技能。后续可在同一棵技能树上学习其他职业的技能。'],
      ['骑士', '适合用剑近战。可先练习双手持剑和翻滚，再决定要穿多少重甲。'],
      ['圣骑士', '以钉头锤和盾牌开局。可以用钝击对付抗斩的敌人，格挡后留出耐力反击。'],
      ['盗贼', '用匕首打快速连击，也可以用投掷道具应付近战难以接近的敌人。'],
      ['猎人', '开局便能尝试鞭与弩，用弩拉开交战距离，转入近战时注意鞭的出招节奏。'],
      ['法师', '用法杖施法或用魔杖搭配单手武器。开荒时可以先留一把近战武器，专注不足时还有攻击手段。'],
      ['僧侣', '用钉头锤应战，配合回复祈祷。优先考虑祈祷所需的信仰和专注消耗。'],
      ['厨师', '以铁锅等基础装备开局。可以在熟悉动作后，再决定沿哪条武器技能路线加点。'],
      ['乞丐', '开局未预先学习武器或法术职业技能，适合自己决定第一条技能路线。'],
    ],
    [
      ['Choosing a starting class', 'Your class sets your starting gear, attributes and skills. Every class can learn other skills through the same skill tree.'],
      ['Knight', 'Start with sword combat. Try two-handing and dodging before deciding how much heavy armor to wear.'],
      ['Paladin', 'Starts with a mace and shield. Use strike damage against slash-resistant enemies and save stamina for a counterattack after blocking.'],
      ['Thief', 'Use fast dagger attacks and throwable items against enemies that are hard to approach.'],
      ['Hunter', 'Try the whip and crossbow early. Use the crossbow at range and learn the whip’s timing for melee.'],
      ['Mage', 'Cast with a staff or pair a wand with a one-handed weapon. A melee weapon gives you an option when Focus runs low.'],
      ['Cleric', 'Fight with a mace and use healing prayers. Check prayer skill requirements and Focus costs.'],
      ['Chef', 'Starts with simple equipment including an Iron Pot. Try its moves before deciding which weapon branch to follow.'],
      ['Pauper', 'Starts without weapon or spell class skills, leaving the first skill path up to you.'],
    ]],
  ['combat-intro', '战斗介绍', 'Combat overview',
    [
      ['近战', '用剑、斧、锤或长柄武器贴身作战，主要消耗耐力。翻滚打法重视负重和攻击后的收招时间，持盾打法则要看盾牌对敌人伤害类型的格挡率。开荒可准备一把斩击武器和一把钝击武器，遇到抗斩的敌人就换钝击。每次反击留够一次翻滚的耐力。'],
      ['远程', '弓用箭，弩用弩矢，火枪用枪弹。远程适合先引出单个敌人，或在安全位置处理难以贴近的目标。进新区前检查弹药，敌人贴身时拉开距离或换近战武器。投掷道具也能补充远程输出，适合在敌人收招或被地形挡住时使用。'],
      ['魔法', '可用法杖或魔杖施放法术和咒语，主要消耗专注。魔杖可以搭配单手武器，方便在施法间隙近战。按敌人的抗性选火焰、雷电或奥术。交替使用火焰和雷电有助于控制元素失衡，专注不足时再换武器或找空档补充。'],
      ['祈祷', '常用来回复、防护或给武器附加神圣伤害，也有可以主动攻击的祈祷。学习前查祈祷阶级和信仰，施放时留出专注与安全空档。开荒可先用近战维持输出，再用祈祷补给或在首领战前强化武器。'],
      ['经典战斗与强化战斗', '两种规则在创建角色时选择，都会用到以上打法。强化战斗调整了部分武器、防具、法术和战斗机制。查武器数值时，选对应模式的一行。 <a href="https://store.steampowered.com/oldnews/?appgroupname=Salt+and+Sanctuary&amp;appids=283640&amp;enddate=1767254400&amp;feed=steam_community_announcements">战斗规则更新说明 ↗</a>'],
    ],
    [
      ['Melee', 'Fight up close with swords, axes, hammers or polearms. Watch equip load and attack recovery when dodging, or pick a shield that blocks the incoming damage type. Carry slash and strike options early and save enough stamina to dodge after attacking.'],
      ['Ranged', 'Bows use arrows, crossbows use bolts, and pistols use shot. Use ranged attacks to pull one enemy at a time or reach targets you cannot safely approach. Check ammunition before exploring and back away or swap to melee if enemies close in. Throwables provide a second ranged option during safe openings.'],
      ['Magic', 'Use a staff or wand to cast spells and incantations, which consume Focus. A wand can be paired with a one-handed weapon. Choose fire, lightning or arcane damage based on enemy defenses. Alternate fire and lightning to manage elemental imbalance, and switch weapons or replenish Focus when it runs low.'],
      ['Prayers', 'Use prayers to heal, protect yourself or imbue a weapon with holy damage. Some prayers deal damage directly. Check prayer class and Wisdom, then leave enough Focus and time to cast. Early on, use melee for regular attacks and save prayers for recovery or a boss buff.'],
      ['Classic Combat and Enhanced Combat', 'Choose the rules at character creation. Both modes support the approaches above. Enhanced Combat revises some weapons, armor, spells and combat mechanics. Compare weapon stats using the row that matches your mode. <a href="https://store.steampowered.com/oldnews/?appgroupname=Salt+and+Sanctuary&amp;appids=283640&amp;enddate=1767254400&amp;feed=steam_community_announcements">Combat mode patch notes ↗</a>'],
    ]],
  ['leveling', '升级', 'Leveling',
    [
      ['升级获得黑珍珠', '在避难所消耗盐升级，每升 1 级获得 1 颗黑珍珠。升等级不会自动把点数加到力量、敏捷等技能树属性上，但角色等级也会影响最大生命值。'],
      ['黑珍珠用来点技能树', '在避难所打开技能树，消耗黑珍珠提高属性，或解锁武器、防具、魔法和祈祷所需的技能节点。想换武器时先看所需牌照等级，再决定点哪条路线。地图收集的黑珍珠也能直接用于加点。'],
      ['用灰珍珠调整加点', '灰珍珠可撤销已加点的属性节点并取回 1 颗黑珍珠。技能节点不能用灰珍珠撤销。'],
    ],
    [
      ['Earn Black Pearls by leveling', 'Spend salt at a sanctuary to level up. Each level grants one Black Pearl. Leveling leaves skill-tree attributes such as Strength and Dexterity unchanged until you spend pearls, while character level also affects maximum HP.'],
      ['Spend Black Pearls in the skill tree', 'Spend Black Pearls at a sanctuary to raise attributes or unlock weapon, armor, magic and prayer skills. Check license requirements before committing to a weapon path. Black Pearls collected in the world can also be spent directly.'],
      ['Adjust attributes with Gray Pearls', 'A Gray Pearl refunds an attribute point and returns one Black Pearl. Skill nodes cannot be refunded this way.'],
    ]],
);

pages.push([
  'exit-black-box', '黑框问题解决', 'Black box after quitting',
  [
    ['为什么退出后会留下黑框', '如果关闭游戏后桌面仍有一块黑色矩形，先检查游戏进程是否已经退出。进程已经结束时，可以从全屏切回桌面时的显示异常、游戏内覆盖层和显卡驱动这几个方向排查。仅凭黑框无法确定具体原因。'],
    ['清除已经出现的黑框', '<ol><li>按 <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Esc</kbd> 打开任务管理器，检查 <code>salt.exe</code> 是否还在。确认已保存进度且游戏卡在退出时，再结束该任务。</li><li>如果进程已退出而黑框仍在，按 <kbd>Win</kbd> + <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>B</kbd> 尝试重置图形驱动。屏幕可能短暂闪烁。</li></ol><p><a href="https://support.microsoft.com/en-us/windows/hardware/display-graphics/troubleshooting-blank-screens-in-windows">Microsoft 的 Windows 黑屏排查指南</a></p>'],
    ['减少再次出现', '<ol><li>在游戏设置里切换到窗口模式，再正常退出一次。如果黑框只在全屏时出现，可继续用窗口模式，或右键 <code>salt.exe</code>，在「属性 → 兼容性」勾选「禁用全屏优化」后复测。</li><li>如果仍会出现，逐个关闭 Steam、Discord 或 NVIDIA 的游戏内覆盖层，每次改一项再测试。</li><li>如果问题始于显卡驱动更新，可回退到此前正常的版本。如果驱动较旧，可尝试更新并复测。</li></ol>'],
  ],
  [
    ['Why a black box can remain', 'If a black rectangle stays on the desktop after quitting, first check whether the game process has exited. If it has, test whether the issue is related to the fullscreen transition, an in-game overlay, or the graphics driver. The symptom alone cannot identify the cause.'],
    ['Clear a black box already on screen', '<ol><li>Press <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Esc</kbd> to open Task Manager and check for <code>salt.exe</code>. End the task if the game is stuck exiting and your progress is saved.</li><li>If the process has exited and the box remains, try <kbd>Win</kbd> + <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>B</kbd> to reset the graphics driver. The screen may briefly flicker.</li></ol><p><a href="https://support.microsoft.com/en-us/windows/hardware/display-graphics/troubleshooting-blank-screens-in-windows">Microsoft’s Windows blank screen troubleshooting guide</a></p>'],
    ['Prevent it from recurring', '<ol><li>Switch to windowed mode in the game settings and quit normally to test. If the issue only occurs in fullscreen, keep using windowed mode or right-click <code>salt.exe</code>, open Properties → Compatibility, select Disable fullscreen optimizations, and test again.</li><li>If it still happens, disable Steam, Discord, or NVIDIA in-game overlays one at a time and retest.</li><li>If the issue started after a graphics driver update, try rolling back to the previous working version. If the driver is old, try updating it and retest.</li></ol>'],
  ],
]);

const groups = [
  ['主线','Walkthrough',['walkthrough','map','interactive-map']],
  ['介绍','Introduction',['classes','combat-intro','leveling','brands','magic-list','prayer-list','exit-black-box']],
  ['支线','Side quests',['side-quests', ...questPages]],
  ['装备','Equipment',['equipment','weapon-list','equipment-list','shield-list','ring-list','charm-list','item-list','consumables','weapons','weapon-buffs']],
  ['教派','Creeds',['creeds', ...creedPages]],
  ['首领','Bosses',bossPages],
];
// The breadcrumb links the boss segment to a directory page, so publish one.
const bossIndex = {
  zh: {
    title: 'BOSS 图鉴',
    lead: '按推进顺序整理盐与避难所的主要首领，附推荐武器类型、附魔属性与打法要点。',
    entries: bossPages.map(key => [key, pages.find(([id]) => id === key)[1]])
  },
  en: {
    title: 'Boss index',
    lead: 'The main bosses of Salt and Sanctuary in progression order, with recommended weapon types, elements and strategies.',
    entries: bossPages.map(key => [key, pages.find(([id]) => id === key)[2]])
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
  const styles = ['styles.css', ...['classic','classic-menu','classic-language','khazan','astlibra','salt-guide'].map(file=>'assets/'+file+'.css')].map(file=>`<link rel="stylesheet" href="/${file}">`).join('');
  for (const [section, zhTitle, enTitle, zhBody, enBody] of pages) {
    const title = en ? enTitle : zhTitle;
    const route = base + (section ? section+'/' : '');
    const suffix = `/games/${slug}/${section ? section+'/' : ''}`;
    const alt = lang => 'https://gamenote.cc'+lang+suffix;
    const recipeEntries = section === 'weapons' ? weaponRecipes(en) : [];
    const creedIndex = section === 'creeds' ? `<ul>${creedPages.map(key => `<li>${link(key, pageTitle(key))}</li>`).join('')}</ul>` : '';
    const questIndex = section === 'side-quests' ? `<ul>${questPages.map(key => `<li>${link(key, pageTitle(key))}</li>`).join('')}</ul>` : '';
    const walkthrough = section === 'walkthrough' ? `
      <nav aria-label="${en ? 'Walkthrough chapters' : '主线章节'}"><ul>${walkthroughChapters.map(([id, zh, english]) => `<li><a href="#${id}">${en ? english : zh}</a></li>`).join('')}</ul></nav>
      ${walkthroughChapters.map(([id, zh, english, chineseBody, englishBody]) => `<section id="${id}"><h2>${en ? english : zh}</h2>
          ${(en ? englishBody : chineseBody).map(([heading, body]) => `<h3>${heading}</h3><p>${body}</p>`).join('')}
        </section>`).join('')}` : '';
    const equipmentTopics = ['equipment', 'weapons', 'weapon-buffs'].includes(section);
    const body = en ? enBody : zhBody;
    const topicId = (entry, index) => recipeEntries.includes(entry) ? `recipe-${recipeEntries.indexOf(entry) + 1}` : `equipment-topic-${index + 1}`;
    const equipmentNav = equipmentTopics ? `<nav class="salt-weapon-types" aria-label="${en ? 'Jump to topic' : '跳转到条目'}">${body.map((entry, index) => `<a href="#${topicId(entry, index)}">${entry[0]}</a>`).join('')}</nav>` : '';
    const intro = walkthrough + equipmentNav + (section === 'brands' ? renderBrandOverview(en) : '') + questIndex + creedIndex + renderInventory(section, en, base) + (section === 'consumables' ? renderConsumables(en, base) : body.map((entry, index) => {
      const [heading, content, acquisition, finishedWeaponSource] = entry;
      if (section.startsWith('creeds/') && index === 2) return `<section><h2 id="creed-shop">${heading}</h2>${content}</section>`;
      const details = acquisition
        ? `<p class="salt-item-effect">${content}</p>${renderRecipeFeatures(recipeEntries.indexOf(entry), en)}<p><strong>${en ? 'Where to get the materials' : '材料获取'}</strong></p><ul>${acquisition.map(item => `<li>${item}</li>`).join('')}</ul>${finishedWeaponSource ? `<p><strong>${en ? 'Other ways to obtain the weapon' : '成品获取'}</strong> · ${finishedWeaponSource}</p>` : ''}`
        : `<p>${content}</p>${section === 'weapon-buffs' ? renderWeaponBuffDetails(index, en) : ''}`;
      return `<section${equipmentTopics ? ` class="salt-weapon-card" id="${topicId(entry, index)}"` : ''}><h2>${heading}</h2>${details}</section>`;
    }).join('')) + renderBossGear(section, en, base);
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
    const hero = home ? `<section class="salt-hero" aria-labelledby="salt-title">
      <div class="salt-hero-copy">
        <h1 id="salt-title">${name}</h1>
        <p>${en?'Follow the island route and look up boss weaknesses, equipment and NPC quests as you go.':'沿岛屿路线推进，随时查首领弱点、装备获取和 NPC 支线。'}</p>
        <div class="salt-home-actions">${link('walkthrough',en?'Start the walkthrough':'开始主线攻略')}${link('interactive-map',en?'Interactive map ↗':'交互式地图 ↗')}</div>
      </div>
      <img src="${cover}" alt="" width="460" height="215" fetchpriority="high">
    </section>` : '';
    const homeTopics = [
      ['介绍', 'Getting started', '职业选择、战斗方式、升级与探索能力。', 'Classes, combat styles, leveling and exploration abilities.', ['classes', 'combat-intro', 'leveling', 'brands', 'magic-list', 'prayer-list']],
      ['装备', 'Equipment', '查武器伤害、装备抗性、获取方式和质变配方。', 'Compare weapon damage, armor defenses, item locations and transmutation recipes.', ['weapon-list', 'equipment-list', 'shield-list', 'weapons', 'weapon-buffs']],
      ['教派', 'Creeds', '查入教地点、虔诚奖励和特色售卖。', 'Find joining locations, devotion rewards and exclusive stock.', ['creeds']],
      ['支线', 'Side quests', '按 NPC 查看出现地点、对话条件和奖励。', 'Find each NPC’s stops, dialogue requirements and rewards.', ['side-quests']],
      ['首领', 'Bosses', '按地图顺序查弱点、抗性与打法。', 'Look up weaknesses, defenses and strategies in map order.', ['bosses']],
    ];
    const directory = home ? `<section class="salt-home-game" aria-labelledby="salt-game-heading">
      <h2 id="salt-game-heading">${en ? 'About the game' : '游戏介绍'}</h2>
      <p>${en ? 'After a shipwreck, you wash up on a cursed island. Explore winding routes through ruined strongholds and caverns, find sanctuaries to rest at, and unlock brands that let you reach places you passed earlier. Combat rewards watching enemy patterns and managing stamina, while the skill tree supports melee, ranged weapons, magic and prayers.' : '海难后，你漂流到一座受诅咒的岛屿。从海岸一路探索城堡与洞穴，在避难所休整，取得烙印后再回头探索先前到不了的地方。战斗讲究观察敌人的出招和分配耐力，技能树支持近战、远程、魔法与祈祷等不同玩法。'}</p>
      <dl class="salt-home-facts">
        <div><dt>${en ? 'Developer' : '开发商'}</dt><dd>Ska Studios</dd></div>
        <div><dt>${en ? 'Genre' : '类型'}</dt><dd>${en ? '2D action RPG' : '横版动作角色扮演'}</dd></div>
        <div><dt>${en ? 'Steam release' : 'Steam 发售日期'}</dt><dd><time datetime="2016-05-17">${en ? 'May 17, 2016' : '2016 年 5 月 17 日'}</time></dd></div>
        <div><dt>${en ? 'Play modes' : '游玩方式'}</dt><dd>${en ? 'Solo or local co-op' : '单人或本地合作'}</dd></div>
      </dl>
      <div class="salt-home-links">
        <a href="https://store.steampowered.com/app/283640/Salt_and_Sanctuary/?l=${en ? 'english' : 'schinese'}" target="_blank" rel="noopener noreferrer">${en ? 'Steam store ↗' : 'Steam 商店 ↗'}</a>
        <a href="${official}" target="_blank" rel="noopener noreferrer">${en ? 'Official game page ↗' : '游戏官网 ↗'}</a>
        <a href="${catalog}">${en ? 'Game profile' : '本站游戏图鉴'}</a>
      </div>
    </section><section class="salt-guide-library"><h2>${directoryLabel}</h2>
      <div class="salt-home-directory">
        <section class="salt-home-map"><div><h3>${en?'Island map':'岛屿地图'}</h3>
          <p>${en?'See how the island’s 23 regions connect, or search for a boss or item on the interactive map.':'总览全岛 23 个区域。找首领、道具或避难所时，可以在交互式地图里搜索。'}</p>
          <div class="salt-home-links">${link('map',en?'View island overview':'查看全岛地图')}${link('interactive-map',en?'Open interactive map ↗':'打开交互式地图 ↗')}</div>
        </div><img src="/assets/salt-island-overview.jpg" alt="" width="1920" height="960" loading="lazy"></section>
        ${homeTopics.map(([zh, english, zhDescription, enDescription, keys]) => `<section><h3>${en ? english : zh}</h3><p>${en ? enDescription : zhDescription}</p><div class="salt-home-links">${keys.map(key => link(key, key === 'bosses' ? (en ? 'Boss index' : '首领索引') : pageTitle(key))).join('')}</div></section>`).join('')}
      </div></section>` : '';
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
    <p>${en?'The interactive map is hosted on GAME NOTE and uses the same bilingual labels as this guide.':'交互地图已托管在 GAME NOTE，标签与本页攻略保持一致的中英文对照。'} <a href="${mapUrl}" target="_blank" rel="noopener noreferrer">${en?'Open the original map':'打开原版地图'} ↗</a></p><nav aria-label="${en?'Walkthrough links':'流程攻略入口'}">${['walkthrough','brands'].map(key=>link(key,pageTitle(key))).join(' · ')}</nav></section>` : '';
    const mapAssets = section==='interactive-map'
      ? `<link rel="stylesheet" href="/assets/ssmap/scripts/leaflet/leaflet.css"><link rel="stylesheet" href="/assets/ssmap/ssmap.css?v=${ssmapVersion}"><script src="/assets/ssmap/scripts/leaflet/leaflet.js" defer></script><script src="/assets/ssmap/markers.js?v=${ssmapVersion}" defer></script><script src="/assets/ssmap/ssmap.js?v=${ssmapVersion}" defer></script>`
      : '';
    const staticMap = section==='map' ? `<figure class="salt-overview-map"><a href="/assets/salt-island-overview.jpg"><img src="/assets/salt-island-overview.jpg" alt="${en?'Bilingual overview of the island with 23 numbered regions':'盐与避难所全岛地图，标出 23 个区域的中英文名称'}" width="1920" height="960"></a><figcaption>${en?'Select the image for full size. Credits retained on the image.':'点击查看原图，图中保留原有署名。'} · ${link('interactive-map',en?'Interactive map':'交互式地图')}</figcaption></figure>` : '';
    const html = `<!doctype html><html lang="${en?'en':'zh-CN'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title.includes(name) ? title : title + " | " + name} | GAME NOTE</title><meta name="description" content="${(en?enBody:zhBody)[0]?.[1] ?? escape(en ? `Salt and Sanctuary ${title.toLowerCase()} with interactive map locations.` : `盐与避难所${title}，点击条目查看地图位置。`)}"><link rel="canonical" href="${alt(prefix)}"><link rel="alternate" hreflang="zh-CN" href="${alt('')}"><link rel="alternate" hreflang="en" href="${alt('/en')}">${styles}${mapAssets}<script src="/assets/classic.js" defer></script></head>
      <body data-theme="classic" class="khazan-classic salt-guide${home?' astlibra-home':''}${section==='map'?' salt-map-page':''}">
      <a class="classic-skip" href="#main">${en?'Skip to content':'跳到正文'}</a><div class="classic-shell khazan-classic-shell">${sidebar}
      <main class="classic-main" id="main">${classicLanguage(suffix, en)}
      ${home?'':`<header><h1>${title}</h1></header>`}
      <article class="khazan-classic-content" data-pagefind-body>${hero}${directory}${staticMap}${intro}${section==='weapon-buffs'?`<p>${link('creeds',en?'Creed rewards':'教派奖励')} · ${link('equipment',en?'Equipment and combat':'武器与战斗机制')} · <a href="https://sites.google.com/prod/view/saltandsanctuarywiki/items/consumable-items">${en?'Consumable reference':'消耗品资料'}</a></p>`:''}${renderBossDetail(section,en)}${section==='side-routes'?`<p>${link('walkthrough',pageTitle('walkthrough'))} · ${link('creeds',en?'Creeds':'教派加入条件')} · ${link('interactive-map',en?'Interactive map':'交互式地图')} · <a href="https://sites.google.com/view/saltandsanctuarywiki/guides/suggested-route">${en?'Suggested route reference':'支路资料'} </a></p>`:''}${section.startsWith('bosses/')?`<p><a href="https://sites.google.com/view/saltandsanctuarywiki/bestiary/bosses${additionalBosses.some(([id])=>'bosses/'+id===section && id!=='the-forgotten-king')?'':'/'+section.split('/')[1]}">${en?'Defense data reference':'防御数值参考'}</a></p>`:''}${section==='equipment'?`<p><a href="https://sites.google.com/view/saltandsanctuarywiki/character-info/player-mechanics">${en?'Equip load reference':'负重与翻滚参考'}</a></p>`:''}${section==='creeds'?`<p><a href="https://sites.google.com/prod/view/saltandsanctuarywiki/world-info/creeds">${en?'Devotion and rewards reference':'虔诚度与奖励参考'}</a></p>`:''}</article>
      <footer class="classic-footer">${link('',en?'Guide home':'攻略首页')} · <a href="${catalog}">${en?'Game profile':'游戏图鉴'}</a> · <a href="${official}">${en?'Developer overview':'开发商资料'}</a> · <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=3741131352">${en?'Route reference':'路线参考'}</a></footer></main></div></body></html>`;
    const mapFallback = `<noscript><div class="salt-map-fallback"><h1>${name} · ${title}</h1><a href="${base}map.html"><img src="/assets/salt-island-overview.jpg" width="1920" height="960" alt="${en?'Island overview with 23 areas':'全岛 23 个区域位置图'}">${en?'Island map and area guide':'查看岛屿地图与区域说明'}</a> · <a href="${base}walkthrough.html">${en?'Main walkthrough':'主线流程'}</a></div></noscript>`;
    const standalone = `<!doctype html><html lang="${en?'en':'zh-CN'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | ${name} | GAME NOTE</title><link rel="canonical" href="${alt(prefix)}"><link rel="alternate" hreflang="zh-CN" href="${alt('')}"><link rel="alternate" hreflang="en" href="${alt('/en')}">${mapAssets}<noscript><style>.salt-map-standalone article>section{display:none!important}.salt-map-standalone main{overflow:auto!important}.salt-map-fallback{display:block;padding:20px;text-align:center;background:#fff;color:#172336}.salt-map-fallback img{display:block;width:100%;height:auto;margin:auto}</style></noscript><link rel="stylesheet" href="/assets/salt-guide.css"></head><body class="salt-map-page salt-map-standalone"><main><article>${mapFallback}${mapPanel}</article></main></body></html>`;
    const dir = path.join(__dirname,'..',route);
    fs.mkdirSync(dir,{recursive:true});
    fs.writeFileSync(path.join(dir,'index.html'),(section==='interactive-map'?standalone:html)+'\n');
  }

  for (const id of ['midgame', 'endgame']) {
    const target = base + 'walkthrough.html';
    const title = pageTitle('walkthrough');
    const redirect = `<!doctype html><html lang="${en ? 'en' : 'zh-CN'}"><head><meta charset="utf-8"><title>${title.includes(name) ? title : title + " | " + name} | GAME NOTE</title><link rel="canonical" href="https://gamenote.cc${target}"><meta name="robots" content="noindex,follow"><meta http-equiv="refresh" content="0; url=${target}#${id}"></head><body><a href="${target}#${id}">${title}</a></body></html>`;
    const dir = path.join(__dirname, '..', base, id);
    fs.mkdirSync(dir, {recursive: true});
    fs.writeFileSync(path.join(dir, 'index.html'), redirect + '\n');
    fs.writeFileSync(dir + '.html', redirect + '\n');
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
  const bossHtml = `<!doctype html><html lang="${en?'en':'zh-CN'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${boss.title} | ${name} | GAME NOTE</title><meta name="description" content="${boss.lead}"><link rel="canonical" href="${bossAlt(prefix)}"><link rel="alternate" hreflang="zh-CN" href="${bossAlt('')}"><link rel="alternate" hreflang="en" href="${bossAlt('/en')}">${styles}<script src="/assets/classic.js" defer></script></head>
      <body data-theme="classic" class="khazan-classic salt-guide">
      <a class="classic-skip" href="#main">${en?'Skip to content':'跳到正文'}</a><div class="classic-shell khazan-classic-shell">${bossSidebar}
      <main class="classic-main" id="main">${classicLanguage(bossSuffix, en)}
      <header><h1>${boss.title}</h1></header>
      <article class="khazan-classic-content" data-pagefind-body><section><p>${boss.lead}</p><ul>${bossList}</ul></section>
      <nav aria-label="${en?'Boss pages':'首领页面'}">${boss.entries.map(([key,label])=>`<a href="${base}${key}/">${label}</a>`).join(' · ')}</nav></article>
      <footer class="classic-footer">${link('',en?'Guide home':'攻略首页')} · <a href="${catalog}">${en?'Game profile':'游戏图鉴'}</a> · <a href="${official}">${en?'Developer overview':'开发商资料'}</a></footer></main></div></body></html>`;
  const bossDir = path.join(__dirname,'..',bossRoute);
  fs.mkdirSync(bossDir,{recursive:true});
  fs.writeFileSync(path.join(bossDir,'index.html'),bossHtml+'\n');
}
