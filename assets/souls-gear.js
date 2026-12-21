(()=>{
 const bar=document.querySelector('.gear-search')
 const input=bar.querySelector('input')
 const entries=Array.from(document.querySelectorAll('.gear-entry'),el=>[el,(el.dataset.keywords+' '+el.textContent).toLowerCase()])
 function filter(){
  const query=input.value.trim().toLowerCase().replace('＋','+')
  const rank=document.getElementById('ring-ranks')&&/^\+[123]$/.test(query)
  let shown=0
  for(const [el,text] of entries){
   el.hidden=rank?!el.querySelector('h2').textContent.trim().endsWith(query):!text.includes(query)
   if(!el.hidden)shown++
  }
  bar.querySelector('output').textContent=shown+' / '+entries.length
 }
 input.addEventListener('input',filter)
 window.addEventListener('hashchange',()=>{input.value='';filter();document.getElementById(location.hash.slice(1))?.scrollIntoView()})
 bar.hidden=false
 filter()
})()
