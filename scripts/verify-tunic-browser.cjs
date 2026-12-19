const http = require('node:http'), fs = require('node:fs'), path = require('node:path');
const {spawn}=require('node:child_process'), assert=require('node:assert/strict');
const root=process.cwd();
const {groups}=require('./lib/tunic-map-integrated.cjs');
const guidePages=[['',0],...groups.flatMap(group=>group[2]).filter(page=>page[0]!=='interactive-map').map(page=>['/'+page[0],page[3].length])];
const server=http.createServer((req,res)=>{
 const file=path.join(root,new URL(req.url,'http://localhost').pathname);
 try {res.setHeader('Content-Type',file.endsWith('.css')?'text/css':file.endsWith('.js')?'text/javascript':file.endsWith('.webp')?'image/webp':file.endsWith('.jpg')?'image/jpeg':'text/html; charset=utf-8');res.end(fs.readFileSync(file));}
 catch {res.writeHead(404).end();}
});
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const profile=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'tunic-browser-'));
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
    const url='http://127.0.0.1:'+server.address().port+locale+'/games/tunic'+slug+'.html';
    await send('Page.navigate',{url});await delay(200);
    const result=await send('Runtime.evaluate',{expression:'({title:document.title,width:document.documentElement.scrollWidth,entries:document.querySelectorAll("main .classic-entry").length,links:document.querySelectorAll("main a").length,ready:document.readyState})',returnByValue:true});
    const info=result.result.value;assert(info&&info.title.includes('TUNIC'),url);assert.equal(info.entries,count,url);assert(info.width<=width,url+' overflow '+info.width);assert(info.links>=2,url);
   }
  }
  await send('Emulation.setScriptExecutionDisabled',{value:false});
  const evaluate=async expression=>(await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true})).result.value;
  const origin='http://127.0.0.1:'+server.address().port;
  for(const width of [1280,390]){
   await send('Emulation.setDeviceMetricsOverride',{width,height:580,deviceScaleFactor:1,mobile:false});
   await send('Page.navigate',{url:origin+'/games/tunic.html'});await delay(350);
   await evaluate('sessionStorage.clear()');await send('Page.reload');await delay(350);
   if(width===390)await evaluate('document.querySelector(".classic-sidebar summary").click()');
   await evaluate('(()=>{const button=document.querySelector(".classic-group-toggle");if(button.getAttribute("aria-expanded")==="true")button.click()})()');
   assert.equal(await evaluate('document.querySelector(".classic-group-toggle").getAttribute("aria-expanded")'),'false');
   const selector=width===390?'.classic-nav':'.classic-sidebar';
   const position=await evaluate(`(()=>{const el=document.querySelector(${JSON.stringify(selector)});el.scrollTop=el.scrollHeight;return el.scrollTop})()`);
   assert(position>0,'Directory must be scrollable');await delay(150);
   await evaluate('document.querySelector(".classic-nav a[href$=\"/heir.html\"]").click()');await delay(350);
   if(width===390){await evaluate('document.querySelector(".classic-sidebar summary").click()');await delay(100);}
   assert.equal(await evaluate('document.querySelector(".classic-group-toggle").getAttribute("aria-expanded")'),'false');
   assert(Math.abs(await evaluate(`document.querySelector(${JSON.stringify(selector)}).scrollTop`)-position)<5,'Directory scroll position changed');
  }
  for(const width of [1280,390])for(const locale of ['','/en']){
   await send('Emulation.setDeviceMetricsOverride',{width,height:850,deviceScaleFactor:1,mobile:false});
   await send('Emulation.setTouchEmulationEnabled',{enabled:width===390,maxTouchPoints:5});
   const url='http://127.0.0.1:'+server.address().port+locale+'/games/tunic/interactive-map.html?map=eastern-vault';
   await send('Page.navigate',{url});
   for(let i=0;i<50;i++){if(await evaluate('document.querySelectorAll(".cat").length>0'))break;await delay(100);}
   assert.equal(await evaluate('document.querySelector("#map-sel").value'),'eastern-vault');
   assert(await evaluate('document.querySelectorAll(".cat").length>0'),url);
   assert(await evaluate('document.documentElement.scrollWidth<=innerWidth'),url);
   if(width===390){assert.equal(await evaluate('getComputedStyle(document.querySelector("#side")).display'),'none');await evaluate('document.querySelector("#toggle-side").click()');assert.notEqual(await evaluate('getComputedStyle(document.querySelector("#side")).display'),'none');}
   await evaluate('document.querySelector("#q").value="Anklet";document.querySelector("#q").dispatchEvent(new Event("input",{bubbles:true}))');
   assert(await evaluate('document.querySelectorAll(".search-result").length>0'),url);
   await evaluate('document.querySelector(".search-result").click()');await delay(600);
   assert(await evaluate('document.querySelector(".leaflet-popup-content")!==null'),url);
   const markerId=await evaluate('document.querySelector("[data-complete]").dataset.complete');
   const diameter=width===390?32:28;
   assert(await evaluate(`Array.from(document.querySelectorAll('.tunic-pin-target')).every(el=>el.getBoundingClientRect().width>=${diameter})`),url+' pin size');
   assert(await evaluate(`Array.from(document.querySelectorAll('.tunic-pin-target')).every(el=>parseFloat(getComputedStyle(el,'::before').width)>=${width===390?48:40})`),url+' hit area');
   await evaluate('document.querySelector("[data-complete]").click()');
   assert(await evaluate('JSON.parse(localStorage.getItem("gamenote.tunic.map.completed.v1")).includes('+JSON.stringify(markerId)+')'),url);
   await send('Page.reload');
   for(let i=0;i<60;i++){if(await evaluate('!!document.querySelector("[data-complete]")'))break;await delay(100);}
   assert(await evaluate('document.querySelector("[data-complete]").checked'),url);
   await evaluate('document.querySelector("[data-complete]").click()');
   await evaluate('document.querySelector("#show-all").click();document.querySelector("#reset-view").click()');
   assert.equal(await evaluate('document.querySelector("#q").value'),'');
   assert(await evaluate('document.querySelector(".leaflet-image-layer")!==null'),url);
  }
  for(const locale of ['','/en'])for(const [mapId,markerId,count] of [['east-forest','east-forest-sword',3],['rooted-ziggurat','rooted-ziggurat-a',3],['far-shore','far-shore-town',8]]){
   await send('Page.navigate',{url:origin+locale+'/games/tunic/interactive-map.html?map='+mapId+'&marker='+markerId});
   for(let i=0;i<60;i++){if(await evaluate('!!document.querySelector("[data-complete]")'))break;await delay(100);}
   assert.equal(await evaluate('document.querySelector("#map-sel").value'),mapId);
   assert.equal(await evaluate('document.querySelector("[data-complete]").dataset.complete'),markerId);
   assert(await evaluate(`document.querySelector('#status').textContent.includes('${count} / ${count}')`));
   assert(await evaluate('document.querySelector(".leaflet-image-layer").naturalWidth>0'));
  }
  ws.close();console.log('Static and interactive browser checks passed.');
 }finally{chrome.kill();server.close();}
})().catch(error=>{console.error(error);process.exitCode=1});
