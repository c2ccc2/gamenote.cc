const {escape} = require('../../assets/routes.js');
const directions = require('../../assets/tunic-map/directions.js');
const {maps,names,categories,markerZh,groups,manualLocations}=require('./tunic-map-integrated.cjs');
const markerGuides={};
function addGuide(id,key,entry,index){
 (markerGuides[id] ||= []).push({href:'/games/tunic/'+key+'.html#step-'+(index+1),zh:entry[0],en:entry[1]});
}
for(const [,,pages] of groups) for(const [key,,,entries] of pages) entries.forEach((entry,index)=>{
 for(const id of entry[4]||[]) addGuide(id,key,entry,index);
 if(key==='manual-pages') addGuide(manualLocations.get(index*2).id,key,entry,index);
});
function guideLinks(id,prefix,en){
 return (markerGuides[id]||[]).map(g=>'<a href="'+escape(prefix+g.href)+'">'+escape(en?g.en:g.zh)+'</a>').join('<br>');
}
const assets='/assets/tunic-map/';
const mapUrl=(prefix,id)=>prefix+'/games/tunic/map-'+id+'.html';
const interactiveUrl=(prefix,id,marker)=>prefix+'/games/tunic/interactive-map.html'+(id?'?map='+encodeURIComponent(id)+(marker?'&marker='+encodeURIComponent(marker):''):'');
const mapName=(map,en)=>en?map.name:names[map.id];
const categoryName=(category,en)=>en?category.name:(categories[category.name]||category.name);
const source=(en)=>'<p class="tunic-map-source">© Andrew Shouldice / Isometricorp Games — TUNIC. '+(en?'Marker source':'标记数据来源')+': <a href="https://wand.com/maps/tunic">Wand</a> / <a href="https://psntracker.app/game/tunic/interactive-map">PSN Tracker</a>.</p>';
const external=(href,label)=>'<a href="'+escape(href)+'" target="_blank" rel="noopener noreferrer">'+escape(label)+'</a>';
function staticMap(key,prefix,en){
 const t=(zh,english)=>en?english:zh;
 if(key==='map-gallery'){
   return '<p>'+external(interactiveUrl(prefix),t('打开交互地图','Open interactive map'))+'</p><div class="tunic-map-gallery">'+maps.map(map=>{
     const name=mapName(map,en);
     return '<article><a href="'+mapUrl(prefix,map.id)+'"><img loading="lazy" src="'+assets+map.image+'" alt="'+escape(name)+'" width="'+map.width+'" height="'+map.height+'"><h2>'+escape(name)+'</h2></a><p>'+(map.basemap==='reference'?t('参考图 · ','Reference map · '):'')+map.markers.length+t(' 个标记',' markers')+' · '+external(interactiveUrl(prefix,map.id),t('交互地图','Interactive map'))+'</p></article>';
   }).join('')+'</div>';
 }
 const map=maps.find(item=>'map-'+item.id===key);
 if(!map)return '';
 const base=assets+map.image, name=mapName(map,en);
 const groups=map.categories.map(category=>({category,markers:map.markers.filter(marker=>marker.categoryId===category.id)})).filter(group=>group.markers.length);
 return '<figure class="tunic-full-map"><img src="'+base+'" width="'+map.width+'" height="'+map.height+'" alt="'+escape(name)+'"></figure>'+ (map.basemap==='reference'?'<p>'+t('参考图地标按原图标注，来源：','Illustrated landmarks; source: ')+external(map.source,t('地图资料与作者','Map reference and credits'))+'</p>':'')+'<p class="tunic-marker-count">'+t('含 '+map.markers.length+' 个标记',map.markers.length+' markers')+'</p><nav class="tunic-entry-index" aria-label="'+t('标记分类','Marker categories')+'"><ul>'+groups.map(({category,markers})=>'<li><a href="#category-'+escape(category.id)+'">'+escape(categoryName(category,en))+' ('+markers.length+')</a></li>').join('')+'</ul></nav>'+groups.map(({category,markers})=>'<section id="category-'+escape(category.id)+'" class="tunic-marker-group"><h2>'+escape(categoryName(category,en))+' ('+markers.length+')</h2><div class="classic-table-wrap"><table class="classic-table"><thead><tr><th>'+t('标记','Marker')+'</th><th>'+t('位置说明','Location details')+'</th><th>'+t('地图','Map')+'</th><th>'+t('相关攻略','Related guides')+'</th></tr></thead><tbody>'+markers.map(marker=>'<tr id="marker-'+escape(marker.id)+'"><th scope="row">'+escape(en ? marker.title||category.name : markerZh[marker.id].title||categoryName(category,false))+'</th><td>'+directions.format((en ? marker.description : markerZh[marker.id].description)||'—',text=>escape(text).replace(/\r?\n/g,'<br>'))+'</td><td>'+external(interactiveUrl(prefix,map.id,marker.id),t('定位','Locate'))+'</td><td>'+ (guideLinks(marker.id,prefix,en)||'—')+'</td></tr>').join('')+'</tbody></table></div></section>').join('');
}
function interactivePage(prefix,en,head,language){
 const t=(zh,english)=>en?english:zh;
 const title=t('TUNIC 交互地图','TUNIC interactive map');
 const options=maps.map(map=>'<option value="'+map.id+'">'+escape(mapName(map,en))+' · '+map.markers.length+'</option>').join('');
 const list=maps.map(map=>'<li><a href="'+mapUrl(prefix,map.id)+'">'+escape(mapName(map,en))+' ('+map.markers.length+')</a></li>').join('');
 const button=(id,zh,english,extra='')=>'<button id="'+id+'" type="button" '+extra+'>'+t(zh,english)+'</button>';
 return '<!doctype html><html lang="'+t('zh-CN','en')+'"><head>'+head+
 '<link rel="stylesheet" href="'+assets+'vendor/leaflet/leaflet.css"><link rel="stylesheet" href="'+assets+'vendor/leaflet/MarkerCluster.css"><link rel="stylesheet" href="'+assets+'style.css?v=reference-maps-1"><link rel="stylesheet" href="/assets/classic-language.css"></head><body><div class="app">'+
 '<aside id="side" class="side" aria-label="'+t('地图搜索与图层','Map search and layers')+'">'+
 '<header class="side-h"><h1>TUNIC</h1><nav class="map-nav" aria-label="'+t('攻略导航','Guide navigation')+'"><a href="'+prefix+'/games/tunic.html">'+t('攻略主页','Guide home')+'</a><a href="'+prefix+'/">'+t('网站主页','Site home')+'</a></nav>'+language+'</header>'+
 '<div class="side-sec"><label class="lab" for="map-sel">'+t('区域','Area')+'</label><select id="map-sel" class="sel">'+options+'</select></div>'+
 '<div class="side-sec"><label class="lab" for="q">'+t('搜索','Search')+'</label><input id="q" class="inp" type="search" placeholder="'+t('搜索地点、标记或道具…','Search places, markers or items…')+'" autocomplete="off"><div id="search-results" class="search-results" aria-live="polite"></div>'+
 '<div class="side-row">'+button('show-all','全部显示','Show all','class="btn"')+button('hide-all','全部隐藏','Hide all','class="btn"')+button('reset-view','重置视野','Reset view','class="btn"')+'</div></div>'+
 '<div class="side-sec"><h2 class="lab">'+t('地图进度','Map progress')+'</h2><p id="progress-summary" aria-live="polite"></p><label for="progress-filter" class="lab">'+t('标记状态','Marker status')+'</label><select id="progress-filter" class="sel"><option value="all">'+t('全部','All')+'</option><option value="pending">'+t('未完成','Incomplete')+'</option><option value="done">'+t('已完成','Completed')+'</option></select></div>'+
 '<div class="side-sec grow"><h2 class="lab">'+t('图层','Layers')+'</h2><div id="cats" class="cats"></div></div></aside>'+
 '<main class="main" data-pagefind-body><div id="map" aria-label="'+title+'"></div><div class="map-toolbar" aria-label="'+t('地图工具栏','Map toolbar')+'">'+
 button('toggle-side','搜索与筛选','Search & filters','aria-controls="side" aria-expanded="false"')+
 button('zoom-in','＋','＋','aria-label="'+t('放大','Zoom in')+'"')+
 button('zoom-out','−','−','aria-label="'+t('缩小','Zoom out')+'"')+
 button('fit-map','适应窗口','Fit map')+button('fullscreen','全屏','Fullscreen','aria-pressed="false"')+'</div>'+
 '<div class="map-legend"><strong>'+t('图例','Legend')+'</strong><div><span class="legend-pin"></span>'+t('标记','Marker')+'</div><div><span class="legend-cluster">3</span>'+t('聚合标记','Marker cluster')+'</div></div>'+
 '<div class="status" id="status" role="status">'+t('加载地图…','Loading map…')+'</div><noscript><div class="map-fallback"><h2>'+title+'</h2><p>'+t('无需 JavaScript 即可阅读所有区域地图和标记清单。','Read every area map and marker list without JavaScript.')+'</p><a class="fallback-home" href="'+prefix+'/games/tunic.html">'+t('返回攻略主页','Return to guide')+'</a><ul>'+list+'</ul></div></noscript></main></div>'+
 '<script src="'+assets+'vendor/leaflet/leaflet.js"></script><script src="'+assets+'vendor/leaflet/markercluster.js"></script><script src="'+assets+'data.js"></script><script src="'+assets+'supplemental.js"></script><script src="'+assets+'markers.zh.js"></script><script>window.TUNIC_MAP_LABELS='+JSON.stringify({names,categories,markerGuides})+'</script><script src="'+assets+'directions.js"></script><script src="'+assets+'app.js?v=reference-maps-1"></script></body></html>';
}
module.exports={staticMap,interactivePage};
