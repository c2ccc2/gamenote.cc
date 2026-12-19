const fs = require('node:fs');
const path = require('node:path');
const {breadcrumb, schema, escape} = require('../assets/routes.js');
const language = require('./lib/classic-language.cjs');
const write = require('./lib/write-file.cjs');
const {groups} = require('../content/games/grand-theft-auto-vi/menu.cjs');
const {sources, missions} = require('../content/games/grand-theft-auto-vi/guide.cjs');
const origin = 'https://gamenote.cc';
const route = key => '/games/grand-theft-auto-vi' + (key ? '/' + key : '') + '.html';
const pages = [['', '攻略首页', 'Guide home', []], ...groups.flatMap(group => group[2])];
const urls = [];
for (const en of [false, true]) {
  const prefix = en ? '/en' : '';
  const t = (zh, english) => en ? english : zh;
  for (const [key, zh, english, entries] of pages) {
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
    const description = t('查阅五章主线流程、关键任务提示、载具获取与地标扫描位置。','Find story objectives across five chapters, mission hints, vehicles and landmark scans.');
    const heading = text => '<h2 class="classic-heading">'+escape(text)+'</h2>';
    const list = items => '<ul class="classic-links">'+items.map(item=>'<li>'+item+'</li>').join('')+'</ul>';
    const home = `<header class="gta-hero"><div><h1>Grand Theft Auto VI</h1><p>${description}</p><a class="gta-start" href="${prefix+route('missions')}#prologue">${t('从序章开始','Start the prologue')} →</a></div><img src="/assets/gta6-cover.svg" alt="GTA 6" width="400" height="540"></header>
      <div class="gta-status"><strong>${t('攻略整理中','Guide in progress')}</strong><time datetime="2026-12-19">2026-12-19</time><span>${t('新增全部 15 组 Bret 狩猎委托及失踪游客支线','Added all 15 Bret hunting decks and missing tourist missions')}</span><a href="#update">${t('更新详情','Update details')} →</a></div>
      ${heading(t('主线流程','Story walkthrough'))}
      <div class="gta-chapters">${groups[0][2].map(([id,a,b,rows])=>'<a href="'+prefix+route(id)+'"><strong>'+escape(t(a,b))+'</strong><span>'+(id.startsWith('chapter-')?t('部分收录 · ','Partial coverage · '):'')+rows.length+' '+(id==='missables'?t('章清单','chapter checklists'):t('个流程节点','story objectives'))+'</span></a>').join('')}</div>
      ${heading(t('攻略手册','Field guide'))}
      <div class="gta-library">${groups.slice(1).flatMap(([a,b,items])=>items.map(([id,zhTitle,enTitle,rows])=>'<a href="'+prefix+route(id)+'"><strong>'+escape(t(zhTitle,enTitle))+'</strong><span>'+rows.length+' '+t('条资料','entries')+'</span></a>')).join('')}</div>
      <section class="gta-facts">${heading(t('游戏资料','Game information'))}<dl><dt>${t('开发商','Developer')}</dt><dd>Rockstar Games</dd><dt>${t('平台','Platforms')}</dt><dd>PS5 / Xbox Series X|S</dd><dt>${t('发售日','Release date')}</dt><dd>2026-11-19</dd><dt>${t('官方网站','Official website')}</dt><dd><a href="https://www.rockstargames.com/VI">Rockstar Games</a></dd></dl></section>
      <footer class="classic-footer" id="update"><h2>${t('更新详情与来源','Update and sources')}</h2>
      <p>${t('首版流程及资料来自公开攻略，任务名沿用英文，尚待实机复核。','The initial walkthrough and database use published guides and await in-game verification.')}</p>
      ${list(Object.entries(sources).map(([name,url])=>'<a href="'+url+'">'+name+'</a>'))}<p>© Rockstar Games · ${t('封面为本站专题插图','Site-created guide cover')}</p></footer>`;
    const localName = name => escape(en ? name.split(' / ').at(-1) : name);
    function entry([id,name,cn,englishText,mission,animals]) {
      const related = mission ? '<a href="'+prefix+route('missions')+'#'+mission+'">'+escape(missions.find(row=>row[0]===mission)[1])+' →</a>' : '';
      const animalLinks = animals ? list(animals.map(animal=>{const row=pages.find(page=>page[0]==='hunting')[3].find(item=>item[0]===animal);return '<a href="'+prefix+route('hunting')+'#'+animal+'">'+localName(row[1])+'</a>';})) : '';
      return `<section id="${id}">${heading(localName(name))}<div class="classic-entry"><p>${escape(t(cn,englishText))}</p>${related}${animalLinks}</div></section>`;
    }
    const warning = key === 'missions' ? '<p>'+t('以下按推荐阅读顺序排列，部分任务可调换。按键以 PS5 为例。开始 Tourist Trap 前请另存进度，随后三项任务连续进行，双人自由探索会暂时受限。','Some jobs can be tackled in a different order. Controls use PS5 labels. Save separately before Tourist Trap. The final three missions run together and temporarily restrict free roaming with both characters.')+'</p>' : '';
    const anchors = entries.map(([id,name])=>'<a href="#'+id+'">'+localName(name)+'</a>');
    const chapterNumber = key === 'missions' ? '1' : /^chapter-[2-5]$/.test(key) ? key.slice(-1) : '';
    const checklistLink = chapterNumber ? '<div class="classic-notice"><a href="'+prefix+route('missables')+'#chapter-'+chapterNumber+'">'+t('本章结束前必做清单','Before finishing this chapter')+' →</a></div>' : '';
    const sideByChapter = {'1':['shirley','ring'],'2':['bret','missing-tourists','missing-person'],'3':['yago']};
    const sideLinks = (sideByChapter[chapterNumber] || []).map(id=>{
      const side = pages.find(page=>page[0]==='side-missions')[3].find(row=>row[0]===id);
      return '<li><a href="'+prefix+route('side-missions')+'#'+id+'">'+escape(side[1])+'</a></li>';
    });
    const chapterSide = sideLinks.length ? heading(t('本章支线','Side missions in this chapter'))+'<ul>'+sideLinks.join('')+'</ul>' : '';
    const body = key ? '<h1>'+escape(title)+'</h1>'+warning+'<nav class="jump">'+anchors.join('')+'</nav>'+entries.map(entry).join('')+checklistLink+chapterSide+'<nav class="classic-pager">'+link(pages[0])+'</nav>' : home;
    let html = '<!doctype html><html lang="'+t('zh-CN','en')+'" data-theme="classic"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escape(title)+' | GTA 6 | GAME NOTE</title><meta name="description" content="'+escape(description)+'"><link rel="canonical" href="'+origin+url+'"><link rel="alternate" hreflang="zh-CN" href="'+origin+route(key)+'"><link rel="alternate" hreflang="en" href="'+origin+'/en'+route(key)+'"><link rel="stylesheet" href="/assets/classic.css"><link rel="stylesheet" href="/assets/classic-menu.css"><link rel="stylesheet" href="/assets/classic-language.css"><link rel="stylesheet" href="/assets/gta6-guide.css"><style>.classic-shell{max-width:1500px}.classic-sidebar,.classic-main{min-width:0;overflow-wrap:anywhere} .jump{display:flex;gap:8px 18px;flex-wrap:wrap;padding:16px;background:#edf3f5}.classic-entry{padding:16px;margin-bottom:18px}.classic-entry p{margin:0 0 6px}section:target h2{background:#fff1cb}</style><script type="application/ld+json">'+schema(crumbs)+'</script><script src="/assets/classic.js" defer></script></head><body class="classic"><div class="classic-shell"><aside class="classic-sidebar" data-pagefind-ignore><a class="classic-brand" href="'+prefix+'/">GAME NOTE CLASSIC</a><details open><summary>'+t('收起目录','Collapse directory')+'</summary><nav class="classic-nav" aria-label="'+t('攻略目录','Guide contents')+'">'+menu+'</nav></details></aside><main id="main" class="classic-main" data-pagefind-body>'+breadcrumb(crumbs,'classic')+language(route(key),en)+body+'</main></div><script>document.querySelectorAll("a[hreflang]").forEach(a=>a.addEventListener("click",()=>a.hash=location.hash))</script></body></html>';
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

