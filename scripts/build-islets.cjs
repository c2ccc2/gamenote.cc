const fs=require('fs'),vm=require('vm'),cheerio=require('cheerio')
const {breadcrumb,schema,escape}=require('../assets/routes.js')
const language=require('./lib/classic-language.cjs')
const write=require('./lib/write-file.cjs')
const translations=require('../games/islets/assets/page-translations.js')
const data={}
for(const name of ['boss','walkthrough','upgrade']){
  vm.runInNewContext(fs.readFileSync('games/islets/assets/'+name+'-data.js','utf8'),{window:data})
}
const chapters=data.WALKTHROUGH_DATA, bosses=data.BOSS_DATA
const sections=[
  ['主线流程','Walkthrough',[
    ['walkthrough','流程总览','Overview'],
    ...chapters.map(x=>['walkthrough/'+x.id,x.no+' '+x.zh.split('：')[0],x.no+' '+x.en.split(':')[0]]),
    ['sky-city-map','天空之城地图','Sky City map'],['maps','世界地图与区域','World map & areas']]],
  ['介绍','Introduction',[
    ['beginner','新手开局','Getting started'],['controls','操作与按键','Controls'],['combat-basics','战斗与移动','Combat & movement'],
    ['abilities','能力与获取顺序','Abilities'],['map-reading','地图符号','Map symbols'],['stuck-and-backtracking','卡关与回访','Backtracking'],
    ['faq','常见问题','FAQ'],['accessibility','辅助设置','Accessibility'],['meta','难度与存档','Difficulty & saves'],
    ['game-info','游戏资料','Game overview'],['glossary','中英术语','Glossary'],['about','关于攻略','About this guide']]],
  ['升级与收集','Upgrades & collectibles',[
    ['upgrades','升级选择','Upgrade choices'],['upgrade-list','永久升级清单','Upgrade checklist'],['hidden-walls','隐藏墙与密道','Hidden walls'],
    ['achievements','成就与奖杯','Achievements'],['monsters','怪物图鉴','Enemies']]],
  ['角色与支线','Characters & quests',[
    ['npcs','角色图鉴','Characters'],['shops-npcs','商店与服务','Shops & services'],['letters','神秘信件','Mysterious letters']]],
  ['首领','Bosses',[['boss-list','首领总览','Boss directory'],...bosses.map(x=>['bosses/'+x.id,x.zh,x.en])]]
]
const labels=new Map([['',['攻略首页','Guide home']],...sections.flatMap(s=>s[2].map(([key,...names])=>[key,names])),
  ['upgrade-detail',['升级记录','Upgrade record']],['boss-detail',['首领攻略','Boss guide']],['walkthrough-detail',['章节攻略','Chapter guide']]])
const sources=new Map(),templates={}
for(const file of fs.readdirSync('content/islets').filter(f=>f.endsWith('.htm'))){
  const $=cheerio.load(fs.readFileSync('content/islets/'+file,'utf8'))
  $('.source a,.sources a').each((_,el)=>sources.set($(el).attr('href'),$(el).text().trim()))
  $('.source,.sources').remove()
  if(file==='boss-detail.htm'){
    const script=$('body script:not([src])')
    script.text(script.text().replace(/<p class="sources">.*?<\/p>/,block=>{
      cheerio.load(block)('a').each((_,a)=>sources.set(a.attribs.href,a.children[0].data))
      return ''
    }))
  }
  templates[file.slice(0,-4)]=$.html()
}
const root='/games/islets',origin='https://gamenote.cc'
const pathFor=key=>root+(key?'/'+key:'')+'.html'
const urls=[]
for(const en of [false,true])for(const [key,names] of labels){
  const prefix=en?'/en':'',locale=en?'en':'zh',lang=en?'en':'zh-CN',i=Number(en)
  const t=(zh,english)=>en?english:zh
  const route=pathFor(key),url=prefix+route,title=names[i]
  const [type,id]=key.split('/')
  const record=id&&(type==='bosses'?bosses:chapters).find(x=>x.id===id)
  const template=id?(type==='bosses'?'boss-detail':'walkthrough-detail'):key||'index'
  let source=templates[template]
  if(record)source=source.replace(/new URLSearchParams\(location.search\).get\('id'\)\|\|'[^']+'/,JSON.stringify(id))
  if(en)source=source.replaceAll('/games/islets/','/en/games/islets/').replaceAll('/en/games/islets/assets/','/games/islets/assets/').replaceAll('/games/islets.html','/en/games/islets.html')
  const $=cheerio.load(source)
  $('html').attr({lang,'data-locale':locale,'data-theme':'classic'})
  $('body').toggleClass('english',en)
  const fullTitle=key?title+' | Islets':t('Islets 攻略','Islets guide')
  $('head').append('<title>'+escape(fullTitle)+' | GAME NOTE</title><link rel="canonical" href="'+origin+url+'"><link rel="alternate" hreflang="zh-CN" href="'+origin+route+'"><link rel="alternate" hreflang="en" href="'+origin+'/en'+route+'"><link rel="stylesheet" href="/assets/classic-language.css"><link rel="stylesheet" href="/games/islets/assets/guide.css">')
  $('meta[property="og:title"]').attr('content',fullTitle)
  if(en||record)$('meta[name=description],meta[property="og:description"]').attr('content',fullTitle+' · '+t('流程、能力、收集与首领攻略','Walkthrough, abilities, collectibles and bosses'))
  const crumb=[{label:'GAME NOTE',href:prefix+'/'},{label:t('攻略','Guides'),href:prefix+'/games.html'},{label:'Islets',href:prefix+pathFor('')}]
  if(key)crumb.push({label:title,href:url})
  crumb.at(-1).current=true
  $('head').append('<script type="application/ld+json" data-breadcrumb-schema>'+schema(crumb)+'</script>')
  const active=({'upgrade-detail':'upgrade-list','boss-detail':'boss-list','walkthrough-detail':'walkthrough'})[key]||key
  function link(k){
    return '<a href="'+prefix+pathFor(k)+'"'+(k===active?' aria-current="page"':'')+'>'+escape(labels.get(k)[i])+'</a>'
  }
  const menu=sections.map(([zh,english,items],n)=>'<button aria-expanded="true" aria-controls="group-'+n+'">'+t(zh,english)+'</button><div id="group-'+n+'">'+items.map(([k])=>link(k)).join('')+'</div>').join('')
  const side='<aside class="classic-sidebar" data-pagefind-ignore><div class="guide-brand"><a href="'+prefix+'/">GAME NOTE <small>CLASSIC</small></a><b>Islets</b><button aria-controls="guide-menu" aria-expanded="false">'+t('攻略目录','Contents')+'</button></div><nav id="guide-menu" aria-label="'+t('攻略目录','Guide contents')+'">'+link('')+menu+'</nav></aside>'
  const toolbar='<div class="guide-tools" data-pagefind-ignore>'+breadcrumb(crumb,'classic')+language(route,en)+'</div>'
  // Use permanent paths for chapter and boss links in static HTML as well as rendered lists.
  $('a[href]').each((_,node)=>{
    const anchor=$(node)
    const href=anchor.attr('href').replace(/\/(boss|walkthrough)-detail\.html\?id=([a-z0-9-]+)/g,(_,kind,value)=>'/'+(kind==='boss'?'bosses':'walkthrough')+'/'+value+'.html')
    anchor.attr('href',href)
    if(href.endsWith('/sky-city-map.html'))anchor.attr({target:'_blank',rel:'noopener'})
  })
  if(record){
    const suffix=t('Zh','En')
    const notes=record['tips'+suffix]||record['steps'+suffix]
    $('#app').html('<h1>'+escape(record[locale])+'</h1><p>'+escape(record['location'+suffix]||record['goal'+suffix])+'</p>'+notes.map(x=>'<p>'+escape(Array.isArray(x)?x.join(' '):x)+'</p>').join(''))
  }else if(key.endsWith('-detail')){
    const list=key==='upgrade-detail'?data.UPGRADE_DATA:key==='boss-detail'?bosses:chapters
    $('#app').html('<h1>'+title+'</h1>'+list.map(x=>'<p><a href="'+url+'?id='+x.id+'">'+escape(x[locale]||x[t('titleZh','titleEn')])+'</a></p>').join(''))
  }
  if(key==='boss-list'||key==='walkthrough'){
    const list=key==='boss-list'?bosses:chapters
    const section=key==='boss-list'?'bosses':'walkthrough'
    const fallback=list.map(x=>'<li><a href="'+prefix+pathFor(section+'/'+x.id)+'">'+escape(x[locale])+'</a></li>').join('')
    $('main').append('<ol class="directory-fallback">'+fallback+'</ol>')
  }
  if(en){
    $('body>.hero h1').text(title)
    $('body>.hero .meta-row,body>.hero .lead').remove()
    $('.pager a').each((_,el)=>{
      const k=$(el).attr('href').split('/').pop().replace('.html','')
      if(labels.has(k))$(el).text(($(el).hasClass('prev')?'← ':'')+labels.get(k)[1]+($(el).hasClass('next')?' →':''))
    })
    $('img[alt*="地图"]').attr('alt','Islets world map')
    $('img[alt*="示意图"]').attr('alt','Sky City map')
  }
  if(!key)$('main').append('<section class="credits"><h2>'+t('资料来源与版权','Sources & credits')+'</h2><p>Islets © Kyle Thompson · Armor Games Studios</p><p>'+t('攻略由 GAME NOTE 整理。游戏画面、角色和标志归各自权利人所有。','Guide by GAME NOTE. Game artwork, characters and logos belong to their respective owners.')+'</p>'+[...sources].filter(([href])=>href.startsWith('https:')).map(([href,name])=>'<a href="'+escape(href)+'">'+escape(name)+'</a>').join(' · ')+'</section>')
  if(en){
    const strings=translations[template+'.html']?.strings||{}
    const mapLabels={'作用':'Purpose','识别':'Landmarks','流程章节':'Walkthrough','商店与角色':'Shops & characters','首领':'Boss','能力':'Ability','首领详情':'Boss guide','区域':'Area','能力图鉴':'Abilities','阶段':'Stage','全收集':'Collectibles','永久升级':'Permanent upgrades'}
    $('main *,main').contents().each((_,node)=>{
      if(node.type!=='text')return
      const text=node.data.trim()
      const translated=strings[text]||(key==='maps'&&mapLabels[text])
      if(translated)node.data=node.data.replace(text,translated)
    })
    $('#eyebrow').text('BOSS DIRECTORY · '+bosses.length)
  }
  if(en)$('.area .enname').each((_,el)=>$(el).text($(el).text().split(' · ')[0]))
  $('table').wrap('<div class="guide-table"></div>')
  $('body').children().not('script,noscript').wrapAll('<div class="classic-shell"><div class="classic-main" data-pagefind-body></div></div>')
  $('.classic-shell').prepend(side)
  $('.classic-main').prepend(toolbar)
  $('body').append('<script src="/games/islets/assets/navigation.js"></script>')
  $('head').append('<meta data-pagefind-meta="game[content]" content="Islets"><meta data-pagefind-meta="title[content]" content="'+escape(fullTitle)+'">')
  const dir=url.slice(1,-5)
  fs.mkdirSync(dir,{recursive:true})
  write(dir+'/index.html',$.html()+'\n')
  urls.push(origin+url)
}
const sitemap=fs.readFileSync('sitemap.xml','utf8').replace(/\s*<url><loc>https:\/\/gamenote.cc\/(?:en\/)?games\/islets[./][^<]*<\/loc><\/url>/g,'')
write('sitemap.xml',sitemap.replace('</urlset>',urls.map(url=>'  <url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>'))
console.log('Built '+urls.length+' Islets pages')
