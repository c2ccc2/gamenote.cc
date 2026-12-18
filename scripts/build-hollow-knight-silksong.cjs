const fs = require('node:fs');
const path = require('node:path');
const classicLanguage = require('./lib/classic-language.cjs');
const writeFile = require('./lib/write-file.cjs');
const { breadcrumb, escape, schema } = require('../assets/routes.js');
const content = require('../content/games/hollow-knight-silksong.cjs');
const slug = 'hollow-knight-silksong';
const game = require('../content/catalog/games.json').find(entry => entry.slug === slug);
const root = path.join(__dirname, '..');
const origin = 'https://gamenote.cc';
const base = '/games/' + slug + '/';
const interactiveMap = 'https://scripterswar.com/silksong/map';
const mapRoute = 'maps/interactive-map';
const schematicRoute = 'maps';
const hdMapDirectory = '/assets/silksong-hd/';
const mapWindow = ' target="_blank" rel="noopener noreferrer"';

const bossActs = [
  ['act-1', '第一幕', 'Act 1', [
    ['moss-mother', '苔藓之母', 'Moss Mother', '苔藓洞穴开场战与阿特拉织巢双首领战。', 'Opening fight in Moss Grotto and the double encounter in Weavenest Atla.'],
    ['bell-beast', '钟兽', 'Bell Beast', '髓骨洞窟的钟兽，战后开放钟道。', 'The Marrow’s Bell Beast unlocks Bellway travel.'],
    ['skull-tyrant', '颅骨暴君', 'Skull Tyrant', '髓骨洞窟狩猎与骸底镇袭击的触发条件。', 'Marrow hunt and the trigger for the Bone Bottom raid.'],
    ['lace', '蕾丝', 'Lace', '收录深坞初战与第二幕摇篮再战。', 'Covers the Deep Docks duel and Act 2 rematch in the Cradle.'],
    ['fourth-chorus', '第四圣咏团', 'Fourth Chorus', '远野可选战，可用披风借气流触发场地收尾。', 'Optional fight in Far Fields with an updraft-assisted finisher.'],
    ['savage-beastfly', '残暴的兽蝇', 'Savage Beastfly', '野兽纹章守关战与远野狩猎再战。', 'Covers the Beast Crest fight and the Far Fields Hunt rematch.'],
    ['moorwing', '荒沼翼主', 'Moorwing', '灰沼西侧的可选战，部分路线会推迟遭遇。', 'Optional western Greymoor fight that can be postponed.'],
    ['sister-splinter', '碎裂者长姊', 'Sister Splinter', '壳木林推进战，战后继续取蛛攀术。', 'Opens the route to Cling Grip in Shellwood.'],
    ['widow', '黑寡妇', 'Widow', '战后解救钟心镇并学会织忆弦针。', 'Free Bellhart and learn Needolin after the fight.'],
    ['great-conchflies', '巨型螺蝇', 'Great Conchflies', '风蚀长阶双螺蝇战，击倒其中一只即可。', 'The Blasted Steps pair. Defeat one to win.'],
    ['last-judge', '末代裁决者', 'Last Judge', '敲齐五座钟殿后，从风蚀长阶进入圣堡正门的守关战。', 'Grand Gate fight after ringing the five Bellshrines.'],
    ['phantom', '幽影', 'Phantom', '废鸣管风琴的圣堡旁路守关战，战后取得十字绣。', 'The alternate Citadel entrance at the Exhaust Organ. Awards Cross Stitch.'],
  ]],
  ['act-2', '第二幕', 'Act 2', [
    ['cogwork-dancers', '发条舞者', 'Cogwork Dancers', '圣堡推进战，战后可继续找建筑师的旋律。', 'Opens the route to the Architect’s Melody.'],
    ['the-unravelled', '失缚怨魂', 'The Unravelled', '白愈厅隐藏战，奖励灵丝心。', 'Hidden Whiteward fight that awards a Silk Heart.'],
    ['trobbio', '特罗比奥', 'Trobbio', '圣咏殿与低语书库之间的舞台战，战后取得爪镜。', 'The Stage between Choral Chambers and the Vaults. Awards Claw Mirror.'],
    ['forebrothers', '监工兄弟西格尼斯与格隆', 'Forebrothers Signis & Gron', '习得飞针索后可挑战，战后打通潜水钟路线。', 'Accessible with Clawline. Opens the diving bell route.'],
    ['father-of-the-flame', '炽焰之父', 'Father of the Flame', '打掉四个灯笼后攻击核心，获得灵火提灯。', 'Break four lanterns, expose the core and earn Wispfire Lantern.'],
    ['broodmother', '育母', 'Broodmother', '接圣歌盟地祈愿后去囚牢洞窟迎战。', 'Songclave Wish that leads to a cave in the Slab.'],
    ['first-sinner', '原初罪者', 'First Sinner', '囚牢深处的封印战，奖励符文之怒。', 'A sealed chamber in the Slab with Rune Rage as a reward.'],
    ['lugoli', '失格大厨卢戈利', 'Disgraced Chef Lugoli', '拿到雪灵披风后进罪途东侧的厨房。', 'Kitchen east of Sinner’s Road, reached with Faydown Cloak.'],
    ['raging-conchfly', '狂暴的螺蝇', 'Raging Conchfly', '打通卡拉卡沙川去珊瑚尖塔的路线。', 'Unblocks the Coral Tower route in Sands of Karak.'],
    ['voltvyrm', '伏特维姆', 'Voltvyrm', '卡拉卡沙川北侧伏特巢穴的首领。', 'The boss at the end of Voltnest in Sands of Karak.'],
    ['garmond-and-zaza', '加蒙德与扎扎', 'Garmond and Zaza', '第二幕屋顶切磋，战后可请他们协助论坛战。', 'Act 2 rooftop spar. Unlocks their help at the Forum.'],
    ['shakra', '沙克拉切磋', 'Shakra’s duel', '完成沙克拉祈愿后、进入第三幕前可切磋。', 'A friendly spar after Shakra’s Wish and before Act 3.'],
    ['second-sentinel', '次席戍卫', 'Second Sentinel', '修复戍卫后开启高庭决斗，奖励备用缚丝。', 'Repair the Sentinel to unlock its High Halls duel and Reserve Bind.'],
    ['groal', '伟大的格洛', 'Groal the Great', '腐汁泽首领，与「丝与魂」的寻者之魂有关。', 'Bilewater boss on the Silk and Soul route.'],
    ['summoned-saviour', '蒙召救主', 'Summoned Saviour', '钢魂模式专属祈愿终战。', 'The finale of a Steel Soul-only Wish.'],
    ['grand-mother-silk', '崇高圣母灵丝', 'Grand Mother Silk', '第二幕终战通往普通结局或第三幕。', 'The Act 2 finale leads to an ending or Act 3.'],
  ]],
  ['act-3', '第三幕', 'Act 3', [
    ['bell-eater', '噬钟者', 'Bell Eater', '战后恢复钟道快速旅行。', 'Defeat it to restore Bellways.'],
    ['crawfather', '鸦虫教父', 'Crawfather', '取得传票后进入灰沼鸦湖的审判庭。', 'Use the Craw Summons to enter the court under Craw Lake.'],
    ['gurr', '被放逐的格尔', 'Gurr the Outcast', '通过钟心镇祈愿前往远野追踪。', 'Follow the Bellhart hunt into Far Fields.'],
    ['crust-king-khann', '壳王卡汗', 'Crust King Khann', '珊瑚尖塔的古之心路线。', 'The Old Heart route through Coral Tower.'],
    ['watcher-at-the-edge', '边陲守望者', 'Watcher at the Edge', '用灵丝升腾抵达卡拉卡沙川隐藏战场。', 'Use Silk Soar to reach the hidden Sands of Karak arena.'],
    ['shrine-guardian-seth', '圣所守卫者赛斯', 'Shrine Guardian Seth', '圣堡正门隐藏神龛的守卫，战后可挑战尼莱斯。', 'Guards the hidden shrine leading to Nyleth.'],
    ['nyleth', '尼莱斯', 'Nyleth', '从圣堡正门进入的神龛忆境。', 'Shrine memory reached from the Grand Gate.'],
    ['karmelita', '斯卡尔歌后卡梅莉塔', 'Skarrsinger Karmelita', '远野的古之心路线，先打歌后的护卫。', 'Far Fields Old Heart route, guarded by a gauntlet.'],
    ['palestag', '苍白苜鹿', 'Palestag', '失落的翠庭隐藏战，提供五个记忆光球。', 'Hidden Lost Verdania fight that supplies five memory orbs.'],
    ['clover-dancers', '三叶草舞者', 'Clover Dancers', '失落的翠庭，可替代任意一颗古之心。', 'Lost Verdania’s alternate Old Heart.'],
    ['pinstress', '针姬', 'Pinstress', '学会蓄力斩后，在雪灵山赴约。', 'Learn Needle Strike before meeting her at Mount Fay.'],
    ['plasmified-zango', '生质异化的赞戈', 'Plasmified Zango', '沙噬虫道隐藏战，首领会持续恢复生命。', 'Hidden Wormways fight against a regenerating boss.'],
    ['tormented-trobbio', '痛苦的特罗比奥', 'Tormented Trobbio', '第三幕接祈愿后回舞台再战。', 'Return to the Stage after accepting the Act 3 Wish.'],
    ['lost-garmond', '失心加蒙德', 'Lost Garmond', '第三幕接祈愿，跟随扎扎进入风蚀长阶战场。', 'Take the Act 3 Wish and follow Zaza into the arena.'],
    ['lost-lace', '失心蕾丝', 'Lost Lace', '第三幕深渊最终战。', 'The final fight in the Abyss.'],
  ]],
  ['sea-of-sorrow', '悲恸之海', 'Sea of Sorrow', [
    ['plasmalax', '生质拉克斯', 'Plasmalax', '加莫加研究所下方的推进战，战后可取得潜艇。', 'Fight below Gamorga’s laboratory to reach the Seaswimmer.'],
    ['captain-blueblood', '蓝血船长', 'Captain Blueblood', '纺络湾初战和扩展终战，战后可强化扩展纹章。', 'The Pharloom Bay raid and expansion finale.'],
    ['abersham', '贪食者阿伯沙姆', 'Abersham the Insatiable', '狩猎祈愿，两场战斗分别在酒馆上方和大石柱群。', 'Two encounters in a Grand Hunt, above the tavern and at The Pillars.'],
    ['dreadclaw', '恐怖之爪', 'Dreadclaw', '溺亡海渊推进战，找隐藏长椅和战后磁石。', 'Drowned Depths fight, with a hidden bench and Lodestone reward.'],
    ['plasmidia', '生质迪娅', 'Plasmidia', '收齐指定渔获后才能开启的隐藏战。', 'Hidden fight unlocked through the fishing collection.'],
  ]],
];

const expansion = require('../content/games/silksong-sea.cjs');
const pageGroups = [
  ['sea-of-sorrow','DLC · 悲恸之海','DLC · Sea of Sorrow',expansion.pages],
  ['walkthrough', '主线流程', 'Walkthrough', [
    ['act-1', '第一幕 · 纺络', 'Act 1 · Pharloom', '从苔藓洞穴出发，解救钟心镇，再选择进入圣堡的路线。', 'Leave Moss Grotto, free Bellhart and choose a route into the Citadel.'],
    ['act-2', '第二幕 · 圣堡', 'Act 2 · Citadel of Song', '取得飞针索，集齐三重旋律，前往摇篮。', 'Get Clawline, assemble the Threefold Melody and ascend to the Cradle.'],
    ['act-3', '第三幕 · 深渊', 'Act 3 · Abyss', '解锁第三幕，寻找古之心并前往最终战。', 'Unlock Act 3, recover the Old Hearts and reach the final battle.'],
  ]],
  ['introduction', '介绍', 'Introduction'],
  ['quests', '支线', 'Side quests', [
    ['shops','人物与商店','NPCs and shops','按区域查商人位置、价格与补货条件。','Find merchants, key prices and restock conditions by region.'],
    ['wishes', '祈愿与跳蚤', 'Wishes and fleas', '核对第三幕祈愿进度，查跳蚤庆典和苍白油奖励。', 'Check Act 3 requirements, the Flea Festival and Pale Oil rewards.'],
    ['sea-of-sorrow', '悲恸之海', 'Sea of Sorrow', '从苍白湖到船队决战，查采蛋、四钟、航海者纹章和钓鱼奖励。', 'From Pale Lake to the fleet, including eggs, bells, Seafarer Crest and fishing rewards.'],
  ]],
  ['items', '物品与收集', 'Items and collectibles', [
    ['completion','全收集与完成度','Completion checklist','逐项核对完成度与跳蚤，自动保存勾选。','Track completion and rescued fleas in this browser.'],
    ['secrets','隐藏区域与秘密','Secrets and hidden areas','按能力回访暗墙、隐藏工坊与忆境。','Revisit hidden walls, workshops and memories as you unlock abilities.'],
    ['collectibles', '碎片、苍白油与钥匙', 'Fragments, oil and keys', '查生命、灵丝和织针升级的材料，以及简易钥匙门。', 'Find health, Silk and needle upgrade materials and Simple Key doors.'],
  ]],
  ['equipment', '装备', 'Equipment', [
    ['skills','丝之技能','Silk Skills','六种丝技能的获取路线、消耗与实战搭配。','Routes, costs and combat setups for six Silk Skills.'],
    ['needle', '织针强化', 'Needle upgrades', '对照每级伤害、苍白油与念珠需求。', 'Compare damage, Pale Oil and Rosary costs at every tier.'],
    ['abilities', '移动能力与披风', 'Movement and cloaks', '查冲刺、攀墙、飞针索与二段跳的获取地点。', 'Find dash, wall climb, Clawline and double jump.'],
    ['tools', '红、蓝、黄工具', 'Red, blue and yellow tools', '查常用工具的效果、初始携带量和获取方式。', 'Look up selected tools, starting capacity and acquisition.'],
    ['crests', '纹章与流派', 'Crests and playstyles', '对照七种纹章的获取路线、攻击方式和缚丝效果。', 'Compare how to acquire seven Crests, their attacks and their Bind effects.'],
  ]],
  ['maps', '地图', 'Maps', [
    ['travel', '地图机制与传送', 'Mapping and fast travel', '买图、补全房间、显示当前位置与开传送站。', 'Buy maps, record rooms, show your position and unlock fast travel.'],
    ['area-maps', '地图获取', 'Getting maps', '查沙克拉出售的 14 张地图，以及圣咏殿地图。', 'Find all 14 maps sold by Shakra and the Choral Chambers map.'],
    ['interactive-map', '交互地图', 'Interactive map', '在新窗口打开高清底图，按点位搜索或切换图层。', 'Open the high-resolution map in a new window to search locations or switch layers.'],
  ]],
  ['shakra', '沙克拉', 'Shakra'],
  ['bosses', '首领', 'Bosses', bossActs.flatMap(([, , , encounters]) => encounters)],
];

const menu = [
  ['walkthrough', ['walkthrough/act-1', 'walkthrough/act-2', 'walkthrough/act-3', 'maps/area-maps', 'maps', 'maps/interactive-map']],
  ['sea-of-sorrow', expansion.pages.map(([id])=>'sea-of-sorrow/'+id)],
  ['introduction', ['equipment/abilities','equipment/skills']],
  ['equipment', ['equipment/needle', 'equipment/tools', 'equipment/crests', 'items/collectibles','items/completion','items/secrets']],
  ['quests', ['quests/wishes', 'quests/shops', 'shakra']],
  ['bosses', bossActs.flatMap(([, , , encounters]) => encounters.map(([id]) => 'bosses/' + id))],
];

const walkthroughNotes = {
  bellhart: ['黑寡妇落钟前会有丝线标出位置。看清落点再躲，后半段等钟反弹过去再回血。','Watch the threads to predict where Widow’s bells will land. Later, wait for the rebound before healing.'],
  'citadel-gates': ['正门的末代裁决者砸地后可能接火浪，跳过火浪再靠近。她倒下时先退到场地另一端，等爆炸结束。走旁路遇到幽影时，看到她架针就停手，最后相向冲刺时按提示用灵丝技能格挡。','At the gate, jump the fire wave after Last Judge’s slam. Retreat to the far side when she falls and wait out the explosion. On the alternate route, stop attacking when Phantom guards. Use the Silk Skill prompt to parry the final charge.'],
  'threefold-melody': ['发条舞者冲刺前会亮出路线，先站到两条线之间。后半段两人会错开出招，等第二名舞者也冲过去再回身攻击。','Stand between the bright lines marking the dancers’ paths. Later they dash out of sync, so wait for the second dancer to pass before turning to attack.'],
  cradle: ['摇篮两边都有缺口，尽量在中间迎战蕾丝。后半段留意第二次突刺和随后的跃斩，等她落地再反击。','Stay near the center to avoid the gaps at the edges of Lace’s arena. Later, wait out her second thrust and jumping slash before countering.'],
  'three-souls': ['格洛张嘴吸气时，用飞针索越过它。被吞下就连续按攻击挣脱。','Use Clawline to cross over Groal when he inhales. If swallowed, attack repeatedly to escape.'],
  'soul-snare': ['崇高圣母灵丝的弱点在躯干。跳过横扫后先避开落刃，后半段还要等第二张丝网消失，再起跳反击。','Aim for Grand Mother Silk’s torso. After jumping her sweep, dodge the falling blades. Late in the fight, wait for the second web to clear before jumping in.'],
  abyss: ['噬钟者只有红色头部和浅色尾端能受伤。它贴地穿过时下劈借力，落地前看头顶有没有落钟。','Only Bell Eater’s red head and pale tail take damage. Bounce over a ground pass and watch for falling bells as you land.'],
  'lower-docks': ['监工兄弟在场时，先清工人，再从侧面打西格尼斯。格隆投出的长矛落地后会爆炸，避开矛尖再靠近。','Clear the workers and attack Signis from the side. Gron’s spears explode after landing, so keep clear of the tips.'],
  'last-dive': ['失心蕾丝连续突刺两次后仍可能接第三击。跳过地面的触手，看到脚下冒出小尖端就横移躲开虚空柱。她摆出格挡姿势时收手，等整套攻势结束再缚丝。','Lost Lace can follow two dashes with a third attack. Jump over low tendrils and sidestep small spikes before they erupt into void pillars. Stop when she guards and wait until the entire sequence ends to Bind.'],
};

const locketLocations = [
  ["猎者小径 · 从野兽礼拜堂向下探索，检查礼拜堂下方。","Hunter’s March · Search directly below the Chapel of the Beast."],
  ["远野 · 向 Mort 支付 150 念珠。错过后，第三幕可在风蚀长阶向格林德尔支付 250 念珠补买。","Far Fields · Pay Mort 150 Rosaries. If missed, buy it from Grindle in Blasted Steps for 250 in Act 3."],
  ["灰沼 · 从钟道站向西走，先查站外左侧。","Greymoor · Take the west exit from the Bellway and search to the left."],
  ["骸底镇 · 到过灰沼后完成 Volatile Flintbeetles 祈愿。若没完成，第三幕去髓骨洞窟幸存者营地，在修理工 Flick 身旁的地上拾取。","Bone Bottom · Complete Volatile Flintbeetles after reaching Greymoor. In Act 3, check the ground beside Flick at Survivor’s Camp in the Marrow if you missed the wish."],
  ["髓骨洞窟 · 学会蛛攀术后回钟道站，往右上方攀爬。","The Marrow · Climb northeast of the Bellway with Cling Grip."],
  ["沙噬虫道 · 用简易钥匙打开石门，借蛛攀术前往西南角，检查大型虫尸旁。","Wormways · Unlock the stone gate with a Simple Key. Use Cling Grip to reach the large corpse in the southwest."],
  ["钟心镇 · 解救居民后，找芙蕾花 330 念珠购买。","Bellhart · Buy from Frey for 330 Rosaries after freeing the town."],
  ["风蚀长阶 · 从第一张长椅出发，蹬墙进入上方房间。","Blasted Steps · Wall jump into the room above the first bench."],
  ["腐汁泽 · 从钟道站往左上走，寻找隐藏房间。","Bilewater · Search for a hidden room northwest of the Bellway."],
  ["圣咏殿 · 击败幽影或特罗比奥后，从圣堡工厂东侧绕到大钟道上方。","Choral Chambers · After Phantom or Trobbio, approach the space above the Grand Bellway from the eastern Underworks."],
  ["圣堡工厂 · 找到忏悔室附近的长椅，向上跳，穿过长椅上方的假天花板。","Underworks · Jump through the false ceiling above the benches near the confessional."],
  ["深坞 · 用飞针索打通下层，击败监工兄弟后，去潜水钟西侧。","Deep Docks · Use Clawline to reach the Forebrothers. Defeat them and search west of the diving bell."],
  ["低语书库 · 先找通往室外的出口，再检查出口下方。","Whispering Vaults · Look immediately below the exit to the open air."],
  ["卡拉卡沙川 · 带上飞针索，进入左侧第一个大房间。","Sands of Karak · Bring Clawline into the first large room on the left."],
  ["灰沼 · 拿到雪灵披风后回中途酒馆，在室内左门上方二段跳。","Greymoor · Double jump above the left door inside Halfway Home."],
  ["忆廊 · 在中央区域找模仿壳木林的房间，带雪灵披风探索左侧。","Memorium · Use Faydown Cloak in the left Shellwood exhibit in the central rooms."],
  ["罪石牢狱 · 带叛教者钥匙和雪灵披风，检查连接钟道站与上层的近路洞穴。","The Slab · Bring the Key of Apostate and Faydown Cloak to the shortcut cave between the Bellway and upper levels."],
  ["腐汁泽 · 带雪灵披风到隐藏长椅左侧，敲破虫茧后再调查露出的遗骸。","Bilewater · With Faydown Cloak, go west from the hidden bench. Break the cocoon to reveal the body holding the locket."],
  ["钟心镇 · 学会灵丝升腾后回钟屋，从屋外向上升到钟屋上方。","Bellhart · Use Silk Soar to reach the space above Bellhome."],
  ["远野 · 用灵丝升腾进入歌后所在的上层区域，向东击败被黑丝控制的守卫。","Far Fields · Use Silk Soar to reach the upper route and defeat the black-threaded Skarrgard east of Karmelita."],
  ["纺络湾 · 找 Squill 花 320 念珠购买。","Pharloom Bay · Purchase from Squill for 320 Rosaries."],
  ["劫掠者堡垒 · 到东南码头，进入停靠在那里的船内搜索。","Scourer’s Fort · Board the ship moored at the southeastern dock."],
  ["盐沫庄园 · 在堡垒顶部用简易钥匙开锁，调查望远镜发现庄园。完成钓鱼祈愿 Reeler’s Rite 后找 Scratch 领奖。","Saltbreak Manor · Use a Simple Key and the telescope atop the fort to discover the manor. Complete Reeler’s Rite and collect the reward from Scratch."],
];

const bossOpeningTips = {
  "bosses/plasmalax": ["撞墙后头部露出来，能立刻追吗？","Is it safe to chase the head after a crash?","先看天花板的尘柱，再选落脚点。头在另一侧时，借身体下劈反弹过去，避开冲撞留下的泡泡再打头。战后沿坍塌通道撤离，先上潜艇坐长椅，再回纺络湾。","Check the dust overhead before choosing a landing. If the head is across the arena, bounce along the body and clear the bubble trail before striking. Escape the collapsing passage and rest aboard the submarine before returning to Pharloom Bay."],
  "bosses/captain-blueblood": ["投弹手出现后，怎么找回血空档？","When can I heal once the bombers arrive?","把船长引到场地一侧，跳过横斩后往另一侧拉开。等连斩结束，再看落弹点。脚边有炮弹就继续走，等下一轮再缚丝。再战获胜后记得和船长交谈并缚丝，完成航海者纹章强化。","Draw the captain to one side, jump his sweep and move across the arena. Check the landing zones as his combo ends. If a shell is at your feet, keep moving and heal next time. After the rematch, speak to the captain and Bind to upgrade your crest."],
  "bosses/dreadclaw": ["绿球出现时正好被逼到墙边怎么办？","How do I escape the corner when green orbs appear?","看到腹部发光就找回场地中央的空隙。长枪已经架平时，先躲突刺和横扫，清掉挡住退路的浮空怪再反击。拿到磁石后回劫掠者堡垒找 Meego，交付后再去船队。","Look for a path back to the center when the abdomen glows. If the spear is level, dodge the thrust and sweep before clearing the floating enemy blocking your escape. Take the Lodestone to Meego at the fort before heading to the fleet."],
  "bosses/abersham": ["第一战打跑了它，为什么找不到巢穴？","Why is the nest missing after the first fight?","先回咸壳酒馆向 Gurly 汇报，再乘潜艇去大石柱群，爬到顶端。第二战别沿场边追，清出一处落脚点，等它俯冲经过再下劈。打赢后捡起羽毛，回酒馆交给 Gurly。","Report to Gurly at the tavern to unlock the submarine destination, then climb to the nest at the top. Keep a landing clear and bounce over the dive instead of chasing around the edges. Pick up the plume and bring it back to Gurly."],
  "bosses/plasmidia": ["平台变少后，怎么阻止首领回血？","How do I interrupt healing as platforms disappear?","把追踪针引向当前平台边缘，提前选好下一处落点。首领缩进蓝色泡泡时，优先用留好的直针隔水打破泡泡，别为近身追击落入光柱。战后得到的深海珍珠装在蓝色槽，命中敌人可以充能。","Draw the homing needles to the edge and pick your next landing early. Save Straight Pins to pop the blue bubble across the water without crossing a light pillar. Equip the Deep Pearl reward in a blue slot and recharge it by hitting enemies."],
  "bosses/bell-eater": ["跳过头尾时能顺便回血吗？","Can I heal while crossing the body?","先抬头找落钟之间的空隙，再用下劈反弹或披风缓降越过头尾。空中缚丝会让你停在落钟路径上。等它钻回地下，确认头顶安全再回血。","Look for a gap in the falling bells before bouncing or gliding over the body. Binding midair can leave you in a bell’s path. Wait until the boss burrows and the space overhead clears."],
  "bosses/crawfather": ["陪审员挡路时能踩头吗？","Can I bounce over the jurors?","看头冠。高个和矮胖的陪审员都有尖刺，跳过时收针，落地后从侧面打。腾出一侧空地，把教父的三连啄引向另一侧。","Check their crowns. Jump over the tall and stocky jurors without striking their spikes. Hit from the side and keep one end clear to escape the three pecks."],
  "bosses/gurr": ["陷阱还没打开，能挥针清掉吗？","Can I clear closed traps with the Needle?","挥针会让陷阱立即展开。格尔旋转抛出陷阱时先停手，吼叫后要等第三枚落下。看准空地再落脚，同时留意它是否钻地。","A strike springs the trap. Stop swinging during the spinning throw and watch for a third trap after the roar. Pick a clear landing and check whether Gurr has burrowed."],
  "bosses/crust-king-khann": ["壳王跳起来时往哪里躲？","Where do I move when Khann jumps?","看见他在空中蓄力，向他正下方移动，让斜柱从身旁经过。地面横柱则要跳过。后半段交叉柱会连出两组，等第二组过去再贴身打。","Move beneath him as he charges in the air to avoid diagonal pillars. Jump the horizontal ones. Late in the fight, wait for both sets of crossing pillars before closing in."],
  "bosses/watcher-at-the-edge": ["守望者掉下左边平台，能趁机缚丝吗？","Can I Bind when the Watcher falls left?","先往场内走，准备躲它从地下返回的跳劈。它能在空中转向，绕到背后也别停。等刀刃的下落方向确定再冲刺。","Move inward and prepare for a leaping slash from below. The Watcher can turn in midair even after you cross behind it. Dash once the blade starts to descend."],
  "bosses/shrine-guardian-seth": ["接回盾牌后能马上反击吗？","Is the shield catch an opening?","看赛斯的脚有没有落地。空中接盾还能接落砸，先留住冲刺。第二阶段开场连续三砸后还有收尾动作，等他站稳再靠近。","Watch his feet. An airborne catch can lead straight into a slam. Save your dash. The three opening slams of phase two have a follow-up, so wait for Seth to land."],
  "bosses/nyleth": ["中央平台塌了，先往哪边走？","Where do I go when the platform breaks?","先贴住没有荆棘的墙，观察对面能落脚的位置。花粉快封住这一侧时再用飞针索换墙。若花瓣收拢、墙刺消失，准备跳过横冲。","Cling to a clear wall and locate a thorn-free spot opposite. Cross with Clawline as pollen closes in. When petals fold and wall spikes vanish, jump the incoming charge."],
  "bosses/karmelita": ["最后一段跟不上歌后的节奏怎么办？","How do I keep up in the last phase?","前两段让她自己靠近，收招后只补一针。把撒钉或机枢蝇留到第三段，沿撤退方向铺撒钉，或提前放出机枢蝇，自己专心躲下一招。","Let her approach in the first two phases and strike once after each combo. Save tools for the third. Lay traps along your retreat or release Cogflies early so you can focus on dodging."],
  "bosses/palestag": ["一靠近就跑，什么时候才开战？","When does the chase become a fight?","沿发光羽毛继续追踪，途中先省下工具。看见它伏在地上，走近等它起身鸣叫再出手。战后检查场地，收齐五个记忆光球再走。","Follow the glowing feathers and save your tools. When the stag lies down, approach and wait for it to stand and call. Collect all five memory orbs before leaving."],
  "bosses/clover-dancers": ["哪次停顿最适合回血？","Which pause is best for healing?","绿王子倒下、舞伴消失时立即缚丝，这场只有一次这样的硬直。重新起舞后两条冲刺线会错开，躲完第二条再瞄准绿王子。","Bind when the Green Prince falls and his partner vanishes. This stagger happens only once. Their dashes then fall out of sync. Dodge the second line before targeting the Prince."],
  "bosses/pinstress": ["俯冲和金色横冲分别怎么接？","How do I punish each dive?","垂直俯冲先让出落点，再跳到针姬上方下劈。金色横冲要跳过她，落地转身出针。若她停住蓄好交叉斩，先留出后撤空间再靠近。","Step clear of a vertical dive and bounce over her landing. Jump a golden rush and turn to strike on landing. Leave room to retreat before approaching a charged cross slash."],
  "bosses/plasmified-zango": ["想用针剂瓶结束战斗，必须一次抽完吗？","Must I finish all four extractions in one visit?","不用。每次抽取会削减 250 点生命上限，离开房间也会保留进度。等一轮喷液结束再靠近，看到它伏低就先躲滑行，累计抽取四次即可。","No. Each extraction cuts maximum health by 250 and persists across visits. Approach after a volley and back off when Zango crouches to slide. Four extractions finish the fight."],
  "bosses/tormented-trobbio": ["他跳出台面了，火柱还会继续吗？","Do the pillars stop when Trobbio reappears?","第五道火柱出现时他就会跃出，后面还有两道。先看脚下火星，离开喷发点，再判断他是否保持平飞。确认平飞后才跳起追击。","He emerges on the fifth pillar with two still to come. Move off the sparks underfoot before looking up. Only jump to attack if he stays in level flight."],
  "bosses/lost-garmond": ["躲过两刺，绕到背后安全吗？","Am I safe behind him after two thrusts?","第二刺后的停顿很短，第三刺更远还能转身。继续拉开，等他收枪再回击。若改成站定挥枪，退到侧面数完六下，别从头顶下劈。","The second thrust has a pause, but the third reaches farther and can turn. Keep moving until the lance retracts. For stationary swings, stay outside all six rather than bouncing overhead."],
  "bosses/lost-lace": ["连续突刺后和大笑时，哪个空档更稳？","Which opening is safer for healing?","优先等笑声。躲过两次突刺后，她还能接跃斩或触手，保留二段跳越过地面的触手。听到大笑且缺血时立即缚丝。若血量充足又离得远，先看清旋转起手再靠近。","Save Bind for the laugh. Two thrusts can lead into a leaping slash or tendrils. Keep a second jump for ground hazards. Heal as the laugh begins. If healthy but far away, watch the spin start before closing in."],
  "bosses/cogwork-dancers": ["第一名舞者停了，能追吗？","Can I chase the first dancer?","先看第二条光线。后半段两人错开冲刺，等第二名也穿过后再转身。缺血时等两人一起离场再缚丝。","Watch the second line. The dancers dash out of sync later on. Turn after both pass and save healing for when both leave."],
  "bosses/the-unravelled": ["第二次倒地后，怎么避免被滚轮夹住？","How do I keep the rollers from trapping me?","先把滚轮引到场边，跳过它再回身打。消灭一只敌人还会补出滚轮，别把自己留在墙角。","Lure the roller to one edge and jump over it before attacking. Another roller can replace either enemy, so keep a way out."],
  "bosses/trobbio": ["炸弹该打走还是拆掉？","Redirect or disarm a bomb?","还在跳的炸弹朝空墙打，停在脚边的优先挥针拆掉。先清出落脚点，再判断能不能回血。","Bat bouncing bombs toward an empty wall. Strike stationary ones at your feet to disarm them. Clear a landing before healing."],
  "bosses/forebrothers": ["两兄弟同时在场，先打谁？","Which brother should I focus on?","先清工人，再盯住地面的西格尼斯。格隆投矛时留意矛尖落点，等爆炸过去再从侧面追击。","Clear the workers and focus on Signis on the ground. Track where Gron’s spear lands and wait for the blast before moving in from the side."],
  "bosses/father-of-the-flame": ["为什么打中首领也攒不到灵丝？","Why am I gaining no Silk?","这场战斗打中首领不会回丝。进场前攒满，留给缚丝。高处灯笼够不着时，用下劈反弹接二段跳。","Hits on this boss yield no Silk. Enter with a full spool and reserve it for Bind. Bounce into a double jump to reach high lanterns."],
  "bosses/broodmother": ["地上全是丝团，什么时候回血？","When can I heal above the webs?","第一阶段等两次吐丝和两只幼虫都出来，确认头顶安全再跳起缚丝。后段连续砸击时先躲到最后一次落地。","In the first phase, wait for two spits and both young, then check overhead before Binding in the air. Later, let the full slam sequence finish."],
  "bosses/first-sinner": ["她停下缚丝时要跟着回血吗？","Should I heal when she binds?","先打断她。看到缚丝动作后约有两秒，隔得远就用远程工具补一次命中。开战前补满生命，解封时不会自动恢复。","Interrupt first. You have roughly two seconds to land a hit. Use a ranged tool if needed. Heal before breaking the seal as it will not refill health."],
  "bosses/lugoli": ["半血后怎么躲污水？","How do I dodge the splash at half health?","吼叫后先看入水位置。跳入时两团，跃出时还有四团。别刚躲过第一波就冲过去，先看第二波的落点。","Track the dive after the roar. Two blobs fly out on entry and four on exit. Check the second set of landing spots before closing in."],
  "bosses/raging-conchfly": ["螺壳和冲锋重叠，先躲哪个？","Shell or charge first?","螺壳会反弹四次。首领后缩压低身体时先跳过横冲，再看螺壳往哪边落，别急着转身攻击。","The shell bounces four times. When the boss draws back and lowers itself, jump the charge first. Check the next bounce before turning to attack."],
  "bosses/voltvyrm": ["粉色圆圈出现就跳吗？","Should I jump as soon as circles appear?","六圈叠成三列时走进列间空隙。七圈铺满地面时才需要起跳，等轮廓亮起再跳，展开披风拖到电光消失。","When six circles overlap in three columns, walk between them. For seven across the floor, wait for the outlines to brighten, jump and glide until the discharge fades."],
  "bosses/garmond-and-zaza": ["站在头顶下劈为什么会受伤？","Why does bouncing above them hurt?","扎扎站定后，加蒙德会连续五次扫过头顶。先退出枪尖范围，数完五下从侧面进攻。看到枪尖改朝前方再跳过冲锋。","When Zaza plants her feet, Garmond sweeps overhead five times. Back out of reach and approach from the side after five. Jump the charge when the lance points forward."],
  "bosses/shakra": ["跳过突刺后为什么还会中环？","Why do I get hit behind Shakra?","她冲过去后可能回身投环。先看她的出手方向，等反弹的环也离开落点再追。若她瞬移到头顶停住，立刻横移。","She can throw backward after passing you. Check her aim and wait for the rebound to clear your landing. Step aside if she pauses overhead."],
  "bosses/second-sentinel": ["后跳贴墙时能追击吗？","Should I follow the leap to the wall?","留在墙外等它出招。看见剪刃横在身前就停手，若已触发反击，先退出正面，等最后一斩过去。","Hold back and watch the blades. Stop attacking when they cross in front. If you trigger the counter, clear its path until the final slash passes."],
  "bosses/groal": ["水面一直有敌人，怎么找回血空档？","How can I heal with enemies in the water?","等尖刺球出现，小怪会暂时减少。先离开球的轨迹，确认脚下水面没有翻涌再缚丝。频繁落水可提前装纯净花环。","Wait for the spiked ball to thin the crowd. Leave its path and check the water for ripples before Binding. Equip Purity Wreath if you often fall in."],
  "bosses/summoned-saviour": ["怎样提前看出虚空弹的方向？","How can I read the void volley?","颗粒向你集中时准备连躲三发。三条尾巴同时散开颗粒时，注意两侧落下的四团虚空，落地后还会延迟斩击。","Converging particles signal three aimed shots. When particles spread from all three tails, watch for four blobs on the sides. They slash after a delay."],
  "bosses/grand-mother-silk": ["尖刺平台堵住退路怎么办？","What if spikes block my escape?","平台升起后先躲紧跟着的飞针，再用两次普通攻击拆掉挡路的平台。留出能横移的位置，下一轮落刃时沿空隙走。","Dodge the needles that follow the rising platforms, then clear a blocking platform with two basic hits. Keep room to sidestep the next falling blades."],
  "bosses/moss-mother": ["跳过俯冲却被落石砸中？",
    "Getting hit after a dive?",
    "跳过她时尽量落在场地中段，回身只打一针。她转头向上就停止追击，先看头顶灰尘。缺血时，等落石结束、幼虫清掉再缚丝。双首领战还要确认另一只没有压低身体。",
    "Land near the middle after jumping the dive and turn for one hit. If she looks up, watch the dust overhead. Heal after the debris falls and the hatchlings are gone. In the double fight, check that the other mother is not lining up a dive."],
  "bosses/bell-beast": ["出土时该跳还是走？",
    "Jump or stay grounded?",
    "低冲锋才起跳。场边尘柱冲到顶、同时听见低吼时，沿地面走向场内，让它从头顶飞过。中间冒灰时先让出中线。落钟时别急着缚丝，等最后一枚反弹离开落脚点。",
    "Jump a low charge. When dust reaches the ceiling at the edge and you hear a growl, walk inward under the leap. Give up the center when dust appears there. Let the last bell bounce clear before Binding."],
  "bosses/skull-tyrant": ["两场战斗分别退到哪里？",
    "Where can I retreat in each fight?",
    "初战先认准下层入口的小空间。血量低时退进去缚丝，等暴君靠近再用丝之矛。骸底镇遭袭时改用通往苔藓洞穴的坑口隔开它。即使它过不来，也要等头顶落石停下。",
    "In the cave, use the lower entrance recess to Bind and aim Silkspear as the Tyrant approaches. In Bone Bottom, keep the pit to Moss Grotto between you. Check overhead for falling rocks even across the gap."],
  "bosses/lace": ["跪地和跌出平台，哪次能回血？",
    "Stagger or fall off the platform?",
    "蕾丝在平台内侧跪下时，缺血就停手缚丝。若她跌出边缘，立刻移到中线旁边，留出她回场的位置。摇篮再战时别一直退到边缘，跳过突刺后往内侧落地。",
    "Bind when Lace kneels on solid ground. If she falls off, move just off center to leave space for her return. In the Cradle, jump over the thrust and land inward to avoid backing into a gap."],
  "bosses/fourth-chorus": ["平台快沉了，还要追着打头吗？",
    "What if my platform starts sinking?",
    "先选相邻平台，横移落稳后再上挑。阶段转换时，沉下的平台会浮起。头部倒下的这段时间只做一件事，缺血就缚丝，满血再贴近输出。",
    "Choose the next platform before attacking upward. Sunken platforms return between phases. Use the head collapse for one purpose at a time. Heal if hurt or close in to attack at full health."],
  "bosses/savage-beastfly": ["小怪堵路，往哪里躲？",
    "How do I escape a crowd?",
    "礼拜堂里先把小怪引到同一侧，等兽蝇飞到头顶再横移，把砸击留给身后的敌人。远野再战开场先站侧边，等中间平台沉下再选落点。",
    "In the chapel, draw the small enemies together and move sideways when the fly is overhead so its slam lands on them. In Far Fields, start to one side and let the middle platform sink before choosing a landing."],
  "bosses/moorwing": ["躲过俯冲又被旋刃追上？",
    "Caught by blades after a dive?",
    "先留出身后一段空地。后半段跳过俯冲后继续看旋刃，等它经过再回身。两枚旋刃交叉时，记住落地后朝自己滑来的那一枚，跳过它再判断能否缚丝。",
    "Leave space behind you. Late in the fight, watch for the trailing blade before turning after a dive. When two blades cross, track the one sliding toward you and jump it before considering a heal."],
  "bosses/sister-splinter": ["藤墙封路时先打哪边？",
    "Which vine wall should I clear?",
    "先看爪子。已经发亮就先躲，等第三击结束再决定缚丝还是拆墙。优先打开能回到场地中央的方向，等她尖叫召唤时再清另一侧。",
    "Check the claws first. If one glows, dodge and wait for the third hit before choosing between healing and clearing vines. Open a path toward the center first and clear the other side during the summoning scream."],
  "bosses/widow": ["落钟时被逼到墙角？",
    "Cornered by falling bells?",
    "看丝线找出离自己最近的空档，小步移过去，把冲刺留给贴地冲锋。后半段先看钟反弹去哪里，确认退路还在，再决定补一针还是回血。",
    "Step into the nearest gap between threads and save your dash for the ground rush. Later, follow the bounce and check your escape route before choosing a hit or a heal."],
  "bosses/great-conchflies": ["两只同时进攻，先看哪一只？",
    "Which fly should I watch?",
    "先躲正在钻击的那只。另一只悬停吐壳时，有余裕才挥针反弹。集中攻击其中一只即可结束战斗，别为追另一只横穿两条攻击路线。",
    "Dodge the drilling fly first. Reflect the hovering fly’s shell only if you have room. Focus on one target to end the fight without crossing both attack paths."],
  "bosses/last-judge": ["火环之间能站着回血吗？",
    "Can I heal between the fire rings?",
    "长吼后先跟着空隙移动，火环还会错位。等最后一轮经过、裁决者力竭再缚丝。最后一击后也要退到远端，爆炸结束再回来。",
    "Keep moving with the gaps after the long roar. Wait for the last ring to pass and the Judge to tire before Binding. Retreat to the far end after the final hit until the explosion clears."],
  "bosses/phantom": ["最后对冲后为什么还要继续打？",
    "Why did the duel continue?",
    "最后迎面冲刺时看屏幕提示，按灵丝技能键完成格挡。错过提示就先恢复正常躲招节奏。她消失时站稳，等看见新位置再转身，避免追着残影出针。",
    "Watch the prompt during the final charge and press the Silk Skill button to parry. If you miss it, resume dodging. When Phantom vanishes, wait for her new position before turning to strike."],
};

const routeHelp = [
  ['walkthrough/act-1', 'marrow', '钟兽被丝网困住', 'Bell Beast is tangled in silk',
    '先到苔穴学丝之矛，再回髓骨洞窟，朝钟兽身上的丝网施放。', 'Learn Silkspear in Mosshome, then return to the Marrow and aim at the web around Bell Beast.'],
  ['walkthrough/act-1', 'far-fields', '远野的气流怎么用？', 'How do I ride the updrafts?',
    '收集 25 个棘芯交给织姬。拿到飘泊者披风后，在气流中按住跳跃。', 'Bring the Seamstress 25 Spine Cores. With the Drifter’s Cloak equipped, hold jump in the updraft.'],
  ['walkthrough/act-1', 'citadel-gates', '圣堡正门还没开', 'The Grand Gate is still shut',
    '敲齐五座钟殿后，在圣堡正门的朝圣者旁演奏织忆弦针，触发末代裁决者之战。', 'Ring all five Bellshrines, then play the Needolin beside the pilgrims at the Grand Gate to face Last Judge.'],
  ['walkthrough/act-2', 'melody-check', '摇篮升降梯没有反应', 'The Cradle lift won’t move',
    '先核对高庭、发条核心和低语书库的旋律进度。学齐后回雕像旁演奏织忆弦针。', 'Check the melodies from High Halls, Cogwork Core and Whispering Vaults. Play Needolin by the statues once you have all three.'],
  ['walkthrough/act-3', 'silk-and-soul', '打完蕾丝，怎么进第三幕？', 'How do I reach Act 3 after Lace?',
    '先查跳蚤车队、钟屋钥匙和祈愿进度，再到圣歌盟地找看守人接「丝与魂」。', 'Check the flea caravan, Bellhome Key and Wish progress before visiting the Caretaker in Songclave for Silk and Soul.'],
  ['walkthrough/act-3', 'ancient-hearts', '古之心还差一颗', 'One Ancient Heart short?',
    '核对珊瑚尖塔、圣堡正门和远野。若已释放绿王子，还可以去失落的翠庭。', 'Check Coral Tower, Grand Gate and Far Fields. Lost Verdania is another option if you freed the Green Prince.'],
];

const destinationDescriptions = {
  maps: ['用区域示意图查看各区域的相对位置，再查地图获取和传送。', 'Use the schematic to see how areas connect, then look up maps and transit.'],
  shakra: ['查沙克拉初遇地点、补买地图和她的祈愿。', 'Find Shakra, buy missed maps and follow her Wish.'],
};

const areaMaps = [
  ['苔藓之地', 'Mosslands', 40, '首次在髓骨洞窟遇到沙克拉时购买。', 'Buy from Shakra at her first encounter in the Marrow.'],
  ['髓骨洞窟', 'The Marrow', 50, '从骸底镇往东，在洞窟左上方沿歌声找沙克拉。', 'Head east from Bone Bottom and follow the singing to the upper left of the Marrow.'],
  ['深坞', 'Deep Docks', 50, '在钟道站下方的大竖井附近找沙克拉。', 'Look for Shakra near the tall shaft below the Bellway.'],
  ['远野', 'Far Fields', 50, '在风柱房间附近、长椅下方找沙克拉。', 'Look for Shakra below the bench near the updraft chamber.'],
  ['灰沼', 'Greymoor', 70, '从远野进灰沼后向右，在帐篷附近找沙克拉。', 'Head right from Far Fields and look for Shakra near the tent.'],
  ['钟心镇', 'Bellhart', 40, '解救小镇后，在镇东侧凹室找沙克拉。', 'After freeing the town, check Shakra’s alcove on its east side.'],
  ['壳木林', 'Shellwood', 70, '沿区域入口向内探索，在大房间左侧找沙克拉。', 'From the entrance, look for Shakra on the left of a large room.'],
  ['猎者小径', 'Hunter’s March', 70, '在东侧通往野兽礼拜堂的长通道附近找沙克拉。', 'Look for Shakra near the long eastern tunnel toward the Chapel of the Beast.'],
  ['沙噬虫道', 'Wormways', 70, '从壳木林入口向左下，检查墙边的凹室。', 'Take the lower-left route from Shellwood and look for a recess in the wall.'],
  ['风蚀长阶', 'Blasted Steps', 70, '在区域中段偏右的房间找沙克拉。', 'Look for Shakra in a room east of the central route.'],
  ['罪途', 'Sinner’s Road', 90, '从中央竖井向上、向左找沙克拉，留意破损长椅。', 'Climb the central shaft and go left, looking for Shakra near the broken bench.'],
  ['雪灵山', 'Mount Fay', 40, '用飞针索通过初段平台后，在长椅附近找沙克拉。', 'After the first Clawline platforming section, look for Shakra near the bench.'],
  ['卡拉卡沙川', 'Sands of Karak', 90, '穿过入口的长廊后，在中段房间找沙克拉。', 'After the long entrance corridor, look for Shakra in a central room.'],
  ['腐汁泽', 'Bilewater', 90, '在钟道站东北、通往罪途的房间附近找沙克拉。', 'Look for Shakra northeast of the Bellway near the route to Sinner’s Road.'],
];
const machineMaps = [
  ['圣堡正门','Grand Gate',40,'进正门后找顶部有圣堡模型的机器。','Look for a machine topped with a Citadel model inside the gate.'],
  ['圣咏殿','Choral Chambers',70,'检查西侧圣脉枢管电梯附近的机器。','Check beside the western Ventrica lift.'],
  ['低语书库','Whispering Vaults',70,'敲开通往圣歌盟地的天花板暗道，在隐藏楼梯附近购买。','Break open the ceiling shortcut toward Songclave and check the hidden stairway.'],
  ['白愈厅','Whiteward',70,'在白愈厅内找售卖机。下层圣堡工厂另有地图板。','Use the machine inside Whiteward. The Underworks below has its own map board.'],
  ['高庭','High Halls',70,'进入论坛连战前，检查通往圣咏殿的近路东侧。','Before entering the Forum, look east of the shortcut to the Choral Chambers.'],
  ['忆廊','Memorium',70,'到区域右侧边缘，检查通向屋顶的暗道附近。','Search the eastern edge near the hidden roof passage.'],
  ['摇篮','Cradle',70,'第二幕在西侧竖井、长椅对面购买。第三幕可在损坏的机器旁免费拾取。','In Act 2, check opposite the bench in the western shaft. In Act 3, pick it up free beside the broken machine.'],
];
const foundMaps = [
  ['圣堡工厂','Underworks',0,'查看第一处高竖井附近的地图板。','Read the map board near the first tall shaft.'],
  ['发条核心','Cogwork Core',0,'操作中部长椅附近的机关，无需爬到顶层的音柱房。','Use the mechanism near the central bench, below the melody puzzle.'],
  ['腐殖渠','Putrified Ducts',0,'调查桌面上的地图。','Inspect the map on the desk.'],
  ['罪石牢狱','The Slab',0,'在中部长椅附近找上锁的房间，用 Key of Indolent 开门，调查虫壳。','Use the Key of Indolent near the central bench and examine the shell inside.'],
  ['阿特拉织巢','Weavenest Atla',0,'在织巢内阅读石碑。','Read the tablet inside the nest.'],
  ['深渊','Abyss',0,'第三幕下潜后，从底部长椅向上找石碑。','In Act 3, look for a tablet above the lowest bench.'],
  ['翠庭','Verdania',0,'第三幕在忆境入口右侧调查废弃营地。','In Act 3, search the abandoned camp to the right of the memory entrance.'],
];
const seaMaps = [
  ['纺络湾','Pharloom Bay',80,'向 Squill 购买海湾地图。','Buy the bay chart from Squill.'],
  ['岛屿海图','Island Maps',120,'向 Squill 另购岛屿海图。两项共 200 念珠。','Buy the island charts separately from Squill. Both purchases total 200 Rosaries.'],
  ['加莫加','Gamorga',0,'上岛后查看地图板。','Read the map board on the island.'],
  ['劫掠者堡垒','Scourer’s Fort',0,'进入堡垒后查看地图板。','Read the map board inside the fort.'],
];

const needleUpgrades = [
  [0, 5, 0, 0], [1, 9, 0, 0], [2, 13, 1, 0], [3, 17, 1, 450], [4, 21, 1, 680],
];

const sources = [
  ['https://www.teamcherry.com.au/games', 'Team Cherry 官方游戏资料', 'Team Cherry game information'],
  ['https://www.teamcherry.com.au/blog/sos-release', '悲恸之海发布公告', 'Sea of Sorrow release announcement'],
  ['https://hollowknight.wiki/w/Acts', 'Hollow Knight Wiki 主线与结局', 'Hollow Knight Wiki main story and endings'],
  ['https://hollowknight.wiki/w/Bosses_(Silksong)', 'Hollow Knight Wiki 首领招式资料', 'Hollow Knight Wiki boss encounters and moves'],
  ['https://hollowknight.wiki/w/Silk_and_Soul', '第三幕祈愿条件', 'Act 3 Wish requirements'],
  ['https://hollowknight.wiki/w/Tools', '工具数据', 'Tool data'],
  ['https://hollowknight.wiki/w/Needle', '织针伤害与强化', 'Needle damage and upgrades'],
  ['https://hollowknight.wiki/w/Trail%27s_End', '沙克拉任务条件', 'Shakra’s Wish prerequisites'],
  ['https://hollowknight.wiki/w/Completion_(Silksong)', '本篇收集与升级', 'Base-game collectibles and upgrades'],
  ['https://hkss.huijiwiki.com/wiki/沙克拉', '中文维基 · 沙克拉与地图价格', 'Chinese wiki · Shakra and map prices'],
  ['https://hkss.huijiwiki.com/wiki/伤害值和敌人生命值_(丝之歌)', '中文维基 · 伤害数据', 'Chinese wiki · damage values'],
  ['https://www.pcgamer.com/games/action/silksong-sea-of-sorrow-how-to-start-access/', 'PC Gamer 扩展入口路线', 'PC Gamer expansion access'],
  ['https://games.gg/hollow-knight-silksong/guides/silksong-sea-of-sorrow-bosses-all-5-locations-and-rewards/', '悲恸之海首领路线与打法核对', 'Sea of Sorrow boss routes and tactics'],
  [interactiveMap, 'Scripters War 互动地图', 'Scripters War interactive map'],
];

const pages = new Map([['', { id: '', labels: [game.name + '攻略', game.nameEn + ' guide'] }]]);
for (const [id, zh, en, children = []] of pageGroups) {
  pages.set(id, { id, labels: [zh, en], children: children.map(([child]) => id + '/' + child), descriptions: destinationDescriptions[id] });
  for (const [child, cn, english, description, descriptionEn] of children) {
    const childId = id + '/' + child;
    pages.set(childId, { id: childId, labels: [cn, english], parent: id, descriptions: [description, descriptionEn] });
  }
}
for (const [id, children] of menu) {
  pages.get(id).children = children;
  for (const child of children) pages.get(child).parent = id;
}
pages.get('items').parent = 'equipment';

const url = id => base + (id ? id + '/' : '');
const externalLink = (href, label) => '<a href="' + escape(href) + '" target="_blank" rel="noopener noreferrer">' + escape(label) + '</a>';

for (const en of [false, true]) {
  const lang = en ? 'en' : 'zh-CN';
  const hdMapUrl = hdMapDirectory + 'interactive-map.html' + (en ? '?lang=en' : '');
  const prefix = en ? '/en' : '';
  const name = en ? game.nameEn : game.name;
  const tr = (zh, english) => en ? english : zh;
  const link = (id, label, anchor = '') => '<a href="' + (id === mapRoute ? hdMapUrl : prefix + url(id) + anchor) + '"' +
    (id === mapRoute ? mapWindow : '') + '>' + escape(label) + '</a>';
  const intro = tr('跟随大黄蜂探索纺络。按当前幕次找下一步，或直接查首领、能力、道具和地图。',
    'Explore Pharloom with Hornet. Find your next step by Act or look up bosses, abilities, items and maps.');
  const jump = rows => '<nav class="silk-jump" aria-label="' + tr('本页目录', 'On this page') + '">' +
    rows.map(([id, zh, english]) => '<a href="#' + id + '">' + escape(tr(zh, english)) + '</a>').join('') + '</nav>';
  const entryGuides = {
    'lab-bench': [['quests/sea-of-sorrow', 'bugs-adrift']],
    'head-route': [['bosses/captain-blueblood', 'bay']],
    'bay-wishes': [['bosses/dreadclaw'], ['bosses/abersham']],
    'second-hunt': [['bosses/captain-blueblood', 'bay-wishes']],
    lodestone: [['bosses/captain-blueblood', 'hatchery']],
    'lure-key': [['items/collectibles', 'bay-key']],
    'deep-pearl': [['equipment/tools', 'straight-pin']],
    crossing: [['walkthrough/act-3', 'abyss'], ['maps/travel', 'bellways']],
    tower: [['bosses/raging-conchfly'], ['walkthrough/act-3', 'ancient-hearts']],
    'sand-pit': [['equipment/abilities', 'silk-soar']],
    'shield-catch': [['bosses/nyleth']],
    'wall-grip': [['equipment/abilities', 'clawline'], ['bosses/shrine-guardian-seth']],
    'final-tempo': [['equipment/crests', 'shaman'], ['walkthrough/act-3', 'ancient-hearts']],
    'single-stagger': [['items/collectibles', 'key-doors'], ['walkthrough/act-3', 'ancient-hearts']],
    'wall-bind': [['equipment/abilities', 'cling-grip'], ['equipment/abilities', 'faydown-cloak']],
    'phase-four': [['walkthrough/act-3', 'last-dive']],
    'wind-up': [['walkthrough/act-2', 'architect-melody']],
    'bomb-timing': [['equipment/abilities', 'clawline']],
    'target-order': [['walkthrough/act-3', 'abyss']],
    'silk-budget': [['equipment/crests', 'wanderer'], ['equipment/crests', 'reaper']],
    interrupt: [['equipment/tools', 'straight-pin'], ['equipment/tools', 'threefold-pin']],
    'half-health': [['quests/wishes', 'great-taste']],
    ricochet: [['walkthrough/act-3', 'ancient-hearts']],
    'five-swings': [['walkthrough/act-2', 'conductor-melody']],
    'forum-help': [['shakra', 'trail-end'], ['shakra', 'duel']],
    patrol: [['quests/wishes', 'songclave'], ['walkthrough/act-2', 'conductor-melody']],
    water: [['walkthrough/act-3', 'three-souls']],
    spikes: [['walkthrough/act-2', 'cradle'], ['walkthrough/act-3', 'soul-snare']],



  };
  const shrineStops = [
    [4,'髓骨洞窟','The Marrow','从钟兽战场往东，检查通往深坞方向的钟殿。','Head east from the Bell Beast arena toward Deep Docks.'],
    [14,'深坞与远野交界','Deep Docks / Far Fields','从蕾丝初战的场地向右走，检查熔岩缺口前的出口。','Leave the first Lace arena to the right and check the exit before the lava gap.'],
    [26,'灰沼','Greymoor','从远野借气流上来后，先查灰沼东侧。已经走到钟心镇的玩家要往东折返。','After riding the updraft from Far Fields, check eastern Greymoor. If you reached Bellhart, backtrack east.'],
    [35,'壳木林','Shellwood','拿到蛛攀术后，沿西侧竖井上攀，查通往风蚀长阶的上层道路。','Use Cling Grip to climb the western shaft. Check the upper road toward the Blasted Steps.'],
    [32,'钟心镇','Bellhart','爬到镇子上方，回到击败黑寡妇的房间。','Climb above town and return to the room where you fought Widow.'],
  ];
  const pointLink = (uid,zh,english) => '<a href="' + hdMapUrl + (en ? '&amp;' : '?') + 'poi=' + uid + '"' +
    mapWindow + '>' + escape(tr(zh,english)) + ' ↗</a>';
  const actTwoPoints = {
    citadel: [[696,'飞针索','Clawline']],
    'threefold-melody': [[945,'发条舞者战场','Cogwork Dancers arena']],
    'conductor-melody': [[986,'指挥家的旋律','Conductor’s Melody']],
    'architect-melody': [[910,'建筑师的旋律','Architect’s Melody']],
    'vaultkeeper-melody': [[933,'圣匣（神圣圆筒）','Sacred Cylinder'],[909,'守库人的旋律','Vaultkeeper’s Melody']],
    cradle: [[1015,'摇篮的蕾丝','Lace at the Cradle']],
  };
  const shrineTable = '<div class="classic-table-wrap"><table class="classic-table"><thead><tr><th>' +
    tr('钟殿','Shrine') + '</th><th>' + tr('回查路线','Where to check') + '</th></tr></thead><tbody>' +
    shrineStops.map(([uid,zh,english,tip,tipEn]) => '<tr><th scope="row">' + tr(zh,english) +
      '</th><td>' + tr(tip,tipEn) + ' ' + pointLink(uid,'定位附近长椅','Nearby bench') + '</td></tr>').join('') + '</tbody></table></div>';
  const guidedPages = new Set([
    ...bossActs.flatMap(([, , , bosses]) => bosses.map(([key]) => content['bosses/' + key]))]);
  const renderEntries = (rows, heading = 'h2', notes = {}) => rows.map(([id, zh, english, zhBody, enBody]) => {
    const points = rows === content['walkthrough/act-2'] ? actTwoPoints[id] :
      rows === content['walkthrough/act-3'] && id === 'three-souls' ?
        [[93,'隐藏工坊的陷阱设置器','Snare Setter in the hidden workshop']] : null;
    const guides = guidedPages.has(rows)
      ? entryGuides[id]?.map(([page, anchor]) => {
        const section = anchor && content[page].find(row => row[0] === anchor);
        const label = section && !page.startsWith('bosses/') ? tr(section[1], section[2]) : tr(...pages.get(page).labels);
        return link(page, label, anchor ? '#' + anchor : '');
      }).join(' · ') : '';
    const note = notes[id];
    const labels = rows === content['equipment/abilities']
      ? tr(['获取','用法','操作提示'], ['Where to learn it','How to use it','Practice tip']) : [];
    const paragraphs = tr(zhBody,enBody).split('\n').map((line,i) =>
      (labels[i] ? '<strong>' + labels[i] + '</strong>　' : '') + escape(line)
    ).join('</p><p>');
    return '<section class="silk-entry" id="' + id + '"><' + heading + '>' + escape(tr(zh, english)) +
      '</' + heading + '><div class="silk-entry-body"><p>' + paragraphs + '</p>' +
      (id === 'bellshrine-check' ? shrineTable : '') +
      (points ? '<p>' + tr('地图定位　','Map · ') + points.map(point => pointLink(...point)).join(' → ') + '</p>' : '') +
      (guides ? '<p>' + guides + '</p>' : '') +
      (note ? '<p><strong>' + tr('战斗提示　', 'Combat tip · ') + '</strong>' + escape(tr(...note)) + '</p>' : '') + '</div></section>';
  }).join('');
  const toolGroups = [
    ['red', '红色 · 攻击、增益与采集', 'Red · Attacks, buffs and gathering', ['straight-pin', 'threefold-pin', 'throwing-ring', 'sting-shard', 'cogfly', 'flea-brew', 'tacks', 'needle-phial', 'flintslate', 'plasmium-phial', 'silkshot', 'snare-setter', 'longpin', 'curveclaw', 'pimpillo', 'conchcutter', 'cogwork-wheel', 'delvers-drill', 'rosary-cannon', 'voltvessels', 'saltpillo', 'linecaster']],
    ['blue', '蓝色 · 防护、灵丝与攻击强化', 'Blue · Defense, Silk and attack boosts', ['magma-bell', 'warding-bell', 'longclaw', 'pollip-pouch', 'claw-mirror', 'fractured-mask', 'wreath-of-purity', 'multibinder', 'druids-eye', 'injector-band', 'weavelight', 'sawtooth-circlet', 'spool-extender', 'reserve-bind', 'memory-crystal', 'snitch-pick', 'volt-filament', 'quick-sling', 'wispfire-lantern', 'egg-of-flealia', 'pin-badge', 'salt-satchel', 'deep-pearl']],
    ['yellow', '黄色 · 探索与移动', 'Yellow · Exploration and movement', ['compass', 'magnetite-brooch', 'silkspeed-anklets', 'shard-pendant', 'weighted-belt', 'ascendants-grip', 'magnetite-dice', 'thiefs-mark', 'barbed-bracelet', 'spider-strings', 'dead-bugs-purse', 'shell-satchel', 'scuttlebrace', 'trextant']],
  ];
  const renderDirectory = children => '<div class="silk-directory">' + children.map(child => {
    const { labels, descriptions } = pages.get(child);
    return '<section><h2>' + link(child, tr(...labels)) + '</h2><p>' + escape(tr(...descriptions)) + '</p></section>';
  }).join('') + '</div>';
  const table = (label, headings, rows) => '<div class="classic-table-wrap" tabindex="0" role="region" aria-label="' +
    escape(label) + '"><table class="classic-table"><thead><tr>' + headings.map(heading => '<th scope="col">' +
    escape(heading) + '</th>').join('') + '</tr></thead><tbody>' + rows.map(([title, ...cells]) =>
    '<tr><th scope="row">' + escape(String(title)) + '</th>' + cells.map(cell => '<td>' + escape(String(cell)) + '</td>').join('') +
    '</tr>').join('') + '</tbody></table></div>';
  const milestones = [
    [
      ['marrow','在苔穴学会丝之矛，回髓骨洞窟解救钟兽，开启钟道。','Learn Silkspear in Mosshome, then free Bell Beast in the Marrow to open the Bellways.'],
      ['deep-docks','在深坞拿疾风步，用空中冲刺越过熔岩。','Pick up Swift Step in Deep Docks and dash across the lava in midair.'],
      ['far-fields','给织姬交 25 个棘芯，穿上飘泊者披风，借气流前往灰沼。','Bring 25 Spine Cores to the Seamstress and ride the updraft to Greymoor with the Drifter’s Cloak.'],
      ['bellhart','在壳木林学蛛攀术，爬到钟心镇上方击败黑寡妇，取得织忆弦针。','Learn Cling Grip in Shellwood, climb above Bellhart and defeat Widow for the Needolin.'],
      ['citadel-gates','任选一条路进城。敲响五座钟殿后挑战末代裁决者，或穿过迷瘴击败幽影，从工厂进入。','Take either entrance. Ring all five Bellshrines and defeat Last Judge, or cross the Mist and beat Phantom to enter through the Underworks.'],
    ],
    [
      ['citadel','从白愈厅或特罗比奥战后的电梯下到工厂，在熔炉中央拿飞针索。','Reach the Underworks from Whiteward or via the lift after Trobbio. Get Clawline in the central furnace room.'],
      ['threefold-melody','击败发条舞者，调查雕像。接下来的三段旋律可以按任意顺序收集。','Defeat Cogwork Dancers and inspect the statue. Collect the next three melodies in any order.'],
      ['conductor-melody','高庭 · 打完论坛连战，穿过战场找指挥家学旋律。','High Halls · Clear the Forum waves and cross the arena to learn the Conductor’s Melody.'],
      ['architect-melody','发条核心 · 爬到顶层解开机关，学会建筑师的旋律。','Cogwork Core · Solve the mechanism at the top for the Architect’s Melody.'],
      ['vaultkeeper-melody','低语书库 · 把圣匣交给卡迪尼乌斯，请他播放守库人的旋律。','Whispering Vaults · Bring the cylinder to Cardinius and ask him to play the Vaultkeeper’s Melody.'],
      ['cradle','回雕像旁演奏，乘升降梯到摇篮，击败这里的蕾丝。','Play beside the statue, ride the lift to the Cradle and defeat Lace there.'],
    ],
    [
      ['silk-and-soul','核对雪灵披风、钟屋钥匙、蚤托邦和指定祈愿，凑齐 17 点后接「丝与魂」。','Check Faydown Cloak, Bellhome Key, Fleatopia and required wishes. Reach 17 wish points and accept Silk and Soul.'],
      ['three-souls','在骸底镇、钟心镇和腐汁泽收齐三份灵魂，到阿特拉织巢取陷阱设置器。','Collect the souls in Bone Bottom, Bellhart and Bilewater. Retrieve the Snare Setter in Weavenest Atla.'],
      ['soul-snare','向看守人交付材料。击败崇高圣母灵丝后演奏织忆弦针，字幕结束后反复确认黑丝存档。','Deliver the materials to the Caretaker. Play the Needolin after defeating Grand Mother Silk, then repeatedly select the silk-bound save after the credits.'],
      ['abyss','从深坞乘潜水钟进入深渊，找到蕾丝后学灵丝升腾，沿竖井返回地面。','Dive from Deep Docks, find Lace in the Abyss, then learn Silk Soar and ascend the shaft.'],
      ['ancient-hearts','回废弃礼拜堂学深邃挽歌，收集任意三颗古之心交给萨满。','Learn Elegy of the Deep at the ruined chapel and return any three Old Hearts to the Shaman.'],
      ['last-dive','从赤红忆境带回永绽花，找巴洛修好潜水钟，再次下潜迎战失心蕾丝。','Bring back the Everbloom from the Red Memory, have Ballow repair the bell and dive again to face Lost Lace.'],
    ],
  ];
  const checklist = '<div class="silk-progress"><p hidden><output aria-live="polite"></output> · <span></span></p>' +
    milestones.map((steps,i) => {
      const id = 'walkthrough/act-' + (i+1);
      return '<section><h2>' + link(id,tr(...pages.get(id).labels)) + '</h2>' +
        (i === 2 ? '<p class="silk-choice"><strong>' + tr('进入第三幕前','Before Act 3') + '</strong> ' +
          tr('想在同一存档看第二幕结局，先在摇篮完成。触发陷阱后无法回头补看。下方前三步仍在第二幕进行。',
            'Finish any Act 2 endings you want on this save before triggering the trap. You cannot return for them afterwards. The first three steps below take place in Act 2.') + '</p>' : '') +
        steps.map(([key,zh,english]) => '<div><label><input hidden type="checkbox" value="' + key + '"><span>' +
          escape(tr(zh,english)) + '</span></label>' + link(id,tr('走法','Guide'),'#'+key) + '</div>').join('') + '</section>';
    }).join('') + '</div>';
  const routeFinder = '<h2>' + tr('卡关时从这里继续', 'Where to go next') + '</h2><div class="silk-directory">' +
    routeHelp.map(([page, anchor, zh, english, hint, hintEn]) =>
      '<section><h3>' + link(page, tr(zh, english), '#' + anchor) + '</h3><p>' + escape(tr(hint, hintEn)) + '</p></section>'
    ).join('') + '</div>';
  const stories = [
    ['从苔藓洞穴到圣堡', 'From Moss Grotto to the Citadel',
      '离开苔藓洞穴，最先迎接大黄蜂的是一座小镇。骸底镇的教堂里，有人会告诉她圣堡的方向。可真走到髓骨洞窟，眼前的路便分开了。一边传来制图师沙克拉的歌声，另一边，巨大的钟兽被困在丝网里。',
      'The first settlement beyond Moss Grotto is Bone Bottom. In its chapel, Hornet learns of the Citadel high above. The way forward soon branches in the Marrow. Down one passage she hears Shakra, a cartographer who sings as she works. Elsewhere a great Bell Beast struggles in a web of silk.',
      '纺络的许多道路都要走上两次。初到远野，向上吹的气流只是一道难以跨越的障碍。等织姬缝好飘泊者披风，再回到原地，展开披风就能顺风升到高处。记住风口和高台的位置，往往比反复试跳更有用。',
      'Many paths in Pharloom reward a second visit. On your first trip through the Far Fields, an updraft might mark the end of a path. Return with the Drifter’s Cloak sewn by the Seamstress and you can ride that same current to a ledge overhead. Remember where the wind rises and come back later.'],
    ['一根织针，两种节奏', 'The rhythm of needle and silk',
      '大黄蜂的织针既能刺向敌人，也能帮她越过险地。开局装备猎手纹章时，她在空中向下出针会斜着冲出去，命中后又借力弹起。遇到一排可供反弹的目标，试着把目光放在下一个落点，在目标斜上方提前出针。',
      'Hornet’s needle carries her across dangerous ground. With the starting Hunter Crest, a downward strike sends her diagonally forward, then bounces her up on contact. When crossing a row of targets, look one bounce ahead and strike while you are still a little to the side.',
      '每次用织针击中敌人，都能积攒灵丝。拉开距离后，可以用丝之矛追击，也可以把灵丝留给缚丝回血。两者共用同一份灵丝。面对陌生的首领，先观察它一轮连击后会停在哪里，再决定这段空隙用来进攻还是治疗。',
      'Needle hits build Silk. When a foe retreats, you can spend it on a ranged Silkspear or save it to heal with Bind. Both draw on the same supply. Watch where a new boss comes to rest after a flurry of attacks before deciding how to use that opening.'],
    ['长椅旁的准备', 'A pause at the bench',
      '一张区域地图只画出了大致轮廓。带着羽毛笔探索，再回长椅坐下，刚才走过的房间才会补到图上。想看自己身在何处，还要把罗盘装进黄色工具槽。初到陌生区域时，不妨先循着歌声找到沙克拉，把这几样东西备齐。',
      'An area map gives you the outline. Carry a Quill as you explore, then sit at a bench to fill in the rooms you visited. To see your own position, equip the Compass in a yellow tool slot. In an unfamiliar area, listen for Shakra’s song and check her stock.',
      '长椅也是尝试新打法的地方。换上漫游者纹章，下劈会从斜刺变成直落。收割者纹章则能扫过更宽的范围。换好纹章后，先在熟悉的房间里试一试出针距离和反弹方向，再带着新手感去挑战险路。',
      'Benches are also a place to experiment. The Wanderer Crest changes the diagonal dive to a straight drop, while the Reaper Crest gives you a broader sweep. Try a few strikes in a familiar room to get a feel for their reach and rebound.'],
  ];
  const home = '<div class="silk-home"><div class="silk-banner"><img src="' + game.cover +
    '" width="460" height="215" alt="' + escape(name) + '"><div><h2>' +
    tr('循着钟声，向圣堡攀登','Follow the bells to the Citadel') + '</h2><p>' +
    tr('《空洞骑士：丝之歌》是 Team Cherry 开发的横版动作冒险游戏。曾在圣巢与小骑士交手的大黄蜂，如今却被关进囚笼，押往陌生的王国纺络。途中，囚笼坠入谷底，大黄蜂得以脱身。要弄清自己为何被带到这里，她得一路向上，找到王国顶端的圣堡。',
      'In Team Cherry’s action adventure Hollow Knight: Silksong, you play as Hornet, the needle-wielding rival you once faced in Hallownest. Taken captive in a distant land, she escapes when her cage falls. To discover why she was brought to Pharloom, she must climb from the depths to the Citadel above.') +
    '</p></div></div><div class="silk-reading">' +
    stories.map(([zh,enTitle,first,enFirst,last,enLast]) => '<section><h2>' + tr(zh,enTitle) +
      '</h2><p>' + tr(first,enFirst) + '</p><p>' + tr(last,enLast) + '</p></section>').join('') +
    '</div></div><footer class="silk-sources"><details><summary>' + tr('参考资料与版权','Sources and credits') + '</summary><p>' +
    tr('封面、游戏名称和相关游戏素材版权归 Team Cherry 及其权利人所有。',
      'Cover art, game names and related game assets belong to Team Cherry and their respective rights holders.') +
    '</p><ul>' + sources.map(([href, zh, english]) => '<li>' + externalLink(href, tr(zh, english)) + '</li>').join('') + '</ul></details></footer>';

  function wishInstructions(id) {
    const [, , , zh, english] = content['quests/wishes'].find(row => row[0] === id);
    return escape(tr(zh, english));
  }
  // Reuse encounter advice so the route and boss guides stay in sync.
  const encounterText = (boss, key) => {
    const [, , , zh, english] = content['bosses/' + boss].find(row => row[0] === key);
    return [zh, english];
  };
  const seaRoute = content['quests/sea-of-sorrow'].flatMap(row => {
    switch (row[0]) {
      case 'first-visit': return [row,
        ['eggs','采蛋 · 五处巢穴找齐六枚蛋','Egg Gathering · Six eggs in five nests',
          '在纺络湾祈愿墙接单。从镇子左边的平台上崖，先向右找两只守巢的鸟，尽快清掉，别让它们叫来援兵。捡第一枚后继续上爬，向右跳过平台，念珠后面的大鸟守着第二枚。\n转向左上，贴最左侧墙连续蹬跳，进有鱿鱼的岩洞拿第三枚。从洞口往右走，看到底部有刺、上面只有一只鸟的小平台，从上方落下拿第四枚。\n回到上层一路向右，到尽头跳上断柱，蹬墙上行，钻进左边的小洞。清掉大鸟后在同一个巢收齐最后两枚，确认计数到六再下山。回祈愿墙交付，领取沉重念珠项链。若只有五枚，先查断柱旁的双蛋巢。',
          'Accept at the Pharloom Bay Wishwall. Climb the platforms west of town and turn right onto a ledge guarded by two birds. Clear them before they call for help. For egg two, climb higher and head right past Rosaries to a large bird.\nDouble back to the upper left. Wall jump up the outer wall into the squid cave for egg three. Head east and drop onto the tiny ledge guarded by one bird, avoiding the spikes underneath. That gives you four.\nTake the high route all the way east and jump to the broken pillar. Climb it and enter the cave on the left. Defeat the large bird and check the nest for both remaining eggs. Confirm six before descending to the Wishwall for a Heavy Rosary Necklace.'],
      ];
      case 'bells': return [row,
        ['seafarer','航海者纹章 · 敲完钟还差哪一步？','Seafarer Crest · After the bells',
          '望远镜只会标出劫掠者堡垒。坐船登陆后先往上走，到堡垒顶部找遗骸缚丝，完成「海之力」。如果已能去堡垒却没有纹章，直接回顶部，不必重敲四座钟。\n在长椅换上纹章。先找单个敌人练习，平刺挂住后接追击，借后退拉开距离。身后有尖刺时用移动取消挂接。缚丝分三段，每段恢复一格生命，开战前先熟悉每段的节奏。',
          'The telescope marks Scourer’s Fort. Sail there and climb to the summit. Bind at the remains to finish Strength of the Sea. If the fort is already on your chart, go straight to the summit and skip the bells.\nEquip the Crest at a bench. Practise on one target. Catch it with a forward stab and follow up to recoil out of range. Cancel the grapple with movement if spikes are behind you. Bind heals in three separate pulses of one Mask each.'],
      ];
      case 'submarine': return [
        ['submarine','加莫加研究所 · 生质拉克斯与潜艇','Gamorga laboratory · Plasmalax and the submarine',
          '拿到研究员钥匙后沿通道下行，先坐长椅，再开岛底部研究区的门。读尽头便条会让地板坍塌，换好工具再读。打赢后沿坍塌通道撤离，上潜艇坐长椅。',
          'Find the Researcher’s Key and rest at the bench on the way down. Unlock the lab at the bottom of the island. Change tools before reading the last note, which drops you into the arena. After the fight, escape the collapsing passage and rest aboard the submarine.'],
        ['plasmalax-fight','生质拉克斯 · 怎么绕到头部？','Plasmalax · Reaching the head', ...encounterText('plasmalax','attacks')],
        ['bay-defense','纺络湾防守 · 蓝血船长初战','Defending Pharloom Bay · First duel', ...encounterText('captain-blueblood','bay')],
        ['bay-wishes','祈愿墙没更新，怎么接后续任务？','How do I refresh the Wishwall?', ...encounterText('captain-blueblood','bay-wishes')],
      ];
      case 'fleet': return [
        ['fleet','劫掠者堡垒与溺亡海渊 · 取磁石','Scourer’s Fort and Drowned Depths · Lodestone', ...encounterText('dreadclaw','arena')],
        ['dreadclaw-fight','恐怖之爪 · 突刺与召唤物','Dreadclaw · Thrusts and summons', ...encounterText('dreadclaw','attacks')],
        ['fleet-escape','交付磁石 · 登舰与撤离','Returning the Lodestone and escaping the fleet', ...encounterText('dreadclaw','lodestone')],
        ['captain-rematch','再战蓝血船长 · 强化航海者纹章','Captain Blueblood rematch · Crest upgrade', ...encounterText('captain-blueblood','cannon')],
      ];
      case 'optional': return [
        ['optional','可选狩猎 · 贪食者阿伯沙姆','Optional hunt · Abersham',
          '蓝血船长初战后，在纺络湾祈愿墙接狩猎任务。去咸壳酒馆找 Gurly，坐长椅后往楼上走。第一战把它打退就回吧台汇报，确认潜艇航点出现大石柱群，再前往顶端的巢穴。',
          'After the first duel with Blueblood, take the hunt at the bay Wishwall. Speak to Gurly at the tavern, rest and climb upstairs. When Abersham retreats, report back at the bar to unlock the next submarine destination. Sail there and climb to the nest.'],
        ['hunt-reward','巢穴再战 · 羽毛交给谁？','The nest · Returning the plume', ...encounterText('abersham','plume')],
        ['manor','可选钓鱼 · 开放盐沫庄园','Optional fishing · Unlock Saltbreak Manor', ...content['items/collectibles'].find(item => item[0] === 'bay-key').slice(3)],
        ['lure','钓了 36 次，为什么没有生质诱饵？','Why didn’t 36 catches unlock the lure?', ...encounterText('plasmidia','lure-key')],
        ['deep-pearl','暗池首领 · 破泡与深海珍珠','Hidden pool · Breaking the bubble and earning Deep Pearl', ...encounterText('plasmidia','deep-pearl')],
      ];
      default: return [row];
    }
  });
  seaRoute.push(
    ['charged-rend','强化后 · 尖刺为什么消失了？','Evolved Crest · Where did the spikes go?',
      '在孵化岩再战蓝血船长，战后缚丝取得强化。此后缚丝每恢复一格生命就存一层强化，最多三层，看界面上伸出的尖刺即可确认。追击撕裂每次用一层，追加三段伤害。\n受伤或坐长椅会清空层数，深海珍珠和碎裂面具挡住的伤害也会清空。想试效果，先坐长椅换装，再离开长椅缚丝，找单个敌人试追击。',
      'Bind after the rematch with Captain Blueblood at Hatchery Rock. Each Mask healed by Bind grants one charge, up to three. Count the extended spikes on the display. A rend spends one charge for three extra hits.\nResting or taking damage clears the charges, even if Deep Pearl or Fractured Mask absorbs the hit. Equip the Crest first, leave the bench, then Bind and test a rend on a lone enemy.'],
    ['sea-check','扩展完成度 · 七项逐一排查','Seven checks for expansion completion',
      '先查三件工具。找商人花 350 念珠买寻宝仪，交四枚钓具换盐袋，再从劫掠者堡垒寝室向右走，在潜艇旁取盐爆弹。采蛋奖励是项链，不占完成度。\n堡垒和船队各一项。顶部遗骸给航海者纹章，船长再战后缚丝给强化。只打完纺络湾防守还不够。\n钓鱼线两项。接庄园任务拿投线器，交齐 36 种渔获后拿诱饵去暗池，击败隐藏首领取深海珍珠。若已拿投线器却缺最后一点，检查珍珠是否入手。',
      'Check three tools first. Buy Trextant for 350 Rosaries, trade four Squib Jigs for Salt Satchel and head right from the sleeping quarters in Scourer’s Fort to find Saltpillo by the submarine. The egg necklace adds no percentage.\nCheck both Crest stages. Bind at the summit of the fort, then again after the captain rematch. Defending the bay alone does not grant the evolution.\nFishing accounts for two tools. Start the manor job for Linecaster. Turn in 36 distinct catches, collect the lure and defeat the hidden boss at the dark pool for Deep Pearl.']
  );
  const endingSteps = [
    ['编织者女王','Weaver Queen',
      '在没有受诅咒的状态下击败崇高圣母灵丝，战后选择缚丝。看完结局读回原存档，会回到战前的存档点。若你已经受诅咒，先完成下一项再解除诅咒，回来补这个结局。',
      'Defeat Grand Mother Silk while free of the curse and choose Bind. Reload to return to the save point before the fight. If already cursed, do the next ending first, cure the curse and return for this one.'],
    ['畸咒子嗣','Twisted Child',
      '完成灰根的花芯收集祈愿，把腐汁泽的扭曲花蕾交给她，完成重生仪式。确认诅咒纹章已经锁定，再回摇篮击败崇高圣母灵丝。此时无法用工具、灵丝技能或缚丝回血。看完结局再读档，找灰沼的亚纳比完成除虫任务。若已解咒取得女巫纹章，这个存档就错过了该结局。',
      'Finish Greyroot’s Pollip wish, bring her the Twisted Bud from Bilewater and complete Rite of Rebirth. With the Cursed Crest locked in, defeat Grand Mother Silk without tools, Silk Skills or healing through Bind. Reload afterward and complete Infestation Operation with Yarnaby in Greymoor. Once you have the Witch Crest, this ending is unavailable on that save.'],
    ['缚丝囚神','Snared Silk',
      '确认前两个结局都已看完，再完成「丝与魂」，把三份灵魂和陷阱设置器交给看守人。再次击败崇高圣母灵丝，这次选择演奏织忆弦针。字幕结束后反复选择被黑丝缠住的存档进入第三幕。此后无法回到第二幕补结局。',
      'After seeing both earlier endings, finish Silk and Soul by delivering the three souls and Snare Setter to the Caretaker. Beat Grand Mother Silk again and play the Needolin. After the credits, repeatedly select the silk-bound save to enter Act 3. This closes both Act 2 endings.'],
    ['虚空的姐妹','Sister of the Void',
      '第三幕交付三颗古之心，完成赤红忆境，带永绽花找巴洛修复潜水钟。再次下潜，在茧中击败失心蕾丝。看完读档会回到深渊最后的长椅，可以再次挑战最终战。',
      'In Act 3, turn in three Old Hearts, finish the Red Memory and bring the Everbloom to Ballow for repairs. Dive again and defeat Lost Lace inside the cocoon. Reloading returns you to the last bench in the Abyss for another attempt.'],
  ];
  const endings = '<section id="endings"><h2>' + tr('同一存档看结局的推荐顺序','Suggested ending order on one save') +
    '</h2><p class="silk-choice">' + tr('两个容易错过的节点：解咒前先看「畸咒子嗣」，触发陷阱前先看完第二幕两个结局。下面包含结局条件。',
      'Ending spoilers below. See Twisted Child before curing the curse. See both Act 2 endings before triggering the trap.') +
    '</p>' + endingSteps.map(([zh,title,body,bodyEn],i) => '<h3>' + (i+1) + '. ' + tr(zh,title) + '</h3><p>' +
      tr(body,bodyEn) + '</p>').join('') + '<h3 id="mister-mushroom">' + tr('附加过场 · 蘑菇先生的七次会面','Extra scene · Seven meetings with Mister Mushroom') + '</h3><p>' +
    tr('第三幕学会灵丝升腾后，从蚤托邦向东进入腐殖渠。往洞窟右上方走，站到亮光正下方，向上升腾进入小凹室。调查发光石碑，确认祈愿栏出现 Passing of the Age。',
      'After learning Silk Soar in Act 3, head east from Fleatopia into Putrified Ducts. In the upper right, stand under the light and launch into the alcove. Read the glowing tablet and check that Passing of the Age appears in your wishes.') +
    '</p><p>' + tr('严格按下列顺序走。看到蓝色蘑菇冒出孢子，就站在上面演奏织忆弦针。与蘑菇先生交谈到他离开，再去下一站。雪灵山顶可以直接对话。',
      'Visit these stops in order. Play the Needolin over the blue mushrooms where spores rise, then speak to Mister Mushroom until he leaves. At Mount Fay you can talk to him directly.') +
    '</p><ol>' + [
      ['苔藓洞穴','Moss Grotto','从废弃礼拜堂往下跳，落到下层通道后向右走，沿地面找蓝色蘑菇。','Drop below the Ruined Chapel and follow the lower path east. Watch the ground for mushrooms.'],
      ['骸底镇','Bone Bottom','从祈愿墙往右走到髓骨洞窟入口。先别进门，爬到门口左上方的小平台。','Walk east from the Wishwall. Before entering the Marrow, climb to the ledge above and left of the doorway.'],
      ['远野','Far Fields','沿区域向东走到需要演奏才能开启的织巢门前。在门外的蘑菇处停下。','Head east to the Weavenest door that opens to music. Check the mushrooms just outside.'],
      ['灰沼','Greymoor','用蛛攀术和飞针索上到通往火灵竹丛的高处，从路面的小洞落到下方藏身处。','Climb and grapple toward the upper Wisp Thicket entrance. Drop through the small opening in the floor.'],
      ['罪石牢狱','The Slab','从钟道站长椅出发向右，找到通往第一罪人战场的牢笼，在牢笼左边找孢子。','Go east from the Bellway bench toward the First Sinner’s cage. Look for spores to its left.'],
      ['雪灵山','Mount Fay','回到取得雪灵披风的山顶。蘑菇先生已经现身，走近交谈，等他离开后再下山。','Return to the summit where you obtained Faydown Cloak. Speak to him in the open and wait for him to leave.'],
      ['无名小镇下方','Below Nameless Town','从摇篮顶端右侧平台向上看，对准天花板窄缝使用灵丝升腾。沿隐藏通道进入边境洞穴，落到蘑菇旁演奏，完成最后一次对话。','At the Cradle summit, use Silk Soar from the right platform into the narrow ceiling gap. Follow the passage into the Border Caves and drop to the mushrooms. Play and speak to him one last time.'],
    ].map(([zh,enTitle,cn,english]) => '<li><strong>' + tr(zh,enTitle) + '</strong>　' + tr(cn,english) + '</li>').join('') +
    '</ol><p>' + tr('如果下一站没有反应，先回上一站确认对话已结束。最后一次会面后检查祈愿是否完成，再去深渊击败失心蕾丝。若之前已看过「虚空的姐妹」，读回存档补完祈愿，再打一次最终战即可观看附加过场。',
      'If a stop is empty, check that the previous conversation ended. Confirm the wish is complete before defeating Lost Lace in the Abyss. If you already saw Sister of the Void, reload, finish the wish and repeat the final fight for the extra scene.') + '</p></section>';
  const supplemental = {
    ...expansion.render({tr,table,renderEntries,seaRoute,seaMaps,content,lockets:locketLocations.slice(20,23),hdMapUrl}),
    ...require('../content/games/hollow-knight-silksong-guides.cjs')(content,tr,escape,renderEntries,jump),
    'quests/sea-of-sorrow': '<p>' + tr('想先拿潜艇，按纺络湾、Clambite Cove、捕捞者木筏、加莫加的顺序走。四钟谜题和钓具收集可以稍后回访。海湾防守结束后，接「悲恸之海」继续船队主线。','For the submarine, travel from Pharloom Bay to Clambite Cove, the raft and Gamorga. Return for the bells and jigs later. After defending the bay, take Sea of Sorrow to follow the fleet.') + '</p>' + jump(seaRoute) + renderEntries(seaRoute),
    bosses: '<p>' + tr('按首次遭遇的幕次排列。沙克拉和加蒙德的切磋请在第三幕前完成。蒙召救主只在钢魂模式出现。',
      'Grouped by first encounter. Spar with Shakra and Garmond before Act 3. Summoned Saviour only appears in Steel Soul mode.') +
      '</p><div class="silk-boss-index"><div class="silk-boss-filter" hidden><label>' + tr('查找首领','Find a boss') +
      ' <input type="search" placeholder="' + tr('名称、地点或招式','Name, area or attack') + '"></label> <output aria-live="polite"></output></div>' +
      jump(bossActs) + bossActs.map(([act, zh, english, encounters]) =>
        '<section id="' + act + '"><h2>' + tr(zh, english) + '</h2><div class="silk-boss-grid">' +
        encounters.map(([id,cn,name,desc,descEn]) => {
          const route = 'bosses/' + id;
          const entries = content[route];
          const strategy = entries.find(([key]) => ['attacks','tactics','counter','patterns','slam','blades','opening','ranged','bay','shelter'].includes(key));
          const [, , , tip, tipEn] = strategy;
          const extra = { lace:'cradle', 'savage-beastfly':'far-fields', 'captain-blueblood':'cannon' }[id];
          const rematch = extra && entries.find(([key]) => key === extra);
          return '<section class="silk-entry-body"><h3>' + link(route,tr(cn,name)) + '</h3><p>' + escape(tr(desc,descEn)) +
            '</p><p><strong>' + tr('应对　','Tactics · ') + '</strong>' + escape(tr(tip,tipEn)) + '</p>' +
            (rematch ? '<p><strong>' + tr('再战　','Rematch · ') + '</strong>' + escape(tr(rematch[3],rematch[4])) + '</p>' : '') + '</section>';
        }).join('') + '</div></section>').join('') + '</div>',
    walkthrough: '<p>' + tr(
      '本篇主线分三幕。第一幕目标是进入圣堡，第二幕目标是集齐三重旋律并抵达摇篮。第二幕可以直接结局，也可以完成「丝与魂」开启第三幕。',
      'The base game has three acts. Act 1 leads to the Citadel. Act 2 takes you through the Threefold Melody and up to the Cradle, where you can finish the story or complete Silk and Soul to open Act 3.',
    ) + '</p><p><a href="#endings">' + tr('结局顺序与错过提醒（含剧透）','Ending order and missables (spoilers)') + '</a></p>' + checklist + endings + routeFinder + '<p>' + tr(
      '免费扩展《悲恸之海》在第二幕中段起开放入口。',
      'The free Sea of Sorrow expansion can be accessed from midway through Act 2.',
    ) + ' ' + link('quests/sea-of-sorrow', tr('查看扩展入口', 'Find the expansion entrance')) + '</p>',
    'equipment/needle': '<p>' + tr('击败黑寡妇后，找钟心镇的钉匠免费强化一次。之后每级需要一份苍白油，最后两级还要支付念珠。下列伤害是普通织针攻击的基础值。',
      'After defeating Widow, speak to Pinmaster Plinney in Bellhart for the first upgrade. Each later tier costs one Pale Oil, and the last two also cost Rosaries. Damage below is the base value for standard needle attacks.') + '</p>' +
      table(tr('织针强化表', 'Needle upgrade costs'),
        [tr('强化次数', 'Upgrades'), tr('基础伤害', 'Base damage'), tr('苍白油', 'Pale Oil'), tr('念珠', 'Rosaries')], needleUpgrades) +
      '<h2>' + tr('第一幕 · 免费强化到 9 点','Act 1 · Reach 9 damage for free') + '</h2><p>' +
      tr('在钟心镇上方的钟殿击败黑寡妇，回镇找钉匠完成第一次强化。再和他交谈，接下「钉匠的油」。如果背包里已有苍白油，先接祈愿再交油，以免错过任务记录。',
        'Defeat Widow above Bellhart and return to the Pinmaster for the free upgrade. Speak to him again to accept Pinmaster’s Oil before handing over any oil you already have.') +
      '</p><h2>' + tr('第二幕 · 圣咏殿的苍白油，升到 13 点','Act 2 · Choral Chambers oil for 13 damage') + '</h2><p>' +
      tr('目标在圣咏殿东北角。若从圣咏殿一侧看得见却够不到，先进入低语书库，从与目标相邻的房间绕回圣咏殿，用蛛攀术沿墙上去。拿到油就能回钟心镇强化，这次不用付念珠。',
        'Head for the northeast corner of the Choral Chambers. If the ledge is out of reach, enter the Whispering Vaults and loop back through the adjoining room. Use Cling Grip to climb to the oil. Take it straight to Bellhart for an upgrade with no Rosary fee.') +
      '</p><h2>' + tr('第二幕 · 纺络美味，升到 17 点','Act 2 · Great Taste of Pharloom for 17 damage') + '</h2><p>' +
      wishInstructions('great-taste') + '</p><p>' +
      tr('受诅咒时酒馆不卖陈年花蜜，先解除诅咒再回来。交齐五样食物，向默格温领油。买花蜜的 480 念珠和强化的 450 念珠分开支付，两笔共 930 念珠。',
        'Lift any curse before buying the nectar. Turn in all five foods and collect the oil from Mergwin. Budget 930 Rosaries for this route, including 480 for nectar and 450 for the upgrade.') +
      '</p><h2>' + tr('第三幕 · 终末狂喜，升到 21 点','Act 3 · Ecstasy of the End for 21 damage') + '</h2><p>' +
      wishInstructions('ecstasy') + '</p><p>' +
      tr('带最后一份油和 680 念珠回钟心镇。四次强化共用 3 份苍白油，钉匠共收 1,130 念珠。算上陈年花蜜，两项合计 1,610 念珠。',
        'Bring the last oil and 680 Rosaries to Bellhart. Across all four upgrades the Pinmaster takes three oils and 1,130 Rosaries. Including the nectar brings the total to 1,610.') + '</p>',
    'equipment/crests': '<p>' + tr('连续踩敌人过尖刺，先试垂直下劈的漫游者。常常打空小目标，可以换收割者。喜欢用红色工具就选建筑师，习惯远程使用灵丝技能则选萨满。野兽和女巫都需要命中敌人才能回血，换装后先在长椅附近练习。','Try Wanderer for repeated vertical bounces over spikes or Reaper for a wider sweep against small targets. Choose Architect for red tools or Shaman for ranged Silk Skills. Beast and Witch both need a target to heal, so practice near a bench first.') + '</p>' +
      jump([['eva','伊娃与开槽','Eva and slots'],['lockets','本篇纪念盒','Base game lockets'],['sea-lockets','扩展纪念盒','Expansion lockets'],...content['equipment/crests']]) +
      '<section id="eva"><h2>' + tr('伊娃与纹章升级','Eva and crest upgrades') + '</h2><p>' +
      tr('在纹章菜单选中锁住的工具槽，消耗忆境纪念盒即可开槽，无需坐长椅。首次在阿特拉织巢见到伊娃，她就能强化猎手纹章。若房间入口有符文挡路，先检查自己是否处于诅咒或生质化状态，解除后再来。',
        'Select a locked tool slot in the crest menu and spend a Memory Locket, even away from a bench. Eva can upgrade Hunter Crest on your first visit to Weavenest Atla. If a rune blocks entry, return after clearing the cursed or plasmified state.') + '</p><p>' +
      tr('伊娃会统计猎手纹章以外的所有纹章，初始开放的灵丝技能槽和工具槽也算。例如漫游者入手时计 4 槽，用 3 个纪念盒开满后计 7 槽。背包里的纪念盒不计数。若只差一两个槽领奖，优先开其他纹章的槽。',
        'Eva counts open Silk Skill and tool slots across every crest except Hunter. Starting slots count too. Wanderer contributes four on pickup and seven after spending three lockets. Unused lockets do not count. To reach the next reward, unlock slots outside Hunter Crest.') +
      '</p><ul><li>' + tr('12 槽 · 获得一个独立黄色槽，换纹章仍能使用。','12 slots · Gain a yellow slot shared across crests.') +
      '</li><li>' + tr('20 槽 · 再获得一个独立蓝色槽。','20 slots · Add a shared blue slot.') +
      '</li><li>' + tr('27 槽 · 第二次强化猎手纹章。','27 slots · Upgrade Hunter Crest a second time.') +
      '</li><li>' + tr('32 槽 · 应伊娃的请求对她缚丝，学会 Sylphsong，以后坐长椅可快速回满灵丝。','32 slots · Bind Eva at her request to learn Sylphsong. Resting at a bench now rapidly refills Silk.') +
      '</li></ul></section>' +
      [['lockets','忆境纪念盒 · 本篇 20 处','Memory Lockets · 20 base-game locations',0,20],
       ['sea-lockets','悲恸之海 · 另 3 处','Sea of Sorrow · 3 more locations',20,23]]
        .map(([id,zh,title,start,end]) => '<section id="' + id + '"><h2>' + tr(zh,title) + '</h2><ol start="' + (start+1) + '">' +
          locketLocations.slice(start,end).map(pair => '<li>' + escape(tr(...pair)) + '</li>').join('') + '</ol></section>').join('') +
      renderEntries(content['equipment/crests']),
    'equipment/tools': '<p>' + tr('在长椅按槽位颜色装备工具。探索陌生区域先带罗盘，缺甲壳碎片时换碎壳挂坠。挑战首领前检查红色工具余量，常用远程攻击可搭配直针和花芯囊。', 'Match tools to slot colors at a bench. Equip Compass in new areas or Shard Pendant when low on Shell Shards. Check red tool charges before a boss fight. Pair Straight Pin with Pollip Pouch for ranged venom damage.') + '</p>' + jump([...toolGroups, ['tool-pouch','工具袋','Tool Pouch'], ['crafting-kit','制作套件','Crafting Kit'], ['craftmetal','制造金属','Craftmetal']]) + toolGroups.map(([id, zh, english, tools]) =>
      '<section id="' + id + '"><h2>' + tr(zh, english) + '</h2>' +
      renderEntries(content['equipment/tools'].filter(([key]) => tools.includes(key)), 'h3') + '</section>').join('') +
      '<section id="tool-pouch"><h2>' + tr('工具袋 · 增加携带量','Tool Pouch · Carry more supplies') + '</h2><p>' +
      tr('每次升级把甲壳碎片上限提高 100，从 400 最多升到 800。直针的携带量依次为 12、15、18、21、24 枚。念珠炮的容量固定，储液针管和投线器也不靠工具袋增加次数。',
        'Each pouch adds 100 to your Shell Shard limit, from 400 to 800. Straight Pin capacity progresses from 12 to 15, 18, 21 and 24. Rosary Cannon capacity stays fixed. Needle Phial and Linecaster do not gain charges.') +
      '</p><ol>' + [
        ['远野 · 在朝圣者歇脚处找 Mort，花 220 念珠购买。错过后可在第三幕用雪灵披风前往风蚀长阶，找格林德尔原价补买。两处算同一份。','Far Fields · Pay Mort 220 Rosaries at Pilgrim’s Rest. In Act 3, use Faydown Cloak to reach Grindle in Blasted Steps. He sells the same missed upgrade at the same price.'],
        ['髓骨洞窟 · 解救钟心镇后回去找 Loddie。第一轮挑战命中目标 15 次即可领取。若第三幕才来，检查他原来所在位置的桌子。','The Marrow · After freeing Bellhart, hit the target 15 times in Loddie’s first challenge. In Act 3, check the table where he used to stand.'],
        ['灰沼 · 在中途酒馆找 Nuu 领取猎人日志并接「纺络众生」。击败并记录 100 种不同敌人后回去交付。每种击败一次即可，无需刷满日志笔记。','Greymoor · Visit Nuu at Halfway Home for the Hunter’s Journal and Bugs of Pharloom. Record 100 distinct enemies and return. One defeat per species counts without completing the notes.'],
        ['蚤托邦 · 累计救出 22 只跳蚤，亲自到腐殖渠边缘发现苍白湖。回车队告诉团长，搬迁后到新营地领奖。无需等到救齐 30 只。','Fleatopia · Rescue 22 fleas and visit Pale Lake at the edge of Putrified Ducts. Report to Mooshka and collect the pouch at the new camp. You can do this before finding all 30.'],
      ].map(pair => '<li>' + tr(...pair) + '</li>').join('') + '</ol></section>' +
      '<section id="crafting-kit"><h2>' + tr('制作套件 · 提高工具伤害','Crafting Kit · Increase tool damage') + '</h2><p>' +
      tr('制作套件和工具袋分别升级。以直针为例，单次伤害从 5 依次升到 8、11、14、17。投掷环单次命中从 4 升到 6、9、11、14。燧石板的织针增伤比例不会随套件提高。',
        'Kits upgrade damage independently of pouch capacity. Straight Pin damage progresses from 5 to 8, 11, 14 and 17. Throwing Ring damage per hit goes from 4 to 6, 9, 11 and 14. Kits do not increase Flintslate’s damage bonus.') +
      '</p><ol>' + [
        ['深坞 · 向熔炉之女支付 180 念珠。经常用直针清理飞敌的话，初到深坞就可以先买。','Deep Docks · Pay Forge Daughter 180 Rosaries. A useful early purchase if you rely on Straight Pins against flying enemies.'],
        ['灰沼 · 解救钟心镇后，去中途酒馆找克雷格接「清除鸦虫」。先清屋顶，再去灰沼东部找大型鸦虫，交回 25 份鸦虫皮领取套件。','Greymoor · After freeing Bellhart, speak to Creige at Halfway Home for Crawbug Clearing. Start on the roof, hunt larger bugs in eastern Greymoor and return 25 Crawbug Husks.'],
        ['圣堡工厂 · 取得飞针索后，到第十二席建筑师处花 450 念珠购买。','Underworks · Get Clawline and buy the kit from the Twelfth Architect for 450 Rosaries.'],
        ['风蚀长阶 · 取得雪灵披风后，找格林德尔花 700 念珠购买。','Blasted Steps · Return with Faydown Cloak and pay Grindle 700 Rosaries.'],
      ].map(pair => '<li>' + tr(...pair) + '</li>').join('') + '</ol><p>' +
      tr('升级预算：三份付费套件共 1,330 念珠，加上工具袋的 220 念珠，共需 1,550 念珠。其余四份通过挑战、祈愿和车队搬迁获得。',
        'The three paid kits cost 1,330 Rosaries. Add 220 for the pouch and the total is 1,550. The other four upgrades come from challenges, wishes and the caravan move.') + '</p></section>' +
      '<section id="craftmetal"><h2>' + tr('制造金属 · 本篇八份','Craftmetal · Eight base-game locations') + '</h2><ol>' +
      [
        ['骸底镇 · 向佩布支付 60 念珠。若错过，第三幕用雪灵披风去风蚀长阶找格林德尔，花 120 念珠补买同一份。','Bone Bottom · Pay Pebb 60 Rosaries. In Act 3, use Faydown Cloak to reach Grindle in Blasted Steps and buy the missed piece for 120.'],
        ['髓骨洞窟 · 东北部猎者小径入口往西，在大房间炸开岩石通道。','Marrow · Open the explosive rock tunnel in the large room west of the Hunter’s March entrance.'],
        ['深坞 · 到通往远野的最下层房间，检查西南角锁门后的宝箱。','Deep Docks · Open the chest behind the southwest gate in the lowest room connecting to Far Fields.'],
        ['风蚀长阶 · 末代裁决者战场前一个房间，从中间洞口落入隐藏区域。','Blasted Steps · Drop through the central hole in the room before Last Judge.'],
        ['圣歌盟地 · 完成「失踪的商人」 后向 Jubilana 支付 180 念珠。','Songclave · Pay Jubilana 180 Rosaries after The Lost Merchant.'],
        ['火灵竹丛 · 拿到雪灵披风后，二段跳敲开隐藏通道的天花板。','Wisp Thicket · Double jump with Faydown Cloak to break the ceiling.'],
        ['圣堡工厂 · 到飞针索取得点正下方，走到东部通道尽头。','Underworks · Follow the eastern tunnel directly below the Clawline pickup to its end.'],
        ['苍白湖 · 从腐殖渠进入湖区，一直游到最东端上岸。','Pale Lake · Enter from Putrified Ducts and swim to the eastern shore.'],
      ].map(pair => '<li>' + tr(...pair) + '</li>').join('') + '</ol></section>',
    'maps/area-maps': '<div class="silk-map-prices"><p>' + tr('本篇共 28 张区域地图。首次到髓骨洞窟，花 100 念珠买本区地图和羽毛笔。再买罗盘共需 170，加上苔藓之地地图共需 210。坐长椅时把罗盘装进黄色槽即可显示当前位置。',
      'There are 28 base-game maps. At the first stall, 100 Rosaries buys the Marrow map and Quill. Budget 170 with the Compass or 210 with the Mosslands map as well. Equip the Compass in a yellow slot at a bench to see your position.') +
      '</p><h2>' + tr('错过沙克拉，去哪里补买？','Where to find Shakra after missing a stall') + '</h2><p>' +
      tr('下次遇见她时先查货单。击败钟兽后，到骸底镇东侧高台敲环杆召回她。击败黑寡妇或完成「可怕的暴君」后，改去钟心镇东侧凹室敲新环杆，骸底镇的旧环杆此时已经失效。',
        'Check her stock at the next encounter. After Bell Beast, strike the ring pole on the eastern ledge in Bone Bottom. After defeating Widow or completing The Terrible Tyrant, use the new pole in eastern Bellhart. The old pole stops working.') +
      '</p>' + [
        ['沙克拉出售 · 14 张，共 890 念珠','Shakra · 14 maps for 890 Rosaries',areaMaps],
        ['圣堡售卖机 · 7 张','Citadel machines · 7 maps',machineMaps],
        ['免费取得 · 7 张','Free pickups · 7 maps',foundMaps],
        ['悲恸之海 · 海图与地图板','Sea of Sorrow · Charts and map boards',seaMaps],
      ].map(([zh,enTitle,rows]) => '<h2>' + tr(zh,enTitle) + '</h2>' +
        table(tr(zh,enTitle),[tr('区域','Area'),tr('念珠','Rosaries'),tr('获取方式','Where to get it')],
          rows.map(([cn,english,price,location,locationEn]) => [tr(cn,english),price || tr('免费','Free'),tr(location,locationEn)]))).join('') + '</div>',
    [mapRoute]: '<p class="silk-actions">' + link(mapRoute, tr('打开高清交互地图（新窗口）', 'Open high-resolution map (new window)')) +
      '</p><p>' + link(schematicRoute, tr('查看区域示意图', 'View the area schematic')) + '</p>',
    [schematicRoute]: `<section class="silk-map" data-silk-map>
<h2>${tr('纺络区域示意图', 'Pharloom area schematic')}</h2>
<p class="silk-map-intro">${tr('拖动或缩放可查看区域相对位置。圆点标出长椅与传送站。', 'Pan or zoom to compare area locations. Dots mark benches and transit stations.')}</p>
<p data-map-status role="status">${tr('正在加载纺络地图…', 'Loading the Pharloom map…')}</p>
<noscript><p>${tr('此地图需要 JavaScript。', 'This map requires JavaScript.')}</p></noscript>
<div class="silk-map-workspace" data-map-workspace hidden>
  <div class="silk-map-canvas" data-map-canvas role="region"></div>
</div>
</section>`,
  };
  const related = {
    'bosses/moss-mother': ['introduction', 'walkthrough/act-1', 'bosses/bell-beast'],
    'bosses/bell-beast': ['equipment/abilities', 'maps/travel', 'bosses/skull-tyrant'],
    'bosses/skull-tyrant': ['quests/wishes', 'maps/interactive-map'],
    'bosses/lace': ['walkthrough/act-1', 'walkthrough/act-2', 'bosses/lost-lace'],
    'bosses/fourth-chorus': ['quests/wishes', 'equipment/abilities', 'bosses/savage-beastfly'],
    'bosses/savage-beastfly': ['equipment/crests', 'bosses/fourth-chorus'],
    'bosses/moorwing': ['quests/wishes', 'equipment/crests', 'bosses/sister-splinter'],
    'bosses/sister-splinter': ['equipment/abilities', 'bosses/widow'],
    'bosses/widow': ['equipment/needle', 'shakra', 'quests/wishes'],
    'bosses/great-conchflies': ['bosses/raging-conchfly', 'bosses/last-judge'],
    'bosses/last-judge': ['equipment/tools', 'bosses/phantom', 'walkthrough/act-2'],
    'bosses/phantom': ['equipment/abilities', 'bosses/last-judge', 'walkthrough/act-2'],
    'walkthrough/act-1': ['maps/area-maps', 'bosses', 'walkthrough/act-2'],
    'walkthrough/act-2': ['maps/area-maps', 'equipment/abilities', 'walkthrough/act-3'],
    'walkthrough/act-3': ['quests/wishes', 'shakra', 'equipment/abilities'],





    'maps/travel': ['maps/area-maps', 'maps/interactive-map'],

    'bosses/shakra': ['shakra'],
    'bosses/trobbio': ['bosses/tormented-trobbio', 'walkthrough/act-2'],
    'bosses/tormented-trobbio': ['bosses/trobbio', 'walkthrough/act-3'],
    'bosses/garmond-and-zaza': ['bosses/lost-garmond'],
    'bosses/lost-garmond': ['bosses/garmond-and-zaza'],
    'bosses/palestag': ['bosses/clover-dancers'],
  };
  for (const page of pages.values()) {
    const { id, labels, parent, descriptions } = page;
    const route = url(id);
    const isMap = id === schematicRoute;
    const title = tr(...labels);
    const crumbs = [
      { label: 'GAME NOTE', href: prefix + '/' },
      { label: tr('攻略', 'Guides'), href: prefix + '/games/' },
      { label: name, href: prefix + base, current: !id },
    ];
    const ancestors = [];
    for (let section = parent; section; section = pages.get(section).parent) ancestors.unshift(section);
    for (const section of ancestors) crumbs.push({ label: tr(...pages.get(section).labels), href: prefix + url(section) });
    if (id) crumbs.push({ label: title, href: prefix + route, current: true });
    const navLink = (key, label = tr(...pages.get(key).labels)) => {
      const current = id === key ? ' aria-current="page"' : '';
      const active = ancestors.includes(key) ? ' class="silk-nav-ancestor"' : '';
      const destination = key === mapRoute ? hdMapUrl : prefix + url(key);
      return '<a href="' + destination + '"' + current + active + (key === mapRoute ? mapWindow : '') + '>' + escape(label) + '</a>';
    };
    const nav = '<div class="classic-nav-home">' + navLink('', tr('攻略首页', 'Guide home')) +
      '<button type="button" class="classic-collapse-all" aria-expanded="true">' + tr('全部收起', 'Collapse all') + '</button></div>' +
      menu.map(([key, children]) => {
        const [zh, english] = pages.get(key).labels;
        const heading = navLink(key, tr(zh, english));
        const menuId = 'silk-menu-' + key;
        return '<section class="classic-nav-group"><div class="classic-nav-group-heading"><h2>' + heading +
          '</h2><button class="classic-group-toggle" type="button" aria-label="' + escape(tr('收起' + zh, 'Collapse ' + english)) +
          '" aria-expanded="true" aria-controls="' + menuId + '">−</button></div><div class="classic-nav-group-items" id="' + menuId + '">' +
          children.map(child => navLink(child)).join('') + '</div></section>';
      }).join('');
    const rows = content[id];
    const tip = bossOpeningTips[id];
    const opening = tip ? '<section class="silk-choice"><h2>' + escape(tr(tip[0],tip[1])) +
      '</h2><p>' + escape(tr(tip[2],tip[3])) + '</p></section>' : '';
    const body = id === '' ? home : supplemental[id] || (rows ? opening + (rows.length > 2 ? jump(rows) : '') +
      renderEntries(rows, 'h2', id.startsWith('walkthrough/') ? walkthroughNotes : undefined) : renderDirectory(page.children));
    const more = tip || id.startsWith('walkthrough/') || id === 'quests/sea-of-sorrow' ? ''
      : related[id]?.map(key => link(key, tr(...pages.get(key).labels))).join(' · ');

    const html = `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(id ? title + ' | ' + name : title)} | GAME NOTE</title><meta name="description" content="${escape(descriptions ? tr(...descriptions) : intro)}">
<link rel="canonical" href="${origin + prefix + route}"><link rel="alternate" hreflang="zh-CN" href="${origin + route}"><link rel="alternate" hreflang="en" href="${origin + '/en' + route}">
<link rel="stylesheet" href="/assets/classic.css"><link rel="stylesheet" href="/assets/classic-menu.css"><link rel="stylesheet" href="/assets/classic-language.css"><link rel="stylesheet" href="/assets/silksong-guide.css">
 ${isMap ? '<link rel="stylesheet" href="/assets/ssmap/scripts/leaflet/leaflet.css"><link rel="stylesheet" href="/assets/silksong-map/map.css"><script src="/assets/ssmap/scripts/leaflet/leaflet.js" defer></script><script src="/assets/silksong-map/map.js" defer></script>' : ''}
<script src="/assets/classic.js" defer></script><script src="/assets/silksong-guide.js" defer></script>
<script type="application/ld+json" data-breadcrumb-schema>${schema(crumbs)}</script></head>
<body class="khazan-classic silksong-guide${isMap ? ' silksong-map-page' : ''}" data-theme="classic"><a class="classic-skip" href="#main">${tr('跳到正文', 'Skip to content')}</a>
<div class="classic-shell"><aside class="classic-sidebar" data-pagefind-ignore="all"><a class="classic-brand" href="${prefix}/">GAME NOTE CLASSIC</a>
<details open><summary>${tr('攻略目录', 'Guide directory')}</summary><nav class="classic-nav" aria-label="${tr('攻略目录', 'Guide directory')}">${nav}</nav></details></aside>
<main id="main" class="classic-main">${breadcrumb(crumbs, 'classic')}${classicLanguage(route, en)}
<h1>${escape(title)}</h1><article data-pagefind-body>${body}${more ? '<nav class="silk-related" aria-label="' + tr('相关攻略', 'Related guides') + '">' + more + '</nav>' : ''}</article>
</main></div></body></html>
`;
    const output = path.join(root, prefix, route);
    fs.mkdirSync(output, { recursive: true });
    writeFile(path.join(output, 'index.html'), html);
  }
}

const sitemap = path.join(root, 'sitemap.xml');
const existing = fs.readFileSync(sitemap, 'utf8').replace(/\s*<url>\s*<loc>https:\/\/gamenote\.cc\/(?:en\/)?games\/hollow-knight-silksong(?:\/|\.html)[^<]*<\/loc>\s*<\/url>/g, '');
const urls = ['', '/en'].flatMap(prefix => Array.from(pages.keys(), id => '<url><loc>' + origin + prefix + url(id) + '</loc></url>'));
writeFile(sitemap, existing.replace('</urlset>', urls.join('\n') + '\n</urlset>'));
console.log('Built ' + pages.size + ' Silksong guide pages per language.');
