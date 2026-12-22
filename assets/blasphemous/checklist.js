(()=>{
 const key='blasphemous-progress';
 const boxes=[...document.querySelectorAll('input[data-pin]')];
 let done=new Set();
 const wall=document.querySelector('.oss-wall');
 if(wall)for(const pin of wall.querySelectorAll('a')){
  pin.onclick=event=>{
   if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
   event.preventDefault();
   wall.querySelector('[aria-current]')?.removeAttribute('aria-current');
   pin.setAttribute('aria-current','true');
   const row=document.querySelector(pin.hash);
   const name=document.createElement('strong');
   name.textContent=pin.title;
   const link=document.createElement('a');
   link.href=pin.hash;
   link.textContent=document.documentElement.lang==='en'?'Checklist':'查看收集条目';
   const detail=document.querySelector('#oss-detail');
   detail.replaceChildren(name,row.querySelector('p').cloneNode(true),row.querySelector('a').cloneNode(true),' · ',link);
   detail.scrollIntoView({block:'nearest'});
  };
 }
 const ids=box=>[box.dataset.pin,box.dataset.pair].map(id=>box.dataset.prefix+id);
 function refresh(){
  try{done=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{}
  for(const box of boxes)box.checked=ids(box).some(id=>done.has(id));
  if(wall)for(const box of boxes)wall.querySelector('[href="#'+box.closest('li').id+'"]').classList.toggle('checked',box.checked);
  document.querySelector('#collect-count').textContent=(document.documentElement.lang==='en'?'Collected on this device ':'本机已收集 ')+boxes.filter(b=>b.checked).length+' / '+boxes.length;
 }
 for(const box of boxes)box.onchange=()=>{
  const checked=box.checked;
  refresh();
  for(const id of ids(box))checked?done.add(id):done.delete(id);
  try{localStorage.setItem(key,JSON.stringify([...done]))}catch{}
  refresh();
 };
 addEventListener('storage',refresh);
 addEventListener('pageshow',refresh);
 refresh();
})();
