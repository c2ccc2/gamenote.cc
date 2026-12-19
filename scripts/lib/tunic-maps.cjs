const {groups,regions,related}=require('./tunic-completion.cjs');
const wikiBase='https://tunic.wiki/books/locations/page/';
const regionSources={
 'overworld':'overworld','east-forest':'east-forest','under-the-well':'under-the-well','dark-tomb':'dark-tomb','west-garden':'west-garden','eastern-vault':'eastern-vault','ruined-atoll':'ruined-atoll','frogs-domain':'frogs-domain','great-library':'great-library','quarry':'quarry','rooted-ziggurat':'rooted-ziggurat','swamp':'swamp','cathedral':'cathedral','far-shore':'the-far-shore'
};
const nodes=[
 ['北 · 山门 / 采石场','North · Mountain Door / Quarry','quarry'],
 ['西 · 西部花园','West · West Garden','west-garden'],
 ['主世界 / 封印神殿','Overworld / Sealed Temple','world-map'],
 ['东 · 东部森林 / 金库','East · Forest / Vault','eastern-vault'],
 ['南 · 环礁 / 青蛙领域','South · Atoll / Frog’s Domain','ruined-atoll'],
 ['东南 · 沼泽 / 大教堂','Southeast · Swamp / Cathedral','cathedral']
];
const mapEntries=[
 ['区域示意','Area connections','主世界是交通中心。北往山门和采石场，东往森林和金库，西往西部花园，南往环礁，东南的幽灵桥通往沼泽。下图表示区域之间的方位和连接。','Overworld is the hub: mountain and Quarry lie north, Forest and Vault east, West Garden west, Atoll south, and the southeast ghost bridge leads to the Swamp. The diagram shows directions and regional connections.'],
 ['区域原图与说明书','Area maps and manual','原始说明书地图包含细小地形和路径。下方区域资料入口可核对相应地图、地标与游戏内宝箱。','The booklet maps show detailed terrain and passages. The area references below lead to maps, landmarks and in-game treasure information.']
];
groups[0][2].push(['regional-maps','区域地图导航','Regional map navigation',mapEntries]);
related['regional-maps']=['world-map','area-index','manual-pages'];related['world-map']=['regional-maps','area-index'];related['area-index']=['regional-maps','world-map'];
module.exports={groups,regions,related,wikiBase,regionSources,nodes};
