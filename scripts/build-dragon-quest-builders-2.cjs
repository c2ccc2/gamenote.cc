const fs = require('node:fs');
const path = require('node:path');
const classicLanguage = require('./lib/classic-language.cjs');
const { breadcrumb, escape, schema } = require('../assets/routes.js');
const writeFile = require('./lib/write-file.cjs');

const slug = 'dragon-quest-builders-2';
const game = require('../content/catalog/games.json').find(entry => entry.slug === slug);
const regionGuides = require('../content/games/dragon-quest-builders-2-regions.cjs');
const buildingData = require('../content/games/dragon-quest-builders-2-building.cjs');
const illustratedCooking = require('../content/games/dragon-quest-builders-2-illustrated-cooking.cjs');
const chapters = [
  ['开场与空荡岛', 'Opening and the Isle of Awakening',
    '在船上跟着任务学习采集、制作和摆放。漂流到空荡岛后，先调查任务标记、与同伴会合，再按要求搭好庇护所并完成岛上的引导任务。船夫出现后，从海滩出发前往蒙佐拉岛。',
    'Follow the ship tutorial to gather, craft and place blocks. On the Isle of Awakening, follow the quest markers to meet your companions, build the requested shelter and finish the island tutorial. When the boat captain arrives, sail to Furrowfield.'],
  ['蒙佐拉岛', 'Furrowfield',
    '先整理农田，再围绕五种作物推进任务。甘蔗要在有浅水的田里种，番茄种子需要种植支柱，别把它们都当成普通旱地作物。接到大树设计图后，按阶段补齐方块和用水要求再交任务。',
    'Restore the farm and work through the five crop quests. Sugar cane needs shallow water and tomatoes need planting poles. Once the Deitree blueprint appears, finish each stage and check its block and water requirements before turning it in.', 'furrowfield'],
  ['绿色开拓地与矿岛', 'Green Gardens and Khrumbul-Dun',
    '回到空荡岛后，按任务完成绿色开拓地的河流、草地和森林，再出海去矿岛。矿岛优先跟矿工开通坑道、找到新矿脉并完成酒吧等居民设施。遇到当前锤子敲不开的岩壁，先看剧情是否要求矿工或格雷姆开路。',
    'Build the requested river, meadow and woodland in the Green Gardens before sailing to Khrumbul-Dun. Follow the miners to reopen tunnels, locate new veins and build their facilities. If your hammer cannot break a rock wall, check whether the story calls for the miners or the golem to open the route.', 'khrumbul-dun'],
  ['红色开拓地与监狱岛', 'Scarlet Sands and Skelkatraz',
    '回岛后按设计图推进红色开拓地。监狱段先按日程完成劳作，用任务指定的路线行动并避开守卫的视线。脱出后回空荡岛继续红色开拓任务，再去下一座剧情岛。',
    'Follow the blueprint in Scarlet Sands. In Skelkatraz, do the assigned work, follow quest routes and avoid the guards’ line of sight. After escaping, resume the island tasks before setting sail for the next story island.'],
  ['穆恩布尔克', 'Moonbrooke',
    '雪地章节以城堡防卫为主。开战前检查陷阱和防御设施是否按任务摆放，战后及时修补，再跟任务解锁后续兵器。',
    'Moonbrooke revolves around castle defense. Place the requested traps before each battle, repair afterward and follow the quests to unlock new defenses.', 'moonbrooke'],
  ['蓝色开拓地与破坏天体', 'Cerulean Steppe and Malhalla',
    '回空荡岛完成蓝色开拓地的推进目标，再随剧情进入破坏天体。路过破损的奴隶船时，记得打破露露原牢房里的壶，拿走闪电剑。通关后可回空荡岛继续建造。',
    'Finish the Cerulean Steppe objectives and follow the story to Malhalla. At the wrecked slave ship, break the pot in Lulu’s former cell to get the Thunderbolt Blade. Return to the Isle of Awakening after the ending to keep building.', 'malhalla'],
];
const building = [
  ['房间如何判定', 'How rooms register', '先围出封闭的空间，墙至少两格高，并装上一扇门。房间识别后，再按任务要求摆床、灯和其他家具。房间没识别时，先检查墙角、门口和墙底是否漏了一格。', 'Enclose the floor with walls at least two blocks high and add a door. Once the room registers, place the beds, lights or other furniture required by the quest. If it does not register, check the corners, doorway and bottom row for gaps.'],
  ['设计图怎么用', 'How to use blueprints', '把设计图放在足够平整、大小合适的地面，按图纸清单备料。卡在最后几个方块时，从底层往上核对，特别留心贴墙家具、不同材质的外观相近方块和被上层遮住的位置。', 'Put the blueprint on a flat site with enough room and gather the listed materials. If a few blocks are missing, check from the bottom up, including wall fixtures, similar-looking materials and blocks hidden by higher layers.'],
  ['让居民做饭和耕作', 'Cooking and farming with residents', '在居民活动区内布置农田和有储物箱的厨房，把可烹饪的食材放进箱子。居民没开始工作时，先确认房间已经识别、入口可通行，以及岛上的任务已解锁对应工作。', 'Build fields and a kitchen with storage within reach of your residents. Put ingredients in the chest. If residents do not start working, confirm that the room registers, the entrance is accessible and the relevant work has been unlocked.'],
];
const regions = [
  ['isle-of-awakening', '空荡岛', 'Isle of Awakening',
    '建造与回访的据点。起初从海滩出发，随后随剧情依次开放绿色、红色和蓝色开拓地。每次从剧情岛回来，先查看对应石板，确认地形、设施或居民方面的目标。',
    'Your home island. Start at the beach and unlock the Green Gardens, Scarlet Sands and Cerulean Steppe as the story progresses. After returning from each story island, check its tablet for terrain, building and resident objectives.'],
  ['furrowfield', '蒙佐拉岛', 'Furrowfield',
    '第一座主要剧情岛，重点是恢复农田和重建大树。先把农田、仓储和居民设施安排在据点附近。甘蔗留出浅水田，番茄提前准备种植支柱。',
    'The first major story island focuses on restoring the farm and rebuilding the Deitree. Keep fields, storage and facilities close to the settlement. Set aside shallow water for sugar cane and prepare planting poles for tomatoes.'],
  ['khrumbul-dun', '奥卡姆尔岛', 'Khrumbul-Dun',
    '从矿工据点进入坑道，跟任务逐步开启新矿脉。找不到指定矿脉时，等任务解锁回音笛，再从提示的坑道使用。建造酒吧等设施前，先查看设计图需要哪些本岛素材。',
    'Enter the tunnels from the miners’ settlement and follow the story to reach new veins. Once you unlock the Echo Flute, use it in the tunnel indicated by the quest. Check blueprints for local materials before building the miners’ facilities.'],
  ['skelkatraz', '监狱岛', 'Skelkatraz',
    '剧情途经的监狱。白天按任务安排完成劳作，潜行时等守卫走开再穿过通道。沿任务安排准备脱出，这里没有日后常规乘船回访的入口。',
    'A prison visited during the story. Follow the assigned daytime work and wait for guards to move before crossing their patrol routes. Follow the escape objectives. The prison is unavailable for normal return trips.'],
  ['moonbrooke', '穆恩布尔克', 'Moonbrooke',
    '雪地城堡以防卫任务为主。把陷阱和防御设施按任务放在来敌方向，战后先修补缺口。探索新区域前，把当前的城防任务交完，便于解锁下一段路线。',
    'The snowy castle revolves around defense. Place traps and defenses on the requested approach and repair breaches after each attack. Turn in the active defense quest before exploring the next area.'],
  ['malhalla', '破坏天体', 'Malhalla',
    '终章的主要目标是寻找同伴并按设计图建造方舟。先核对方舟的阶段清单，再收集该阶段所需材料。完成终战后回到空荡岛，可继续建造。',
    'In the finale, find allies and build the ark from its blueprint. Check the materials required for the current stage before gathering. After the final battle, construction continues on the Isle of Awakening.'],
  ['explorers-shores', '素材岛', 'Explorer’s Shores',
    '用感谢之心解锁出航地点。上岛后查看素材清单，找到对应素材就标记。完成一组清单可解锁对应材料的无限供应，优先做经常消耗的木材和草绳相关清单。',
    'Spend gratitude to unlock destinations. Check off materials as you find them. Completing a checklist unlocks an unlimited supply of its associated resource. Prioritize supplies you use often, such as wood and cord.'],
];
const pages = [
  ['', '攻略首页', 'Guide home'],
  ['walkthrough', '主线流程', 'Walkthrough'],
  ...regions.map(([id, zh, en]) => ['walkthrough/' + id, zh, en]),
  ['recipes', '配方', 'Crafting recipes'],
  ['recipes/equipment', '武器', 'Weapons'],
  ['rooms', '房间', 'Rooms'],
  ['recipes/furniture', '家具', 'Furniture'],
  ['recipes/cooking', '料理', 'Cooking'],
  ['materials', '素材', 'Materials'],
  ['completion', '收集与完成度', 'Completion checklist'],
];
const recipeChildren = ['recipes/equipment', 'rooms', 'recipes/furniture', 'recipes/cooking'];
const references = {
  walkthrough:'https://gl.ali213.net/html/2019-1/296969.html',
  building:'https://gamesp.net/dq-builders2/',
  rooms:'https://dragon-quest.org/wiki/List_of_room_recipes_in_Dragon_Quest_Builders_2',
  recipes:'https://dragonquest.fandom.com/wiki/Item_Recipes_(Dragon_Quest_Builders_2)',
  'recipes/equipment':'https://dragon-quest.org/wiki/List_of_battle_equipment_in_Dragon_Quest_Builders_2',
  'recipes/furniture':'https://gamefaqs.gamespot.com/switch/215336-dragon-quest-builders-2/faqs/77597/recipes',
  'recipes/cooking':'https://dqb-2.fandom.com/wiki/Cooking',
  materials:'https://www.neoseeker.com/dragon-quest-builders-2/walkthrough/chapter_2',
};
const mapSource = 'https://www.bilibili.com/opus/217709109096137623/';
const archiveSources = [
  ['房间配方与隐藏房间', 'Room recipes and hidden rooms', 'https://www.bilibili.com/opus/220334283303416090/'],
  ['房间配方勘误', 'Room recipe corrections', 'https://www.bilibili.com/opus/224001751583531199/'],
  ['魔物图鉴与掉落', 'Monster locations and drops', 'https://www.bilibili.com/opus/223983549511049143/'],
  ['捕捉 13 种魔物', 'Catch 13 monster types', 'https://www.bilibili.com/opus/221801787727459835/'],
  ['种花任务', 'Flower checklist', 'https://www.bilibili.com/opus/219984329371504867/'],
  ['料理配方', 'Cooking recipes', 'https://www.bilibili.com/opus/215482907292368057/'],
  ['和风 DLC 配方', 'Japanese DLC recipes', 'https://www.bilibili.com/opus/225904465045681349/'],
];
const regionMaps = {
  furrowfield: [['furrowfield', '蒙佐拉岛总图', 'Furrowfield overview', 901, 652]],
  'khrumbul-dun': [
    ['khrumbul-dun', '奥卡姆尔岛总图', 'Khrumbul-Dun overview', 895, 641],
    ['khrumbul-dun-upper-mine', '矿场上层', 'Upper mine', 900, 650],
    ['khrumbul-dun-lower-mine', '矿场下层', 'Lower mine', 901, 641],
  ],
  moonbrooke: [['moonbrooke', '穆恩布尔克总图', 'Moonbrooke overview', 885, 648]],
  malhalla: [['malhalla', '破坏天体总图', 'Malhalla overview', 899, 645]],
};

for (const en of [false, true]) {
  const prefix = en ? '/en' : '';
  const base = '/games/' + slug + '/';
  const name = en ? game.nameEn : game.name;
  const link = (key, label, anchor = '') => '<a href="' + prefix + base + (key ? key + '/' : '') +
    (anchor ? '#' + anchor : '') + '">' + escape(label) + '</a>';
  const languageIndex = en ? 1 : 0;
  const { names, rooms, recipes, equipment, cooking, materials } = buildingData;
  const itemName = id => names[id][languageIndex];
  const entry = (id, title, text) => '<section id="' + id + '"><h2>' + escape(title) + '</h2>' + text + '</section>';
  const paragraph = text => '<p>' + escape(text) + '</p>';
  const lookupLinks = '<p>' + [
    link('rooms', en ? 'Room requirements' : '查房间要求'),
    link('recipes', en ? 'Crafting recipes' : '查制作配方'),
    link('materials', en ? 'Material sources' : '查素材出处'),
  ].join(' · ') + '</p>';
  const renderRecipes = rows => rows.map(([id, output, ingredients, zhNote, enNote]) => entry(id, itemName(id),
    '<p><strong>' + (en ? 'Yield' : '每次产出') + '</strong> × ' + output + '</p><ul>' +
    ingredients.map(([count, item]) => '<li>' + link('materials', itemName(item), item) + ' × ' + count + '</li>').join('') +
    '</ul>' + paragraph(en ? enNote : zhNote))).join('');
  const utilityRecipes = recipes.filter(([id]) => ['wormFood', 'medicinalHerb'].includes(id));
  const furniture = recipes.filter(row => !utilityRecipes.includes(row));
  const recipeGroups = [
    ['recipes/furniture', furniture], ['recipes/equipment', equipment], ['recipes/cooking', cooking], ['recipes', utilityRecipes],
  ];
  const metals = { copperOre: 'copperIngot', ironOre: 'ironIngot', silverOre: 'silverIngot', goldOre: 'goldIngot' };
  const equipmentFacts = {
    prettyPaddle: ['武器', 'Weapon', '攻击力 +4；攻击时会吹退敌人', 'Attack +4; attacks can blow enemies back', '取得免费“新年小物”追加内容', 'Obtain the free Knickknack Pack'],
    cypressStick: ['武器', 'Weapon', '攻击力 +8', 'Attack +8', '开场教学获得配方', 'Recipe from the opening tutorial'],
    barbedBlade: ['武器', 'Weapon', '攻击力 +28', 'Attack +28', '建造者等级 5 解锁', 'Unlocked at Builder level 5'],
    stoneSword: ['武器', 'Weapon', '攻击力 +18', 'Attack +18', '建造者等级 3 解锁', 'Unlocked at Builder level 3'],
    stoneAxe: ['席德武器', 'Malroth weapon', '攻击力 +24', 'Attack +24', '建造者等级 4 解锁', 'Unlocked at Builder level 4'],
    ironAxe: ['席德武器', 'Malroth weapon', '攻击力 +56', 'Attack +56', '建造者等级 16 解锁', 'Unlocked at Builder level 16'],
    spikedClub: ['席德武器', 'Malroth weapon', '攻击力 +42', 'Attack +42', '建造者等级 6 解锁', 'Unlocked at Builder level 6'],
    nightClub: ['席德武器', 'Malroth weapon', '攻击力 +62', 'Attack +62', '奥卡姆尔岛矿洞击败强敌巨魔', 'Defeat the super-strong troll in Khrumbul-Dun mine'],
    steelBroadsword: ['武器', 'Weapon', '攻击力 +64', 'Attack +64', '建造者等级 21 解锁', 'Unlocked at Builder level 21'],
    poisonNeedle: ['武器', 'Weapon', '攻击力 +20；攻击有概率直接击败敌人', 'Attack +20; chance to defeat an enemy instantly', '蒙佐拉岛击败强敌巨型毛毛虫', 'Defeat the super-strong illerpillar on Furrowfield'],
    dragonsbane: ['武器', 'Weapon', '攻击力 +52；对龙类有额外伤害', 'Attack +52; extra damage to dragons', '奥卡姆尔岛绿洲击败强敌恐龙', 'Defeat the super-strong tyrantosaurus at the Khrumbul-Dun oasis'],
    falconBlade: ['武器', 'Weapon', '攻击力 +42；每次攻击连击两下', 'Attack +42; strikes twice per attack', '冷冷岛击败强敌机械猎人', 'Defeat the super-strong hunter mech at Rimey Reef'],
    mountaincleaver: ['武器', 'Weapon', '攻击力 +82', 'Attack +82', '穆恩布尔克码头南部击败强敌蓝龙', 'Defeat the super-strong blue dragon south of Moonbrooke docks'],
    fireBlade: ['武器', 'Weapon', '攻击力 +74；旋转斩具有远距离火焰效果', 'Attack +74; ranged fire effect on spinning slash', '建造者等级 26 解锁', 'Unlocked at Builder level 26'],
    auroraBlade: ['武器', 'Weapon', '攻击力 +80；魔法武器，旋转斩范围扩大', 'Attack +80; magical weapon with a wider spinning slash', '完成穆恩布尔克主线后，在空荡岛的魔法工作台花费 1000 点创造师之心兑换配方', 'After the Moonbrooke story, spend 1,000 gratitude at a Wizard’s Workbench on the Isle of Awakening to unlock the recipe'],
    swordOfKings: ['武器', 'Weapon', '攻击力 +86；强化旋转斩', 'Attack +86; stronger spinning slash', '破坏天体保卫方舟时击退怪物获得成品；取得成品后学会配方。若错过，可在通关后于暗暗岛击败金属史莱姆王，争取掉落成品', 'Obtain one by repelling monsters while defending the Ark in Malhalla; collecting it unlocks the recipe. If missed, the metal king slime on Defiled Isle can drop one after the story'],
    swordOfRuin: ['武器', 'Weapon', '攻击力 +50；诅咒', 'Attack +50; cursed', '暗暗岛击败强敌巨魔', 'Defeat the super-strong boss troll on Defiled Isle'],
    thunderboltBlade: ['武器', 'Weapon', '攻击力 +96', 'Attack +96', '只能在破坏天体沉船拾取，或通关后由哈刚教团士兵低概率掉落', 'Only found on the ruined ship in Malhalla or as a rare postgame Hargonaut drop'],
    liquidMetalSword: ['武器', 'Weapon', '攻击力 +112', 'Attack +112', '收集 90 枚小徽章解锁配方', 'Unlock the recipe at 90 mini medals'],
    uberFalconBlade: ['武器', 'Weapon', '攻击力 +126；每次攻击可连击', 'Attack +126; strikes twice', '只能先装备破灭之剑，再于镜子中把显示外观改为隼剑获得', 'Only obtained by equipping the Sword of Ruin and changing its displayed appearance to the Falcon Blade at a mirror'],
    erdricksSword: ['武器', 'Weapon', '攻击力 +118；强化旋转斩', 'Attack +118; stronger spinning slash', '邪邪岛击败强敌龙', 'Defeat the super-strong dread dragon on Unholy Holm'],
    warBanner: ['武器', 'Weapon', '攻击力 +2；挥舞强化前方友军，蓄力召集或遣散同伴', 'Attack +2; swing to strengthen allies ahead, charge to gather or dismiss companions', '穆恩布尔克剧情中取得成品后学会配方', 'Obtain it during the Moonbrooke story to learn its recipe'],
    battleaxe: ['席德武器', 'Malroth weapon', '攻击力 +74', 'Attack +74', '建造者等级 22 解锁', 'Unlocked at Builder level 22'],
    gigantesClub: ['席德武器', 'Malroth weapon', '攻击力 +88', 'Attack +88', '建造者等级 27 解锁', 'Unlocked at Builder level 27'],
    helaHammer: ['席德武器', 'Malroth weapon', '攻击力 +120', 'Attack +120', '通关后取得奥利哈钢时学会配方', 'Learn the recipe after the story by collecting orichalcum'],
    malrothsClub: ['席德武器', 'Malroth weapon', '攻击力 +12；仅供剧情使用，通关后消失', 'Attack +12; story-only item that disappears after completion', '破坏天体剧情中在哈刚教会后方工作台取得；不能制作', 'Find it at the workbench behind Hargon’s church during the Malhalla story; cannot be crafted'],
    oakenClub: ['席德的武器', 'Malroth’s weapon', '攻击力 +12', 'Attack +12', '剧情初期解锁制作', 'Unlocked early in the story'],
    copperSword: ['武器', 'Weapon', '攻击力 +40', 'Attack +40', '建造者等级 11 解锁', 'Unlocked at Builder level 11'],
    ironBroadsword: ['武器', 'Weapon', '攻击力 +50', 'Attack +50', '建造者等级 15 解锁', 'Unlocked at Builder level 15'],
    chainMail: ['防具', 'Armour', '防御力 +28', 'Defence +28', '建造者等级 12 解锁', 'Unlocked at Builder level 12'],
    buildersWorkwear: ['防具', 'Armour', '防御力 +5', 'Defence +5', '建造者的初始装备；可在缝纫台再次制作', 'The Builder’s starting outfit; additional copies can be made at a Sewing Station'],
    leatherArmour: ['防具', 'Armour', '防御力 +22', 'Defence +22', '茂茂岛击败强敌兽人王后解锁配方', 'Unlock the recipe by defeating the super-strong orc king on Blossom Bay'],
    tortoiseShell: ['防具', 'Armour', '防御力 +23', 'Defence +23', '蒙佐拉岛击败强敌螃蟹解锁', 'Defeat the super-strong crabber dabber doo on Furrowfield'],
    cottontailCostume: ['衣装', 'Clothing', '防御力 +10', 'Defence +10', '奥卡姆尔岛剧情中解锁', 'Unlocked during the Khrumbul-Dun story'],
    scandalousSwimsuit: ['衣装', 'Clothing', '防御力 +5', 'Defence +5', '在空荡岛完成“建造乐园泳池”开拓目标后解锁', 'Complete the “Build Pools of Paradise” tablet target on the Isle of Awakening'],
    raggedRags: ['衣装', 'Clothing', '防御力 +1', 'Defence +1', '到达监狱岛时获得成品；通关后可在缝纫台再次制作', 'Given on arrival at Skelkatraz; make additional copies at a Sewing Station after the story'],
    plainClothes: ['衣装', 'Clothing', '防御力 +2', 'Defence +2', '通关后可在缝纫台制作', 'Craft at a Sewing Station after the story'],
    guardGarb: ['衣装', 'Clothing', '防御力 +10', 'Defence +10', '穆恩布尔克剧情中解锁', 'Unlocked during the Moonbrooke story'],
    villagersVesture: ['衣装', 'Clothing', '防御力 +10', 'Defence +10', '在建造者工作台花费 20 点创造师之心解锁配方', 'Unlock the recipe at a Builder’s Workbench for 20 gratitude'],
    townspeopleTogs: ['衣装', 'Clothing', '防御力 +10', 'Defence +10', '完成奥卡姆尔岛剧情后，可在建造者工作台制作', 'Craft at a Builder’s Workbench after the Khrumbul-Dun story'],
    tradersTunic: ['衣装', 'Clothing', '防御力 +10', 'Defence +10', '在建造者工作台花费 20 点创造师之心解锁配方', 'Unlock the recipe at a Builder’s Workbench for 20 gratitude'],
    farmingGear: ['衣装', 'Clothing', '防御力 +10', 'Defence +10', '蒙佐拉岛据点升至 4 级后，可在木制工作台制作', 'Craft at the wooden workbench after raising Furrowfield base to level 4'],
    nunsHabit: ['衣装', 'Clothing', '防御力 +10', 'Defence +10', '在建造者工作台花费 50 点创造师之心解锁配方', 'Unlock the recipe at a Builder’s Workbench for 50 gratitude'],
    troubadourTogs: ['衣装', 'Clothing', '防御力 +10', 'Defence +10', '在建造者工作台花费 50 点创造师之心解锁配方', 'Unlock the recipe at a Builder’s Workbench for 50 gratitude'],
    bathTowel: ['衣装', 'Clothing', '防御力 +2', 'Defence +2', '在蒙佐拉岛农场建好浴室后解锁配方', 'Recipe unlocked after building a bathhouse on Furrowfield'],
    midenhallGarb: ['衣装', 'Clothing', '防御力 +15', 'Defence +15', '收集 14 枚小徽章解锁配方', 'Recipe unlocked at 14 mini medals'],
    cannockCloak: ['衣装', 'Clothing', '防御力 +15', 'Defence +15', '收集 38 枚小徽章解锁配方', 'Recipe unlocked at 38 mini medals'],
    moonbrookeFrock: ['衣装', 'Clothing', '防御力 +15', 'Defence +15', '收集 70 枚小徽章解锁配方', 'Recipe unlocked at 70 mini medals'],
    chicSwimsuit: ['衣装', 'Clothing', '防御力 +2', 'Defence +2', '水族馆追加内容', 'Aquarium DLC'],
    flashyFormalwear: ['衣装', 'Clothing', '防御力 +10', 'Defence +10', '现代风追加内容', 'Modernist DLC'],
    cloakOfEvasion: ['衣装', 'Clothing', '防御力 +40；提高移动速度', 'Defence +40; increases movement speed', '隆隆岛击败强敌史莱姆王', 'Defeat the super-strong king slime on Sunny Sands'],
    furCoat: ['衣装', 'Clothing', '防御力 +54', 'Defence +54', '潺潺岛击败强敌银猿', 'Defeat the super-strong silvapithecus on Laguna Perfuma'],
    flowingDress: ['衣装', 'Clothing', '防御力 +40；减轻火焰与冰冻伤害', 'Defence +40; reduces fire and ice damage', '奥卡姆尔岛熔岩区取得配方', 'Find the recipe in Khrumbul-Dun’s lava area'],
    trainingTogs: ['防具', 'Armour', '防御力 +16；提高移动速度', 'Defence +16; increases movement speed', '建造者等级 8 解锁', 'Unlocked at Builder level 8'],
    wayfarersClothes: ['防具', 'Armour', '防御力 +5；提高移动速度', 'Defence +5; increases movement speed', '无需额外解锁条件', 'No additional unlock requirement'],
    ironArmour: ['防具', 'Armour', '防御力 +39', 'Defence +39', '建造者等级 18 解锁', 'Unlocked at Builder level 18'],
    dragonMail: ['防具', 'Armour', '防御力 +42；减轻火焰与冰冻伤害', 'Defence +42; reduces fire and ice damage', '奥卡姆尔岛城镇东部击败强敌恐龙', 'Defeat the super-strong tyrantosaurus east of Khrumbul-Dun town'],
    fullPlateArmour: ['防具', 'Armour', '防御力 +42', 'Defence +42', '建造者等级 23 解锁', 'Unlocked at Builder level 23'],
    magicArmour: ['防具', 'Armour', '防御力 +48；减轻火焰与冰冻伤害', 'Defence +48; reduces fire and ice damage', '建造者等级 28 解锁', 'Unlocked at Builder level 28'],
    spikedArmour: ['防具', 'Armour', '防御力 +75；反弹 50% 所受伤害', 'Defence +75; reflects 50% of damage taken', '建造者等级 36 解锁', 'Unlocked at Builder level 36'],
    tectonicPlate: ['防具', 'Armour', '防御力 +56', 'Defence +56', '穆恩布尔克附近击败强敌蓝龙', 'Defeat the super-strong blue dragon near Moonaham'],
    auroralArmour: ['防具', 'Armour', '防御力 +61；减轻火焰与冰冻伤害；免疫地形伤害', 'Defence +61; reduces fire and ice damage; prevents terrain damage', '破坏天体第三波怪物袭击后取得成品，并学会配方', 'Obtain it after the third monster attack in Malhalla and learn its recipe'],
    wailersMail: ['防具', 'Armour', '防御力 +87；诅咒', 'Defence +87; cursed', '邪邪岛击败强敌石像守卫', 'Defeat the super-strong stone guardian on Unholy Holm'],
    liquidMetalArmour: ['防具', 'Armour', '防御力 +75', 'Defence +75', '收集 82 枚小徽章解锁配方', 'Unlock the recipe at 82 mini medals'],
    ironShield: ['盾牌', 'Shield', '防御力 +12', 'Defence +12', '建造者等级 19 解锁', 'Unlocked at Builder level 19'],
    potLid: ['盾牌', 'Shield', '防御力 +5', 'Defence +5', '建造者等级 9 解锁', 'Unlocked at Builder level 9'],
    leatherShield: ['盾牌', 'Shield', '防御力 +8', 'Defence +8', '湿湿岛击败强敌兽人解锁', 'Defeat the super-strong orc on Soggy Skerry'],
    steelShield: ['盾牌', 'Shield', '防御力 +22', 'Defence +22', '建造者等级 24 解锁', 'Unlocked at Builder level 24'],
    powerShield: ['盾牌', 'Shield', '防御力 +14', 'Defence +14', '奥卡姆尔岛城镇东部击败强敌巨魔', 'Defeat the super-strong troll east of Khrumbul-Dun town'],
    tempestShield: ['盾牌', 'Shield', '防御力 +18', 'Defence +18', '亮亮岛击败强敌云怪', 'Defeat the super-strong cumaulus at Iridescent Island'],
    magicShield: ['盾牌', 'Shield', '防御力 +24；减轻火焰与冰冻伤害', 'Defence +24; reduces fire and ice damage', '建造者等级 29 解锁', 'Unlocked at Builder level 29'],
    heroShield: ['盾牌', 'Shield', '防御力 +32', 'Defence +32', '破坏天体击退怪物袭击后取得成品，并学会配方', 'Obtain it after repelling a monster attack in Malhalla and learn its recipe'],
    liquidMetalShield: ['盾牌', 'Shield', '防御力 +40', 'Defence +40', '收集 65 枚小徽章解锁配方', 'Recipe unlocked at 65 mini medals'],
    ogreShield: ['盾牌', 'Shield', '防御力 +38', 'Defence +38', '建造者等级 40 解锁', 'Unlocked at Builder level 40'],
    silverShield: ['盾牌', 'Shield', '防御力 +36', 'Defence +36', '涛涛岛击败强敌金巨像', 'Defeat the super-sized gold golem on Coral Cay'],
    thanatosShield: ['盾牌', 'Shield', '防御力 +42；诅咒', 'Defence +42; cursed', '涛涛岛击败强敌人鱼王', 'Defeat the super-sized merking on Coral Cay'],
  };
  const processedEquipmentMaterials = new Set(['copperIngot', 'ironIngot', 'silverIngot', 'goldIngot', 'steelIngot']);
  const builderWorkbenchEquipment = new Set(['cypressStick', 'oakenClub', 'warBanner']);
  const sewingStationEquipment = new Set(['buildersWorkwear', 'plainClothes', 'raggedRags', 'wayfarersClothes']);
  const wizardWorkbenchEquipment = new Set(['fireBlade', 'auroraBlade', 'magicArmour', 'magicShield']);
  const anvilClothing = new Set(['cloakOfEvasion', 'furCoat', 'flowingDress']);
  const equipmentStation = (id, type) => {
    if (wizardWorkbenchEquipment.has(id)) return en ? 'Wizard’s Workbench' : '魔法工作台';
    if (sewingStationEquipment.has(id)) return en ? 'Sewing Station' : '缝纫台';
    if (builderWorkbenchEquipment.has(id) || (type === '衣装' && !anvilClothing.has(id)) || id === 'bathTowel') return en ? 'Builder’s Workbench' : '建造者工作台';
    return en ? 'Anvil' : '铁砧';
  };
  const equipmentSection = (title, rows, anchor) => '<h2 id="' + anchor + '">' + title + '</h2>' + rows.map(([id, output, ingredients]) => {
    const facts = equipmentFacts[id];
    const [stat, ...effect] = facts[en ? 3 : 2].split(/[；;]/);
    return '<section class="dqb2-equipment-entry" id="' + id + '"><header class="dqb2-equipment-head"><h3>' + escape(itemName(id)) + '</h3><strong class="dqb2-equipment-stat">' + escape(stat.trim()) + '</strong></header><div class="dqb2-equipment-card">' +
      (effect.length ? '<p class="dqb2-equipment-effect">' + escape(effect.join('；').trim()) + '</p>' : '') +
      '<dl class="dqb2-equipment-facts"><div><dt>' + (en ? 'Type' : '类型') + '</dt><dd>' + escape(facts[en ? 1 : 0]) + '</dd></div>' +
      '<div><dt>' + (ingredients.length ? (en ? 'Recipe unlock' : '配方来源') : (en ? 'How to obtain' : '获取方式')) + '</dt><dd>' + escape(facts[en ? 5 : 4]) + '</dd></div>' +
      (ingredients.length ? '<div><dt>' + (en ? 'Craft at' : '制作台') + '</dt><dd>' + escape(equipmentStation(id, facts[0])) + '</dd></div>' : '') + '</dl>' +
      (ingredients.length ? '<div class="classic-table-wrap dqb2-equipment-recipe"><table class="classic-table"><thead><tr><th>' + (en ? 'Material' : '素材') + '</th><th>' + (en ? 'Quantity' : '数量') + '</th><th>' + (en ? 'Type' : '备注') + '</th></tr></thead><tbody>' +
      ingredients.map(([count, item]) => '<tr><td>' + link(equipmentFacts[item] ? 'recipes/equipment' : 'materials', itemName(item), item) + '</td><td>× ' + count + '</td><td>' + (equipmentFacts[item] ? (en ? 'Crafted equipment' : '成品装备') : processedEquipmentMaterials.has(item) ? (en ? 'Processed material' : '加工素材') : (en ? 'Raw material' : '原始素材')) + '</td></tr>').join('') + '</tbody></table></div>' : '') + '</div></section>';
  }).join('');
  const roomGroups = {
    'basic-bedroom': ['bedrooms', '卧室', 'Bedrooms'],
    'simple-kitchen': ['kitchens', '厨房与餐厅', 'Kitchens and dining'],
    toilet: ['bathrooms', '厕所与浴室', 'Toilets and bathrooms'],
    'private-bedroom': ['private-rooms', '私人卧室', 'Private rooms'],
    barn: ['workshops', '工房与仓储', 'Workshops and storage'],
    'basic-bar': ['bars', '酒吧', 'Bars'],
    'item-shop': ['shops', '商店', 'Shops'],
    'reception-room': ['public-rooms', '公共设施', 'Public rooms'],
    'marsh-room': ['nature-rooms', '菌类、动物与庭园', 'Fungi, animals and gardens'],
    chapel: ['civic-rooms', '公共活动', 'Civic rooms'],
  };
  const lookupPages = {
    recipes: '<ul>' + pages.filter(([id]) => recipeChildren.includes(id)).map(([id, zh, english]) =>
      '<li>' + link(id, en ? english : zh) + '</li>').join('') + '</ul>' +
      renderRecipes(utilityRecipes) +
      '<p>' + furniture.map(([id]) => '<span id="' + id + '">' + link('recipes/furniture', itemName(id), id) + '</span>').join(' · ') + '</p>',
    'recipes/equipment': '<nav class="dqb2-equipment-jump" aria-label="' + (en ? 'Equipment sections' : '武器与装备快捷导航') + '"><a href="#weapons">' + (en ? 'Player weapons' : '主角武器') + '</a><a href="#malroth-weapons">' + (en ? 'Malroth weapons' : '席德武器') + '</a><a href="#armour">' + (en ? 'Armour' : '铠甲') + '</a><a href="#clothing">' + (en ? 'Clothing' : '服装') + '</a><a href="#shields">' + (en ? 'Shields' : '盾牌') + '</a></nav>' +
      equipmentSection(en ? 'Player weapons' : '主角武器', equipment.filter(([id]) => equipmentFacts[id][0] === '武器'), 'weapons') +
      equipmentSection(en ? 'Malroth weapons' : '席德武器', equipment.filter(([id]) => ['席德武器', '席德的武器'].includes(equipmentFacts[id][0])), 'malroth-weapons') +
      equipmentSection(en ? 'Armour' : '铠甲', equipment.filter(([id]) => equipmentFacts[id][0] === '防具'), 'armour') +
      equipmentSection(en ? 'Clothing' : '服装', equipment.filter(([id]) => equipmentFacts[id][0] === '衣装'), 'clothing') +
      equipmentSection(en ? 'Shields' : '盾牌', equipment.filter(([id]) => equipmentFacts[id][0] === '盾牌'), 'shields'),
    'recipes/furniture': renderRecipes(furniture),
    'recipes/cooking': illustratedCooking.map(([group, rows]) => '<section><h2>' + escape(group) + '</h2><div class="classic-table-wrap"><table class="classic-table"><thead><tr><th>' + (en ? 'Dish' : '料理') + '</th><th>' + (en ? 'Ingredients' : '素材') + '</th></tr></thead><tbody>' + rows.map(([dish, ingredients]) => '<tr><td>' + escape(dish) + '</td><td>' + escape(ingredients) + '</td></tr>').join('') + '</tbody></table></div></section>').join('') + '<h2>' + (en ? 'Selected recipes with material links' : '可点击素材的配方') + '</h2>' + renderRecipes(cooking),
    rooms: paragraph(en ? 'Make a walled room of 4–150 floor squares with a door; standard walls must be two blocks high. The tables below show one workable furnishing combination for each room.' : '先围出 4～150 格的空间，标准房间的墙至少两格高，并装上门。下表列出每种房间的一套可行家具组合；另有替代方案时会在说明中写出。') +
      '<nav class="dqb2-equipment-jump" aria-label="' + (en ? 'Room categories' : '房间分类') + '">' + Object.values(roomGroups).map(([anchor, zh, english]) => '<a href="#' + anchor + '">' + (en ? english : zh) + '</a>').join('') + '</nav>' +
      rooms.map(([id, zh, english, items, zhNote, enNote]) =>
        (roomGroups[id] ? '<h2 id="' + roomGroups[id][0] + '">' + escape(roomGroups[id][en ? 2 : 1]) + '</h2>' : '') +
        '<section class="dqb2-equipment-entry dqb2-room-entry" id="' + escape(id) + '"><header class="dqb2-equipment-head"><h3>' + escape(en ? english : zh) + '</h3></header>' +
        '<div class="dqb2-equipment-card"><p class="dqb2-room-note">' + escape(en ? enNote : zhNote) + '</p>' +
        '<div class="classic-table-wrap dqb2-equipment-recipe"><table class="classic-table"><thead><tr><th>' + (en ? 'Required furnishing' : '所需家具') + '</th><th>' + (en ? 'Quantity' : '数量') + '</th></tr></thead><tbody>' +
        items.map(([count, page, item]) => '<tr><td>' +
          (page ? link('recipes/furniture', itemName(item), item) : escape(item[languageIndex])) + '</td><td>× ' + count + '</td></tr>').join('') +
        '</tbody></table></div></div></section>').join(''),
    materials: materials.map(([id, zhNote, enNote]) => {
      const uses = recipeGroups.flatMap(([page, rows]) => rows.filter(([, , ingredients]) =>
        ingredients.some(([, item]) => item === id)).map(([recipe]) => link(page, itemName(recipe), recipe)));
      const ore = Object.keys(metals).find(key => metals[key] === id);
      if (metals[id]) uses.push(link('materials', itemName(metals[id]), metals[id]));
      if (id === 'coal') uses.push(...Object.values(metals).map(ingot => link('materials', itemName(ingot), ingot)));
      if (ore) uses.push(link('materials', itemName(ore), ore), link('materials', itemName('coal'), 'coal'),
        link('recipes/furniture', itemName('forge'), 'forge'));
      return entry(id, itemName(id), paragraph(en ? enNote : zhNote) + (uses.length ? '<p>' + uses.join(' · ') + '</p>' : ''));
    }).join(''),
  };
  const intro = en
    ? 'Explore story islands, build settlements and bring new recipes back to the Isle of Awakening.'
    : '跟着剧情探索各座岛屿，学会耕种、采矿与城堡防卫，再把配方和居民带回空荡岛。';
  const swordWarning = '<section class="classic-notice" id="thunderbolt-blade"><h2>' +
    (en ? 'Pick up the Thunderbolt Blade before leaving Malhalla' : '易漏收集｜离开破坏天体前拿闪电剑') + '</h2><p>' +
    (en ? 'Board the wrecked slave ship, find Lulu’s former cell, and break the pot inside to obtain the Thunderbolt Blade (+96 attack). The annotated map below marks the ship. You cannot normally revisit Malhalla after the story. If you miss it, Hargonauts on Defiled Isle or Unholy Holm can rarely drop it after the story.'
      : '上破损的奴隶船，找到露露原先被关押的牢房，打破里面的壶即可拿到闪电剑（攻击力 +96）。下方地图标出了沉船位置。离开破坏天体后无法常规回访。如果漏拿，通关后仍可在素材岛 Defiled Isle 或 Unholy Holm 刷哈刚教团士兵（Hargonaut），有低概率掉落。') +
    '</p></section>';
  const mapFigures = id => (regionMaps[id] || []).map(([file, zh, english, width, height]) => {
    const src = '/assets/dragon-quest-builders-2/maps/' + file + '.jpg';
    const label = escape(en ? english : zh);
    return '<figure><a href="' + src + '" target="_blank" rel="noopener noreferrer"><img src="' + src +
      '" width="' + width + '" height="' + height + '" alt="' + label + '" loading="lazy" style="max-width:100%;height:auto"></a>' +
      '<figcaption>' + label + '</figcaption></figure>';
  }).join('');
  for (const [key, zh, english] of pages) {
    const title = key ? (en ? english : zh) : name;
    const route = base + (key ? key + '/' : '');
    const parent = key.startsWith('walkthrough/') ? 'walkthrough' : recipeChildren.includes(key) ? 'recipes' : '';
    const crumbs = [
      { label: 'GAME NOTE', href: prefix + '/' },
      { label: en ? 'Guides' : '攻略', href: prefix + '/games/' },
      { label: name, href: prefix + base, current: !key },
    ];
    if (parent) {
      const labels = pages.find(([id]) => id === parent);
      crumbs.push({ label: labels[en ? 2 : 1], href: prefix + base + parent + '/' });
    }
    if (key) crumbs.push({ label: title, href: prefix + route, current: true });
    const navLink = (id, cn, eng) =>
      '<a href="' + prefix + base + (id ? id + '/' : '') + '"' + (key === id ? ' aria-current="page"' : '') + '>' + (en ? eng : cn) + '</a>';
    const nav = pages.filter(([id]) => !id.startsWith('walkthrough/') && !recipeChildren.includes(id)).map(([id, cn, eng]) =>
      id === 'walkthrough'
        ? '<section class="classic-nav-group"><div class="classic-nav-group-heading"><h2><a href="' + prefix + base + id + '/">' + (en ? eng : cn) + '</a></h2><button class="classic-group-toggle" type="button" aria-expanded="true" aria-controls="dqb2-menu-walkthrough">−</button></div><div class="classic-nav-group-items" id="dqb2-menu-walkthrough">' +
          regions.map(([regionId, label, labelEn]) => navLink('walkthrough/' + regionId, label, labelEn)).join('') + '</div></section>'
        : id === 'recipes' ? '<section class="classic-nav-group"><div class="classic-nav-group-heading"><h2><a href="' + prefix + base + id + '/">' + (en ? eng : cn) + '</a></h2><button class="classic-group-toggle" type="button" aria-expanded="true" aria-controls="dqb2-menu-recipes">−</button></div><div class="classic-nav-group-items" id="dqb2-menu-recipes">' +
          pages.filter(([child]) => recipeChildren.includes(child)).map(args => navLink(...args)).join('') + '</div></section>'
        : navLink(id, cn, eng)).join('');
    const region = regions.find(([id]) => key === 'walkthrough/' + id);
    const regionGuide = region && regionGuides[region[0]];
    const renderSections = sections => sections.map(([heading, headingEn, text, textEn, mapId]) =>
      '<section><h2>' + escape(en ? headingEn : heading) + '</h2><p>' + escape(en ? textEn : text) + '</p>' +
      (mapId ? mapFigures(mapId) : '') + '</section>').join('');
    const mapList = '<ul>' + regions.map(([id, label, labelEn]) =>
      '<li>' + link('walkthrough/' + id, en ? labelEn : label) + '</li>').join('') + '</ul>';
    const completionBody = '<p>' + (en ? 'For 100% room completion, check the separate correction post as well as the original room list. The Japanese DLC rooms are outside that original checklist.' : '冲 100% 房间完成度时，房间总表要连同单独发布的勘误一起核对；和风 DLC 新增房间不计入原有房间清单。') + '</p>' +
      '<p>' + (en ? 'If a flower already growing on the island does not count for the flower quest, break it and place it again. Cherry blossom petals can be obtained by breaking cherry trees on Explorer’s Shores.' : '种花任务中，岛上原有的花如果没有被计入，可先敲下再重新放置。樱花花瓣可在素材岛敲樱花树取得。') + '</p>' +
      '<p>' + (en ? 'For the Dragonlord’s Room, the Dragonlord’s Throne comes from a Builders 1 completion bonus and the banner drops from a monster on an Explorer’s Shore.' : '“龙王之间”的龙王宝座来自一代通关继承，龙王军旗帜由素材岛的白银恶魔掉落。') + '</p>';
    const body = lookupPages[key] ? (['recipes/equipment', 'rooms'].includes(key) ? '' : lookupLinks) + lookupPages[key]
      : key === 'completion' ? completionBody
      : key === 'walkthrough' ? '<p>' + intro + '</p>' + mapList
      : region ? (region[0] === 'isle-of-awakening' ?
        '<p>' + (en ? 'No verified Isle of Awakening map is available in the current collection.' : '目前收录的地图中没有可核对的空荡岛地图。') + '</p>' :
        '<p>' + escape(region[en ? 4 : 3]) + '</p>' +
        (region[0] === 'malhalla' ? swordWarning : '') + mapFigures(region[0]) +
        (regionGuide ? renderSections(regionGuide.sections) : '')) +
        (region?.[0] === 'khrumbul-dun' ? '<p>' + [
          link('rooms', en ? 'Smithy requirements' : '铁匠工房要求', 'smithy'),
          link('materials', en ? 'Smelt iron ingots' : '铁锭冶炼', 'ironIngot'),
          link('recipes/equipment', en ? 'Iron equipment' : '铁制装备配方', 'ironBroadsword'),
        ].join(' · ') + '</p>' : '') +
        '<p>' + link('walkthrough', en ? 'All islands' : '返回主线目录') + '</p>'
      : key
      ? lookupLinks + renderSections(building)
      : '<img src="' + game.cover + '" width="460" height="215" alt="" style="max-width:100%;height:auto"><p>' + intro +
        '</p><ul><li>' + link('walkthrough', en ? 'Follow the story islands in order' : '按岛屿顺序查主线流程') +
        '</li></ul>' + lookupLinks + '<p><a href="' + game.store + '">' + (en ? 'Steam store' : 'Steam 商店') + '</a> · <a href="' + prefix + '/catalog/' + slug + '/">' + (en ? 'Game profile' : '游戏图鉴') + '</a></p><footer class="classic-footer"><p>' + (en ? 'Acknowledgment: some maps and recipe checklists were compiled with reference to 肝帝七叶’s DQB2 guides.' : '资料致谢：部分地图、配方与收集清单参考肝帝七叶的 DQB2 攻略。') + '</p></footer>';
    const html = `<!doctype html>
<html lang="${en ? 'en' : 'zh-CN'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(key ? title + " | " + name : name)} | GAME NOTE</title><meta name="description" content="${escape(intro)}">
<link rel="canonical" href="https://gamenote.cc${prefix + route}">
<link rel="alternate" hreflang="zh-CN" href="https://gamenote.cc${route}">
<link rel="alternate" hreflang="en" href="https://gamenote.cc/en${route}">
<link rel="stylesheet" href="/assets/classic.css"><link rel="stylesheet" href="/assets/classic-menu.css"><link rel="stylesheet" href="/assets/classic-language.css"><link rel="stylesheet" href="/assets/dqb2-guide.css"><script src="/assets/classic.js" defer></script>
<script type="application/ld+json" data-breadcrumb-schema>${schema(crumbs)}</script></head>
<body class="khazan-classic dqb2-guide" data-theme="classic"><a class="classic-skip" href="#main">${en ? 'Skip to content' : '跳到正文'}</a>
<div class="classic-shell"><aside class="classic-sidebar" data-pagefind-ignore="all"><a class="classic-brand" href="${prefix}/">GAME NOTE CLASSIC</a>
<details open><summary>${en ? 'Guide directory' : '攻略目录'}</summary><nav class="classic-nav" aria-label="${en ? 'Guide directory' : '攻略目录'}">${nav}</nav></details></aside>
<main id="main" class="classic-main">${breadcrumb(crumbs, 'classic')}${classicLanguage(route, en)}
<h1>${escape(title)}</h1><article data-pagefind-body>${body}</article></main></div></body></html>
`;
    const directory = path.join(__dirname, '..', prefix, route);
    fs.mkdirSync(directory, { recursive: true });
    writeFile(path.join(directory, 'index.html'), html);
  }
}
