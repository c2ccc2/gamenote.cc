(()=>{
 if(!window.L)return
 const el=document.querySelector('#atlas'),img=el.querySelector('img'),h=+el.dataset.h
 const bounds=[[0,0],[h,+el.dataset.w]]
 const zh=el.querySelector('.map-zh')
 zh?.remove()
 img.remove()
 const map=L.map(el,{crs:L.CRS.Simple,minZoom:-6,maxZoom:5,zoomSnap:.25})
 L.imageOverlay(img.src,bounds).addTo(map)
 if(zh){
  const layer=L.svgOverlay(zh,bounds).addTo(map)
  document.querySelector('#translate').onchange=e=>{
   e.target.checked?layer.addTo(map):layer.remove()
   filter()
  }
 }
 const fit=()=>map.fitBounds(bounds)
 fit()
 const filters=document.querySelector('#filters'),select=filters.querySelector('select'),input=filters.querySelector('input[type=search]')
 filters.hidden=false
 document.querySelector('#fit').onclick=fit
 const rows=Array.from(document.querySelectorAll('#spots li'),li=>{
 const {x,y,color,type}=li.dataset
 if(!Array.from(select.options).some(o=>o.value===type))select.add(new Option(type,type))
 if(!x)return {li}
 const p=[h-y,+x],label=li.firstChild.textContent
 const popup=li.firstChild.cloneNode(true)
 for(const detail of li.querySelectorAll('a'))popup.append(document.createElement('br'),detail.dataset.info,document.createElement('br'),detail.cloneNode(true))
 const icon=L.divIcon({className:'',iconSize:[26,26],html:'<span class="soul-pin" style="background:'+color+'"></span>'})
 const pin=L.marker(p,{icon,title:label,riseOnHover:true}).addTo(map).bindPopup(popup)
 pin.on('popupopen',()=>{language.hash=li.id})
 const button=document.createElement('button')
 button.textContent=label
 button.onclick=()=>{map.setView(p,Math.max(map.getZoom(),1),{animate:false});pin.openPopup();el.scrollIntoView({block:'nearest'})}
 li.firstChild.replaceWith(button)
 return {li,pin}
 })
 const language=document.querySelector('.classic-language-switch a:not([aria-current])')
 const locate=()=>{
  language.hash=location.hash
  const target=document.getElementById(decodeURIComponent(location.hash.slice(1)))
  target?.querySelector('button')?.click()
 }
 window.addEventListener('hashchange',locate)
 locate()
 const results=document.createElement('div')
 results.className='label-results'
 results.setAttribute('aria-live','polite')
 filters.after(results)
 const boxes=zh?.querySelectorAll('rect')
 const labels=Array.from(zh?.querySelectorAll('text')||[],(text,i)=>({
  text,box:boxes[i],name:text.textContent.trim()
 }))
 function filter(){
  const q=input.value.trim().toLowerCase()
  for(const {li,pin} of rows){
   li.hidden=!!((select.value&&li.dataset.type!==select.value)||!li.textContent.toLowerCase().includes(q))
   if(pin)li.hidden?pin.remove():pin.addTo(map)
  }
  results.replaceChildren()
  const enabled=!!(q&&!select.value&&zh&&document.querySelector('#translate').checked)
  for(const {text,box,name} of labels){
   const match=enabled&&name.toLowerCase().includes(q)
   box.classList.toggle('label-match',match)
   text.classList.toggle('label-match',match)
   if(!match)continue
   const button=document.createElement('button')
   button.textContent=name
   button.onclick=()=>{
    const height=box.height.baseVal.value
    const center=[h-box.y.baseVal.value-height/2,box.x.baseVal.value+box.width.baseVal.value/2]
    map.closePopup()
    map.setView(center,Math.max(.5,Math.min(3,Math.log2(40/height))),{animate:false})
    el.scrollIntoView({block:'nearest'})
   }
   results.append(button)
  }
  if(results.childElementCount)results.prepend('图中文字 · '+results.childElementCount)
  else if(q&&rows.every(({li})=>li.hidden))results.textContent=zh?'没有匹配项':'No matches'
 }
 input.oninput=select.onchange=filter
 input.onkeydown=e=>{
  if(e.key==='Enter'&&!e.isComposing)(results.querySelector('button')||document.querySelector('#spots li:not([hidden]) button'))?.click()
 }
 filter()
})()
