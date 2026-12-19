const fs = require('node:fs');
const path = require('node:path');
const {breadcrumb, schema, escape} = require('../assets/routes.js');
const language = require('./lib/classic-language.cjs');
const write = require('./lib/write-file.cjs');
const {groups,regions,related,wikiBase,regionSources,nodes,stock,maps,markerZh,manualLocations,mainWalkthrough,walkthroughMarkers,checkpoints,chapterMaps,names} = require('./lib/tunic-map-integrated.cjs');
const {staticMap,interactivePage} = require('./lib/tunic-map-render.cjs');
const mapRows = require('./lib/tunic-map.cjs');
const directions = require('../assets/tunic-map/directions.js');
write('assets/tunic-map/markers.zh.js','window.TUNIC_MARKERS_ZH='+JSON.stringify(markerZh)+';\n');
write('assets/tunic-map/supplemental.js','window.TUNIC_MAPS.maps.push(...'+JSON.stringify(require('./lib/tunic-supplemental-maps.cjs').maps)+');\n');
const origin = 'https://gamenote.cc';
const route = key => '/games/tunic' + (key ? '/' + key : '') + '.html';
const pages = [['', '攻略首页', 'Guide home', []], ...groups.flatMap(group => group[2])];
const urls = [];
for (const en of [false, true]) {
  const prefix = en ? '/en' : '';
  const t = (zh, english) => en ? english : zh;
  for (const [key, zh, english, entries] of pages) {
    const title = t(zh, english);
    const isAreaMap = maps.some(map=>'map-'+map.id===key);
    const url = prefix + route(key);
    const link = ([id, a, b]) => '<a href="' + prefix + route(id) + '"' + (id === 'interactive-map' ? ' target="_blank" rel="noopener noreferrer"' : '') + (id === key ? ' aria-current="page"' : '') + '>' + escape(t(a,b)) + '</a>';
    const menu = '<div class="classic-nav-home">'+link(pages[0])+'<button class="classic-collapse-all" type="button" aria-expanded="true" aria-label="'+t('收起所有二级菜单','Collapse all submenu groups')+'">'+t('全部收起','Collapse all')+'</button></div>'+groups.map(([a,b,items])=>{
      const id = 'tunic-menu-'+items[0][0];
      const label = escape(t(a,b));
      return '<section class="classic-nav-group"><div class="classic-nav-group-heading"><h2>'+label+'</h2><button class="classic-group-toggle" type="button" aria-expanded="true" aria-controls="'+id+'" aria-label="'+t('收起','Collapse ')+label+'">−</button></div><div class="classic-nav-group-items" id="'+id+'">'+items.map(link).join('')+'</div></section>';
    }).join('');
    const crumbs = [{label:'GAME NOTE',href:prefix+'/'},{label:t('攻略','Guides'),href:prefix+'/games.html'},{label:'TUNIC',href:prefix+route('')}];
    if (key) crumbs.push({label:title,href:url});
    crumbs.at(-1).current = true;
    const description = key ? title + ' · TUNIC' : t('探索陌生世界，寻找说明书，完成三枚钥匙与隐藏结局。','Explore a mysterious world, collect the manual, recover three keys and discover the hidden ending.');
    const walkthroughGroup=groups.find(group=>group[0]==='主线流程');
    const homeSections=groups.filter(group=>group!==walkthroughGroup);
    const home = '<header class="tunic-home-hero"><div><h1>TUNIC</h1><p>'+description+'</p><p>'+t('从东部森林出发，逐步解锁地图、装备、三枚钥匙与说明书谜题。','Begin in East Forest, unlock new regions and equipment, recover the three keys and solve the manual’s mysteries.')+'</p><a class="tunic-home-start" href="'+prefix+route(walkthroughGroup[2][0][0])+'">'+t('开始主线流程','Start the walkthrough')+' →</a></div><img src="/assets/catalog/tunic.jpg" alt="TUNIC"></header>'+
    '<div class="tunic-home-status"><strong>'+t('主体已完成','Core guide complete')+'</strong><time datetime="2026-12-19">2026-12-19</time><span>'+t('调整专题首页，完善主线入口与资料分类。','Updated the overview, walkthrough navigation and reference categories.')+'</span><a href="#guide-update">'+t('更新详情','Update details')+' →</a></div>'+
    '<h2 class="classic-heading">'+t('主线流程','Walkthrough')+'</h2><div class="tunic-home-route">'+walkthroughGroup[2].map(([id,a,b],i)=>'<a href="'+prefix+route(id)+'"><span>'+String(i+1).padStart(2,'0')+'</span>'+escape(t(a,b))+'</a>').join('')+'</div>'+
    '<h2 class="classic-heading">'+t('攻略资料','Guide references')+'</h2><div class="tunic-home-library">'+homeSections.map(([a,b,items])=>'<section><h3>'+escape(t(a,b))+'</h3><ul>'+items.map(x=>'<li>'+link(x)+'</li>').join('')+'</ul></section>').join('')+'</div>'+
    '<section class="tunic-home-facts"><h2 class="classic-heading">'+t('游戏资料','Game information')+'</h2><dl><div><dt>'+t('开发团队','Developer')+'</dt><dd>TUNIC Team</dd></div><div><dt>'+t('发售年份','Release year')+'</dt><dd>2022</dd></div><div><dt>'+t('平台','Platform')+'</dt><dd>PC</dd></div><div><dt>'+t('游戏类型','Genre')+'</dt><dd>'+t('探索动作、知识解谜','Exploration action, knowledge puzzles')+'</dd></div></dl></section>'+
    '<section id="guide-update"><h2 class="classic-heading">'+t('最近更新','Latest update')+'</h2><p>'+t('2026年12月19日：按照新版专题页面规范调整首页，调整主线阅读顺序、专题资料入口和游戏信息展示。','December 19, 2026: Updated the guide overview to follow the new layout standard, including ordered walkthrough links, grouped references and game information.')+'</p></section>'+'<footer class="classic-footer"><h2>'+t('资料来源','Sources')+'</h2><ul><li><a href="https://store.steampowered.com/app/553420/TUNIC/">TUNIC · Steam</a></li><li><a href="https://book.tunic.wiki/instruction-booklet/">'+t('说明书原图目录','Original booklet image gallery')+'</a></li><li><a href="https://book.tunic.wiki/books/tunic_manual_translated.pdf">'+t('社区说明书译本','Community manual translation')+'</a></li><li><a href="https://gamerwalkthroughs.com/tunic/">'+t('区域流程参考','Area walkthrough reference')+'</a></li><li><a href="https://tunic.wiki/books/locations">'+t('社区区域资料','Community location reference')+'</a></li><li><a href="https://tunic.wiki/books/secrets/page/the-golden-path">'+t('黄金之路','Golden Path')+'</a></li></ul><p>'+t('游戏名称及封面版权归原权利人所有。','Game name and cover belong to their respective rights holders.')+'</p><p>'+t('地图底图及标记来源','Map imagery and marker data')+' — © Andrew Shouldice / Isometricorp Games — TUNIC. <a href="https://wand.com/maps/tunic">Wand</a> / <a href="https://psntracker.app/game/tunic/interactive-map">PSN Tracker</a>.</p></footer>';
    const mapTable = key === 'map-gallery' ? '<h2 class="classic-heading">'+t('世界路线图','World route map')+'</h2><div class="classic-table-wrap"><table class="classic-table"><thead><tr>'+t(['区域连接','说明书页码','前置条件','关键奖励'],['Area connections','Manual pages','Requirements','Key rewards']).map(label=>'<th scope="col">'+label+'</th>').join('')+'</tr></thead><tbody>'+mapRows.map(([id,zhArea,enArea,manual,zhNeed,enNeed,zhReward,enReward])=>'<tr><th scope="row"><a href="'+prefix+route(id)+'">'+escape(t(zhArea,enArea))+'</a></th><td>'+manual+'</td><td>'+escape(t(zhNeed,enNeed))+'</td><td>'+escape(t(zhReward,enReward))+'</td></tr>').join('')+'</tbody></table></div>' : '';
    const areaTable = key === 'area-index' ? '<div class="classic-table-wrap"><table class="classic-table"><thead><tr>'+t(['区域','说明书参考页','主要地标','流程'],['Area','Manual reference','Landmarks','Walkthrough']).map(label=>'<th scope="col">'+label+'</th>').join('')+'</tr></thead><tbody>'+regions.map(([id,zhArea,enArea,manual,zhLandmarks,enLandmarks,guide])=>'<tr><th scope="row">'+escape(t(zhArea,enArea))+'</th><td>'+manual+'</td><td>'+escape(t(zhLandmarks,enLandmarks))+'</td><td><a href="'+prefix+route(guide)+'">'+t('查看流程','View route')+'</a></td></tr>').join('')+'</tbody></table></div>' : '';
    const regionDiagram = key === 'map-gallery' ? '<div class="tunic-map-grid" role="group" aria-label="'+t('区域连接示意','Area connection diagram')+'">'+nodes.map(([a,b],i)=>'<div class="tunic-map-node map-node-'+i+'">'+escape(t(a,b))+'</div>').join('')+'</div>' : '';
    const regionalIds={overworld:'overworld','east-forest':'east-forest','under-the-well':'beneath-the-well','dark-tomb':'the-dark-tomb-beneath-the-earth','west-garden':'west-garden','eastern-vault':'eastern-vault','ruined-atoll':'ruined-atoll','frogs-domain':'the-frogs-domain','great-library':'ruined-atoll',quarry:'the-quarry','rooted-ziggurat':'rooted-ziggurat',swamp:'the-swamp',cathedral:'the-cathedral','far-shore':'far-shore'};
    const referenceAreas=new Set(['great-library']);
    const regionalMap = key === 'map-gallery' ? '<h2 class="classic-heading">'+t('区域地图与资料入口','Area maps and references')+'</h2><div class="classic-table-wrap"><table class="classic-table"><thead><tr><th>'+t('区域','Area')+'</th><th>'+t('说明书参考页','Manual reference')+'</th><th>'+t('地图及区域资料','Maps and area reference')+'</th><th>'+t('攻略','Guide')+'</th></tr></thead><tbody>'+regions.map(([id,a,b,manual,_a,_b,guide])=>'<tr><th scope="row">'+escape(t(a,b))+'</th><td>'+manual+'</td><td><a href="'+prefix+route('map-'+regionalIds[id])+'">'+(referenceAreas.has(id)?t('关联区域底图','Associated area map'):t('区域地图','Area map'))+'</a><br><a href="'+wikiBase+regionSources[id]+'" target="_blank" rel="noopener noreferrer">'+t('社区区域资料','Community area reference')+'</a></td><td><a href="'+prefix+route(guide)+'">'+t('查看流程','View route')+'</a></td></tr>').join('')+'</tbody></table></div>' : '';
    const stockTable = key === 'shop' ? '<div class="classic-table-wrap"><table class="classic-table"><thead><tr>'+t(['商品','价格（金币）','解锁条件','购买上限'],['Item','Price (gems)','Unlock','Purchase limit']).map(label=>'<th scope="col">'+label+'</th>').join('')+'</tr></thead><tbody>'+stock.map(([a,b,price,c,d,e,f])=>'<tr><th scope="row">'+escape(t(a,b))+'</th><td>'+price+'</td><td>'+escape(t(c,d))+'</td><td>'+escape(t(e,f))+'</td></tr>').join('')+'</tbody></table></div>' : '';
    const entryIndex = entries.length >= 12 || mainWalkthrough[key] ? '<nav class="tunic-entry-index'+(['fairies','moneybanks'].includes(key)?' is-nowrap':'')+'" aria-label="'+t('条目索引','Entry index')+'"><ul>'+entries.map(([a,b],i)=>'<li><a href="#step-'+(i+1)+'">'+escape(t(a,b))+'</a></li>').join('')+'</ul></nav>' : '';
    function manualCoordinate(a) {
      if (key !== 'manual-pages') return '';
      const number = a.match(/\d+/);
      const firstPage = a.startsWith('封面') ? 0 : Number(number[0]);
      const marker = manualLocations.get(firstPage);
      if (!marker) throw Error('Missing manual page coordinates: '+a);
      const link = prefix+route('interactive-map')+'?map='+encodeURIComponent(marker.map)+'&marker='+encodeURIComponent(marker.id);
      const imageBase='https://book.tunic.wiki/instruction-booklet/img/';
      const imageLinks=[firstPage,firstPage+1].map(page=>{
        const label=page===0?t('封面原图','Cover image'):page===55?t('封底原图','Back cover image'):t('第'+page+'页原图','Page '+page+' image');
        const filename='TUNIC Instruction Booklet Manual Page '+String(page).padStart(2,'0')+'.png';
        return '<a href="'+imageBase+encodeURIComponent(filename)+'" target="_blank" rel="noopener noreferrer">'+label+'</a>';
      }).join('');
      return '<nav class="tunic-manual-links" aria-label="'+t('书页与地图链接','Manual images and map links')+'"><a class="tunic-manual-coordinate" href="'+escape(link)+'" target="_blank" rel="noopener noreferrer">'+t('查看交互地图','View interactive map')+'</a>'+imageLinks+'</nav>';
    }
    function walkthroughLinks(ids) {
      if (!ids?.length) return '';
      return '<nav class="tunic-manual-links" aria-label="'+t('流程地图定位','Walkthrough map locations')+'">'+ids.map(id=>{
        const location=walkthroughMarkers.get(id);
        const label=t(markerZh[id].title,location.marker.title);
        const url=prefix+route('interactive-map')+'?map='+encodeURIComponent(location.map)+'&marker='+encodeURIComponent(id);
        return '<a href="'+escape(url)+'" class="tunic-walkthrough-marker" target="_blank" rel="noopener noreferrer">'+escape(label)+' · '+t('地图定位','Locate')+'</a>';
      }).join('')+'</nav>';
    }
    const chapterVisuals = chapterMaps[key] ? '<section class="tunic-chapter-visuals"><h2 class="classic-heading">'+t('关键点位图','Key route locations')+'</h2>'+chapterMaps[key].map(([mapId,ids])=>{
      const map=maps.find(item=>item.id===mapId);
      const label=t(names[mapId],map.name);
      const markers=ids.map(id=>walkthroughMarkers.get(id).marker);
      const markerLink=marker=>prefix+route('interactive-map')+'?map='+encodeURIComponent(mapId)+'&marker='+encodeURIComponent(marker.id);
      return '<figure class="tunic-chapter-figure"><div class="tunic-chapter-image"><img src="/assets/tunic-map/'+map.image+'" alt="'+escape(label)+'" loading="lazy" width="'+map.width+'" height="'+map.height+'">'+markers.map((marker,i)=>'<a class="tunic-chapter-point" style="left:'+(marker.x/map.width*100).toFixed(4)+'%;top:'+(marker.y/map.height*100).toFixed(4)+'%" href="'+escape(markerLink(marker))+'" target="_blank" rel="noopener noreferrer" aria-label="'+escape(t(markerZh[marker.id].title,marker.title))+'">'+(i+1)+'</a>').join('')+'</div><figcaption>'+escape(label)+'</figcaption><ol class="tunic-chapter-key">'+markers.map(marker=>'<li><a href="'+escape(markerLink(marker))+'" target="_blank" rel="noopener noreferrer">'+escape(t(markerZh[marker.id].title,marker.title))+'</a></li>').join('')+'</ol></figure>';
    }).join('')+'</section>' : '';
    const chapterChecks = checkpoints[key] ? '<section class="tunic-chapter-check"><h2 class="classic-heading">'+t('阶段检查','Progress checklist')+'</h2>'+checkpoints[key].map(([a,b,c,d])=>'<h3>'+escape(t(a,b))+'</h3><p>'+escape(t(c,d))+'</p>').join('')+'</section>' : '';
    const illustratedItems=['equipment','ability-cards'].includes(key);
    function itemIcon(zhTitle,enTitle){
      if(!illustratedItems)return '';
      const slug=enTitle.replace(/^The /,'').toLowerCase().replace(/[’']/g,'').replace(/ /g,'-');
      const asset='/assets/tunic-items/'+slug+'.png';
      if(!fs.existsSync(asset.slice(1)))throw Error('Missing TUNIC item icon: '+asset);
      return '<img class="tunic-item-icon" src="'+asset+'" width="56" height="56" loading="lazy" alt="'+escape(t(zhTitle,enTitle))+'">';
    }
    const entry = ([a,b,c,d,ids],i)=>'<section id="step-'+(i+1)+'" class="classic-entry"><h2'+(illustratedItems?' class="tunic-illustrated-heading"':'')+'>'+itemIcon(a,b)+escape(t(a,b))+'</h2>'+(key==='map-gallery'&&a==='区域示意'?regionDiagram:'')+'<p>'+directions.format(t(c,d),escape)+'</p>'+manualCoordinate(a)+walkthroughLinks(ids)+'</section>';
    const upgradeSource=(key==='upgrades'?'<p><a href="https://tunic.wiki/books/items/page/check-point" target="_blank" rel="noopener noreferrer">'+t('属性升级费用参考','Stat upgrade cost reference')+'</a></p>':'')+(illustratedItems?'<p><a href="https://tunic.wiki/books/items/page/collectables" target="_blank" rel="noopener noreferrer">'+t('物品图标来源','Item icon source')+'</a></p>':'');
    const body = key === 'map-gallery' ? entries.slice(0,-1).map(entry).join('') + mapTable + staticMap(key,prefix,en) + regionalMap + entry(entries.at(-1),entries.length-1) : key ? entryIndex + entries.map(entry).join('') + chapterVisuals + chapterChecks + mapTable + areaTable + staticMap(key,prefix,en) + regionalMap + stockTable + upgradeSource : home;
    const relatedLinks = key !== 'map-gallery' && !isAreaMap && related[key] ? '<nav aria-label="'+t('相关攻略','Related guides')+'" class="classic-pager">'+related[key].map(id=>link(pages.find(page=>page[0]===id))).join('')+'</nav>' : '';
    const index = pages.findIndex(page => page[0] === key);
    const pager = key && key !== 'map-gallery' && !isAreaMap ? '<nav class="classic-pager">'+[pages[index-1],pages[index+1]].filter(Boolean).map(link).join('')+'</nav>' : '';
    let html = '<!doctype html><html lang="'+t('zh-CN','en')+'" data-theme="classic"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escape(title)+' | TUNIC | GAME NOTE</title><meta name="description" content="'+escape(description)+'"><link rel="canonical" href="'+origin+url+'"><link rel="alternate" hreflang="zh-CN" href="'+origin+route(key)+'"><link rel="alternate" hreflang="en" href="'+origin+'/en'+route(key)+'"><link rel="stylesheet" href="/assets/classic.css"><link rel="stylesheet" href="/assets/classic-menu.css"><link rel="stylesheet" href="/assets/classic-language.css"><style>.classic-sidebar{min-width:0}.classic-sidebar details>summary{display:block}.classic-main img{max-width:100%;height:auto}.classic-entry h2{font-size:20px;color:#873834;margin:0 0 8px}'+(key?'':".tunic-home-hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,42%);align-items:center;gap:24px;padding:26px;background:#edf3e9;border:1px solid #a2b5aa}.tunic-home-hero h1{font-size:clamp(35px,5vw,58px);margin:0 0 12px}.tunic-home-hero img{width:100%;height:auto;display:block}.tunic-home-start{display:inline-block;padding:10px 18px;background:#873834;color:white!important;text-decoration:none}.tunic-home-status{display:flex;flex-wrap:wrap;align-items:baseline;gap:8px 16px;padding:14px 0;border-bottom:1px solid #a2b5bf;font-size:14px}.tunic-home-status strong{color:#345c48}.tunic-home-status a{margin-left:auto}.tunic-home-route{display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:10px}.tunic-home-route a{display:block;padding:14px;border:1px solid #a2b5bf;background:#f1f5f2;text-decoration:none;font-weight:600}.tunic-home-route span{display:block;color:#873834;font-size:18px;margin-bottom:5px}.tunic-home-library{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}.tunic-home-library section{padding:14px;border:1px solid #a2b5bf;background:#fffdf8}.tunic-home-library h3{margin:0 0 8px;color:#873834}.tunic-home-library ul{margin:0;padding-left:20px}.tunic-home-library li{margin:4px 0}.tunic-home-facts dl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.tunic-home-facts dt{font-size:13px;color:#69777b}.tunic-home-facts dd{margin:0}@media(max-width:620px){.tunic-home-hero{grid-template-columns:1fr;padding:16px;gap:12px}.tunic-home-hero img{grid-row:1}.tunic-home-route{grid-template-columns:repeat(2,minmax(0,1fr))}.tunic-home-library{grid-template-columns:1fr}}")+'.tunic-illustrated-heading{display:flex;align-items:center;gap:12px}.tunic-item-icon{width:56px;height:56px!important;object-fit:contain;flex:0 0 56px}.tunic-map-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;padding:18px;background:#eaf0f2;border:1px solid #9aafbb}.tunic-map-node{display:flex;align-items:center;justify-content:center;text-align:center;min-height:76px;background:#fffefb;border:1px solid #9aafbb;padding:8px;font-size:14px;overflow-wrap:anywhere}.map-node-0{grid-column:2}.map-node-1{grid-column:1}.map-node-2{grid-column:2;background:#fff7df;border:2px solid #bc8450;font-weight:700}.map-node-3{grid-column:3}.map-node-4{grid-column:2}.map-node-5{grid-column:3}@media(max-width:480px){.tunic-map-grid{gap:5px;padding:6px}.tunic-map-node{font-size:12px;padding:4px}}.tunic-entry-index ul{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:4px 14px;padding:12px 24px;background:#edf3f5;border:1px solid #a2b5bf;font-size:14px;margin:18px 0}.tunic-entry-index li{min-width:0;overflow-wrap:anywhere}.tunic-map-gallery{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:16px}.tunic-map-gallery article{padding:10px;border:1px solid #a2b5bf;background:#edf3f5}.tunic-map-gallery img{width:100%;height:auto}.tunic-map-gallery h2{font-size:17px;margin:0}.tunic-full-map{margin:20px 0}.tunic-full-map img{width:100%;height:auto}.tunic-map-source{font-size:12px;color:#69777b}.tunic-marker-group td{overflow-wrap:anywhere}.tunic-manual-links{display:flex;flex-wrap:wrap;gap:8px 20px;font-size:14px;margin-top:8px}.tunic-entry-index.is-nowrap{overflow-x:auto}.tunic-entry-index.is-nowrap ul{display:flex;flex-wrap:wrap;gap:5px 24px}.tunic-entry-index.is-nowrap li{flex:0 0 auto;white-space:nowrap;overflow-wrap:normal}.tunic-directions{display:block;width:max-content;max-width:100%;overflow-x:auto;white-space:pre;padding:8px 12px;margin:7px 0;background:#edf3f5;border:1px solid #b8c9d0;color:#254e79;font:700 17px/1.6 Consolas,monospace;letter-spacing:.1em}.tunic-chapter-figure{margin:20px 0;padding:12px;border:1px solid #a2b5bf;background:#edf3f5}.tunic-chapter-image{position:relative}.tunic-chapter-image img{display:block;width:100%;height:auto}.tunic-chapter-point{position:absolute;transform:translate(-50%,-50%);min-width:24px;height:24px;padding:0 3px;display:grid;place-content:center;border:2px solid white;border-radius:50%;background:#254e79;color:white!important;text-decoration:none;font:bold 12px/1 system-ui;box-shadow:0 1px 3px #0008;z-index:1}.tunic-chapter-key{display:flex;flex-wrap:wrap;column-gap:24px;margin:6px 0 0;padding-left:22px;font-size:14px}.tunic-chapter-figure figcaption{font-weight:bold;margin-top:8px}</style><script type="application/ld+json">'+schema(crumbs)+'</script><script src="/assets/classic.js" defer></script></head><body class="classic"><div class="classic-shell"><aside class="classic-sidebar" data-pagefind-ignore><a class="classic-brand" href="'+prefix+'/">GAME NOTE CLASSIC</a><details open><summary>'+t('收起目录','Collapse directory')+'</summary><nav class="classic-nav" aria-label="'+t('攻略目录','Guide contents')+'">'+menu+'</nav></details></aside><main id="main" class="classic-main" data-pagefind-body>'+breadcrumb(crumbs,'classic')+language(route(key),en)+(key?'<h1>'+escape(title)+'</h1>':'')+body+relatedLinks+pager+'</main></div><script>document.querySelectorAll("a[hreflang]").forEach(a=>a.addEventListener("click",()=>a.hash=location.hash))</script></body></html>';
    if (key === 'interactive-map') {
      const head = html.match(/<head>([\s\S]*?)<\/head>/)[1].replace(/<style>[\s\S]*?<\/style>/,'').replace(/<script src="\/assets\/classic\.js" defer><\/script>/,'').replace(/<link rel="stylesheet" href="\/assets\/classic[^"]+">/g,'');
      html = interactivePage(prefix,en,head,language(route(key),en));
    }
    const directory = url.slice(1,-5);
    fs.mkdirSync(directory,{recursive:true});
    write(path.join(directory,'index.html'),html);
    write(url.slice(1),html);
    urls.push(origin+url);
  }
  for (const file of [prefix.slice(1)+(en?'/':'')+'index.html',prefix.slice(1)+(en?'/':'')+'games/index.html']) {
    const html = fs.readFileSync(file,'utf8');
    const href = prefix+route('');
    const card = '<article class="game-card"><a class="game-cover-link" href="'+href+'"><img src="/assets/catalog/tunic.jpg" alt="TUNIC" loading="lazy"></a><div class="game-copy"><div class="card-topline"><span class="status status--complete">'+t('已完成','Complete')+'</span></div><h3><a href="'+href+'">TUNIC</a></h3><p>'+t('探索、战斗与说明书解谜。','Exploration, combat and manual puzzles.')+'</p><a class="text-link" href="'+href+'">'+t('打开攻略档案','Open guide')+' →</a></div></article>';
    if(!html.includes(href)) write(file,html.replace('<article class="game-card">',card+'<article class="game-card">'));
  }
}
for (const prefix of ['', '/en']) for (const legacy of ['regional-maps','area-index','world-map']) {
  const target = prefix+route('map-gallery');
  const old = prefix+route(legacy);
  const redirect = '<!doctype html><html lang="'+(prefix?'en':'zh-CN')+'"><head><meta charset="utf-8"><meta name="robots" content="noindex"><link rel="canonical" href="'+origin+target+'"><meta http-equiv="refresh" content="0; url='+target+'"><title>TUNIC</title></head><body><main><a href="'+target+'">'+(prefix?'Map guide':'地图说明')+'</a></main></body></html>';
  write(old.slice(1),redirect);
  write(old.slice(1,-5)+'/index.html',redirect);
}
const sitemap = fs.readFileSync('sitemap.xml','utf8').replace(/<url><loc>https:\/\/gamenote\.cc\/(?:en\/)?games\/tunic\/(?:regional-maps|area-index|world-map)\.html<\/loc><\/url>\s*/g,'');
write('sitemap.xml', sitemap.replace('</urlset>',urls.filter(url=>!sitemap.includes('<loc>'+url+'</loc>')).map(url=>'<url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>'));
console.log('Generated '+urls.length+' TUNIC pages.');



















