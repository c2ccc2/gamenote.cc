(()=>{
 const en=document.documentElement.lang==='en';
 for(const panel of document.querySelectorAll('.ori-times')){
   const key='ori-times-v1:'+panel.closest('section').id;
   const inputs=[...panel.querySelectorAll('input')],out=panel.querySelector('output');
   const hint=en?'Enter seconds, e.g. 32.450. Clear to remove.':'按秒填写，如 32.450。清空即可删除。';
   function render(){
     const [target,best]=inputs.map(el=>Math.round(el.valueAsNumber*1000));
     const diff=best-target;
     out.textContent=inputs.some(el=>!el.validity.valid)?(en?'Use positive times with up to three decimal places.':'请输入正数，最多三位小数。'):
       !target||!best?hint:diff===0?(en?'Tied. Aim faster.':'平局，还需提速。'):
       (diff>0?(en?'Behind by ':'落后 '):(en?'Ahead by ':'领先 '))+(Math.abs(diff)/1000).toFixed(3)+(en?' s':' 秒');
   }
   for(const [i,el] of inputs.entries()){
     try{el.value=localStorage.getItem(key+':'+i)||''}catch{}
     el.oninput=()=>{
       render();
       if(!el.validity.valid)return;
       try{
         if(el.value)localStorage.setItem(key+':'+i,el.value);
         else localStorage.removeItem(key+':'+i);
       }catch{out.textContent+=en?' Session only.':' 仅本页有效。'}
     };
   }
   render();panel.hidden=false;
 }
})();
