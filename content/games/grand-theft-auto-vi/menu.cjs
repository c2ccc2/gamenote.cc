const content = require('./sections.cjs').flatMap(group => group[2]);
const {missions} = require('./guide.cjs');
const beginner = content.find(page => page[0] === 'beginner')[3];
const practice = id => {
  const row = missions.find(mission => mission[0] === id);
  return [...row, id];
};
const extra = [
  ['combat-wanted','战斗与通缉','Combat & wanted levels',[beginner[0],beginner[3],practice('gear-up'),practice('attention')]],
  ['driving','驾驶与交通','Driving & transport',[beginner[2],practice('scratch'),practice('gone-fishing')]],
  ['money','金钱与资源','Money & resources',[beginner[1],practice('bank'),practice('lab')]],
];
const available = new Map([...content,...extra,...require('./chapters.cjs'),...require('./priority.cjs'),require('./completion.cjs').page,require('./meditations.cjs').page,...require('./underwater.cjs').pages,...require('./waink.cjs'),...require('./waink-extras.cjs'),require('./randy.cjs'),require('./moses.cjs'),...require('./chapter-collectibles.cjs'),require('./fishing.cjs'),require('./fish.cjs'),require('./book-swaps.cjs')].map(page => [page[0],page]));
// Ordered bilingual routes shared by the planned menu and the published menu.
const layout = [
  ['主线流程','Story',[
    ['story','主线总览','Story overview'],
    ['missions','第一章','Chapter 1'],
    ['chapter-2','第二章','Chapter 2'],
    ['chapter-3','第三章','Chapter 3'],
    ['chapter-4','第四章','Chapter 4'],
    ['chapter-5','第五章','Chapter 5'],
    ['endings','结局与分支','Endings and branches'],
  ]],
  ['地图','Maps',[
    ['regions','区域与地标','Areas and landmarks'],
    ['world-map','总地图','World map'],
    ['interactive-map','交互地图 ↗','Interactive map ↗'],
  ]],
  ['介绍','Basics',[
    ['beginner','新手指南','Beginner guide'],
    ['combat-wanted','战斗与通缉','Combat & wanted levels'],
    ['driving','驾驶与交通','Driving & transport'],
    ['money','金钱与资源','Money & resources'],
  ]],
  ['资料图鉴','Database',[
    ['weapons','武器与工具','Weapons and tools'],
    ['vehicles','载具图鉴','Vehicle locations'],
    ['items','物品与装备','Items & equipment'],
  ]],
  ['支线与收集','Side content & collectibles',[
    ['side-missions','支线任务','Side missions'],
    ['moses-dropoffs','摩西车辆交付','Moses vehicle drop-offs'],
    ['randy','兰迪愿望清单','Randy’s Wish List'],
    ['events','随机事件与活动','Events & activities'],
    ['books','书刊与漫画','Magazines, books and comics'],
    ['book-swaps','街边换书','Book swaps'],
    ['cards','章节收藏卡','Chapter collectible cards'],
    ['collectibles','地标扫描','Landmark scans'],
    ['waink-curiosities','奇观扫描','Curiosity scans'],
    ['waink-sculptures','雕塑扫描','Sculpture scans'],
    ['waink-billboards','Peewees 广告牌','Peewees billboards'],
    ['waink-tags','No Flusher 涂鸦','No Flusher tags'],
    ['murals','1010 壁画与跑车','1010 murals and car'],
    ['meditations','冥想位置','Meditation locations'],
    ['underwater','水下探索','Underwater discoveries'],
    ['kenton','Kenton 寻宝','Kenton treasure sets'],
    ['fishing','钓鱼位置与鱼饵','Fishing spots and bait'],
    ['fish','鱼类图鉴','Fish guide'],
    ['hunting','捕猎位置','Hunting locations'],
    ['hunting-decks','Bret 狩猎委托','Bret hunting decks'],
    ['completion','成就与完成度','Achievements & completion'],
  ]],
];
const groups = layout.map(([zh,en,pages])=>[zh,en,pages.filter(([id])=>available.has(id)).map(([id,a,b])=>[id,a,b,available.get(id)[3]])]).filter(group=>group[2].length);
module.exports = {layout,groups};
