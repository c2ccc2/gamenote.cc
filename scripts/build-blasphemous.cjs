const fs = require('node:fs');
const path = require('node:path');
const {breadcrumb,schema,escape} = require('../assets/routes.js');
const language = require('./lib/classic-language.cjs');
const write = require('./lib/write-file.cjs');
const origin='https://gamenote.cc', urls=[];
const route=k=>'/games/blasphemous'+(k?'/'+k:'')+'.html';
const order='brotherhood holy_line albero wasteland mercy cistern mountains jondo grievance wither graveyard convent bridge patio mother library canvas prison rooftops mourning full'.split(' ');
const names='无言悲痛兄弟会 圣途 阿尔贝罗 焦土教堂荒野 慈悲梦境 亵渎之池与盐之回响 暮色群山 洪多 怨念之崖 橄榄树枯萎之地 群峰墓地 焦容圣母修道院 三圣哉桥 静步庭院 万母之母 禁书图书馆 沉睡的画布 神圣禁忌之墙 大教堂屋顶 哀伤与浩劫 全境总图'.split(' ');
global.window={};
require('../assets/blasphemous/maps-data.js');
const areas=order.map((id,i)=>[id,names[i],id==='cistern'?'Desecrated Cistern / Echoes of Salt':window.MAPS_INDEX.find(m=>m.id===id).name]);
const groups=[
['主线流程','Walkthrough',[
['arrival','从兄弟会到阿尔贝罗','The Brotherhood to Albero',[
['离开起点','Leave the Brotherhood','沿尸堆向右，先在祈祷台休息。进入空旷大厅前补满生命，击败守望者后从右门出去。','Head right across the bodies and rest at the Prie Dieu. Heal before entering the hall. Defeat the Warden and leave through the right door.','brotherhood'],
['穿过圣途','Cross the Holy Line','遇到低矮通道就滑铲通过。看见高处的红色微粒先记下位置，初次经过时还无法踩上去。沿地面向右走到村庄。','Slide through low openings. Mark floating red specks for a later visit when you can turn them into platforms. Follow the ground east to the village.','holy_line'],
['以村庄为据点','Set up in Albero','在村内存档，记住教堂和救济所的位置。向右进入荒野，第一次到岔路时，建议先下行去慈悲梦境。探索完、开好传送门后，先别打这里的首领，以免影响树人支线。先走雪山路线，击败焦容圣母，给树人送回热油，再回慈悲梦境挑战首领。','Rest in Albero and locate the church and hospice. Head east into the wasteland and take the lower path at the first fork to Mercy Dreams. Explore the area and unlock the portal, but save Ten Piedad for later to protect Gémino’s quest. Climb the snowy peaks, defeat Our Lady of the Charred Visage and return the hot oil to Gémino before coming back to fight Ten Piedad.','albero']]],
['trials','三场试炼与大桥','Three Humiliations and the Bridge',[
['先开慈悲梦境的传送门','Unlock the Mercy Dreams portal','从荒野下方的竖井进入慈悲梦境，逐层探索，拉动机关打开铁门。开启传送门后，先别进底层的首领房，返回荒野，改走上山的路。','Descend the shaft from the wasteland into Mercy Dreams. Explore each floor and pull the levers to open the gates. Activate the portal, then leave the boss room at the bottom for later. Return to the wasteland and take the uphill path.','mercy'],
['先上雪山，给树人送回热油','Climb the peaks and bring Gémino the oil','进入橄榄树枯萎之地后，先和树人交谈，拿到金顶针。穿过群峰墓地时，看准雪花飘向，顺风跳过长缺口。到修道院击败焦容圣母，进后室领取圣痕，用金顶针盛取热油，原路返回交给树人。','Speak to Gémino in Where Olive Trees Wither and take the Golden Thimble. In Graveyard of the Peaks, watch the snow and jump across long gaps with the wind. Defeat Our Lady of the Charred Visage in the convent, claim the Holy Wound beyond her chamber and fill the thimble with hot oil. Retrace your steps and give it to Gémino.','graveyard'],
['返回慈悲梦境挑战首领','Return to Mercy Dreams for Ten Piedad','送完热油后，回到慈悲梦境，沿已打开的通路下到底层，击败首领 Ten Piedad。继续走进圣所，与圣颜交谈，取得第二道圣痕。','Once Gémino has the oil, return to Mercy Dreams. Follow the shortcuts down to the bottom and defeat Ten Piedad. Continue into the sanctuary and speak to the Holy Visage for your second Holy Wound.','mercy'],
['敲响洪多的大钟','Ring the bell in Jondo','从阿尔贝罗下到蓄水池，向左穿过暮色群山进入洪多。沿两侧外围绕行，分别破坏固定大钟的两座雕像。回中央击打响铃机关，随地板下落进入怨念之崖。击败三姐妹后进入圣所。','Descend beneath Albero and head west through the cistern and Mountains of the Endless Dusk. Loop around both sides of Jondo to break the two statues holding the bell. Strike the central bell mechanism to drop into Grievance Ascends. Defeat Tres Angustias and visit the sanctuary.','jondo'],
['过桥前的结局分岔','Before crossing the bridge','想保留结局 C，先去盐之回响寻找妹妹的安息之地，在墓前取得未完成的肩衣，再从荒野向右上桥。若已在桥上杀死埃达斯，本周目无法再走这条路线。普通路线则准备迎战，过桥后穿过静步庭院。','For Ending C, visit the Resting Place of the Sister in Echoes of Salt and receive the Incomplete Scapular before confronting Esdras. Killing him locks that route for this run. Otherwise expect a duel on the bridge east of the wasteland. Continue through the Patio of the Silent Steps.','bridge']]],
['masks','三张面具与屋顶升降机','Three Masks and the Rooftop Lift',[
['教堂内的第一张面具','Inside the church','从庭院进入万母之母，沿大厅向上探索。击打抬着大主教的手臂，等头部落下再集中攻击。战后继续进入相邻房间取面具。','Enter Mother of Mothers from the patio. Climb through the nave to Melquíades. Strike the arms carrying him, then hit his head when it drops. Search the chamber beyond for a mask.','mother'],
['从图书馆去画廊','Through the library','从教堂下层进入禁书图书馆，向下穿到沉睡的画布。迎战弃婴时避开婴儿伸手抓取的位置，攻击蛇身上露出的脸。战后沿通路取第二张面具。','Take the lower exit to the Library of the Negated Words and descend to The Sleeping Canvases. Avoid the infant’s grab and hit the exposed face on the serpent during the Expósito fight. Follow the passage beyond to collect another mask.','canvas'],
['监狱与修道院','From prison to convent','把已有面具交给屋顶升降机的雕像，向左进入监狱。击败火焰首领后取得高墙钥匙，用它打开通往缆车的门。坐车回到修道院上层，取走最后一张面具。','Place the masks on the rooftop lift statue and head west into the prison. After Quirce, collect the Key of the High Peaks and unlock the cable car. Ride back to the upper convent for the last mask.','prison'],
['登顶前存档','Before the summit','回到屋顶装上最后一张面具，乘升降机到顶层。若追求结局 C，先完成第四张圣颜的双眼任务并装备对应剑心，再挑战克蕾莎。普通通关可直接穿过她身后的通道前往最终战。','Install the last mask and ride to the summit. For Ending C, return both eyes to the Fourth Visage and equip the Apodictic Heart of Mea Culpa before fighting Crisanta. For a normal clear, follow the passage behind her to the final battle.','rooftops']]]]],
['地图','Maps',[['atlas','区域地图','Area maps'],['interactive-map','交互地图 ↗','Interactive map ↗']]],
['首领','Bosses',[['warden','无言悲痛守望者','Warden of the Silent Sorrow',[
['跳砸','Leaping slam','开战先走到场地中段。守望者跳起后往他身下滑，落地时转身砍两刀。若背靠墙，优先换到场地较宽的一侧。','Start near the middle. Slide under the Warden as he jumps, turn and strike twice when he lands. If cornered, use the jump to swap sides.','brotherhood'],
['烛台砸地','Candelabrum slam','看见他在原地举高烛台就停手，退到砸击范围外。等冲击波贴近时跳过，落地再靠近。需要喝药时，把一次跳砸后的反击换成治疗。','When he raises the candelabrum on the spot, back out of its reach. Jump the approaching shockwave and close in as you land. To heal safely, give up your next counterattack after a leaping slam.','brotherhood']]]]]];
const {bosses,endings,trueEnding}=require('./lib/blasphemous-progression.cjs');
const chapters=groups[0][2];
chapters.unshift(require('./lib/blasphemous-tips.cjs'));
chapters.push(endings,trueEnding);
groups.at(-1)[2].push(...bosses);
const {relics,quests}=require('./lib/blasphemous-relics.cjs');
groups.splice(2,0,['装备','Equipment',[relics]],['支线','Side quests',quests]);
const connect=(chapter,step,...targets)=>chapters.find(p=>p[0]===chapter)[3][step-1].push(...targets);
connect('arrival',1,'warden');
connect('arrival',2,'relics#step-1');
connect('arrival',3,'blessings');
connect('trials',1,'relics#step-1');
connect('trials',4,'redento','relics#step-3','altasgracias');
connect('trials',2,'altasgracias#step-2');
connect('trials',5,'redento#step-3');
connect('masks',1,'redento#step-5');
connect('masks',2,'relics#step-5');
connect('ending-c',2,'relics#step-1');
trueEnding[3][0][4]='cistern-check-1';
connect('trials',5,'ending-c');
connect('masks',4,'ending-c#step-4','endings','escribar');
for(const [key,,,steps] of bosses){
 const [chapter,step]=steps[0][5].split('#step-');
 if(chapter!=='ending-c'&&chapter!=='endings')connect(chapter,step,key);
}
const statues=['graveyard','mercy','grievance','brotherhood','mother','library','prison'];
const pages=[['','攻略首页','Guide home'],...groups.flatMap(g=>g[2])];
const byKey=new Map(pages.map(page=>[page[0],page]));
const markerAreas=new Map();
for(const [area,data] of Object.entries(window.MAPS_DATA)){
 for(const marker of data.markers)markerAreas.set(marker.id,area);
}
const guides={};
for(const [slug,,,steps] of pages){
 steps?.forEach(([zh,en,,,id],i)=>{
  if(markerAreas.has(id)){
   (guides[id]??=[]).push([slug+'.html#step-'+(i+1),zh,en]);
  }else if(!order.includes(id))throw Error('Unknown map location '+id);
 });
}
write('assets/blasphemous/areas.js','window.areas='+JSON.stringify(areas)+';\nwindow.markerGuides='+JSON.stringify(guides)+';\n');
for(const en of [false,true]){
 const prefix=en?'/en':'', t=(a,b)=>en?b:a, game=t('神之亵渎','Blasphemous');
 const info=t('扮演忏悔者，穿过荒野与地下钟楼，收集三道圣痕，打开通往大教堂的大门。','Lead the Penitent One across the wasteland and through a buried bell tower. Claim three Holy Wounds to open the way to the cathedral.');
 const href=k=>prefix+route(k);
 const locate=id=>{
  const area=markerAreas.get(id);
  const query=area?area+'&amp;marker='+id:id;
  return '<a target="_blank" rel="noopener" href="'+href('interactive-map')+'?map='+query+'">'+t('地图定位','Open map')+' ↗</a>';
 };
 for(const [key,a,b,rows] of pages){
 const title=t(a,b),url=href(key);

    const link = ([id, a, b]) => '<a href="' + prefix + route(id) + '"' + (id === 'interactive-map' ? ' target="_blank" rel="noopener noreferrer"' : '') + (id === key ? ' aria-current="page"' : '') + '>' + escape(t(a,b)) + '</a>';
    const menu = '<div class="classic-nav-home">'+link(pages[0])+'<button class="classic-collapse-all" type="button" aria-expanded="true" aria-label="'+t('收起所有二级菜单','Collapse all submenu groups')+'">'+t('全部收起','Collapse all')+'</button></div>'+groups.map(([a,b,items])=>{
      const id = 'blasphemous-menu-'+items[0][0];
      const label = escape(t(a,b));
      return '<section class="classic-nav-group"><div class="classic-nav-group-heading"><h2>'+label+'</h2><button class="classic-group-toggle" type="button" aria-expanded="true" aria-controls="'+id+'" aria-label="'+t('收起','Collapse ')+label+'">−</button></div><div class="classic-nav-group-items" id="'+id+'">'+items.map(link).join('')+'</div></section>';
    }).join('');
    const crumbs = [{label:'GAME NOTE',href:prefix+'/'},{label:t('攻略','Guides'),href:prefix+'/games.html'},{label:game,href:prefix+route('')}];
    if (key) crumbs.push({label:title,href:url});
 const base='/assets/blasphemous/';
 const head=`<!doctype html><html data-theme="classic" lang="${t('zh-CN','en')}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | ${game} | GAME NOTE</title><meta name="description" content="${title} · ${rows?t(rows[0][2],rows[0][3]):info}"><link rel="canonical" href="${origin+url}"><link rel="alternate" hreflang="zh-CN" href="${origin+route(key)}"><link rel="alternate" hreflang="en" href="${origin+'/en'+route(key)}"><script type="application/ld+json">${schema(crumbs)}</script><link rel="stylesheet" href="/assets/classic-language.css">`;
 const home=`<section class="hero"><div><h1>${game}</h1><p>${info}</p><a href="${href('arrival')}">${t('从兄弟会出发','Start at the Brotherhood')} →</a></div><img src="/assets/catalog/blasphemous.jpg" alt="${game}"></section>
 <p>${t('编写中','In progress')} · 2026-12-21 · ${t('新增游戏技巧与说明','Gameplay tips added')} · <a href="#changes">${t('更新详情','Update details')}</a></p>
 <h2>${t('游戏资料','Game details')}</h2><p>The Game Kitchen · ${t('类银河恶魔城','Metroidvania')} · PC / PS4 / Xbox One / Switch · 2019-09-10</p>
 <a href="${prefix}/catalog/blasphemous.html">${t('游戏图鉴','Game profile')}</a> · <a href="https://store.steampowered.com/app/774361/">Steam</a> · <a href="https://www.blasphemousthegame.com/">${t('官网','Official site')}</a>
 ${groups.map(([z,e,list])=>'<h2>'+t(z,e)+'</h2><ol>'+list.map(p=>'<li>'+link(p)+'</li>').join('')+'</ol>').join('')}
 <h2 id="changes">2026-12-21</h2><p>${t('新增游戏技巧与说明，涵盖空血瓶、格挡、罪孽、灯笼跳、圣物、可破坏的地面与墙壁以及存档点。收录七件圣物、喷泉赐福、三件祭品和瑞登托朝圣路线。另有三段主线、12 篇首领攻略、A／B／C 结局条件及七座忏悔雕像清单。总图和 20 张分区图支持独立记录收集进度。','Added tips on empty vessels, parrying, guilt, lantern jumps, relics, breakable floors and walls, and save points. Includes seven relics, fountain blessings, the three offerings and Redento’s pilgrimage. Three chapters, 12 boss guides, all three ending routes and a checklist of seven confessors. The world map and 20 local maps track progress separately.')}</p>
 <p><a href="https://blasphemous.wiki.gg/wiki/Thorn">${t('荆棘与雕像','Thorn and arenas')}</a> · <a href="https://github.com/xuhangc/Blasphemous-Document/blob/main/Mechanics/Endings.md">${t('结局条件','Ending requirements')}</a> · <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=2457207670">${t('首领打法参考','Boss tactics')}</a></p>
 <footer><a href="https://steamcommunity.com/sharedfiles/filedetails/?id=2444792335">${t('灯笼跳参考','Lantern jumps')}</a> · <a href="https://blasphemous.wiki.gg/wiki/Relics">Blasphemous Wiki · Relics</a> · <a href="https://blas.huijiwiki.com/wiki/圣物">Blasphemous Wiki · 中文</a> · © The Game Kitchen / Team17 · <a href="https://blasphemous.wiki.gg/wiki/Esdras,_of_the_Anointed_Legion_(boss)">Blasphemous Wiki</a> · <a href="https://demajen.co.uk/">Demajen</a> · <a href="https://psntracker.app/game/blasphemous/interactive-map">MapForge</a> · <a href="https://github.com/sassyvania/Blasphemous-Randomizer-Maptracker">Sassyvania &amp; ViviMayoi</a> · Leaflet / Leaflet.markercluster</footer>`;
 const atlas='<nav>'+areas.map(([id,z,e])=>'<a href="#'+id+'">'+t(z,e)+'</a>').join(' · ')+'</nav>'+areas.map(([id,z,e])=>`<h2 id="${id}">${t(z,e)}</h2><div class="classic-entry"><a href="${base}maps/${id}.webp" target="_blank" rel="noopener"><img loading="lazy" src="${base}maps/${id}.webp" alt="${t(z,e)}"></a>${locate(id)} · ${window.MAPS_DATA[id].markers.length} ${t('个标记','markers')}</div>`).join('');
 const i=pages.findIndex(p=>p[0]===key);
 const related=target=>{
  const [slug,anchor]=target.split('#');
  const page=byKey.get(slug);
  const [zh,english]=anchor?page[3][Number(anchor.slice(5))-1]:page.slice(1);
  return '<a href="'+href(slug)+(anchor?'#'+anchor:'')+'">'+t(zh,english)+'</a>';
 };
 function entry([z,e,c,d,id,...targets],n){
  const links=targets.map(related);
  if(key==='relics'&&n===4)links.push('<a target="_blank" rel="noopener" href="'+href('interactive-map')+'?map=full&amp;layer=cat-cherub">'+t('月光之子相关标记','Children of Moonlight markers')+' ↗</a>');
  if(key==='endings'&&n===2){
   for(const area of statues){
    const [,zh,english]=areas.find(a=>a[0]===area);
    links.push(locate(area).replace(t('地图定位','Open map'),t(zh,english)));
   }
  }else links.push(locate(id));
  if((key==='isidora'&&n===0)||(key==='ending-c'&&n===2)){
   links.push('<a target="_blank" rel="noopener" href="'+href('interactive-map')+'?map=full&amp;layer=cat-bone">'+t('遗骨分布','Bone locations')+' ↗</a>');
  }
  return `<h2 id="step-${n+1}">${t(z,e)}</h2><div class="classic-entry"><p>${t(c,d)}</p><p>${links.join(' · ')}</p></div>`;
 }
 const intro=key==='relics'?'<p>'+t('最多同时装备三件圣物。按当前障碍查找对应能力，离开区域后可以随时换下。','Equip up to three relics at once. Choose a traversal ability for the obstacle ahead and swap it out after leaving the area.')+'</p>':'';
 const contents=['relics','tips'].includes(key)?'<nav>'+rows.map(([z,e],n)=>'<a href="#step-'+(n+1)+'">'+t(z,e)+'</a>').join(' · ')+'</nav>':'';
 const body=!key?home:'<h1>'+title+'</h1>'+intro+contents+(rows?rows.map(entry).join(''):atlas)+'<nav class="classic-pager">'+[pages[i-1],pages[i+1]].filter(Boolean).map(link).join('')+'</nav>';
 const lang=language(route(key),en);
 const html=key==='interactive-map'?head+`
 <link rel="stylesheet" href="${base}leaflet/leaflet.css"><link rel="stylesheet" href="${base}leaflet/MarkerCluster.css"><link rel="stylesheet" href="${base}leaflet/MarkerCluster.Default.css"><link rel="stylesheet" href="${base}map.css"></head><body>
 <noscript><style>aside{display:block!important;position:static!important;width:100%!important}main,aside select,aside input,aside button,aside h2,aside label{display:none!important}</style></noscript><aside><h1>${game}</h1><a href="${prefix}/">GAME NOTE</a> · ${link(pages[0])} · ${link(byKey.get('atlas'))}${lang}
 <select id="region" aria-label="${t('区域','Area')}"></select><input type="search" placeholder="${t('搜索区域或标记（英文名）','Search maps and markers')}"><div id="hits"></div>
 <h2>${t('图层','Layers')}</h2><button id="all">${t('全部显示','Show all')}</button><button id="none">${t('全部隐藏','Hide all')}</button><div id="layers"></div><p id="progress"></p><label><input type="checkbox" id="hide">${t('隐藏已收集','Hide collected')}</label></aside>
 <main><div id="map"></div><div class="tools"><button id="toggle">${t('搜索与筛选','Search & filters')}</button><button id="fit">${t('适应窗口','Fit')}</button><button id="expand">${t('全屏','Fullscreen')}</button></div></main>
 ${['leaflet/leaflet','leaflet/leaflet.markercluster','maps-data','areas','map'].map(s=>'<script src="'+base+s+'.js"></script>').join('')}</body></html>`:head+`
 <link rel="stylesheet" href="/assets/classic.css"><link rel="stylesheet" href="/assets/classic-menu.css"><style>.classic-sidebar{min-width:0}.hero{display:flex;flex-wrap:wrap;align-items:center;gap:22px;padding:24px;background:#f3ecdc;border:1px solid #baa78a}.hero div{flex:1 1 260px}.hero img{width:min(360px,100%)}.hero a{display:inline-block;background:#79342b;color:white;padding:10px 18px}.classic-main img{max-width:100%;height:auto;display:block}.classic-main{overflow-wrap:anywhere}</style><script defer src="/assets/classic.js"></script></head><body class="classic"><div class="classic-shell"><aside class="classic-sidebar" data-pagefind-ignore><a class="classic-brand" href="${prefix}/">GAME NOTE CLASSIC</a><details open><summary>${t('攻略目录','Guide contents')}</summary><nav class="classic-nav">${menu}</nav></details></aside><main id="main" class="classic-main" data-pagefind-body>${breadcrumb(crumbs,'classic')+lang+body}</main></div><script>document.querySelectorAll('a[hreflang]').forEach(a=>a.onclick=()=>{a.hash=location.hash})</script></body></html>`;
    const directory = url.slice(1,-5);
    fs.mkdirSync(directory,{recursive:true});
    write(path.join(directory,'index.html'),html);
    write(url.slice(1),html);
    urls.push(origin+url);
  }
  for (const file of [prefix.slice(1)+(en?'/':'')+'index.html',prefix.slice(1)+(en?'/':'')+'games/index.html']) {
    const html = fs.readFileSync(file,'utf8');
    const href = prefix+route('');
    const card = '<article class="game-card"><a class="game-cover-link" href="'+href+'"><img src="/assets/catalog/blasphemous.jpg" alt="'+game+'" loading="lazy"></a><div class="game-copy"><div class="card-topline"><span class="status status--ongoing">'+t('编写中','In progress')+'</span></div><h3><a href="'+href+'">'+game+'</a></h3><p>'+info+'</p><a class="text-link" href="'+href+'">'+t('打开攻略档案','Open guide')+' →</a></div></article>';
    if(!html.includes(href)) write(file,html.replace('<article class="game-card">',card+'<article class="game-card">'));
  }
}
const sitemap=fs.readFileSync('sitemap.xml','utf8');

write('sitemap.xml', sitemap.replace('</urlset>',urls.filter(url=>!sitemap.includes('<loc>'+url+'</loc>')).map(url=>'<url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>'));
