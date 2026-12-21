(()=>{
 const key='blasphemous-progress';
 const boxes=[...document.querySelectorAll('input[data-pin]')];
 let done=new Set();
 const ids=box=>[box.dataset.pin,box.dataset.pair].map(id=>box.dataset.prefix+id);
 function refresh(){
  try{done=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{}
  for(const box of boxes)box.checked=ids(box).some(id=>done.has(id));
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
