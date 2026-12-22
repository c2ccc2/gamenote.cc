(() => {
  const $ = id => document.getElementById(id);
  const {markers,regions,layers}=JSON.parse($('points').textContent);
  const en=document.documentElement.lang==='en', lang=en?'en':'zh';
  const t=(zh,english)=>en?english:zh;
  const labels={collectibles:t('收集品','Collectibles'),structures:t('设施','Structures'),various:t('其他','Other')};
  const area=m=>regions.find(r=>r.code===m.region);
  const layer=m=>layers.find(l=>l.id===m.layer);
  const pos=m=>[4096-m.py,m.px];
  const bounds=([x,y,u,v])=>[[4096-v,x],[4096-y,u]];
  const world=bounds([530,1630,3582,2558]);
  const map=L.map('map',{crs:L.CRS.Simple,minZoom:-6,maxZoom:5,zoomSnap:0,zoomDelta:.5,
    zoomControl:false,zoomAnimation:false,markerZoomAnimation:false,maxBounds:bounds([220,1300,3900,2900])});
  L.imageOverlay('/assets/ori-map/world.webp',[[0,0],[4096,4096]]).addTo(map);
  const pins=L.layerGroup().addTo(map), outlines=L.layerGroup().addTo(map);
  const enabled=new Set(layers.map(l=>l.id));
  let selected=null,fitZoom=0,region=null;
  const touch=()=>matchMedia('(any-pointer:coarse)').matches||navigator.maxTouchPoints>0;
  const fit=()=>map.fitBounds(world,{padding:[20,20],animate:false});
  function resize(){
    map.invalidateSize();
    fitZoom=map.getBoundsZoom(world,false,L.point(40,40));
    draw();
  }
  fit();
  const directory=new URL('.',document.querySelector('link[rel=canonical]').href).pathname;
  function changeHash(hash){
    history.replaceState(null,'','#'+hash);
  }
  function detail(m){
    selected=m;
    changeHash('point='+m.num);
    draw();
    const r=area(m);
    const guide=m.guide?'<br><a href="'+directory+m.guide.replace('#','.html#')+'">'+t('查看获取路线','View walkthrough')+' →</a>':'';
    const text='<strong>'+m.num+' · '+m.label[lang]+'</strong><br>'+r.name[lang]+' · '+layer(m).name[lang]+
      '<p>'+r.note[Number(en)]+'</p><a href="'+directory+'regional-maps.html#'+m.num+'">'+t('查看区域清单','Regional list')+'</a>'+guide;
    L.popup({maxWidth:Math.max(150,Math.min(280,map.getSize().x-80)),offset:[0,-22],autoPanPaddingTopLeft:[12,65]})
      .setLatLng(pos(m)).setContent(text).openOn(map);
  }
  function clear(){
    selected=null;
    map.closePopup();
    changeHash('');
  }
  function focus(m){
    document.body.classList.remove('open');
    enabled.add(m.layer);
    if(region&&region!==area(m))region=area(m);
    sync();
    map.setView(pos(m),Math.max(2,map.getZoom()),{animate:false});
    detail(m);
  }
  function locate(r){
    clear();
    document.body.classList.remove('open');
    region=r;
    map.fitBounds(bounds(r.bboxPx),{padding:[38,60],animate:false});
    changeHash('region='+r.code);
    draw();
  }
  function button(parent,text,fn){
    const b=document.createElement('button');
    b.textContent=text;
    b.onclick=fn;
    parent.append(b);
    return b;
  }
  function expand(group){
    if(group.length===1)return detail(group[0]);
    if(map.getZoom()<5){
      const center=L.latLngBounds(group.map(pos)).getCenter();
      map.setView(center,Math.min(5,map.getZoom()+1.5),{animate:false});
    }else{
      const list=document.createElement('div');
      list.className='choices';
      group.forEach(m=>button(list,m.num+' · '+m.label[lang],()=>focus(m)));
      L.popup().setLatLng(pos(group[0])).setContent(list).openOn(map);
    }
  }
  function draw(){
    pins.clearLayers();
    outlines.clearLayers();
    const ratio=2**(map.getZoom()-fitZoom);
    const size=touch()?Math.min(48,32+8*Math.max(0,Math.min(1,ratio-1))+4*Math.max(0,ratio-2)):Math.min(40,28+4*Math.max(0,ratio-1));
    const hit=touch()?48:40;
    const groups=[];
    for(const b of $('regions').children)b.setAttribute('aria-pressed',b.dataset.code===region?.code);
    const visible=markers.filter(m=>enabled.has(m.layer)&&(!region||!$('only').checked||m.region===region.code));
    const view=map.getBounds().pad(.2);
    for(const m of visible){
      if(!view.contains(pos(m)))continue;
      const point=map.latLngToLayerPoint(pos(m));
      const near=groups.find(g=>g.point.distanceTo(point)<hit);
      if(near)near.items.push(m);
      else groups.push({point,items:[m]});
    }
    for(const r of regions){
      const b=L.latLngBounds(bounds(r.bboxPx));
      if($('boxes').checked)L.rectangle(b,{color:'#f5d493',weight:1,fillOpacity:.035,interactive:false}).addTo(outlines);
      if($('names').checked)L.marker(b.getCenter(),{interactive:false,keyboard:false,zIndexOffset:1200,
        icon:L.divIcon({className:'area',iconSize:[160,24],html:r.name[lang]})}).addTo(outlines);
    }
    for(const {items} of groups){
      const active=items.includes(selected);
      const m=active?selected:items[0];
      const single=items.length===1||active;
      const label=single?m.num+' '+m.label[lang]:items.length+t(' 个标记',' markers');
      const image=item=>'<img alt="" src="/assets/ori-map/icons/'+item.icon+'.png">';
      const face=single?image(m):image(items.find(item=>item.icon!==m.icon)||m)+image(m);
      const icon=L.divIcon({className:'pin'+(active?' active':'')+(single?' single':''),
        iconSize:[hit,hit],html:'<span style="--size:'+size+'px">'+face+'</span>'});
      const pin=L.marker(pos(m),{icon,title:label,zIndexOffset:active?2000:0}).addTo(pins);
      const el=pin.getElement();
      el.setAttribute('aria-label',label);
      const img=el.querySelector('img');
      if(img)img.onerror=()=>{img.parentElement.textContent='◆'};
      pin.on('click',()=>expand(items));
    }
    $('legend').textContent=visible.length+' / '+markers.length+' · '+t('叠放图标表示多个地点，点击展开','Select stacked icons to expand');
  }
  function sync(){
    document.querySelectorAll('[data-layer]').forEach(b=>b.setAttribute('aria-pressed',enabled.has(b.dataset.layer)));
  }
  for(const [id,title] of Object.entries(labels)){
    const h=document.createElement('h2');
    h.textContent=title;
    const grid=document.createElement('div');
    grid.className='grid';
    $('layers').append(h,grid);
    for(const l of layers.filter(l=>l.group===id)){
      const b=button(grid,l.name[lang],()=>{
        clear();
        if(enabled.has(l.id))enabled.delete(l.id);else enabled.add(l.id);
        sync(); draw();
      });
      b.className='row';
      b.dataset.layer=l.id;
      const img=new Image();
      img.src='/assets/ori-map/icons/'+markers.find(m=>m.layer===l.id).icon+'.png';
      img.alt='';
      const n=document.createElement('small');
      n.textContent=l.count;
      b.prepend(img);b.append(n);
    }
  }
  for(const r of regions){
    const b=button($('regions'),r.name[lang],()=>locate(r));
    b.dataset.code=r.code;
    b.className='row';
    b.insertAdjacentHTML('beforeend','<small>'+r.count+'</small>');
  }
  const aliases={k_bow:'精灵之弧',k_regen:'再生',i_eye:'眼石',k_bash:'猛击'};
  $('search').oninput=()=>{
    const q=$('search').value.trim().toLowerCase();
    $('hits').replaceChildren();
    if(!q)return;
    const match=obj=>Object.values(obj).some(s=>s.toLowerCase().includes(q));
    for(const r of regions)if(match(r.name))button($('hits'),r.name[lang]+' ↗',()=>locate(r));
    for(const m of markers){
      if((aliases[m.icon]||'').includes(q)||match(m.label)||match(area(m).name)||match(layer(m).name)||m.num.toLowerCase().includes(q))
        button($('hits'),m.num+' · '+m.label[lang]+' · '+area(m).name[lang],()=>focus(m));
    }
    if(!$('hits').children.length)$('hits').textContent=t('没有匹配的标记','No matches');
  };
  for(const id of ['all','none'])$(id).onclick=()=>{
    clear();enabled.clear();
    if(id==='all')layers.forEach(l=>enabled.add(l.id));
    sync();draw();
  };
  $('only').onchange=$('names').onchange=$('boxes').onchange=draw;
  $('fit').onclick=$('reset').onclick=()=>{document.body.classList.remove('open');clear();fit();draw()};
  $('plus').onclick=()=>map.zoomIn(1);
  $('minus').onclick=()=>map.zoomOut(1);
  $('filters').onclick=()=>document.body.classList.toggle('open');
  $('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
  if(!document.fullscreenEnabled)$('full').hidden=true;
  for(const [id,label] of Object.entries({full:t('全屏','Fullscreen'),fit:t('适应窗口','Fit map'),plus:t('放大','Zoom in'),minus:t('缩小','Zoom out')})){
    $(id).title=label;$(id).setAttribute('aria-label',label);
  }
  document.querySelectorAll('[hreflang]').forEach(a=>a.onclick=()=>a.hash=location.hash);
  document.addEventListener('keydown',e=>{if(e.key==='Escape')document.body.classList.remove('open')});
  map.on('moveend zoomend',draw);
  map.on('popupclose',()=>{if(selected)requestAnimationFrame(()=>{
    if(!map.getContainer().querySelector('.leaflet-popup')){selected=null;changeHash('');draw()}
  })});
  new ResizeObserver(resize).observe($('map'));
  resize();sync();
  function destination(){
    const params=new URLSearchParams(location.hash.slice(1));
    const m=markers.find(m=>m.num===params.get('point'));
    const r=regions.find(r=>r.code===params.get('region'));
    if(m)focus(m);else if(r)locate(r);
  }
  window.addEventListener('hashchange',destination);
  destination();
})();
