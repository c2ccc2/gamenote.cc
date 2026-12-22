(()=>{
 const bar=document.querySelector('#spell-progress')
 const missing=bar.querySelector('input')
 const search=document.querySelector('.gear-search input[type=search]')
 const zh=document.documentElement.lang.startsWith('zh')
 let saved=true
 const rows=Array.from(document.querySelectorAll('[data-school]'),entry=>{
  const key='gamenote:ds1:spell:'+entry.id
  const box=document.createElement('input')
  box.type='checkbox'
  try{box.checked=localStorage.getItem(key)==='1'}catch{saved=false}
  box.onchange=()=>{
   try{localStorage.setItem(key,box.checked?'1':'0')}catch{saved=false}
   refresh()
  }
  const label=document.createElement('label')
  label.append(box,zh?' 已收集':' Collected')
  entry.querySelector('.soul-card').prepend(label)
  return {entry,box}
 })
 function refresh(){
  const counts=[0,0,0,0]
  for(const {entry,box} of rows){
   if(box.checked)counts[entry.dataset.pack==='dlc'?3:+entry.dataset.school]++
   entry.dataset.collected=missing.checked&&box.checked?'hide':''
  }
  const labels=zh?['魔法','奇迹','咒术','DLC']:['Sorceries','Miracles','Pyromancies','DLC']
  bar.querySelector('output').textContent=labels.map((s,i)=>s+' '+counts[i]+'/'+[24,23,19,5][i]).join(' · ')+(saved?'':zh?' · 仅本页有效':' · This page only')
  search.dispatchEvent(new Event('input'))
 }
 missing.onchange=refresh
 window.addEventListener('hashchange',()=>{missing.checked=false;refresh()})
 bar.hidden=false
 refresh()
})()
