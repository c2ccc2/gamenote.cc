const fs = require('node:fs');
const path = require('node:path');
const {breadcrumb, schema, escape} = require('../assets/routes.js');
const language = require('./lib/classic-language.cjs');
const write = require('./lib/write-file.cjs');
const {groups} = require('../content/games/grand-theft-auto-vi/menu.cjs');
const {sources, missions} = require('../content/games/grand-theft-auto-vi/guide.cjs');
const chapterChecks = require('../content/games/grand-theft-auto-vi/chapter-checklists.cjs');
const {requirements} = require('../content/games/grand-theft-auto-vi/completion.cjs');
const {localize} = require('../content/games/grand-theft-auto-vi/mission-names.cjs');
const missionSteps = require('../content/games/grand-theft-auto-vi/key-mission-steps.cjs');
const origin = 'https://gamenote.cc';
const route = key => '/games/grand-theft-auto-vi' + (key ? '/' + key : '') + '.html';
const pages = [['', '攻略首页', 'Guide home', []], ...groups.flatMap(group => group[2])];
const legacyChecklists = require('../content/games/grand-theft-auto-vi/priority.cjs').find(page=>page[0]==='missables');
const chapterRoute = number => number==='1'?'missions':'chapter-'+number;
const urls = [];
for (const en of [false, true]) {
  const prefix = en ? '/en' : '';
  const t = (zh, english) => en ? english : localize(zh);
  for (const [key, zh, english, entries] of [...pages,legacyChecklists]) {
    const title = t(zh, english);
    const url = prefix + route(key);
    const link = ([id, a, b]) => '<a href="' + prefix + route(id) + '"' + (id === 'interactive-map' ? ' target="_blank" rel="noopener noreferrer"' : '') + (id === key ? ' aria-current="page"' : '') + '>' + escape(t(a,b)) + '</a>';
    const menu = '<div class="classic-nav-home">'+link(pages[0])+'<button class="classic-collapse-all" type="button" aria-expanded="true" aria-label="'+t('收起所有二级菜单','Collapse all submenu groups')+'">'+t('全部收起','Collapse all')+'</button></div>'+groups.map(([a,b,items])=>{
      const id = 'grand-theft-auto-vi-menu-'+items[0][0];
      const label = escape(t(a,b));
      return '<section class="classic-nav-group"><div class="classic-nav-group-heading"><h2>'+label+'</h2><button class="classic-group-toggle" type="button" aria-expanded="true" aria-controls="'+id+'" aria-label="'+t('收起','Collapse ')+label+'">−</button></div><div class="classic-nav-group-items" id="'+id+'">'+items.map(link).join('')+'</div></section>';
    }).join('');
    const crumbs = [{label:'GAME NOTE',href:prefix+'/'},{label:t('攻略','Guides'),href:prefix+'/games.html'},{label:'GTA 6',href:prefix+route('')}];
    if (key) crumbs.push({label:title,href:url});
    crumbs.at(-1).current = true;
    const description = key ? t('GTA 6 '+title+'攻略，任务流程、位置与完成方法。','GTA 6 '+title+' guide with objectives, locations and walkthroughs.') : t('查阅五章主线流程、关键任务提示、载具获取与地标扫描位置。','Find story objectives across five chapters, mission hints, vehicles and landmark scans.');
    const heading = text => '<h2 class="classic-heading">'+escape(text)+'</h2>';
    const list = items => '<ul class="classic-links">'+items.map(item=>'<li>'+item+'</li>').join('')+'</ul>';
    const home = `<header class="gta-hero"><div><h1>Grand Theft Auto VI</h1><p>${description}</p><a class="gta-start" href="${prefix+route('missions')}#prologue">${t('从序章开始','Start the prologue')} →</a></div><img src="/assets/gta6-cover.svg" alt="GTA 6" width="400" height="540"></header>
      <div class="gta-status"><strong>${t('攻略整理中','Guide in progress')}</strong><time datetime="2026-12-19">2026-12-19</time><span>${t('新增全部7处换书位置与亚戈支线','Added all seven book swaps and Yago’s side missions')}</span><a href="#update">${t('更新详情','Update details')} →</a></div>
      ${heading(t('主线流程','Story walkthrough'))}
      <div class="gta-chapters">${groups[0][2].map(([id,a,b,rows])=>'<a href="'+prefix+route(id)+'"><strong>'+escape(t(a,b))+'</strong><span>'+(id.startsWith('chapter-')?t('部分收录 · ','Partial coverage · '):'')+rows.length+' '+(id==='missables'?t('章清单','chapter checklists'):t('个流程节点','story objectives'))+'</span></a>').join('')}</div>
      ${heading(t('攻略手册','Field guide'))}
      <div class="gta-library">${groups.slice(1).flatMap(([a,b,items])=>items.map(([id,zhTitle,enTitle,rows])=>'<a href="'+prefix+route(id)+'"><strong>'+escape(t(zhTitle,enTitle))+'</strong><span>'+rows.length+' '+t('条资料','entries')+'</span></a>')).join('')}</div>
      <section class="gta-facts">${heading(t('游戏资料','Game information'))}<dl><dt>${t('开发商','Developer')}</dt><dd>Rockstar Games</dd><dt>${t('平台','Platforms')}</dt><dd>PS5 / Xbox Series X|S</dd><dt>${t('发售日','Release date')}</dt><dd>2026-11-19</dd><dt>${t('官方网站','Official website')}</dt><dd><a href="https://www.rockstargames.com/VI">Rockstar Games</a></dd></dl></section>
      <footer class="classic-footer" id="update"><h2>${t('更新详情与来源','Update and sources')}</h2>
      <p>${t('中文任务名称参考中文攻略，部分译名尚待简体中文版游戏内核对。','The initial walkthrough and database use published guides and await in-game verification.')}</p>
      ${list(Object.entries(sources).map(([name,url])=>'<a href="'+url+'">'+name+'</a>'))}<p>© Rockstar Games · ${t('封面为本站专题插图','Site-created guide cover')}</p></footer>`;
    function localizedName(name) {
      const parts = name.split(' / ');
      if (parts.length === 2 && /[\u3400-\u9fff]/.test(parts[0]) && !/[\u3400-\u9fff]/.test(parts[1])) return en ? parts[1] : localize(parts[0]);
      return en ? name : localize(name);
    }
    const localName = name => escape(localizedName(name));
    const keywords = [t('GTA 6攻略','GTA 6 guide'),title,...entries.map(row=>localizedName(row[1]))].join(', ');
    const localizedText = (cn,eng) => escape(en ? eng : localize(cn));
    function entry([id,name,cn,englishText,mission,animals,discovery]) {
      const related = mission ? '<a href="'+prefix+route('missions')+'#'+mission+'">'+localName(missions.find(row=>row[0]===mission)[1])+' →</a>' : '';
      const animalLinks = animals ? list(animals.map(animal=>{const row=pages.find(page=>page[0]==='hunting')[3].find(item=>item[0]===animal);return '<a href="'+prefix+route('hunting')+'#'+animal+'">'+localName(row[1])+'</a>';})) : '';
      const checkbox = (checkId,group) => '<input type="checkbox" data-gta-check="'+checkId+'" data-gta-group="'+group+'">';
      const completionRows = key==='completion' ? requirements.find(group=>group[0]===id)[2] : null;
      const completionTable = completionRows ? '<div class="classic-table-wrap"><table class="classic-table"><thead><tr><th>'+t('项目','Requirement')+'</th><th>'+t('目标','Target')+'</th><th>'+t('完成','Done')+'</th></tr></thead><tbody>'+completionRows.map(([task,cn,enName,target])=>'<tr><td>'+escape(t(cn,enName))+'</td><td>'+target+'</td><td><label>'+checkbox('completion-'+task,'completion')+' '+t('完成','Done')+'</label></td></tr>').join('')+'</tbody></table></div>' : '';
      const meditationCheck = key==='meditations' ? '<div class="gta-meditation-checks">'+(id==='home'||id==='ascent'?'<label>'+checkbox('meditation-'+id,'meditations')+' '+t('已完成','Completed')+'</label>':['Jason','Lucia'].map(person=>'<label>'+checkbox('meditation-'+id+'-'+person,'meditations')+' '+t(person,person)+'</label>').join(''))+'</div>' : '';
      const diveCheck = ['underwater','kenton','collectibles','waink-curiosities','waink-sculptures','waink-billboards','waink-tags','murals','randy','moses-dropoffs','books','cards','book-swaps'].includes(key) ? '<label class="gta-deck-check">'+checkbox(key+'-'+id,key)+' '+t('已完成','Completed')+'</label>' : '';
      const diveLink = discovery ? '<p><a href="'+prefix+route('underwater')+'#dive-'+discovery+'">'+t('对应水下探索位置','Related underwater discovery')+' →</a></p>' : '';
      const deckCheck = key==='hunting-decks' ? '<label class="gta-deck-check">'+checkbox(id,'decks')+' '+t('已完成委托','Deck completed')+'</label>' : '';
      const detailed = /^(missions|chapter-[2-5])$/.test(key) && missionSteps[id] ? '<div class="gta-mission-steps"><h3>'+t('详细步骤','Walkthrough steps')+'</h3><ol>'+missionSteps[id].map(([zhTitle,enTitle,zhText,enText])=>'<li><strong>'+escape(t(zhTitle,enTitle))+'</strong><p>'+localizedText(zhText,enText)+'</p></li>').join('')+'</ol></div>' : '';
      const vehicleImage = key==='vehicles' ? '<figure class="gta-vehicle-image"><img src="/assets/gta6-vehicles/'+id+'.webp" width="512" height="256" alt="'+localName(name)+'" loading="lazy"></figure>' : '';
      return `<section id="${id}">${heading(localName(name))}<div class="classic-entry${key==='vehicles'?' gta-vehicle-entry':''}">${vehicleImage}${key==='vehicles'?'<div class="gta-vehicle-description">':''}<p>${localizedText(cn,englishText)}</p>${detailed}${related}${animalLinks}${deckCheck}${completionTable}${meditationCheck}${diveCheck}${diveLink}${key==='vehicles'?'</div>':''}</div></section>`;
    }
    const warning = key === 'missions' ? '<p>'+localizedText('以下按推荐阅读顺序排列，部分任务可调换。按键以 PS5 为例。开始 Tourist Trap 前请另存进度，随后三项任务连续进行，双人自由探索会暂时受限。','Some jobs can be tackled in a different order. Controls use PS5 labels. Save separately before Tourist Trap. The final three missions run together and temporarily restrict free roaming with both characters.')+'</p>' : '';
    const anchors = entries.map(([id,name])=>'<a href="#'+id+'">'+localName(name)+'</a>');
    const chapterNumber = key === 'missions' ? '1' : /^chapter-[2-5]$/.test(key) ? key.slice(-1) : '';
    const checklistId = chapterNumber ? 'chapter-'+chapterNumber : '';
    const chapterSummary = legacyChecklists[3].find(row=>row[0]===checklistId);
    const chapterChecklist = chapterSummary ? '<section id="before-end">'+heading(t('章节结束前必做','Before finishing this chapter'))+'<div class="classic-notice"><p>'+localizedText(chapterSummary[2],chapterSummary[3])+'</p></div><p class="gta-check-progress">'+t('完成进度','Progress')+' <output data-gta-count="'+checklistId+'">0 / '+chapterChecks[checklistId].length+'</output></p><ul class="gta-checklist">'+chapterChecks[checklistId].map(([checkId,label,cnText,enText])=>'<li id="'+checklistId+'-'+checkId+'"><label><input type="checkbox" data-gta-check="'+checklistId+'-'+checkId+'" data-gta-group="'+checklistId+'"> <strong>'+localName(label)+'</strong></label><p>'+localizedText(cnText,enText)+'</p></li>').join('')+'</ul></section>' : '';
    const checklistAnchor = chapterNumber ? '<a href="#before-end">'+t('章节结束前必做','Before finishing this chapter')+'</a>' : '';
    const sideByChapter = {'1':['shirley','scooter','ring','kirk-ape','kirk-trees'],'2':['bret','missing-tourists','missing-person','kyle-farm','kyle-chemicals','kyle-buddy'],'3':['yago-start','yago-mentor','yago','yago-brother','halifax','shayna'],'4':['felipe','shayna']};
    const sideLinks = (sideByChapter[chapterNumber] || []).map(id=>{
      const side = pages.find(page=>page[0]==='side-missions')[3].find(row=>row[0]===id);
      return '<li><a href="'+prefix+route('side-missions')+'#'+id+'">'+localName(side[1])+'</a></li>';
    });
    const chapterSide = sideLinks.length ? heading(t('本章支线','Side missions in this chapter'))+'<ul>'+sideLinks.join('')+'</ul>' : '';
    const deckProgress = key==='hunting-decks' ? '<p class="gta-check-progress">'+t('委托完成进度','Deck progress')+' <output data-gta-count="decks">0 / '+entries.length+'</output></p>' : '';
    const completionProgress = key==='completion' ? '<p class="gta-check-progress">'+t('完成目标','Targets completed')+' <output data-gta-count="completion">0 / '+requirements.reduce((sum, group)=>sum+group[2].length,0)+'</output></p>' : '';
    const meditationProgress = key==='meditations' ? '<p>'+t('常规地点共八处，第二章 Coffee Break 后可分别用 Jason 和 Lucia 完成，每处计两次。第一章教学如错过，可留意第二章 Lucia 的邀请。100% 完成度需 15 次，奖杯需完成地图冥想地点。接近地点后查看紫色标记。','Eight regular spots count once for each protagonist after Coffee Break. If the Chapter 1 tutorial was missed, watch for Lucia’s Chapter 2 invitation. For 100%, complete 15 meditations; the trophy requires the mapped spots. Look for a purple marker nearby.')+'</p><p class="gta-check-progress">'+t('冥想记录','Meditations logged')+' <output data-gta-count="meditations">0 / 18</output></p>' : '';
    const diveProgress = ['underwater','kenton'].includes(key) ? '<p>'+t('第一章 Island Dreams 后使用潜水装备探索。水下发现共33处，需要接近目标登记；Kenton 委托需搜齐每组宝物，100% 只需7组中的5组。','Explore with scuba gear after Island Dreams. Register all 33 discoveries by approaching them; Kenton contracts require every treasure in a set, and 100% needs five of the seven sets.')+'</p><p class="gta-check-progress">'+t('完成进度','Progress')+' <output data-gta-count="'+key+'">0 / '+entries.length+'</output></p>' : '';
    const scanPages = ['collectibles','waink-curiosities','waink-sculptures','waink-billboards','waink-tags'];
    const scanProgress = scanPages.includes(key) ? '<p>'+t('靠近地标后长按方向键上打开 WAiNK，找到扫描提示并按 R1（Xbox 为 RB）。在 Progress > Collections > WAiNK Locations 核对状态。','Hold Up on the D-pad near a scan target, aim at its indicator and press R1 (RB on Xbox). Verify it under Progress > Collections > WAiNK Locations.')+'</p><p class="gta-check-progress">'+t('扫描进度','Scans logged')+' <output data-gta-count="'+key+'">0 / '+entries.length+'</output></p>' : '';
    const specialIntro = key==='waink-billboards' ? '<p>'+t('先浏览 Snapmatic 的 Peewees 活动帖子。四处广告牌扫描后前往 Belville 的 Peewees，找经理领取两位角色的联名帽子和 T 恤。','Read the Peewees campaign post on Snapmatic first. After four scans visit the Belville restaurant and speak to its manager for the matching cap and shirt for both characters.')+'</p>' : key==='murals' ? '<p>'+t('第三章初期先在 Snapmatic 查看 1010 与 Grotti 的联名帖，再按探索任务提示拍摄壁画。帖子后期可能消失，建议尽早完成。五处均登记后到 Salton 南端 Slator Towing Inc 北侧的 Southside Storage，输入 1010 开门获得 1010 Cheetah；保留车辆时另需登记。','Open the 1010/Grotti collaboration post on Snapmatic early in Chapter 3 before photographing the murals. The post can disappear later. After all five register, visit Southside Storage north of Slator Towing Inc in southern Salton, enter 1010 and claim the 1010 Cheetah; register it if keeping it.')+'</p><p class="gta-check-progress">'+t('壁画进度','Murals logged')+' <output data-gta-count="murals">0 / 5</output></p>' : '';
    const randyIntro = key==='randy' ? '<p>'+t('第三章完成兰迪的钥匙复制器教学后解锁。在地图的抢劫列表核对愿望清单；手机提醒出现时联系兰迪。这里按初始交付、常规与追加委托整理22项车辆，实际报酬随车况变化。全部交付后完成送货日可获一辆佩嘉西风暴。','Unlock in Chapter 3 after Randy’s key-cloner tutorial. Check the robbery list and his phone reminders. The 22 entries cover the introductory delivery, regular targets and later requests; payouts depend on condition. Delivery Day rewards a Pegassi Tempesta.')+'</p><p class="gta-check-progress">'+t('车辆交付进度','Deliveries logged')+' <output data-gta-count="randy">0 / '+entries.length+'</output></p>' : '';
    const mosesIntro = key==='moses-dropoffs' ? '<p>'+t('第二章完成代步座驾后接收后续委托。地图抢劫分类可查看目标。清单包含教学车及六项后续车辆；交付完成后可获得摩西的皇霸天王者，登记费约1,600美元。','After Daily Driver, watch for further requests in the robbery map category. The list includes the tutorial car and six later targets. Completing them earns Moses’s Emperor Sultan, with a reported $1,600 registration fee.')+'</p><p class="gta-check-progress">'+t('交付进度','Deliveries logged')+' <output data-gta-count="moses-dropoffs">0 / '+entries.length+'</output></p>' : '';
    const collectibleProgress = ['books','cards'].includes(key) ? '<p>'+(key==='books'?t('书刊与漫画共27种，已经收录全部书刊及位置，另有7项换书。重复副本只计一次，100%需书刊与换书合计30项。','There are 27 unique publications and seven book swaps. This guide covers all 27 publications; duplicate copies count once and 100% requires 30 publications and swaps combined.'):t('本页收录第二章旅馆三张收藏卡及已知替代位置。完整收藏卡图鉴仍在整理。','This page covers the three motel cards and known alternatives; wider card coverage is in progress.'))+'</p><p class="gta-check-progress">'+t('收集进度','Collection progress')+' <output data-gta-count="'+key+'">0 / '+entries.length+'</output></p>' : '';
    const swapProgress = key==='book-swaps' ? '<p>'+t('街边换书地点共7处，书柜造型不同。每处打开并阅读一次即可登记。与27种书刊合计34项，100%完成度需其中30项。','Read each of the seven street libraries once to register it. With the 27 publications there are 34 entries; 100% requires 30.')+'</p><p class="gta-check-progress">'+t('换书进度','Book swaps logged')+' <output data-gta-count="book-swaps">0 / '+entries.length+'</output></p>' : '';
    const relatedGuides = key==='moses-dropoffs'?['chapter-2','vehicles','randy']:key==='chapter-2'?['moses-dropoffs','hunting','books','cards']:key==='missions'||key==='chapter-3'?['books','cards']:key==='book-swaps'?['books','completion']:key==='books'||key==='cards'?['book-swaps','missions','chapter-2','chapter-3','completion']:key==='randy'?['vehicles','chapter-3','moses-dropoffs']:key==='vehicles'?['moses-dropoffs','randy','murals','chapter-3']:key==='murals'?['chapter-3','vehicles']:scanPages.includes(key)?[...scanPages.filter(id=>id!==key),'completion']:key==='underwater'?['kenton','completion']:key==='kenton'?['underwater','completion']: key==='meditations' ? ['missions','completion'] : key==='completion' ? ['meditations','hunting-decks','underwater','kenton','murals'] : [];
    const guideLinks = relatedGuides.length ? heading(t('相关攻略','Related guides'))+list(relatedGuides.map(id=>link(pages.find(page=>page[0]===id)))) : '';
    const vehicleSources = key==='vehicles' ? '<p class="gta-image-credit">'+t('车型图鉴图片来源','Vehicle reference images')+' <a href="https://leonidapedia.wiki/vehicles/">LeonidaPedia</a> / <a href="https://leonidapedia.wiki/vehicles/standouts">'+t('独特车型','Standout vehicles')+'</a> · © Rockstar Games</p>' : '';
    const body = key==='missables' ? '<h1>'+escape(title)+'</h1><ul>'+legacyChecklists[3].map(([id,name])=>'<li id="'+id+'"><a href="'+prefix+route(chapterRoute(id.slice(-1)))+'#before-end">'+localName(name)+'</a></li>').join('')+'</ul>' : key ? '<h1>'+escape(title)+'</h1>'+warning+deckProgress+completionProgress+meditationProgress+diveProgress+scanProgress+specialIntro+randyIntro+mosesIntro+collectibleProgress+swapProgress+'<nav class="jump">'+checklistAnchor+anchors.join('')+'</nav>'+entries.map(entry).join('')+chapterSide+chapterChecklist+guideLinks+vehicleSources+'<nav class="classic-pager">'+link(pages[0])+'</nav>' : home;
    let html = '<!doctype html><html lang="'+t('zh-CN','en')+'" data-theme="classic"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escape(title)+' | GTA 6 | GAME NOTE</title><meta name="description" content="'+escape(description)+'"><meta name="keywords" content="'+escape(keywords)+'"><link rel="canonical" href="'+origin+url+'"><link rel="alternate" hreflang="zh-CN" href="'+origin+route(key)+'"><link rel="alternate" hreflang="en" href="'+origin+'/en'+route(key)+'"><link rel="stylesheet" href="/assets/classic.css"><link rel="stylesheet" href="/assets/classic-menu.css"><link rel="stylesheet" href="/assets/classic-language.css"><link rel="stylesheet" href="/assets/gta6-guide.css"><style>.classic-shell{max-width:1500px}.classic-sidebar,.classic-main{min-width:0;overflow-wrap:anywhere} .jump{display:flex;gap:8px 18px;flex-wrap:wrap;padding:16px;background:#edf3f5}.classic-entry{padding:16px;margin-bottom:18px}.classic-entry p{margin:0 0 6px}section:target h2{background:#fff1cb}</style><script type="application/ld+json">'+schema(crumbs)+'</script><script src="/assets/classic.js" defer></script><script src="/assets/gta6-checklist.js" defer></script></head><body class="classic"><div class="classic-shell"><aside class="classic-sidebar" data-pagefind-ignore><a class="classic-brand" href="'+prefix+'/">GAME NOTE CLASSIC</a><details open><summary>'+t('收起目录','Collapse directory')+'</summary><nav class="classic-nav" aria-label="'+t('攻略目录','Guide contents')+'">'+menu+'</nav></details></aside><main id="main" class="classic-main" data-pagefind-body>'+breadcrumb(crumbs,'classic')+language(route(key),en)+body+'</main></div><script>document.querySelectorAll("a[hreflang]").forEach(a=>a.addEventListener("click",()=>a.hash=location.hash))</script></body></html>';
    const directory = url.slice(1,-5);
    fs.mkdirSync(directory,{recursive:true});
    write(path.join(directory,'index.html'),html);
    write(url.slice(1),html);
    urls.push(origin+url);
  }
  for (const file of [prefix.slice(1)+(en?'/':'')+'index.html',prefix.slice(1)+(en?'/':'')+'games/index.html']) {
    const html = fs.readFileSync(file,'utf8');
    const href = prefix+route('');
    const card = '<article class="game-card"><a class="game-cover-link" href="'+href+'"><img src="/assets/gta6-cover.svg" alt="GTA 6" loading="lazy"></a><div class="game-copy"><div class="card-topline"><span class="status status--progress">'+t('整理中','In progress')+'</span></div><h3><a href="'+href+'">GTA 6</a></h3><p>'+t('第一章流程、载具和地标扫描。','Chapter 1, vehicles and landmark scans.')+'</p><a class="text-link" href="'+href+'">'+t('打开攻略档案','Open guide')+' →</a></div></article>';
    if(!html.includes(href)) write(file,html.replace('<article class="game-card">',card+'<article class="game-card">'));
  }
}

let xml = fs.readFileSync('sitemap.xml','utf8');
for (const url of urls) {
  if (!xml.includes('<loc>'+url+'</loc>')) xml = xml.replace('</urlset>','<url><loc>'+url+'</loc></url>\n</urlset>');
}
write('sitemap.xml',xml);

