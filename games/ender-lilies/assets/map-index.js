(function(){
 const form=document.querySelector('[data-room-form]'); if(!form)return;
 const result=document.querySelector('[data-room-result]'); const data=JSON.parse(document.querySelector('#map-source-data').textContent);
 const byRoom=new Map(data.regions.flatMap(region=>region.rooms.map(n=>[n,region])));
 form.addEventListener('submit',event=>{event.preventDefault();const input=form.querySelector('input');const n=Number(input.value);const region=byRoom.get(n);if(!Number.isInteger(n)||!region){result.innerHTML='<p class="notice">请输入 1–168 之间的地图标识。 / Enter a map marker from 1 to 168.</p>';return;}const zh=region.name[0],en=region.name[1];result.innerHTML='<p class="notice">地图标识 #'+n+' 位于 <strong>'+zh+' / '+en+'</strong>。<br><a class="button primary" href="map-'+region.id+'.html?lang='+(document.documentElement.lang==='en'?'en':'zh')+'#room-'+n+'">打开该位置 → / Open location →</a></p>';});
})();
