(()=>{
 const bar=document.querySelector('.gear-search')
 const input=bar.querySelector('input')
 const category=bar.querySelector('select')
 const entries=Array.from(document.querySelectorAll('.gear-entry'),el=>[el,(el.dataset.keywords+' '+el.textContent).toLowerCase()])
 function filter(){
  const query=input.value.trim().toLowerCase().replace('＋','+')
  const rank=document.getElementById('ring-ranks')&&/^\+[123]$/.test(query)
  let shown=0
  for(const [el,text] of entries){
   const type=category?.value
   const matches=!type||(type==='all'?!!el.dataset.ranged:el.dataset.ranged===type||el.dataset.sword===type)
   el.hidden=el.dataset.collected==='hide'||!matches||(rank?!el.querySelector('h2').textContent.trim().endsWith(query):!text.includes(query))
   if(!el.hidden)shown++
  }
  bar.querySelector('output').textContent=shown+' / '+entries.length
 }
 if(document.getElementById('ring-ranks')){
  const zh=document.documentElement.lang.startsWith('zh')
  const controls=document.createElement('div')
  for(const rank of ['','+1','+2','+3']){
   const button=document.createElement('button')
   button.type='button'
   button.textContent=rank||(zh?'全部':'All')
   button.onclick=()=>{input.value=rank;filter()}
   controls.append(button)
  }
  bar.append(controls)
 }
 input.addEventListener('input',filter)
 category?.addEventListener('change',filter)
 window.addEventListener('hashchange',()=>{input.value='';if(category)category.value='';filter();document.getElementById(location.hash.slice(1))?.scrollIntoView()})
 bar.hidden=false
 filter()
})()
