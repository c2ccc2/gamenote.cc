(()=>{
 const en=document.documentElement.lang==='en';
 for(const panel of document.querySelectorAll('.ori-times')){
   const key='ori-times-v1:'+panel.closest('section').id;
   const inputs=[...panel.querySelectorAll('input')],out=panel.querySelector('output');
   const hint=en?'Use seconds or m:ss.sss. Clear to remove.':'可填秒数或分:秒.毫秒，清空即删除。';
   function parse(el){
     const v=el.value.trim().replace('：',':').replace(',','.');
     if(!v)return null;
     const match=/^(?:(\d{1,3}):([0-5]\d)|(\d{1,6}))(?:\.(\d{1,3}))?$/.exec(v);
     if(!match)return NaN;
     return ((Number(match[1]||0)*60+Number(match[2]||match[3]))*1000+Number((match[4]||'').padEnd(3,'0')))||NaN;
   }
   function render(){
     const [target,best]=inputs.map(parse);
     const diff=best-target;
     out.textContent=[target,best].some(Number.isNaN)?(en?'Enter a positive time such as 32.450 or 0:32.450.':'请输入有效时间，如 32.450 或 0:32.450。'):
       !target||!best?hint:diff===0?(en?'Tied. Aim faster.':'平局，还需提速。'):
       (diff>0?(en?'Behind by ':'落后 '):(en?'Ahead by ':'领先 '))+(Math.abs(diff)/1000).toFixed(3)+(en?' s':' 秒');
   }
   for(const [i,el] of inputs.entries()){
     try{el.value=localStorage.getItem(key+':'+i)||''}catch{}
     el.oninput=()=>{
       render();
       if(Number.isNaN(parse(el)))return;
       try{
         if(el.value)localStorage.setItem(key+':'+i,el.value);
         else localStorage.removeItem(key+':'+i);
       }catch{out.textContent+=en?' Session only.':' 仅本页有效。'}
     };
   }
   render();panel.hidden=false;
 }
})();
