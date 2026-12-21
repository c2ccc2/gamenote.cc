(()=>{
 const boxes=[...document.querySelectorAll('[data-review]')];
 const en=document.documentElement.lang==='en';
 const key='blasphemous-review:';
 const status=document.getElementById('review-count');
 let available=true;
 function update(){
  const count=boxes.filter(box=>box.checked).length;
  status.textContent=(en?'Checked on this device ':'本机已核对 ')+count+' / '+boxes.length+(available?'':(en?' · Storage unavailable':' · 无法保存进度'));
 }
 function refresh(){
  try{
   const marks=new Set(JSON.parse(localStorage.getItem('blasphemous-progress')||'[]'));
   for(const el of document.querySelectorAll('[data-pairs]')){
    const pins=el.dataset.pairs.split(' ');
    const total=pins.filter(pair=>pair.split(',').some(id=>marks.has(id))).length;
    el.textContent=(en?'Marked on map or list ':'地图或图鉴已标记 ')+total+' / '+pins.length;
   }
   for(const box of boxes)box.checked=localStorage.getItem(key+box.dataset.review)==='1';
  }catch{available=false}
  update();
 }
 for(const box of boxes)box.addEventListener('change',()=>{
  try{localStorage.setItem(key+box.dataset.review,box.checked?'1':'0')}catch{available=false}
  update();
 });
 addEventListener('storage',refresh);
 addEventListener('pageshow',refresh);
 refresh();
})();
