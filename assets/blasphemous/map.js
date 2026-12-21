(()=>{
const $=s=>document.querySelector(s), en=document.documentElement.lang==='en', t=(a,b)=>en?b:a;
const map=L.map('map',{crs:L.CRS.Simple,minZoom:-5,maxZoom:5,zoomSnap:.25});
const cluster=L.markerClusterGroup({maxClusterRadius:42,disableClusteringAtZoom:4}).addTo(map);
const cats=MAPS_DATA.full.categories, labels='物品 遗骨 月光之子 念珠 首领 祷文 晨曦之子 剑坛 剑心 商店'.split(' ');
const done=new Set(),storage='blasphemous-progress';
try{JSON.parse(localStorage.getItem(storage)||'[]').forEach(x=>done.add(x))}catch{}
let image,bounds,data;
const region=$('#region'), layers=$('#layers'),hits=$('#hits');
for(const [id,z,e] of areas)region.add(new Option(t(z,e),id));
layers.innerHTML=cats.map((c,i)=>'<label style="--c:'+c.color+'"><input type="checkbox" checked><span>'+(i+1)+' · '+t(labels[i],c.name)+'</span><b></b></label>').join('');
const boxes=[...layers.querySelectorAll('input')];
function render(focus){
 cluster.clearLayers();
 const selected=new Set(cats.filter((c,i)=>boxes[i].checked).map(c=>c.id));
 const query=new URLSearchParams({map:region.value});
 if(focus)query.set('marker',focus.id);
 if(selected.size===1)query.set('layer',[...selected][0]);
 document.querySelectorAll('a[hreflang]').forEach(a=>a.search=query.toString());
 let target;
 for(const m of data.markers){
  if(m!==focus&&(!selected.has(m.categoryId)||($('#hide').checked&&done.has(m.id))))continue;
  const i=cats.findIndex(c=>c.id===m.categoryId);
  const icon=L.divIcon({className:'pin',iconSize:[44,44],html:'<b style="--c:'+cats[i].color+'">'+(done.has(m.id)?'✓':i+1)+'</b>'});
  const pin=L.marker([data.height-m.y,m.x],{icon,title:m.title});
  pin.bindPopup(()=>{
   const el=document.createElement('div');
   const add=(tag,text)=>{const child=document.createElement(tag);child.textContent=text;el.append(child);return child};
   add('strong',m.title);add('p',m.description||t(labels[i],cats[i].name));
   add('button',done.has(m.id)?t('取消收集','Undo'):t('标记已收集','Mark collected')).onclick=()=>{
    if(done.has(m.id))done.delete(m.id);else done.add(m.id);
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
  cluster.addLayer(pin);
  if(m===focus)target=pin;
 }
 if(target){map.setView(target.getLatLng(),4,{animate:false});target.openPopup()}
 $('#progress').textContent=t('本图已收集 ','Collected on this map ')+data.markers.filter(m=>done.has(m.id)).length+' / '+data.markers.length;
}
function load(id,focus){
 region.value=id;data=MAPS_DATA[id];
 if(image)image.remove();
 bounds=[[0,0],[data.height,data.width]];
 image=L.imageOverlay('/assets/blasphemous/maps/'+id+'.webp',bounds).addTo(map);
 map.fitBounds(bounds,{animate:false});
 boxes.forEach((b,i)=>{b.parentElement.querySelector('b').textContent=data.markers.filter(m=>m.categoryId===cats[i].id).length});
 $('aside').classList.remove('open');
 render(focus);
}
const search=$('[type=search]');
search.oninput=()=>{
 hits.replaceChildren();
 const q=search.value.trim().toLowerCase();
 if(!q)return;
 function result(label,id,m){
  const btn=document.createElement('button');btn.textContent=label;
  btn.onclick=()=>{load(id,m);hits.replaceChildren();search.value=''};
  hits.append(btn);
 }
 for(const [id,z,e] of areas){
  if((z+e).toLowerCase().includes(q))result(t(z,e),id);
  for(const m of MAPS_DATA[id].markers){
   if((m.title+' '+m.description).toLowerCase().includes(q))result(t(z,e)+' · '+m.title,id,m);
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
const initial=areas.some(a=>a[0]===id)?id:'full';
load(initial,MAPS_DATA[initial].markers.find(m=>m.id===params.get('marker')));
size();
})();
