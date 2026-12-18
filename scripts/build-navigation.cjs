const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),cheerio=require('cheerio');
const writeFile = require('./lib/write-file.cjs');
const routes=require('../assets/routes.js'),{loadClassicData,confirmed,canPublish}=require('./lib/classic-data.cjs');
const root=path.resolve(__dirname,'..'),origin='https://gamenote.cc',base='/games/an-jing-wei-guang/';
function content(en){const context={window:{GAMENOTE_ROUTES:routes}};for(const file of ['content.js',...(en?['content.en.js']:[]),'guide-card-copy.js'])vm.runInNewContext(fs.readFileSync(path.join(root,'assets',file),'utf8'),context);return context.window.GAMENOTE_CONTENT}
const zh=content(false),english=content(true),data=loadClassicData(root),escape=routes.escape;
const records={walkthrough:[...data.areas,...data.walkthroughs],maps:data.areas,bosses:data.bosses,abilities:data.abilities,collectibles:data.collectibles,quests:data.quests,achievements:data.achievements,challenges:data.challenges};
const names={islets:'Islets','ender-lilies':'ENDER LILIES','lies-of-p':'匹诺曹的谎言',catalog:'游戏图鉴',news:'动态',games:'Games',notes:'Notes',updates:'Updates',about:'About',search:'Search',walkthrough:'流程攻略','side-quests':'支线任务','the-first-berserker-khazan':'第一狂战士：卡赞',maps:'地图',bosses:'Boss',abilities:'能力',collectibles:'收集',quests:'任务',challenges:'挑战',achievements:'成就',systems:'系统',secrets:'隐藏内容', 'key-items':'Key Items','time-trials':'Time Trials'};
const enNames={catalog:'Game Catalog',news:'News','the-first-berserker-khazan':'The First Berserker: Khazan',walkthrough:'Walkthrough','side-quests':'Side missions',maps:'Maps',bosses:'Bosses',abilities:'Abilities',collectibles:'Collectibles',quests:'Quests',challenges:'Challenges',achievements:'Achievements',systems:'Systems',secrets:'Secrets'};
Object.assign(names,{'phantom-blade-zero':'影之刃零','astlibra-revision':'神之天平',equipment:'装备与道具',skills:'嘉隆技能',postgame:'新章与结局'});
Object.assign(enNames,{'phantom-blade-zero':'Phantom Blade Zero','astlibra-revision':'ASTLIBRA Revision',equipment:'Equipment',skills:'KARON skills',postgame:'Postscript'});
const saltBreadcrumbs = {
 zh: {games:'攻略', 'salt-and-sanctuary':'盐与避难所', bosses:'首领', creeds:'教派', 'side-quests':'支线'},
 en: {games:'Games', 'salt-and-sanctuary':'Salt and Sanctuary', bosses:'Bosses', creeds:'Creeds', 'side-quests':'Side quests'},
};
function files(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(entry=>entry.isDirectory()?files(path.join(dir,entry.name)):entry.name==='index.html'?[path.join(dir,entry.name)]:[])}
const pages=[path.join(root,'index.html'),...['catalog','news','games','notes','updates','about','search','en'].flatMap(dir=>files(path.join(root,dir)))];
function noteCard(note,en,shared){const game=shared.games.find(g=>g.id===note.game),url=(en?'/en':'')+note.url;return `<article class="note-card" data-note-category="${escape(note.category)}"><p class="eyebrow coral">${escape(note.categoryLabel)}</p><h3><a href="${url}" target="_blank" rel="noopener noreferrer">${escape(note.title)}</a></h3><p>${escape(note.description)}</p><div class="note-meta"><time datetime="${note.date}">${note.date.replaceAll('-','/')}</time>${game?`<a href="${game.guideUrl}" target="_blank" rel="noopener noreferrer">${escape(en?game.title:game.titleZh)}</a>`:''}</div><a class="text-link" href="${url}" target="_blank" rel="noopener noreferrer">${en?'Read note':'阅读手记'} <b>→</b></a></article>`}
let indexed=0;
for(const file of pages){
 if(process.argv.includes('--game-cards')&&!['index.html','en/index.html','games/index.html','en/games/index.html'].includes(path.relative(root,file).replaceAll('\\','/')))continue;
 if(process.argv.includes('--lies-of-p')&&!file.replaceAll('\\','/').includes('/games/lies-of-p/')&&!['index.html','games/index.html'].includes(path.relative(root,file).replaceAll('\\','/')))continue;
 if(process.argv.includes('--astlibra')&&file!==path.join(root,'index.html')&&file!==path.join(root,'en','index.html')&&!file.replaceAll('\\','/').includes('/games/astlibra-revision/')&&!/\/(?:en\/)?games\/index\.html$/.test(file.replaceAll('\\','/'))&&!/\/(?:en\/)?catalog\/(?:astlibra-revision\/)?index\.html$/.test(file.replaceAll('\\','/')))continue;
 if(process.argv.includes('--khazan')&&!file.replaceAll('\\','/').includes('/games/the-first-berserker-khazan/'))continue;
 const url='/'+path.relative(root,file).replaceAll('\\','/').replace(/index\.html$/,''),en=url.startsWith('/en/'),current=url.replace(/^\/en\//,'/'),prefix=en?'/en/':'/',shared=en?english:zh;
 if(current.startsWith('/games/islets/')||current.startsWith('/games/bloodstained-ritual-of-the-night/'))continue;
 let $=cheerio.load(fs.readFileSync(file,'utf8'));const classic=$('body').hasClass('classic'),khazanClassic=$('body').hasClass('khazan-classic');
 $('link[href="/assets/image-viewer.css"],script[src="/assets/image-viewer.js"]').remove();
 // Rebuilding a page must not retain whitespace left by the removed viewer script.
 if(current==='/'||current==='/en/')$('body').contents().filter((_,node)=>node.type==='text'&&/^\s+$/.test(node.data||'')).last().remove();
 $('head').append('<link rel="stylesheet" href="/assets/image-viewer.css">');$('body').append('<script src="/assets/image-viewer.js" defer></script>');
 $('article img,main figure img').each((_,node)=>{const img=$(node);if(!img.closest('a').length&&/^\//.test(img.attr('src')||''))img.wrap(`<a href="${escape(img.attr('src'))}" target="_blank" rel="noopener noreferrer"></a>`)});
 $('a[href]').each((_,node)=>{const a=$(node);if(a.find('img').length&&/\.(webp|png|jpe?g|gif|avif|svg)(?:[?#]|$)/i.test(a.attr('href')))a.attr({target:'_blank',rel:'noopener noreferrer'})});
 // Discard the retired empty modern game route without changing the actual guide.
 if(current==='/games/well-dweller/'){
  $('meta[http-equiv=refresh],meta[name=robots]').remove();$('head').append(`<meta http-equiv="refresh" content="0; url=${base}"><meta name="robots" content="noindex,follow">`);$('link[rel=canonical]').attr('href',origin+base);$('main').html(`<p><a href="${base}">前往《黯井微光》攻略专题 →</a></p>`);writeFile(file,$.html());continue;
 }
 if(current==='/about/'){ $('main').addClass('about-shell'); $('.page-intro h1').text(en?'About GAME NOTE':'关于 GAME NOTE'); const principles=$('main > section').filter((_,el)=>$(el).find('.note-grid').length>0); if(principles.length)$('section[data-editorial]').insertBefore(principles); }
 $('link[href="/assets/navigation.css"]').remove();$('head').append('<link rel="stylesheet" href="/assets/navigation.css">');
 $('script[src="/assets/routes.js"]').remove();const source=$('script[src="/assets/content.js"]').first();if(source.length)source.before('<script src="/assets/routes.js"></script>');
 const hasDqbBreadcrumb=current.startsWith('/games/dragon-quest-builders-2/')&&$('.classic-crumb').length>0;
 const silksong=current.startsWith('/games/hollow-knight-silksong/');
 const hasCustomBreadcrumb=hasDqbBreadcrumb||(silksong&&$('.classic-crumb').length>0)||(current.startsWith('/games/lies-of-p/')&&$('[data-lop-breadcrumb]').length>0);
 $('.note-navigation').remove();
 if(!hasCustomBreadcrumb){
  $('.site-breadcrumb,.classic-crumb').remove();
  $('script[type="application/ld+json"]').each((_,node)=>{if($(node).text().includes('BreadcrumbList'))$(node).remove()});
 }
 const title=$('h1').first().text().trim()||$('title').text(),segments=current.split('/').filter(Boolean);
 if(segments.length&&!hasCustomBreadcrumb){
  const items=[{label:'GAME NOTE',href:prefix}];let accumulated=prefix;
  const saltLabels=segments[1]==='salt-and-sanctuary'?saltBreadcrumbs[en?'en':'zh']:null;
  segments.forEach((segment,index)=>{accumulated+=segment+'/';const last=index===segments.length-1;const ancestor=path.join(root,accumulated.slice(1));if(!last&&!fs.existsSync(path.join(ancestor,'index.html'))&&!fs.existsSync(ancestor.replace(/[\\/]$/,'')+'.html'))return;items.push({label:last?title:saltLabels?.[segment]??(khazanClassic&&segment==='bosses'?(en?'Boss index':'BOSS图鉴'):khazanClassic&&segment==='characters'?(en?'Characters and NPCs':'人物与 NPC'):segment==='an-jing-wei-guang'?(en?'Well Dweller':'黯井微光'):en?(enNames[segment]||names[segment]):names[segment]||segment),href:accumulated,current:last})});
  const target=classic||khazanClassic?$('.classic-main'):$('.article').length?$('.article'):$('main').first();
  target.prepend(routes.breadcrumb(items,classic||khazanClassic?'classic':'modern'));$('head').append(`<script type="application/ld+json" data-breadcrumb-schema>${routes.schema(items)}</script>`);
 }
 // Render existing JS collections at build time, so links and search work without JS.
 $('[data-notes]').each((_,node)=>{const value=$(node).attr('data-notes'),limit=Number(value)||shared.notes.length;$(node).html([...shared.notes].filter(note=>note.listed!==false).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,limit).map(note=>noteCard(note,en,shared)).join(''))});
 $('[data-updates]').each((_,node)=>{const limit=Number($(node).attr('data-updates'))||shared.updates.length;$(node).html(shared.updates.slice(0,limit).map(update=>{const game=shared.games.find(game=>game.id===update.game),url=(en?'/en':'')+update.url;return `<article class="update-item"><time datetime="${update.date}">${update.date.replaceAll('-','/')}</time><div><span class="update-project">${escape(game?(en?game.title:game.titleZh):'GAME NOTE')}</span><a href="${url}" target="_blank" rel="noopener noreferrer">${escape(update.title)}</a><p>${escape(update.description)}</p></div><span class="update-type">${escape(update.type)}</span></article>`}).join(''))});
 $('[data-games]').each((_,node)=>{const games=($(node).attr('data-games')==='featured'?shared.games.filter(game=>game.featured):shared.games).slice().sort((a,b)=>a.order-b.order);$(node).html(games.map(game=>{const title=en?game.title:(game.cardTitleZh||game.titleZh),complete=game.status==='Complete';return `<article class="game-card"><a class="game-cover-link" href="${game.guideUrl}" target="_blank" rel="noopener noreferrer"><img src="${game.cover}" alt="${escape(title)}" loading="lazy"></a><div class="game-copy"><div class="card-topline"><span class="status ${complete?'status--complete':''}">${en?(complete?'Complete':'In Progress'):(complete?'已完成':'整理中')}</span></div><h3><a href="${game.guideUrl}" target="_blank" rel="noopener noreferrer">${escape(title)}</a></h3><p>${escape((en?game.cardSummaryEn:game.cardSummaryZh)||game.description)}</p><div class="section-tags">${game.sections.map(section=>`<span>${escape(en?section:({Walkthrough:'图文流程',Maps:'地图',Bosses:'首领攻略',Abilities:'能力',Collectibles:'收集',Systems:'系统',Spirits:'灵魂',Relics:'遗物',Equipment:'装备',KARON:'嘉隆技能',Building:'建造'})[section]||section)}</span>`).join('')}</div><a class="text-link" href="${game.guideUrl}" target="_blank" rel="noopener noreferrer">${en?'Open guide':'打开攻略档案'} <b>→</b></a></div></article>`}).join(''))});
 const note=shared.notes.find(note=>current==='/notes/'+note.slug+'/');
 if(note){
  $('.related-game').remove();const game=shared.games.find(game=>game.id===note.game);
  if(game)$('.article').append(`<aside class="related-game" data-pagefind-ignore><p class="eyebrow coral">RELATED GAME</p><b>${escape(en?game.title:game.titleZh)}</b><p><a class="text-link" href="${game.guideUrl}" target="_blank" rel="noopener noreferrer">${en?'Open guide':'查看攻略专题'} →</a></p></aside>`);
  const other=shared.notes.filter(other=>other.listed!==false&&other.slug!==note.slug&&other.category===note.category);
  $('.article').append(`<nav class="note-navigation" aria-label="${en?'Note navigation':'手记导航'}"><a href="${prefix}notes/">${en?'Back to Notes':'返回手记目录'}</a><a href="${prefix}notes/?category=${note.category}">${escape(note.categoryLabel)}</a>${other.slice(0,2).map(other=>`<a href="${(en?'/en':'')+other.url}">${en?'Related: ':'相关文章：'}${escape(other.title)}</a>`).join('')}</nav>`);
 }
 const update=shared.updates.find(update=>current===update.url);
 if(update)$('.article').append(`<nav class="note-navigation" aria-label="${en?'Update navigation':'更新导航'}"><a href="${prefix}updates/">${en?'Back to Updates':'返回更新列表'}</a></nav>`);
 if(note?.listed===false){$('meta[data-note-archive]').remove();$('head').append('<meta name="robots" content="noindex,follow" data-note-archive>')}
 $('a[href]').each((_,node)=>{if(/^\/(?:en\/)?(?:notes|updates)\/[^/?#]+\/$/.test($(node).attr('href')))$(node).attr({target:'_blank',rel:'noopener noreferrer'})});
 const search=current==='/search/';
 if(search){
  $('.page-intro .lead').text(en?'Search the published guides, notes and updates.':'搜索已公开的攻略、创作手记与更新记录。');
  $('.search-box').attr({'action':prefix+'search/','data-search-form':''});$('.search-box button').text(en?'Search':'搜索');$('.empty-search').remove();
  $('[data-search-status],[data-search-results],[data-search-more]').remove();$('.page-intro').append(`<p data-search-status role="status" aria-live="polite">${en?'Enter a keyword to search GAME NOTE.':'输入关键词搜索 GAME NOTE。'}</p><ol class="search-results" data-search-results></ol><button class="button button--quiet search-more" type="button" data-search-more hidden>${en?'More results':'更多结果'}</button>`);
  $('script[src="/assets/search.js"]').remove();$('body').append('<script src="/assets/search.js" defer></script>');
 }
 $('[data-pagefind-body]').removeAttr('data-pagefind-body');$('[data-search-meta]').remove();
 let indexable=!search&&!/noindex/.test($('meta[name=robots]').attr('content')||'');
 if(classic){
  const parts=current.slice(base.length).split('/').filter(Boolean);
  const puzzleDirectory=parts[0]==='challenges'&&parts[1]==='puzzle-solutions'&&parts.length===2&&data.areas.some(record=>canPublish(record)&&record.fields.referencePuzzle?.publish);
  if(parts.length>=2&&!(parts[0]==='maps'&&parts[1]==='world')){let record=records[parts[0]]?.find(record=>record.slug===parts[1]);if(parts[0]==='collectibles'&&parts[1]==='key-items'&&parts[2])record=data.keyItems.find(record=>record.slug===parts[2]);if(parts[0]==='challenges'&&parts[1]==='time-trials')record=parts[2]?data.challenges.find(record=>record.slug===parts[2]):null;indexable=indexable&&(puzzleDirectory||parts[0]==='challenges'&&parts[1]==='time-trials'&&!parts[2]||!!record&&canPublish(record));}
 }
 if(indexable){
  (classic||khazanClassic?$('.classic-main > article'):$('.article').length?$('.article'):$('main').first()).attr('data-pagefind-body','');indexed++;
  const type=note?'Note':update?'Update':classic?(names[current.slice(base.length).split('/')[0]]||'Game'):(names[segments[0]]||'Home');
  const metadata={title,type,...(update?{category:update.type,...(update.game?{game:shared.games.find(game=>game.id===update.game)?.titleZh||''}:{})}:{}),...(classic?{game:'黯井微光 / Well Dweller'}:{}),...(note?{category:note.categoryLabel,...(note.game?{game:shared.games.find(g=>g.id===note.game)?.titleZh||''}:{})}:{})};
  if(current.startsWith('/games/astlibra-revision/')){metadata.game='神之天平 / ASTLIBRA Revision';metadata.type=names[segments[2]]||'游戏攻略'}
  if(['islets','ender-lilies'].includes(segments[1])){metadata.game=names[segments[1]];metadata.type='游戏攻略'}
  if(silksong){metadata.game=en?'Hollow Knight: Silksong':'空洞骑士：丝之歌';metadata.type=en?'Game guide':'游戏攻略'}
  for(const [key,value] of Object.entries(metadata))$('head').append(`<meta data-search-meta data-pagefind-meta="${key}[content]" content="${escape(value)}">`);
 }
 $('.classic-sidebar,.classic-banner,#related-notes,[data-site-header],[data-site-footer]').attr('data-pagefind-ignore','all');
 const html=$.html();
 writeFile(file,(current==='/'||current==='/en/'?html.replace(/(?:\r?\n[ \t]*){3,}(?=<script src="\/assets\/image-viewer\.js")/g,'\n'):html)+'\n');
}
const sitemap=path.join(root,'sitemap.xml');let xml=fs.readFileSync(sitemap,'utf8');for(const note of zh.notes.filter(note=>note.listed===false))for(const url of [note.url,'/en'+note.url])xml=xml.replace('<url><loc>'+origin+url+'</loc></url>','');writeFile(sitemap,xml);
console.log(`Unified navigation on ${pages.length} pages; ${indexed} pages allowed into Pagefind.`);
