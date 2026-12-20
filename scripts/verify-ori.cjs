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
    if(process.argv.includes('--completion')&&!['/completion','/achievements','/secrets',''].includes(slug))continue;
    const url='http://127.0.0.1:'+server.address().port+locale+'/games/ori-and-the-will-of-the-wisps'+slug+'.html';
    await send('Page.navigate',{url});await delay(200);
    const result=await send('Runtime.evaluate',{expression:'({title:document.title,width:document.documentElement.scrollWidth,entries:document.querySelectorAll("main .ori-note,main .ori-table tbody tr").length,links:document.querySelectorAll("main a").length,ready:document.readyState})',returnByValue:true});
    if(slug==='/regional-maps'){
      const stat=await send('Runtime.evaluate',{expression:'[document.querySelectorAll("main svg").length,document.querySelectorAll("main a[href*=point]").length,document.querySelectorAll("main svg a").length]',returnByValue:true});
      assert.deepEqual(stat.result.value,[12,388,388]);
    }
    const info=result.result.value;assert(info&&info.title.includes('GAME NOTE'),url);assert.equal(info.entries,count,url);assert(info.width<=width,url+' overflow '+info.width);assert(info.links>=2,url);
   }
  }
  await send('Emulation.setScriptExecutionDisabled',{value:false});
  const evaluate=async expression=>(await send('Runtime.evaluate',{expression,returnByValue:true})).result.value;
  for(const [key,count] of Object.entries({...require('./lib/ori-completion.cjs').counts,...require('./lib/ori-collections.cjs').counts})){
    if(key==='quest-rewards')continue;
    for(const locale of ['','/en']){
      const page='http://127.0.0.1:'+server.address().port+locale+'/games/ori-and-the-will-of-the-wisps/'+key+'.html';
      await send('Page.navigate',{url:page});await delay(400);
      assert.equal(await evaluate('document.querySelectorAll(".ori-tick input").length'),count);
      if(!locale){
        await evaluate('document.querySelector(".ori-tick input").click();document.querySelector(".ori-progress button").click()');
        assert.equal(await evaluate('document.querySelectorAll("[data-tracker] section[hidden]").length'),1);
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
      await send('Page.navigate',{url});await delay(600);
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

