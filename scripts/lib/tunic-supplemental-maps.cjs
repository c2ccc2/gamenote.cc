const categories = [
  {id:'ref-landmark',name:'Point of Interest',icon:'map',color:'#607d8b',group:'Locations'},
  {id:'ref-warp',name:'Teleporter',icon:'portal',color:'#a67c24',group:'Locations'},
  {id:'ref-weapon',name:'Special Weapons',icon:'sword',color:'#9a4d39',group:'Collectibles'}
];
const maps = [], translations = {};
function addMap(id,name,width,height,source,attribution,points){
  const markers=points.map(([slug,categoryId,x,y,title,description,zhTitle,zhDescription])=>{
    const markerId=id+'-'+slug;
    translations[markerId]={title:zhTitle,description:zhDescription};
    return {id:markerId,categoryId,x,y,title,description};
  });
  maps.push({id,name,width,height,source,attribution,image:'maps/'+id+'/image.jpg',basemap:'reference',categories,markers});
}
const author='Community map by FletcherIsAFurry · TUNIC';
const wiki='https://tunic.wiki/books/locations/page/';
addMap('east-forest','East Forest',1151,877,wiki+'east-forest',author,[
  ['guardhouse-1','ref-landmark',466,472,'Guardhouse 1','The upper guardhouse marked on the reference map.','一号守卫房','参考图上方标出的守卫房。'],
  ['guardhouse-2','ref-landmark',609,565,'Guardhouse 2','The second guardhouse along the lower approach.','二号守卫房','下方通路旁标出的第二座守卫房。'],
  ['sword','ref-weapon',993,385,'Sword','The sword location indicated by the map’s callout at the eastern grave.','剑','参考图东侧英雄之墓处的剑位置。']
]);
addMap('rooted-ziggurat','Rooted Ziggurat',1151,877,wiki+'rooted-ziggurat',author,[
  ['a','ref-landmark',68,38,'Upper route entrance','The upper passage begins at the marked A platform.','上层路线入口','参考图左上角标注甲的通路起点。'],
  ['b','ref-landmark',1050,407,'Upper route end','The marked B route transition on the right side of the upper map.','上层路线末端','参考图上层右侧标注乙的路线连接位置。'],
  ['c','ref-landmark',107,449,'Lower route start','The lower route starts beneath the marked C transition on the left.','下层路线起点','参考图左侧标注丙的下层通路连接位置。']
]);
addMap('far-shore','The Far Shore',2301,1753,wiki+'the-far-shore','TUNIC instruction manual, page 41 · Andrew Shouldice / Isometricorp Games',[
  ['quarry','ref-warp',1050,880,'Quarry','The upper-left labeled warp on the booklet diagram.','采石场传送台','说明书示意图左上方标出的传送平台。'],
  ['west-garden','ref-warp',905,1063,'West Garden','The middle-left warp connects the West Garden.','西部花园传送台','示意图中间偏左的西部花园传送平台。'],
  ['atoll','ref-warp',1050,1248,'Ruined Atoll','The lower-left warp connects the Ruined Atoll.','废墟环礁传送台','示意图左下方连接环礁的传送平台。'],
  ['eastern-vault','ref-warp',1338,885,'Eastern Vault','The upper-right labeled warp connects the Eastern Vault.','东部金库传送台','示意图右上方连接东部金库的传送平台。'],
  ['town','ref-warp',1480,1064,'Town Ruins','The middle-right labeled warp connects the Overworld town ruins.','城镇废墟传送台','示意图中间偏右，连接主世界城镇废墟。'],
  ['heir','ref-warp',1192,1063,'Central warp','The central platform is used to approach the Heir during the ending route.','中央传送台','结局流程中从中央平台前往继承者所在地。'],
  ['lower-right','ref-warp',1335,1250,'Lower-right warp','Lower-right platform shown on the booklet diagram; its destination is identified by the corresponding in-game symbol.','右下传送台','说明书示意图右下方的平台，可按游戏中的图案辨认目的地。'],
  ['bottom','ref-warp',1190,1650,'Southern warp','Southern platform at the end of the central walkway.','南端传送台','中央通路最南端的平台。']
]);
module.exports={maps,translations};
