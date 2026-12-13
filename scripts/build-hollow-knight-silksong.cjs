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

const pageGroups = [
  ['walkthrough', '主线流程', 'Walkthrough', [
    ['act-1', '第一幕 · 纺络', 'Act 1 · Pharloom', '从苔藓洞穴出发，解救钟心镇，再选择进入圣堡的路线。', 'Leave Moss Grotto, free Bellhart and choose a route into the Citadel.'],
    ['act-2', '第二幕 · 圣堡', 'Act 2 · Citadel of Song', '取得飞针索，集齐三重旋律，前往摇篮。', 'Get Clawline, assemble the Threefold Melody and ascend to the Cradle.'],
    ['act-3', '第三幕 · 深渊', 'Act 3 · Abyss', '解锁第三幕，寻找古之心并前往最终战。', 'Unlock Act 3, recover the Old Hearts and reach the final battle.'],
  ]],
  ['introduction', '介绍', 'Introduction'],
  ['quests', '支线', 'Side quests', [
    ['wishes', '祈愿与跳蚤', 'Wishes and fleas', '核对第三幕祈愿进度，查跳蚤庆典和苍白油奖励。', 'Check Act 3 requirements, the Flea Festival and Pale Oil rewards.'],
    ['sea-of-sorrow', '悲恸之海 · 扩展入口', 'Sea of Sorrow · Expansion access', '查扩展的开启时机与海湾入口。', 'Find when and where to enter the expansion.'],
  ]],
  ['items', '物品与收集', 'Items and collectibles', [
    ['collectibles', '碎片、苍白油与钥匙', 'Fragments, oil and keys', '查生命、灵丝和织针升级的材料，以及简易钥匙门。', 'Find health, Silk and needle upgrade materials and Simple Key doors.'],
  ]],
  ['equipment', '装备', 'Equipment', [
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
  ['introduction', ['equipment/abilities']],
  ['equipment', ['equipment/needle', 'equipment/tools', 'equipment/crests', 'items/collectibles']],
  ['quests', ['quests/wishes', 'shakra', 'quests/sea-of-sorrow']],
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
  const hdMapUrl = hdMapDirectory + encodeURIComponent('地图.html') + (en ? '?lang=en' : '');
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
    'map-check': [['maps/area-maps']],
    'trail-end': [['equipment/abilities', 'faydown-cloak'], ['bosses/groal']],
    duel: [['bosses/shakra'], ['quests/wishes', 'lost-fleas']],
    submarine: [['bosses/plasmalax', 'arena'], ['bosses/captain-blueblood', 'bay']],
    fleet: [['bosses/dreadclaw', 'arena'], ['bosses/captain-blueblood', 'hatchery']],
    optional: [['bosses/abersham', 'hunt'], ['items/collectibles', 'bay-key'], ['bosses/plasmidia', 'arena']],
    'first-trip': [['shakra', 'first-meeting'], ['equipment/tools', 'compass']],
    'silk-and-bind': [['equipment/tools', 'warding-bell']],
    'needle-bounce': [['equipment/crests', 'hunter'], ['equipment/crests', 'wanderer']],
    benches: [['equipment/tools'], ['equipment/crests']],
    'map-reading': [['maps/area-maps'], ['shakra', 'recall']],
    loadout: [['equipment/crests', 'reaper'], ['equipment/crests', 'beast']],
    upgrades: [['items/collectibles'], ['equipment/needle']],
    transport: [['walkthrough/act-1', 'bellshrine-check'], ['maps/travel', 'bellways']],
    silkspear: [['walkthrough/act-1', 'marrow'], ['bosses/bell-beast']],
    'swift-step': [['walkthrough/act-1', 'deep-docks'], ['bosses/lace', 'deep-docks']],
    'drifters-cloak': [['walkthrough/act-1', 'far-fields'], ['bosses/fourth-chorus']],
    'cling-grip': [['bosses/sister-splinter'], ['bosses/widow']],
    needolin: [['walkthrough/act-1', 'citadel-gates'], ['walkthrough/act-2', 'melody-check']],
    clawline: [['walkthrough/act-2', 'citadel'], ['bosses/trobbio']],
    'faydown-cloak': [['equipment/abilities', 'clawline'], ['shakra', 'trail-end']],
    'silk-soar': [['walkthrough/act-3', 'abyss'], ['walkthrough/act-3', 'ancient-hearts']],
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
  const guidedPages = new Set([content.introduction, content['equipment/abilities'], content.shakra,
    content['quests/sea-of-sorrow'], ...bossActs.flatMap(([, , , bosses]) => bosses.map(([key]) => content['bosses/' + key]))]);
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
    return '<section class="silk-entry" id="' + id + '"><' + heading + '>' + escape(tr(zh, english)) +
      '</' + heading + '><div class="silk-entry-body"><p>' + escape(tr(zhBody, enBody)).replaceAll('\n', '</p><p>') + '</p>' +
      (id === 'bellshrine-check' ? shrineTable : '') +
      (points ? '<p>' + tr('地图定位　','Map · ') + points.map(point => pointLink(...point)).join(' → ') + '</p>' : '') +
      (guides ? '<p>' + guides + '</p>' : '') +
      (note ? '<p><strong>' + tr('战斗提示　', 'Combat tip · ') + '</strong>' + escape(tr(...note)) + '</p>' : '') + '</div></section>';
  }).join('');
  const toolGroups = [
    ['red', '红色 · 攻击', 'Red · Attack', ['straight-pin', 'threefold-pin', 'throwing-ring']],
    ['blue', '蓝色 · 防护与攻击距离', 'Blue · Defense and reach', ['magma-bell', 'warding-bell', 'longclaw']],
    ['yellow', '黄色 · 探索', 'Yellow · Exploration', ['compass', 'magnetite-brooch', 'silkspeed-anklets']],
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

  const supplemental = {
    bosses: '<p>' + tr(
      '按首次可遭遇的幕次查找首领。蕾丝、残暴的兽蝇和蓝血船长等有多场遭遇，可在同一篇攻略内切换。沙克拉和加蒙德的友好切磋请在第三幕前完成；蒙召救主只在钢魂模式出现。',
      'Find bosses by the first act in which they are available. Rematches such as Lace, Savage Beastfly and Captain Blueblood are covered on the same page. Spar with Shakra and Garmond before Act 3. Summoned Saviour appears in Steel Soul only.',
    ) + '</p>' + jump(bossActs) + bossActs.map(([act, zh, english, encounters]) =>
      '<section id="' + act + '"><h2>' + tr(zh, english) + '</h2>' +
      renderDirectory(encounters.map(([id]) => 'bosses/' + id)) +
      (act === 'act-2' ? '<p>' + link('bosses/lace', tr('蕾丝 · 摇篮再战', 'Lace rematch in the Cradle'), '#cradle') + '</p>' : '') +
      '</section>').join(''),
    walkthrough: '<p>' + tr(
      '本篇主线分三幕。第一幕目标是进入圣堡，第二幕目标是集齐三重旋律并抵达摇篮。第二幕可以直接结局，也可以完成「丝与魂」开启第三幕。',
      'The base game has three acts. Act 1 leads to the Citadel. Act 2 takes you through the Threefold Melody and up to the Cradle, where you can finish the story or complete Silk and Soul to open Act 3.',
    ) + '</p>' + checklist + routeFinder + '<p>' + tr(
      '免费扩展《悲恸之海》在第二幕中段起开放入口。',
      'The free Sea of Sorrow expansion can be accessed from midway through Act 2.',
    ) + ' ' + link('quests/sea-of-sorrow', tr('查看扩展入口', 'Find the expansion entrance')) + '</p>',
    'equipment/needle': '<p>' + tr('击败黑寡妇后，找钟心镇的钉匠免费强化一次。之后每级需要一份苍白油，最后两级还要支付念珠。下列伤害是普通织针攻击的基础值。',
      'After defeating Widow, speak to Pinmaster Plinney in Bellhart for the first upgrade. Each later tier costs one Pale Oil, and the last two also cost Rosaries. Damage below is the base value for standard needle attacks.') + '</p>' +
      table(tr('织针强化表', 'Needle upgrade costs'),
        [tr('强化次数', 'Upgrades'), tr('基础伤害', 'Base damage'), tr('苍白油', 'Pale Oil'), tr('念珠', 'Rosaries')], needleUpgrades) +
      '<h2>' + tr('从第一次强化到满级', 'From the first upgrade to the last') + '</h2><ol><li>' +
      link('bosses/widow', tr('解救钟心镇', 'Free Bellhart')) +
      tr('后完成免费强化，再和钉匠交谈，交油前先接', ', claim the free upgrade, then talk to Plinney again before handing over oil. Accept ') +
      link('quests/wishes', tr('「钉匠的油」', 'Pinmaster’s Oil'), '#pinmasters-oil') + tr('。', '.') + '</li><li>' +
      link('items/collectibles', tr('第二幕收集两份苍白油', 'Collect two oils in Act 2'), '#pale-oil') +
      tr('。第一份可直接交，第二份需另付 450 念珠。手头只有一份时也能先升到 13 点伤害。', '. Spend the first to reach 13 damage. The second costs another 450 Rosaries.') + '</li><li>' +
      link('items/collectibles', tr('第三幕去蚤托邦领最后一份', 'Claim the final oil in Fleatopia in Act 3'), '#pale-oil-final') +
      tr('，预留 680 念珠。四次强化合计需要 3 份苍白油和 1,130 念珠。', ' and set aside 680 Rosaries. All four upgrades cost three oils and 1,130 Rosaries in total.') + '</li></ol>',
    'equipment/tools': jump(toolGroups) + toolGroups.map(([id, zh, english, tools]) =>
      '<section id="' + id + '"><h2>' + tr(zh, english) + '</h2>' +
      renderEntries(content['equipment/tools'].filter(([key]) => tools.includes(key)), 'h3') + '</section>').join(''),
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
    'quests/wishes': ['walkthrough/act-3', 'shakra', 'bosses/lugoli', 'equipment/needle'],
    'equipment/abilities': ['walkthrough/act-1', 'walkthrough/act-2'],
    'equipment/needle': ['items/collectibles', 'quests/wishes'],
    'items/collectibles': ['quests/wishes', 'maps/interactive-map'],
    'equipment/tools': ['shakra', 'equipment/crests', 'maps/interactive-map'],
    'equipment/crests': ['bosses/savage-beastfly', 'equipment/tools', 'equipment/abilities'],
    'maps/travel': ['maps/area-maps', 'maps/interactive-map'],
    'shakra': ['maps/area-maps', 'bosses/shakra', 'walkthrough/act-3'],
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
    const body = id === '' ? home : supplemental[id] || (rows ? (rows.length > 2 ? jump(rows) : '') +
      renderEntries(rows, 'h2', id.startsWith('walkthrough/') ? walkthroughNotes : undefined) : renderDirectory(page.children));
    const more = id.startsWith('walkthrough/') ? '' : id === 'quests/sea-of-sorrow'
      ? link('bosses', tr('悲恸之海首领攻略', 'Sea of Sorrow boss strategies'), '#sea-of-sorrow')
      : related[id]?.map(key => link(key, tr(...pages.get(key).labels))).join(' · ');
    const childLinks = id === 'introduction' ? renderDirectory(page.children) : '';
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
<h1>${escape(title)}</h1><article data-pagefind-body>${body}${childLinks}${more ? '<nav class="silk-related" aria-label="' + tr('相关攻略', 'Related guides') + '">' + more + '</nav>' : ''}</article>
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
