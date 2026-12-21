(()=>{
 if(!window.L)return
 const $=s=>document.querySelector(s)
 const app=$('.app'),one=app.dataset.game==='1',en=document.documentElement.lang==='en'
 const t=(a,b)=>en?b:a
 const mobile=matchMedia('(max-width:720px)')
 const select=$('.sel'),search=$('.inp'),lang=$('#language')
 const key='souls-world-v1-'+app.dataset.game
 let done=new Set()
 try{done=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{}
 const cats=new Map([...document.querySelectorAll('.cat')].map(el=>[el.dataset.category,el]))
 const regions=[...document.querySelectorAll('.region')].map(el=>({...el.dataset,el,entries:[]}))
 const entries=[]
 const disabled=new Set()
 const cols=mobile.matches?3:one?6:5,dx=1800,dy=mobile.matches?1000:1430
 app.classList.add('ready')
 const map=L.map('map',{crs:L.CRS.Simple,zoomControl:false,minZoom:-7,maxZoom:3,zoomSnap:0.1,zoomDelta:.5,preferCanvas:true,attributionControl:false})
 const extent=L.latLngBounds()
 let current=null,active=null
 const closePanel=()=>app.classList.remove('sidebar-open')
 function state(area,entry){
  current=area;active=entry
  select.value=area?.id||''
  const url=new URL(location.href)
  url.search=''
  if(area)url.searchParams.set('map',area.id)
  if(entry)url.searchParams.set('marker',entry.id)
  history.replaceState(null,'',url)
  lang.search=url.search
  $('.language-menu [aria-current]').search=url.search
  $('.status').textContent=area?area.name:t('区域总览 · 非等比例', 'Area overview · Not to scale')
 }
 function fit(area){
  const bounds=area?area.bounds:extent
  map.fitBounds(bounds,{paddingTopLeft:[16,70],paddingBottomRight:[16,42],animate:false})
 }
 function focus(area,entry){
  closePanel()
  map.closePopup()
  state(area,entry)
  if(entry?.pin)map.setView(entry.pos,0.5,{animate:false})
  else fit(area)
  refresh()
  if(entry)detail(entry)
  
 }
 function detail(e){
  const panel=document.createElement('div')
  panel.className='pop'
  const add=(cls,str)=>{
   const line=document.createElement('div')
   line.className=cls;line.textContent=str;panel.append(line)
  }
  add('pop-c',e.area.name+' · '+cats.get(e.cat).querySelector('.nm').textContent)
  add('pop-t',e.el.querySelector('.spot').textContent)
  if(!e.pin)add('pop-d',t('此条目仅定位到区域。','Area only. No precise coordinates.'))
  for(const a of e.el.querySelectorAll('.detail')){
   add('pop-d',a.dataset.info)
   panel.append(a.cloneNode(true))
  }
  panel.append(e.area.el.querySelector('.links').cloneNode(true))
  const label=document.createElement('label'),box=document.createElement('input')
  label.className='pop-completed';box.type='checkbox';box.checked=done.has(e.key)
  label.append(box,t(' 已完成',' Completed'));panel.append(label)
  box.onchange=()=>{
   if(box.checked)done.add(e.key);else done.delete(e.key)
   try{localStorage.setItem(key,JSON.stringify([...done]))}catch{}
   refresh()
  }
  L.popup({maxWidth:Math.min(290,map.getSize().x-70),autoPanPaddingTopLeft:[14,70],autoPanPaddingBottomRight:[14,20]})
   .setLatLng(e.pos).setContent(panel).openOn(map)
 }
 regions.forEach((r,i)=>{
  const x=i%cols*dx,y=-Math.floor(i/cols)*dy
  const scale=Math.min(1660/r.width,(dy-200)/r.height)
  const w=r.width*scale,h=r.height*scale
  r.center=[y,x]
  r.bounds=L.latLngBounds([y-h/2,x-w/2],[y+h/2,x+w/2])
  r.frame=L.rectangle([[y-dy/2+35,x-865],[y+dy/2-35,x+865]],{weight:1,color:'#91734b',fillOpacity:.055,interactive:false})
  extent.extend(r.frame.getBounds())
  r.image=L.imageOverlay(r.img,r.bounds,{interactive:true,alt:r.name}).addTo(map)

  if(!en){
   const svg=r.el.querySelector('template').content.firstElementChild
   r.zh=L.svgOverlay(svg,r.bounds)
   const masks=svg.querySelectorAll('rect')
   const results=document.createElement('div')
   results.className='label-results'
   r.el.append(results)
   r.labelResults=results
   r.words=Array.from(svg.querySelectorAll('text'),(text,index)=>{
    const rect=masks[index]
    const cx=rect.x.baseVal.value+rect.width.baseVal.value/2
    const cy=rect.y.baseVal.value+rect.height.baseVal.value/2
    return {text,rect,pos:[y+h/2-cy*scale,x-w/2+cx*scale],height:rect.height.baseVal.value*scale}
   })
  }
  r.image.on('click',()=>{if(!detailed()||current!==r)focus(r)})
  r.label=L.marker(r.center,{title:r.name,icon:L.divIcon({className:'sheet-label',html:'',iconSize:[1,1]})}).on('click',()=>focus(r))
  r.el.querySelector('.jump').onclick=ev=>{
   ev.preventDefault()
   search.value=''
   focus(r)
  }
  for(const li of r.el.querySelectorAll('li')){
   const e={...li.dataset,area:r,el:li,pos:r.center}
   e.key=r.id+'/'+e.id
   entries.push(e);r.entries.push(e)
   const cat=cats.get(e.cat),symbol=cat.querySelector('.sw')
   const tick=document.createElement('input')
   tick.type='checkbox';tick.setAttribute('aria-label',t('完成 ','Complete ')+li.querySelector('.spot').textContent)
   tick.onchange=()=>{
    if(tick.checked)done.add(e.key);else done.delete(e.key)
    try{localStorage.setItem(key,JSON.stringify([...done]))}catch{}
    refresh()
   }
   e.tick=tick;li.prepend(tick)
   li.querySelector('.spot').onclick=ev=>{ev.preventDefault();focus(r,e)}
   if(e.x!==''&&e.y!==''){
    e.pos=[y+h/2-e.y*scale,x-w/2+e.x*scale]
    const icon=L.divIcon({className:'soul-point',iconSize:[32,32],html:'<span class="pin" style="--pin:'+symbol.style.background+'">'+symbol.textContent+'</span>'})
    e.pin=L.marker(e.pos,{icon,title:li.querySelector('.spot').textContent,riseOnHover:true}).on('click',()=>{
     state(r,e);refresh();detail(e)
    })
   }
  }
 })
 function toggle(layer,show){
  if(map.hasLayer(layer)!==show){if(show)layer.addTo(map);else layer.remove()}
 }
 function detailed(){return dx*map.getZoomScale(map.getZoom(),0)>Math.min(440,map.getSize().x*.78)}
 function findLabels(r,query){
  if(!r.words)return 0
  if(r.lastQuery===query)return r.labelResults.childElementCount
  r.lastQuery=query
  r.labelResults.replaceChildren()
  const matches=[]
  for(const word of r.words){
   const hit=!!query&&word.text.textContent.includes(query)
   word.rect.classList.toggle('label-match',hit)
   word.text.classList.toggle('label-match',hit)
   if(hit)matches.push(word)
  }
  matches.forEach((word,i)=>{
   const button=document.createElement('button')
   button.textContent='图中文字 · '+word.text.textContent+(matches.length>1?' ('+(i+1)+'/'+matches.length+')':'')
   button.onclick=()=>{
    closePanel()
    map.closePopup()
    state(r,null)
    map.setView(word.pos,Math.min(3,Math.max(.5,Math.log2(40/word.height))),{animate:false})
    refresh()
   }
   r.labelResults.append(button)
  })
  return matches.length
 }
 function refresh(){
  const query=search.value.trim().toLowerCase()
  const zoomed=detailed(),cell=dx*map.getZoomScale(map.getZoom(),0)
  let found=false
  $('#directory').hidden=!query
  for(const r of regions){
   const areaMatch=r.search.toLowerCase().includes(query)
   const open=!!query
   let hits=findLabels(r,r.zh&&$('#translate').checked&&!areaMatch&&!$('#pending').checked?query:'')
   for(const e of r.entries){
    const checked=done.has(e.key)
    const match=(areaMatch||e.search.toLowerCase().includes(query))&&!disabled.has(e.cat)&&(!$('#pending').checked||!checked)
    if(match)hits++
    e.el.hidden=!match||!open
    e.tick.checked=checked
    e.el.classList.toggle('done',checked)
    if(e.pin){
     toggle(e.pin,match&&zoomed)
     const node=e.pin.getElement()
     node?.classList.toggle('marker-completed',checked)
     node?.classList.toggle('marker-active',e===active)
     e.pin.setZIndexOffset(e===active?2000:0)
    }
   }
   r.el.classList.toggle('active',current===r)
   r.el.hidden=!hits&&!areaMatch
   if(!r.el.hidden)found=true
   r.el.querySelector('.links').hidden=!open
   if(r.zh){
    toggle(r.zh,$('#translate').checked)
    r.zh.setOpacity(query&&!hits&&!areaMatch ? .12 : zoomed?1:.85)
   }
   r.image.setOpacity(query&&!hits&&!areaMatch ? .12 : zoomed?1:.85)
   toggle(r.frame,$('#frames').checked)
   toggle(r.label,$('#names').checked)
   if(map.hasLayer(r.label)){
    const width=Math.min(210,Math.max(44,cell*.9))
    const icon=L.divIcon({className:'sheet-label'+(width<140?' compact':'')+(current===r?' selected':''),iconSize:[width,width<130?30:32],html:r.name})
    r.label.setLatLng(zoomed?[r.bounds.getNorth()+28/map.getZoomScale(map.getZoom(),0),r.center[1]]:[r.center[0]-dy*.26,r.center[1]]).setIcon(icon)
   }
  }
  $('.search-empty').hidden=found
 }
 function setCat(id,on){
  if(on)disabled.delete(id);else disabled.add(id)
  const button=cats.get(id)
  button.classList.toggle('off',!on);button.setAttribute('aria-pressed',String(on))
 }
 function filter(){map.closePopup();refresh()}
 for(const [id,b] of cats)b.onclick=()=>{setCat(id,disabled.has(id));filter()}
 $('#all').onclick=()=>{search.value='';$('#pending').checked=false;for(const id of cats.keys())setCat(id,true);filter()}
 $('#none').onclick=()=>{for(const id of cats.keys())setCat(id,false);filter()}
 $('#reset').onclick=()=>focus(current)
 search.oninput=filter
 search.onkeydown=ev=>{
  if(ev.key==='Enter'){
   const r=regions.find(a=>!a.el.hidden)
   if(!r)return
   const item=r.entries.find(e=>!e.el.hidden)
   if(r.search.toLowerCase().includes(search.value.trim().toLowerCase()))focus(r)
   else if(item)focus(r,item)
   else r.labelResults?.querySelector('button')?.click()
  }
 }
 if(!en)$('#translate').onchange=refresh
 for(const id of ['names','frames','pending'])$('#'+id).onchange=filter
 select.onchange=()=>{search.value='';focus(regions.find(r=>r.id===select.value))}
 $('#toggle-side').onclick=()=>app.classList.toggle('sidebar-open')
 $('#in').onclick=()=>map.zoomIn()
 $('#out').onclick=()=>map.zoomOut()
 $('#home').onclick=()=>focus(null)
 $('#fit').onclick=()=>focus(current)
 $('#full').onclick=async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen();else await app.requestFullscreen()}
  catch{$('#full').hidden=true}
 }
 if(!document.fullscreenEnabled)$('#full').hidden=true
 document.addEventListener('fullscreenchange',()=>{$('#full').textContent=document.fullscreenElement?t('退出','Exit'):t('全屏','Fullscreen')})
 document.addEventListener('keydown',ev=>{if(ev.key==='Escape')closePanel()})
 map.on('zoomend',refresh)
 map.on('click',closePanel)
 new ResizeObserver(()=>{map.invalidateSize();refresh()}).observe($('#map'))
 const params=new URLSearchParams(location.search)
 const start=regions.find(r=>r.id===params.get('map'))
 focus(start,start?.entries.find(e=>e.id===params.get('marker')))
})()
