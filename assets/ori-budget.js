(()=>{
  const root=document.getElementById('ori-budget');
  if(!root)return;
  const en=document.documentElement.lang==='en';
  const groups=[...root.querySelectorAll('fieldset')];
  const cash=root.querySelector('input');
  const cart=[...root.querySelectorAll('[data-buy]')];
  const prices=new Map([...root.querySelectorAll('[data-price]')].map(el=>[el.dataset.price,el]));
  const fields=[cash,...cart,...prices.values(),...root.querySelectorAll('fieldset select,fieldset input')];
  const key='ori-shard-costs-v1:';
  function name(el){
    if(el===cash)return key+'cash';
    if(el.dataset.buy)return key+'buy:'+el.dataset.buy;
    if(el.dataset.price)return key+'price:'+el.dataset.price;
    const group=el.closest('fieldset');
    return key+group.dataset.shard+':'+[...group.querySelectorAll('select,input')].indexOf(el);
  }
  function unavailable(){
    root.querySelector('small').textContent=en?'Storage unavailable. Changes are temporary.':'浏览器存储不可用，本页修改仅临时有效。';
  }
  function paint(){
    let total=0,left=0,missing=0;
    for(const group of groups){
      const level=Number(group.querySelector('select').value);
      group.querySelectorAll('input').forEach((el,i)=>{
        el.disabled=i+1<level;
        if(el.disabled)return;
        left++;
        if(el.value===''||!el.validity.valid)missing++;
        else total+=el.valueAsNumber;
      });
    }
    let text=en?'Upgrades left '+left+' · Known cost '+total+' · Unpriced '+missing:
      '剩余 '+left+' 次 · 已知费用 '+total+' · 待填 '+missing+' 项';
    const buy=cart.reduce((n,el)=>{
      if(!el.checked)return n;
      const price=prices.get(el.dataset.buy);
      if(!price.validity.valid){missing++;return n}
      return n+Number(price.value||el.value);
    },0);
    total+=buy;
    if(!groups.length)text=en?'Purchases '+buy:'初购 '+buy;
    else if(buy)text+=(en?' · Purchases '+buy+' · Known total ':' · 初购 '+buy+' · 已知合计 ')+total;
    if(cash.value!==''&&cash.validity.valid&&(left||buy)){
      const gap=total-cash.valueAsNumber;
      if(gap>0)text+=en?' · Need at least '+gap:' · 至少还差 '+gap;
      else if(!missing)text+=en?' · Balance '+(-gap):' · 预计剩余 '+(-gap);
    }
    if(fields.some(el=>!el.disabled&&!el.validity.valid))text+=en?' · Use whole numbers from 0 to 99999999.':' · 请输入 0 到 99999999 的整数。';
    root.querySelector('output').textContent=text;
  }
  function load(){
    try{
      for(const el of fields){
        if(el.dataset.buy){el.checked=localStorage.getItem(name(el))==='1';continue}
        el.value=localStorage.getItem(name(el))??(el.tagName==='SELECT'?'1':'');
        if(el.selectedIndex===-1)el.selectedIndex=0;
      }
    }catch{unavailable()}
    paint();
  }
  root.addEventListener('input',({target:el})=>{
    if(!fields.includes(el))return;
    paint();
    try{
      if(el.dataset.buy)localStorage.setItem(name(el),el.checked?'1':'0');
      else if(!el.validity.valid||el.value==='')localStorage.removeItem(name(el));
      else localStorage.setItem(name(el),el.value);
    }catch{unavailable()}
  });
  window.addEventListener('pageshow',load);
  window.addEventListener('storage',event=>{if(!event.key||event.key.startsWith(key))load()});
  load();root.hidden=false;
})();
