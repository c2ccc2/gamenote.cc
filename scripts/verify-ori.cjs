const {WebSocket}=require("undici");
const http = require('node:http'), fs = require('node:fs'), path = require('node:path');
const {spawn}=require('node:child_process'), assert=require('node:assert/strict');
const guidePages=[['',0],['/inkwater-marsh',4],['/howls-den',4],['/abilities',12],['/silent-woods',5],['/ku-flight',5],['/wisps',5],['/tree-keeper',3],['/family-reunion',3],['/wellspring-glades',4],['/wellspring',5],['/mill-escape',6],['/hand-to-hand',11],['/lost-compass',3],['/kwoloks-hollow',7],['/horn-beetle',4],['/bash',5],['/marsh-return',4],['/spirit-arc',5],['/fang',3],['/howl',3],['/regional-maps',0],['/world-map',0]];
for(const [key,,,entries] of Object.values(require('./lib/ori-progression.cjs').chapters)){
  guidePages.push(['/'+key,entries.length]);
}
for(const [key,rows] of Object.entries(require('./lib/ori-field.cjs').records)){
  if(key!=='hand-to-hand')guidePages.push(['/'+key,rows.length]);
}
require('./lib/ori-maps.cjs');
for(const [key,count] of Object.entries(require('./lib/ori-collections.cjs').counts))guidePages.push(['/'+key,count]);
for(const [key,count] of Object.entries(require('./lib/ori-completion.cjs').counts))guidePages.push(['/'+key,count]);
require('./verify-ori-plan.cjs');
require('./lib/verify-ori-links.cjs')(guidePages);
if(process.argv.includes('--static'))process.exit(0);
const server=http.createServer((req,res)=>{
 const file=path.join(process.cwd(),new URL(req.url,'http://localhost').pathname);
 try {res.setHeader('Content-Type',file.endsWith('.css')?'text/css':file.endsWith('.js')?'text/javascript':file.endsWith('.webp')?'image/webp':file.endsWith('.png')?'image/png':file.endsWith('.jpg')?'image/jpeg':'text/html; charset=utf-8');res.end(fs.readFileSync(file));}
 catch {res.writeHead(404).end();}
});
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const profile=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'ori-browser-'));
 const chrome=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--disable-gpu','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
 try{
  const portFile=path.join(profile,'DevToolsActivePort');
  for(let i=0;i<100&&!fs.existsSync(portFile);i++)await delay(100);
  const port=fs.readFileSync(portFile,'utf8').split(/\r?\n/)[0];
  const targets=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
  const ws=new WebSocket(targets.find(t=>t.type==='page').webSocketDebuggerUrl);
  await new Promise((resolve,reject)=>{ws.onopen=resolve;ws.onerror=reject});
  let id=0;const pending=new Map();
  ws.onmessage=event=>{const msg=JSON.parse(event.data);if(pending.has(msg.id)){pending.get(msg.id)(msg);pending.delete(msg.id)}};
  const send=(method,params={})=>new Promise((resolve,reject)=>{const n=++id;pending.set(n,msg=>msg.error?reject(new Error(JSON.stringify(msg.error))):resolve(msg.result));ws.send(JSON.stringify({id:n,method,params}))});
  await send('Emulation.setScriptExecutionDisabled',{value:true});
  for(const width of process.argv.includes('--focused')?[]:[1280,768,390]){
   await send('Emulation.setDeviceMetricsOverride',{width,height:850,deviceScaleFactor:1,mobile:false});
   for(const locale of ['','/en'])for(const [slug,count] of guidePages){
    if(process.argv.includes('--shards')&&!['/shards','/twillen','/shard-upgrades','/spirit-trials'].includes(slug))continue;
    if(process.argv.includes('--collections')&&!Object.hasOwn(require('./lib/ori-collections.cjs').counts,slug.slice(1)))continue;
    if(process.argv.includes('--completion')&&!['/completion','/achievements','/secrets',''].includes(slug))continue;
    const url='http://127.0.0.1:'+server.address().port+locale+'/games/ori-and-the-will-of-the-wisps'+slug+'.html';
    await send('Page.navigate',{url});await delay(200);
    const result=await send('Runtime.evaluate',{expression:'({title:document.title,width:document.documentElement.scrollWidth,entries:document.querySelectorAll("main .ori-note,main .ori-table tbody tr").length,links:document.querySelectorAll("main a").length,ready:document.readyState})',returnByValue:true});
    if(slug==='/gorlek-ore')assert.equal((await send('Runtime.evaluate',{expression:'document.querySelectorAll(".ori-ore li").length',returnByValue:true})).result.value,40);
    if(slug==='/shard-upgrades'||slug==='/shards'){
      const expression=slug==='/shards'?'[document.querySelectorAll(".ori-tier").length,document.querySelectorAll(".ori-tier a").length]':'[document.querySelectorAll(".ori-fixed-shards a").length,[...document.querySelectorAll(".ori-table tbody th")].reduce((n,th)=>n+Number(th.textContent.match(/[0-9]+/)[0])-1,0)]';
      const tiers=await send('Runtime.evaluate',{expression,returnByValue:true});
      assert.deepEqual(tiers.result.value,slug==='/shards'?[31,14]:[17,22]);
    }
    if(slug==='/shards'||slug==='/twillen'){
      const prices=await send('Runtime.evaluate',{expression:'[...document.querySelectorAll(".ori-price strong")].map(el=>Number(el.textContent.match(/[0-9]+/)[0])).sort((a,b)=>a-b)',returnByValue:true});
      assert.deepEqual(prices.result.value,[200,200,200,200,250,300,300,2200]);
    }
    if(slug==='/combat-shrines'){
      const shrines=await send('Runtime.evaluate',{expression:'[...document.querySelectorAll(".ori-shrine")].filter(el=>el.textContent.length>60&&el.parentElement.querySelector("a[href*=spirit-wells]")).length',returnByValue:true});
      assert.equal(shrines.result.value,5);
    }
    if(slug==='/spirit-trials'){
      const races=await send('Runtime.evaluate',{expression:'[...document.querySelectorAll(".ori-race")].filter(r=>r.textContent.length>30&&r.previousElementSibling.querySelectorAll("a").length===2).length',returnByValue:true});
      assert.equal(races.result.value,8);
      const demos=await send('Runtime.evaluate',{expression:'[...document.querySelectorAll(".ori-trial-demo")].map(a=>a.closest("section").id+new URL(a.href).search).sort()',returnByValue:true});
      assert.deepEqual(demos.result.value,['Rb1a?p=8','Rd1a?p=6','Ri1a?p=1','Rk1a?p=2','Rl1a?p=7','Rs1a?p=4','Rt1a?p=5','Rw1a?p=3']);
    }
    if(slug==='/spirit-wells'){
      const trips=await send('Runtime.evaluate',{expression:'document.querySelectorAll(".ori-well-trip + p a").length',returnByValue:true});
      assert.equal(trips.result.value,17);
    }
    if(slug==='/spirit-light'){
      const pins=await send('Runtime.evaluate',{expression:'new Set([...document.querySelectorAll("[data-light]")].filter(a=>document.getElementById(a.hash.slice(1))?.querySelector("h3 a")?.textContent.startsWith(a.textContent)).map(a=>a.hash)).size',returnByValue:true});
      assert.equal(pins.result.value,149);
      const marsh=await send('Runtime.evaluate',{expression:'[...document.querySelectorAll(".ori-marsh-check")].filter(p=>p.textContent.length>30&&p.querySelector("a[href*=point]")).length',returnByValue:true});
      assert.equal(marsh.result.value,16);
      const hollow=await send('Runtime.evaluate',{expression:'[...document.querySelectorAll(".ori-hollow-check")].filter(p=>p.textContent.length>30&&p.querySelector("a[href*=point]")).length',returnByValue:true});
      assert.equal(hollow.result.value,14);
      const glades=await send('Runtime.evaluate',{expression:'[...document.querySelectorAll(".ori-glades-groups a")].filter(a=>document.getElementById(a.hash.slice(1))?.querySelector(".ori-glades-check a[href*=point]")).map(a=>a.hash)',returnByValue:true});
      assert.equal(new Set(glades.result.value).size,18);
      const mill=await send('Runtime.evaluate',{expression:'[...document.querySelectorAll(".ori-mill-groups a")].filter(a=>document.getElementById(a.hash.slice(1))?.querySelector(".ori-mill-check a[href*=point]")).map(a=>a.hash)',returnByValue:true});
      assert.equal(new Set(mill.result.value).size,16);
      const woods=await send('Runtime.evaluate',{expression:'[...document.querySelectorAll(".ori-woods-groups a")].filter(a=>document.getElementById(a.hash.slice(1))?.querySelector(".ori-woods-check a[href*=point]")).map(a=>a.hash)',returnByValue:true});
      assert.equal(new Set(woods.result.value).size,15);
      const pools=await send('Runtime.evaluate',{expression:'[...document.querySelectorAll(".ori-pools-groups a")].filter(a=>document.getElementById(a.hash.slice(1))?.querySelector(".ori-pools-check a[href*=point]")).map(a=>a.hash)',returnByValue:true});
      assert.equal(new Set(pools.result.value).size,18);
      const reach=await send('Runtime.evaluate',{expression:'[...document.querySelectorAll(".ori-reach-groups a")].filter(a=>document.getElementById(a.hash.slice(1))?.querySelector(".ori-reach-check a[href*=point]")).map(a=>a.hash)',returnByValue:true});
      assert.equal(new Set(reach.result.value).size,20);
      const checks=await send('Runtime.evaluate',{expression:'[...document.querySelectorAll("section p[class$=-check]")].filter(p=>p.textContent.length>25&&p.querySelector("a[href*=point]")).map(p=>p.closest("section").id)',returnByValue:true});
      assert.equal(new Set(checks.result.value).size,149);
      const extra=await send('Runtime.evaluate',{expression:'[...document.querySelectorAll(".ori-extra-groups a")].filter(a=>document.getElementById(a.hash.slice(1))?.querySelector(".ori-landmark-check")).map(a=>a.hash)',returnByValue:true});
      assert.equal(new Set(extra.result.value).size,32);
      const millWell=await send('Runtime.evaluate',{expression:'document.getElementById("Sg18").querySelector("a[href*=spirit-wells]").hash',returnByValue:true});
      assert.equal(millWell.result.value,'#Tw1');
      const routes=await send('Runtime.evaluate',{expression:'[...document.querySelectorAll(".ori-light-route")].filter(r=>r.textContent.length>35 && [...r.querySelectorAll("a")].every(a=>document.getElementById(a.hash.slice(1))?.querySelector("h3 a")?.textContent.startsWith(a.textContent))).length',returnByValue:true});
      assert.equal(routes.result.value,11);
    }
    if(slug==='/regional-maps'){
      const stat=await send('Runtime.evaluate',{expression:'[document.querySelectorAll("main svg").length,document.querySelectorAll("main a[href*=point]").length,document.querySelectorAll("main svg a").length]',returnByValue:true});
      assert.deepEqual(stat.result.value,[12,388,388]);
    }
    const info=result.result.value;assert(info&&info.title.includes('GAME NOTE'),url);assert.equal(info.entries,count,url);assert(info.width<=width,url+' overflow '+info.width);assert(info.links>=2,url);
   }
  }
  await send('Emulation.setScriptExecutionDisabled',{value:false});
  const evaluate=async expression=>(await send('Runtime.evaluate',{expression,returnByValue:true})).result.value;
  await send('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+'/games/ori-and-the-will-of-the-wisps/twillen.html'});
  for(let i=0;i<40;i++){
    await delay(100);
    if(await evaluate('!!document.querySelector("#ori-budget:not([hidden])")'))break;
  }
  assert.equal(await evaluate('document.querySelectorAll("[data-buy]").length'),8);
  await evaluate('document.querySelectorAll("[data-buy]").forEach(el=>el.click())');
  assert.equal(await evaluate('document.querySelector("#ori-budget output").textContent'),'初购 3850');
  await evaluate('const price=document.querySelector("[data-price]");price.value=250;price.dispatchEvent(new Event("input",{bubbles:true}))');
  assert.equal(await evaluate('document.querySelector("#ori-budget output").textContent'),'初购 3900');
  assert(await evaluate('document.documentElement.scrollWidth<=innerWidth'));
  for(const locale of ['','/en']){
    const url='http://127.0.0.1:'+server.address().port+locale+'/games/ori-and-the-will-of-the-wisps/shard-upgrades.html';
    await send('Page.navigate',{url});
    for(let i=0;i<40;i++){
      await delay(100);
      if(await evaluate('!!document.querySelector("#ori-budget:not([hidden])")'))break;
    }
    assert.equal(await evaluate('document.querySelectorAll("#ori-budget fieldset input").length'),22);
    await evaluate('window.fillBudget=(el,v)=>{el.value=v;el.dispatchEvent(new Event("input",{bubbles:true}))};window.budget=document.querySelector("#ori-budget")');
    if(!locale){
      assert.equal(await evaluate('budget.querySelector("[data-price]").value'),'250');
      await evaluate('fillBudget(budget.querySelector("[data-price]"),"");fillBudget(budget.querySelector("input"),50);fillBudget(budget.querySelector("fieldset input"),125)');
      assert.match(await evaluate('budget.querySelector("output").textContent'),/待填 21 项.*已知合计 3975.*至少还差 3925/);
    }else{
      assert.match(await evaluate('budget.querySelector("output").textContent'),/Unpriced 21.*Known total 3975.*Need at least 3925/);
      await evaluate('budget.querySelectorAll("[data-buy]:checked").forEach(el=>el.click())');
      await evaluate('fillBudget(budget.querySelector("select"),2)');
      assert.match(await evaluate('budget.querySelector("output").textContent'),/left 21.*Known cost 0.*Unpriced 21/);
      await evaluate('budget.querySelectorAll("fieldset input:enabled").forEach(el=>fillBudget(el,2))');
      assert.match(await evaluate('budget.querySelector("output").textContent'),/Balance 8/);
      await evaluate('budget.querySelectorAll("select").forEach(el=>fillBudget(el,el.options.length))');
      assert.match(await evaluate('budget.querySelector("output").textContent'),/left 0.*Known cost 0.*Unpriced 0/);
    }
    assert(await evaluate('document.documentElement.scrollWidth<=innerWidth'));
  }
  for(const [key,count] of Object.entries({...require('./lib/ori-completion.cjs').counts,...require('./lib/ori-collections.cjs').counts})){
    if(key==='quest-rewards')continue;
    for(const locale of ['','/en']){
      const page='http://127.0.0.1:'+server.address().port+locale+'/games/ori-and-the-will-of-the-wisps/'+key+'.html';
      await send('Page.navigate',{url:page});await delay(400);
      assert.equal(await evaluate('document.querySelectorAll(".ori-tick input").length'),count);
      if(key==='spirit-trials'){
        assert.equal(await evaluate('document.querySelectorAll(".ori-times:not([hidden])").length'),8);
        if(!locale){
          await evaluate('document.querySelector(".ori-times").querySelectorAll("input").forEach((el,i)=>{el.value=i?"61.999":"1:02.000";el.oninput()})');
        }
        assert.equal(await evaluate('document.querySelector(".ori-times output").textContent'),locale?'Ahead by 0.001 s':'领先 0.001 秒');
        assert(await evaluate('document.documentElement.scrollWidth<=innerWidth'));
      }
      if(!locale){
        await evaluate('document.querySelector(".ori-tick input").click();document.querySelector(".ori-progress button").click()');
        assert.equal(await evaluate('document.querySelectorAll("[data-tracker] section[hidden]").length'),1);
        if(key==='spirit-light')assert.equal(await evaluate('document.querySelectorAll("[data-light].done[hidden]").length'),1);
        if(key==='spirit-light'){
          assert.equal(await evaluate('document.querySelectorAll(".ori-hollow-groups [data-light]").length'),14);
          await evaluate('document.querySelector("#Sk1 input").click()');
          await evaluate('document.querySelector("#Sg18 input").click()');
          await evaluate('document.querySelector("#Ss9 input").click()');
          await evaluate('document.querySelector("#Sl3 input").click()');
          await evaluate('document.querySelector("#Sb18 input").click()');
          assert.equal(await evaluate('[...document.querySelectorAll("[data-light][hidden]")].filter(a=>a.hash==="#Sb18").length'),2);
          assert.equal(await evaluate('[...document.querySelectorAll("[data-light][hidden]")].filter(a=>a.hash==="#Sl3").length'),2);
          assert.equal(await evaluate('[...document.querySelectorAll("[data-light][hidden]")].filter(a=>a.hash==="#Ss9").length'),2);
          assert.equal(await evaluate('[...document.querySelectorAll("[data-light][hidden]")].filter(a=>a.hash==="#Sg18").length'),2);
          assert.equal(await evaluate('[...document.querySelectorAll("[data-light][hidden]")].filter(a=>a.hash==="#Sk1").length'),2);
        }
        if(key==='life-cells'){
          assert.match(await evaluate('document.querySelector("[data-area-count]").textContent'),/^1 \/ /);
          await evaluate('document.querySelector(".ori-points").querySelectorAll("input:not(:checked)").forEach(b=>b.click())');
          assert(await evaluate('document.querySelector(".ori-points").offsetHeight===0'));
          await evaluate('document.querySelector("#areas a").click()');
          assert(await evaluate('document.querySelector(".ori-points").offsetHeight>0'));
        }
      }else assert.equal(await evaluate('document.querySelector(".ori-tick input").checked'),true);
    }
  }
  for(const width of [1280,390]){
    const mobile=width===390;
    await send('Emulation.setDeviceMetricsOverride',{width,height:850,deviceScaleFactor:mobile?2:1,mobile});
    await send('Emulation.setTouchEmulationEnabled',{enabled:mobile});
    for(const locale of ['','/en']){
      const url='http://127.0.0.1:'+server.address().port+locale+'/games/ori-and-the-will-of-the-wisps/interactive-map.html';
      await send('Page.navigate',{url});
      for(let retry=0;retry<50;retry++){
        await delay(150);
        if(await evaluate('document.querySelector(".leaflet-image-layer")?.naturalWidth===4096 && !!document.querySelector(".pin")'))break;
      }
      const state=await evaluate('({layers:document.querySelectorAll("[data-layer]").length,pins:document.querySelectorAll(".pin").length,width:document.body.scrollWidth,height:document.body.scrollHeight,img:document.querySelector(".leaflet-image-layer")?.naturalWidth})');
      console.log(width,locale,state);
      assert.equal(state.layers,15);assert(state.pins>0);assert.equal(state.img,4096);assert(state.width<=width&&state.height<=850);
      await evaluate('document.getElementById("none").click()');
      assert.equal(await evaluate('document.querySelectorAll(".pin").length'),0);
      await evaluate('const q=document.getElementById("search");q.value="Double Jump";q.oninput();document.querySelector("#hits button").click()');
      await delay(300);
      assert(await evaluate('!!document.querySelector(".leaflet-popup a[href*=howls-den]")'));
      await evaluate('document.getElementById("reset").click()');
      assert.equal(await evaluate('document.querySelectorAll("[aria-pressed=true]").length'),1);
      await evaluate('document.getElementById("all").click()');
      for(const size of (mobile?[32,40,48]:[28,32,40])){
        const measured=await evaluate('document.querySelector(".pin span").getBoundingClientRect().width');
        assert(Math.abs(measured-size)<1,[size,measured]);
        await evaluate('document.getElementById("plus").click()');await delay(120);
      }
      await evaluate('location.hash="region=i"');await delay(200);
      assert(await evaluate('document.querySelectorAll(".pin").length>0'));
      await evaluate('document.getElementById("only").click()');
      assert(await evaluate('document.getElementById("legend").textContent.startsWith("58 /")'));
    }
  }
  console.log('Ori guide and map checks passed');
}finally{chrome.kill();server.close()}
})();

