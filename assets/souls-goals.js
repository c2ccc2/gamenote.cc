(()=>{
 const bar=document.querySelector('[data-goals]')
 const filter=bar.querySelector('input')
 const zh=document.documentElement.lang.startsWith('zh')
 let saved=true
 const scope=bar.closest('[data-goal-list]')||document
 const entries=Array.from(scope.querySelectorAll('.gear-entry'),section=>{
  const title=section.querySelector('h2')
  const box=document.createElement('input')
  box.type='checkbox'
  const key='gamenote:'+bar.dataset.goals+':'+section.id
  try{box.checked=localStorage.getItem(key)==='1'}catch{saved=false}
  const label=document.createElement('label')
  label.append(box,' ',title.textContent)
  title.replaceChildren(label)
  box.onchange=()=>{
   try{localStorage.setItem(key,box.checked?'1':'0')}catch{saved=false}
   update()
  }
  return {section,box}
 })
 function update(){
  let count=0
  for(const {section,box} of entries){
   if(box.checked)count++
   section.hidden=filter.checked&&box.checked
  }
  bar.querySelector('output').textContent=(zh?'已完成 ':'Completed ')+count+' / '+entries.length+
   (saved?(zh?' · 保存在本机浏览器':' · Saved in this browser'):(zh?' · 仅本页有效':' · This page only'))
 }
 filter.onchange=update
 bar.hidden=false
 update()
})()
