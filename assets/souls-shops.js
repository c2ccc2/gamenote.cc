(()=>{
 const bar=document.querySelector('[data-shops]')
 const input=bar.querySelector('input')
 const shops=[...document.querySelectorAll('[data-shop]')].map(el=>({
  el,link:document.querySelector('.sgrid a[href="#'+el.id+'"]'),
  rows:[...el.querySelectorAll('[data-item]')].map(row=>[row,(el.dataset.shop+' '+row.dataset.item).toLowerCase()])
 }))
 function filter(){
  const query=input.value.trim().toLowerCase()
  let count=0
  for(const {el,link,rows} of shops){
   let matches=0
   for(const [row,key] of rows){
    row.hidden=!key.includes(query)
    if(!row.hidden)matches++
   }
   el.hidden=link.hidden=!matches
   count+=matches
  }
  bar.querySelector('output').textContent=count+(document.documentElement.lang.startsWith('zh')?' 条商品记录':' offers')
 }
 input.oninput=filter
 bar.hidden=false
 filter()
})()
