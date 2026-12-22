(()=>{
const $=s=>document.querySelector(s), en=document.documentElement.lang==='en', t=(a,b)=>en?b:a;
const map=L.map('map',{crs:L.CRS.Simple,zoomControl:false,minZoom:-5,maxZoom:5,zoomSnap:.25});
L.control.zoom({zoomInTitle:t('放大','Zoom in'),zoomOutTitle:t('缩小','Zoom out')}).addTo(map);
map.on('popupopen',({popup})=>{
 const button=popup.getElement().querySelector('.leaflet-popup-close-button');
 if(button){
  button.title=t('关闭弹窗','Close popup');
  button.setAttribute('aria-label',button.title);
 }
});
const pins=L.layerGroup().addTo(map);
for(const [area,pin] of window.fountainPins)MAPS_DATA[area].markers.push(pin);
const cats=MAPS_DATA.full.categories.concat({id:'cat-font',name:'Blood Fountains',color:'#fa8796'}), labels='物品 遗骨 月光之子 念珠 首领 祷文 晨曦之子 剑坛 剑心 商店 血泉'.split(' ');
const done=new Set(),storage='blasphemous-progress';
function readProgress(){
 try{
  const saved=JSON.parse(localStorage.getItem(storage)||'[]');
  done.clear();
  for(const id of saved){
   done.add(id);
   if(markerPairs[id]&&!markerPairs[id][4])done.add(markerPairs[id][0]);
  }
 }catch{}
}
readProgress();
// The books puzzle and Jocinero are quest markers, not collectible pickups.
for(const area of Object.values(MAPS_DATA)){
 for(const m of area.markers){
  if(!markerPairs[m.id]&&['cat-bone','cat-cherub'].includes(m.categoryId))m.categoryId='cat-check';
 }
}
// Keep the existing bone progress key. The candle at the same door has its own key.
const mazeCandle=m=>m.id==='brotherhood-bone-1'||m.id==='full-bone-1';
const splitPin=m=>!!markerPairs[m.id]?.[4]||mazeCandle(m);
const progressKey=(m,primary)=>(primary?(markerPairs[m.id]?.[4]||''):mazeCandle(m)?'wax:':'')+m.id;
for(const m of [...MAPS_DATA.full.markers,...MAPS_DATA.brotherhood.markers]){
 if(!mazeCandle(m))continue;
 m.categoryId='cat-check';
 window.markerZh[m.id]=['兄弟会蓝烛','穿过下层尖刺房，在尽头调查蓝烛。'];
}
const inLayer=(m,id)=>m.categoryId===id||markerPairs[m.id]?.[1]===id;
function markerText(m,usePrimary){
 const pair=usePrimary&&markerPairs[m.id];
 if(!usePrimary&&mazeCandle(m)&&en)return ['Brotherhood blue candle','Check the far end of the lower spike room.'];
 if(en)return pair?[pair[3],pair[6]||m.title]:[m.title,m.description];
 if(pair)return [pair[2],pair[5]];
 return window.markerZh[m.id];
}
// Exit text bounds in a 500-unit-wide viewBox. Keep arrows and room outlines visible.
const exits={
 holy_line:[[36,100,124,31,'brotherhood'],[417,56,49,16,'albero'],[209,127,54,17,'坚如磐石']],
 albero:[[165,34,126,42,'graveyard'],[17,136,44,65,'holy_line'],[352,129,128,66,'wasteland'],[246,211,106,43,'亵渎之池','cistern']],
 wasteland:[[184,39,73,28,'wither'],[24,102,39,14,'albero'],[381,90,98,27,'bridge'],[382,135,81,15,'mercy'],[115,172,110,15,'亵渎之池','cistern']],
 mercy:[[17,38,101,51,'wasteland'],[45,246,82,34,'亵渎之池','cistern'],[370,306,130,18,'canvas']],
 brotherhood:[[433,104,66,35,'holy_line'],[324,210,116,34,'mountains']],
 mountains:[[0,71,83,24,'brotherhood'],[438,75,55,24,'亵渎之池','cistern'],[369,117,37,24,'盐之回响','cistern'],[101,152,34,14,'jondo'],[212,152,34,14,'jondo']],
 jondo:[[109,12,122,34,'mountains'],[433,130,54,34,'盐之回响','cistern'],[100,299,134,18,'grievance']],
 grievance:[[42,17,44,16,'jondo'],[400,229,76,31,'亵渎之池','cistern']],
 wither:[[25,68,99,38,'graveyard'],[350,260,136,38,'wasteland']],
 graveyard:[[48,19,125,57,'convent'],[366,359,106,40,'wither'],[202,590,58,20,'albero']],
 convent:[[397,93,93,57,'prison'],[364,233,108,35,'graveyard']],
 cistern:[[96,38,47,16,'albero'],[189,25,230,16,'wasteland'],[33,82,111,32,'mountains'],[16,171,44,17,'jondo'],[394,163,104,17,'mercy'],[269,274,145,17,'mourning'],[79,362,70,31,'grievance']],
 bridge:[[55,203,154,43,'wasteland'],[342,185,113,43,'patio']],
 patio:[[216,39,83,32,'prison'],[11,165,89,17,'铁树','bridge'],[12,182,64,15,''],[11,197,106,34,'bridge'],[360,181,126,16,'mother'],[263,254,110,33,'library']],
 mother:[[64,55,68,24,'rooftops'],[214,57,68,24,'rooftops'],[48,201,115,15,'patio'],[243,212,75,26,'library'],[326,274,50,24,'mourning']],
 library:[[100,15,132,14,'patio'],[369,33,102,14,'mother'],[190,248,128,15,'canvas'],[28,293,128,15,'canvas']],
 canvas:[[81,100,99,32,'library'],[330,68,100,32,'library'],[23,198,92,16,'mercy']],
 prison:[[47,38,124,58,'convent'],[367,109,116,40,'rooftops'],[39,202,99,40,'patio']],
 rooftops:[[375,63,103,17,'圣王回廊'],[405,80,71,34,''],[15,251,172,19,'prison'],[127,447,133,18,'mother']],
 mourning:[[25,34,49,10,'盐之回响','cistern'],[433,37,65,10,'mother']]
};
function addExitLabels(id){
 if(en||!exits[id])return;
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 500 '+500*data.height/data.width);
 svg.setAttribute('preserveAspectRatio','none');
 const node=(parent,tag,attrs)=>{
  const child=document.createElementNS(svg.namespaceURI,tag);
  for(const [name,value] of Object.entries(attrs))child.setAttribute(name,value);
  parent.append(child);
  return child;
 };
 for(const [x,y,w,h,key,alias] of exits[id]){
  const area=areas.find(a=>a[0]===(alias||key));
  const label=alias?key:area?.[1]??key;
  const group=node(svg,'g',{class:area?'map-exit':'map-caption'});
  node(group,'rect',{x,y,width:w,height:h,fill:'#0e0e0e'});
  if(!label)continue;
  const size=Math.min(15,h*.84,(w-2)/label.length);
  const text=node(group,'text',{x:x+w/2,y:y+h/2+size*.35,'text-anchor':'middle','font-size':size,fill:'#e2c85e'});
  text.textContent=label;
  if(area){
   group.setAttribute('role','button');
   group.setAttribute('tabindex','0');
   group.setAttribute('aria-label','前往'+label);
   const go=e=>{L.DomEvent.stop(e);load(area[0])};
   group.addEventListener('click',go);
   group.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')go(e)});
  }
 }
 return L.svgOverlay(svg,bounds,{className:'map-exits'}).addTo(map);
}
let image,bounds,data,exitLabels;
const region=$('#region'), layers=$('#layers'),hits=$('#hits');
for(const [id,z,e] of areas)region.add(new Option(t(z,e),id));
// 96px white glyphs in the local atlas, seven columns per row.
const glyphs={check:4,cherub:3,rosary:28,boss:1,prayer:22,amanecida:33,font:30};
function symbol(id){
 const key=id.slice(4);
 if(key==='shrine'||key==='heart'){
  const path=key==='shrine'?'M12 2v5M6 6h12M10 7v9l2 3 2-3V7M5 21h14':'M12 21L3 12C-2 4 8 1 12 7C16 1 26 4 21 12ZM12 10v6M9 12h6';
  return '<svg aria-hidden="true" class="map-symbol" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linejoin="round"><path d="'+path+'"/></svg>';
 }
 if(key==='bone'||key==='shop'){
  const path=key==='bone'?'M4 15a3 3 0 1 0 2 5 3 3 0 0 0 5-3l6-6a3 3 0 0 0 3-5 3 3 0 1 0-5-2 3 3 0 0 0-2 4l-6 6a3 3 0 0 0-3 1Z':'M3 9l2-6h14l2 6q-2 4-6 1-3 3-6 0-4 3-6-1M5 13v8h14v-8M10 21v-6h4v6';
  return '<svg aria-hidden="true" class="map-symbol" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linejoin="round"><path d="'+path+'"/></svg>';
 }
 const n=glyphs[key];
 return '<i aria-hidden="true" class="map-symbol" style="background-position:'+100*(n%7)*96/(738-96)+'% '+100*Math.floor(n/7)*96/(744-96)+'%"></i>';
}
layers.innerHTML=cats.map((c,i)=>'<label style="--c:'+c.color+'"><input type="checkbox" checked>'+symbol(c.id)+'<span>'+t(labels[i],c.name)+'</span><b></b></label>').join('');
const boxes=[...layers.querySelectorAll('input')];
function render(focus,focusPrimary=true){
 pins.clearLayers();
 const selected=new Set(cats.filter((c,i)=>boxes[i].checked).map(c=>c.id));
 function syncLanguageLinks(marker,primary=true){
  const query=new URLSearchParams({map:region.value});
  if(marker)query.set('marker',marker.id);
  if(!primary)query.set('variant','base');
  if(selected.size===1)query.set('layer',[...selected][0]);
  else if(selected.size!==cats.length)query.set('layers',[...selected].join(','));
  if($('#hide').checked)query.set('hide','1');
  document.querySelectorAll('a[hreflang]').forEach(a=>a.search=query.toString());
 }
 syncLanguageLinks(focus,focusPrimary);
 let target;
 let shownDone=0,total=0;
 for(const {m,usePrimary,offset} of points){
  const primary=markerPairs[m.id]?.[1]||m.categoryId;
  const category=usePrimary?primary:m.categoryId;
  const focused=m===focus&&usePrimary===focusPrimary;
  const key=progressKey(m,usePrimary);
  const [title,description]=markerText(m,usePrimary);
  if(!focused&&!selected.has(category))continue;
  total++;
  if(done.has(key))shownDone++;
  if(!focused&&$('#hide').checked&&done.has(key))continue;
  const i=cats.findIndex(c=>c.id===category);
  const paired=offset&&selected.has(primary)&&selected.has(m.categoryId)&&
   (!$('#hide').checked||(!done.has(progressKey(m,true))&&!done.has(progressKey(m,false))));
  const icon=L.divIcon({className:'pin',iconSize:[44,44],iconAnchor:[22-(paired?offset:0),22],popupAnchor:[paired?offset:0,-16],html:'<b style="--c:'+cats[i].color+'">'+symbol(category)+(done.has(key)?'<small>✓</small>':'')+'</b>'});
  const pin=L.marker([data.height-m.y,m.x],{icon,title,riseOnHover:true});
  pin.bindPopup(()=>{
   const el=document.createElement('div');
   const add=(tag,text)=>{const child=document.createElement(tag);child.textContent=text;el.append(child);return child};
   add('strong',title);add('p',description||t(labels[i],cats[i].name));
   add('button',done.has(key)?t('取消收集','Undo'):t('标记已收集','Mark collected')).onclick=()=>{
    readProgress();
    const collected=done.has(key);
    for(const id of [m.id,markerPairs[m.id]?.[0]||candlePeers[m.id]||fountainPeers[m.id]].filter(Boolean)){
     const storageId=progressKey({id},usePrimary);
     collected?done.delete(storageId):done.add(storageId);
    }
    try{localStorage.setItem(storage,JSON.stringify([...done]))}catch{}
    render();
   };
   const guideBase=location.pathname.slice(0,location.pathname.lastIndexOf('/interactive-map')+1);
   for(const [path,zh,english] of window.markerGuides[m.id]||[]){
    add('p','');add('a',t(zh,english)+' →').href=guideBase+path;
   }
   add('p','');add('a',t('区域地图','Area maps')).href=guideBase+'atlas.html#'+region.value;
   return el;
  },{maxWidth:230});
  pin.on('popupopen',()=>{pin.getElement().classList.add('active-pin');syncLanguageLinks(m,usePrimary)});
  pin.on('popupclose',()=>{pin.getElement()?.classList.remove('active-pin');syncLanguageLinks()});
  pins.addLayer(pin);
  pin.getElement().setAttribute('aria-label',title);
  if(focused)target=pin;
 }
 if(target){
  const overview=map.getBoundsZoom(L.latLngBounds(bounds));
  const zoom=region.value==='full'?Math.min(1,overview+1.75):Math.min(0,overview+0.75);
  map.setView(target.getLatLng(),zoom,{animate:false});
  target.setZIndexOffset(2000).openPopup();
 }
 $('#progress').textContent=t('已选图层收集进度 ','Selected layers ')+shownDone+' / '+total;
}
let points=[];
function load(id,focus,focusPrimary=true){
 region.value=id;data=MAPS_DATA[id];
 // Shared coordinates keep separate icons and completion states for each layer.
 points=data.markers.flatMap(m=>splitPin(m)
  ?[{m,usePrimary:true,offset:-22},{m,usePrimary:false,offset:22}]
  :[{m,usePrimary:true,offset:0}]);
 if(image)image.remove();
 exitLabels?.remove();
 bounds=[[0,0],[data.height,data.width]];
 image=L.imageOverlay('/assets/blasphemous/maps/'+id+'.webp',bounds).addTo(map);
 exitLabels=addExitLabels(id);
 map.fitBounds(bounds,{animate:false});
 boxes.forEach((b,i)=>{b.parentElement.querySelector('b').textContent=data.markers.filter(m=>inLayer(m,cats[i].id)).length});
 $('aside').classList.remove('open');
 render(focus,focusPrimary);
}
const search=$('[type=search]');
search.oninput=()=>{
 hits.replaceChildren();
 const q=search.value.trim().toLowerCase();
 if(!q)return;
 function result(label,id,m,primary=true){
  const btn=document.createElement('button');btn.textContent=label;
  btn.onclick=()=>{load(id,m,primary);hits.replaceChildren();search.value=''};
  hits.append(btn);
 }
 for(const [id,z,e] of areas){
  if((z+e).toLowerCase().includes(q))result(t(z,e),id);
  for(const m of MAPS_DATA[id].markers){
   const pair=markerPairs[m.id];
   for(const primary of splitPin(m)?[true,false]:[true]){
    const names=primary&&pair?pair.slice(2,4):window.markerZh[m.id];
    const terms=primary&&splitPin(m)?[...names,...pair.slice(5)]:[...names,m.title,m.description,...(primary&&pair?pair.slice(5):[])];
    if(terms.join(' ').toLowerCase().includes(q))result(t(z,e)+' · '+markerText(m,primary)[0],id,m,primary);
   }
  }
 }
 if(!hits.childElementCount)hits.textContent=t('无匹配结果','No matches');
};
region.onchange=()=>load(region.value);
layers.onchange=$('#hide').onchange=()=>render();
for(const id of ['all','none'])$('#'+id).onclick=()=>{boxes.forEach(b=>b.checked=id==='all');render()};
$('#toggle').onclick=()=>$('aside').classList.toggle('open');
$('#fit').onclick=()=>map.fitBounds(bounds);
$('#expand').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();
function size(){map.getContainer().style.setProperty('--size',(map.getZoom()>=2?40:map.getZoom()>=1?32:28)+'px')}
map.on('zoomend',size);
const params=new URLSearchParams(location.search);
const id=params.get('map'),layer=params.get('layer');
if(cats.some(c=>c.id===layer))boxes.forEach((box,i)=>box.checked=cats[i].id===layer);
else if(params.has('layers')){
 const enabled=params.get('layers').split(',');
 boxes.forEach((box,i)=>box.checked=enabled.includes(cats[i].id));
}
$('#hide').checked=params.get('hide')==='1';
const initial=areas.some(a=>a[0]===id)?id:'full';
const requested=MAPS_DATA[initial].markers.find(m=>m.id===params.get('marker'));
const base=requested&&splitPin(requested)&&params.get('variant')==='base';
load(initial,requested,!base);
addEventListener('storage',e=>{if(e.key===storage){readProgress();render()}});
size();
})();
