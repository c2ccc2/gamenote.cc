(() => {
 const root=document.querySelector('[data-tracker]');
 if(!root)return;
 const key='ori-progress-v1:'+root.dataset.tracker;
 const boxes=[...root.querySelectorAll('input[type=checkbox]')];
 const bar=root.querySelector('.ori-progress'),filter=bar.querySelector('button');
 const en=document.documentElement.lang==='en';
 let pending=false;
 const links=[...root.querySelectorAll('[data-light]')].map(a=>[a,document.getElementById(a.hash.slice(1)).querySelector('input')]);
 const groups=[...root.querySelectorAll('[data-area-count]')].map(counter=>{
   const heading=document.getElementById(counter.closest('a').hash.slice(1));
   const intro=heading.nextElementSibling,grid=intro.nextElementSibling;
   return {counter,parts:[heading,intro,grid,grid.nextElementSibling],items:[...grid.querySelectorAll('.ori-tick input')]};
 });
 function paint(){
   for(const [a,b] of links){
     a.classList.toggle('done',b.checked);
     a.hidden=pending&&b.checked;
     a.setAttribute('aria-label',a.textContent+(b.checked?(en?' completed':' 已完成'):''));
   }
   root.querySelectorAll('.ori-light li').forEach(row=>row.hidden=!row.querySelector('[data-light]:not([hidden])'));
   boxes.forEach(b=>b.closest('section').hidden=pending&&b.checked);
   for(const {counter,parts,items} of groups){
     const done=items.filter(b=>b.checked).length;
     counter.textContent=done+' / '+items.length;
     parts.forEach(el=>el.hidden=pending&&done===items.length);
   }
   bar.querySelector('output').textContent=(en?'Completed ':'已完成 ')+boxes.filter(b=>b.checked).length+' / '+boxes.length;
   filter.textContent=pending?(en?'Show all':'全部显示'):(en?'Show unfinished':'只看未完成');
   filter.setAttribute('aria-pressed',String(pending));
 }
 function load(){
   try{
     const saved=new Set(JSON.parse(localStorage.getItem(key)||'[]'));
     boxes.forEach(b=>b.checked=saved.has(b.value));
   }catch{bar.querySelector('small').textContent=en?'Session only':'仅本页有效'}
   paint();
 }
 boxes.forEach(b=>{
   b.parentElement.hidden=false;
   b.onchange=()=>{
     try{localStorage.setItem(key,JSON.stringify(boxes.filter(c=>c.checked).map(c=>c.value)))}
     catch{bar.querySelector('small').textContent=en?'Session only':'仅本页有效'}
     paint();
   };
 });
 filter.onclick=()=>{pending=!pending;paint()};
 function reveal(){
   const target=document.getElementById(location.hash.slice(1));
   if(pending&&target&&root.contains(target)&&target.closest('[hidden]')){
     pending=false;paint();target.scrollIntoView();
   }
 }
 root.querySelectorAll('nav a').forEach(a=>a.onclick=()=>{
   if(!groups.length||document.getElementById(a.hash.slice(1))?.hidden){pending=false;paint()}
 });
 window.addEventListener('hashchange',reveal);
 window.addEventListener('storage',load);
 window.addEventListener('pageshow',load);
 bar.hidden=false;load();
})();
