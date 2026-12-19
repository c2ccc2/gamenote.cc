const fs = require('node:fs');
const vm = require('node:vm');
const {groups,regions,related,wikiBase,regionSources,nodes,stock} = require('./tunic-offerings.cjs');
const context = {window:{}};
vm.runInNewContext(fs.readFileSync('assets/tunic-map/data.js','utf8'), context);
const maps = context.window.TUNIC_MAPS.maps;
const markerZh = require('../../content/games/tunic/map-markers.zh.json');
const supplemental=require('./tunic-supplemental-maps.cjs');
maps.push(...supplemental.maps);
Object.assign(markerZh,supplemental.translations);
const names = {
  overworld:'主世界', 'eastern-vault':'东部金库', 'beneath-the-well':'井下',
  'ruined-atoll':'废墟环礁', 'the-cathedral':'大教堂',
  'the-dark-tomb-beneath-the-earth':'黑暗墓穴与地下区域','the-frogs-domain':'青蛙领域',
  'the-quarry':'采石场','the-swamp':'沼泽','west-garden':'西部花园',
  'east-forest':'东部森林','rooted-ziggurat':'隐秘地底','far-shore':'遥远彼岸'
};
const categories = {
  'Ability Card':'能力卡','Ash':'灰烬','Effigy':'存钱罐','Fang':'牙齿','Flower':'花朵',
  'Fox Doll':'狐狸小像','Fox Shrine':'狐狸雕像','Golden Chest':'金色宝箱','Golden Coin':'金色硬币',
  'Golden Obelisk Piece':'金色方尖碑部件','Guard Captain':'守卫队长',"Hero's Grave":'英雄之墓','Hero’s Grave':'英雄之墓',
  'Hidden Door':'隐藏门','Interactable':'可互动机关','Key':'钥匙','Magic Potion':'药水','Manual Page':'说明书',
  'Point of Interest':'地标','Potion Shard':'药水碎片','Puzzle':'谜题','Secret Fairy':'妖精',
  'Secret Treasure':'秘密宝藏','Shop':'商店','Special Note':'特别提示','Special Weapons':'特殊武器',
  'Teleporter':'传送台','Telescope':'望远镜','The Heir':'继承者','Transition':'区域出入口','Well':'井',
  'Leaves':'羽毛','Siege Engine':'攻城引擎','Blue Mushroom':'蘑菇','The Librarian':'图书管理员',
  'Boss of the Scavengers':'清道夫首领','Golden Skull':'金色骷髅','Garden Knight':'花园骑士'
};
const mapPages = maps.map(map=>['map-'+map.id,names[map.id]+'地图',map.name+' map',[]]);
const {additions,bossMarkers}=require('./tunic-boss-completion.cjs');
for(const page of groups.find(group=>group[0]==='首领')[2]) {
  page[3][0][4]=bossMarkers[page[0]];
  page[3].splice(-1,0,...additions[page[0]]);
  if(page[0]==='cathedral-arena') {
    const knight=page[3].find(row=>row[0]==='花园骑士');
    knight[2]='两名骑士先后出现。建议趁资源充足时完成，利用魔法球或冻结创造机会，逐个处理。';
    knight[3]='The two knights appear in succession. Tackle them while supplies are plentiful and use the orb or freezing to create openings.';
  }
}
const walkthrough = groups[0][2];
const mainWalkthrough = require('./tunic-main-walkthrough.cjs');
const checkpoints = require('./tunic-main-checkpoints.cjs');
const chapterMaps = require('./tunic-chapter-maps.cjs');
for (const page of walkthrough) if (mainWalkthrough[page[0]]) page[3] = mainWalkthrough[page[0]];
const worldMap = walkthrough.find(page=>page[0]==='world-map');
const navigation = walkthrough.find(page=>page[0]==='regional-maps');
groups[0][2] = walkthrough.filter(page=>!['world-map','area-index','regional-maps'].includes(page[0]));
const gallery = ['map-gallery','地图说明','Map guide',[
 ...navigation[3],
 ...worldMap[3],
 ['东部森林路线','East Forest route','从主世界东侧进入东部森林，沿东钟塔、两座守卫房和英雄之墓路线探索，再从下层森林回访隐藏宝藏。社区有玩家绘制的独立参考地图，可从下方区域资料入口查阅。','Enter East Forest from the eastern Overworld. Explore the bell tower, two guardhouses and the path to the Hero’s Grave, then revisit the Lower Forest for hidden treasure. A fan-drawn reference map is available through the area reference below.'],
 ['大图书馆路线','Great Library route','点亮环礁四座方尖碑后，在中央雕像前祈祷进入图书馆。沿内部楼梯探索展示柜、传送平台和英雄之墓，最终登上顶部挑战图书管理员。环礁底图可用于定位入口，馆内路线以文字流程为准。','Activate the four Atoll obelisks and pray at the central statue to reach the Library. Follow the stairs to the display cases, warp pad and Hero’s Grave, then ascend to the Librarian. The Atoll map locates the entrance; consult the walkthrough for the interior.'],
 ['隐秘地底路线','Rooted Ziggurat route','从采石场沿矿道下降，穿过供电大门，搭乘电梯进入隐秘地底。沿高架步道和连接桥逐层深入，最后抵达清道夫首领及蓝色钥匙所在区域。社区区域资料包含玩家绘制的独立参考地图。','Descend through the Quarry mines, pass the powered door and take the lift into the Ziggurat. Follow elevated walkways and connecting bridges down to the Boss Scavenger and blue key. The community area reference includes a fan-drawn map.'],
 ['遥远彼岸路线','Far Shore route','在已开放的金色传送台前祈祷进入枢纽，可前往主世界、东部森林、金库、环礁、西部花园、图书馆、采石场及隐秘地底等区域。取得三枚钥匙并归还后，利用中央传送点推进最终战；隐藏宝藏需要月桂冠，从枢纽向西南跨越至隐藏平台。下方社区资料包含枢纽示意图。','Pray at an accessible golden warp pad to reach the hub and travel to areas such as the Overworld, East Forest, Vault, Atoll, West Garden, Library, Quarry and Ziggurat. After returning all three keys, use the central warp to pursue the final confrontation. With Laurels, dash southwest from the hub toward a concealed platform for the secret treasure. The community reference below includes a hub map.'],
 ['区域地图','Area maps','已收录10张高清底图和3张补充参考图，共'+maps.reduce((sum,map)=>sum+map.markers.length,0)+'个标记。补充参考图的点位为图面地标，选择区域查看地图及对应标记。','Ten high-resolution maps and three reference maps contain '+maps.reduce((sum,map)=>sum+map.markers.length,0)+' markers. Reference map markers identify illustrated landmarks. Select an area to view its map and markers.']
]];
groups.splice(1,0,['地图','Maps',[gallery,...mapPages,['interactive-map','交互地图','Interactive map',[]]]]);
const introIndex = groups.findIndex(group=>group[0]==='介绍');
const [intro] = groups.splice(introIndex,1);
const enemyIndex = intro[2].findIndex(page=>page[0]==='enemies');
const [enemies] = intro[2].splice(enemyIndex,1);
groups.unshift(intro);
const {mechanics,magic,accessibility}=require('./tunic-mechanics.cjs');
for(const page of intro[2]) if(mechanics[page[0]]) page[3].push(...mechanics[page[0]]);
intro[2].splice(2,0,['magic-techniques','魔法组合与实战','Magic combinations and combat',magic],['accessibility','难度与辅助功能','Difficulty and accessibility',accessibility]);
related.beginner=['equipment','upgrades','ability-cards','potions'];
related.manual=['manual-pages','map-gallery','secrets'];
related['magic-techniques']=['equipment','consumables','ability-cards','treasures'];
related.accessibility=['beginner','stuck','secrets'];
groups.find(group=>group[0]==='收集与解谜')[2].push(enemies);
const manualLocations = new Map();
for (const map of maps) {
  const manualCategory = map.categories.find(category=>category.name==='Manual Page');
  if (!manualCategory) continue;
  for (const marker of map.markers.filter(item=>item.categoryId===manualCategory.id)) {
    const number = marker.title.match(/Manual Page (\d+)-\d+/);
    const page = number ? Number(number[1]) : marker.id === 'nPqakoUZpL' ? 14 : null;
    if (page === null || manualLocations.has(page)) throw Error('Unmatched manual marker: '+marker.id);
    manualLocations.set(page,{map:map.id,id:marker.id,x:marker.x,y:marker.y});
  }
}
if (manualLocations.size !== 28) throw Error('Missing manual sheet locations');
const guideMaps={
 'east-forest':['overworld'],'west-garden':['beneath-the-well','the-dark-tomb-beneath-the-earth','west-garden'],
 'eastern-vault':['eastern-vault','the-dark-tomb-beneath-the-earth'],
 'ruined-atoll':['ruined-atoll','the-frogs-domain'],'quarry':['the-quarry'],
 'cathedral':['the-swamp','the-cathedral'],'ending':['overworld']
};
for(const [guide,ids] of Object.entries(guideMaps)) related[guide]=[...(related[guide]||[]),...ids.map(id=>'map-'+id)];
delete related['regional-maps'];
delete related['world-map'];
delete related['area-index'];
related['map-gallery']=['interactive-map'];
for(const map of maps)related['map-'+map.id]=['map-gallery','interactive-map'];
for (const [key,ids] of Object.entries(related)) {
  related[key] = [...new Set(ids.map(id=>['area-index','world-map','regional-maps'].includes(id)?'map-gallery':id))].filter(id=>id!==key);
}
const walkthroughMarkers = new Map(maps.flatMap(map=>map.markers.map(marker=>[marker.id,{map:map.id,marker}])));
for(const chapter of Object.values(mainWalkthrough)) for(const step of chapter) for(const id of step[4]) if(!walkthroughMarkers.has(id)) throw Error('Unknown walkthrough marker: '+id);
for(const figures of Object.values(chapterMaps)) for(const [mapId,ids] of figures){
  for(const id of ids) if(walkthroughMarkers.get(id)?.map!==mapId) throw Error('Incorrect chapter map marker: '+id);
}
const equipmentPages = groups.find(group=>group[0]==='装备与道具')[2];
require('./tunic-equipment-completion.cjs')(equipmentPages,related);
for(const page of equipmentPages) for(const entry of page[3]) for(const id of entry[4]||[]) if(!walkthroughMarkers.has(id)) throw Error('Unknown equipment marker: '+id);
const collectiblePages = groups.find(group=>group[0]==='收集与解谜')[2];
require('./tunic-collectible-completion.cjs')(collectiblePages,related,maps);
for(const page of collectiblePages) for(const entry of page[3]) for(const id of entry[4]||[]) if(!walkthroughMarkers.has(id)) throw Error('Unknown collectible marker: '+id);
const mapNodes = nodes.map(([a,b,id])=>[a,b,id==='world-map'?'map-gallery':id]);
module.exports={groups,regions,related,wikiBase,regionSources,nodes:mapNodes,stock,maps,names,categories,markerZh,manualLocations,mainWalkthrough,walkthroughMarkers,checkpoints,chapterMaps,bossMarkers};

