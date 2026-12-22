const layouts={
  1:`world asylum burg parish parish_int sens_u
catacombs firelink lowerburg garden basin sens_r
tomb newlondo depths valley sanctuary_garden anor
the_abyss blight_s blight_u royal_wood oolacile_sanctuary anor_c
ashlake hollow quelaag oolacile_township painted archives
kiln izalith demons chasm_of_the_abyss crystal _`,
  3:`FS HWL LC GA UG
US RS CD PWA CKG
SL FK CC IBV AL
DH RC PC ID AP`
}
module.exports=function world({meta,n,t,title,maps,categories,name,gearLinks,url,other,full,steps}){
 const rows=layouts[n].split('\n').map(r=>r.split(' ').filter(x=>x!=='_'))
 const ids=rows.flat()
 if(ids.length!==maps.length||new Set(ids).size!==maps.length) throw Error('Invalid atlas layout')
 const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
 const areas=ids.map(id=>maps.find(m=>m.id===id))
 const count=areas.reduce((a,m)=>a+m.markers.length,0)
 const heading=t('全域交互地图','World atlas')
 const symbols={boss:'♛',bonfire:'♨',npc:'♟',npcs:'♟',weapons:'⚔',shields:'◈',rings:'◎',spells:'✦',armors:'♜',keyitem:'⚿',misc:'◆'}
 const filters=Object.values(categories).map(c=>{
  const size=areas.reduce((a,m)=>a+m.markers.filter(o=>o.categoryId===c.id).length,0)
  return `<button class="cat" data-category="${c.id}" aria-pressed="true"><span class="sw" style="background:${c.color}">${symbols[c.id]}</span><span class="nm">${name(c)}</span><span class="ct">${size}</span></button>`
 }).join('')
 const groups=areas.map(m=>{
  const step=steps.find(s=>s[3].some(([k])=>k==='map-'+m.id))
  const entries=m.markers.map(o=>{
   const items=gearLinks.get(o)||[]
   const label=items.length&&!o.title.includes('Divine Tome')?items.map(i=>i.label).join(' + '):t(o.titleZh||o.title,o.title)
   return `<li data-id="${esc(o.id)}" data-cat="${o.categoryId}" data-x="${o.x??''}" data-y="${o.y??''}" data-search="${esc([o.title,o.titleZh,...items.map(i=>i.label)].join(' '))}"><a class="spot" href="${url('map-'+m.id)}#${esc(o.id)}">${esc(label)}</a>${items.map(i=>`<a class="detail" href="${i.href}" data-info="${esc(i.info)}">${esc(i.label)} ↗</a>`).join('')}</li>`
  }).join('')
  return `<section class="region" data-id="${m.id}" data-name="${esc(name(m))}" data-search="${esc(m.name+' '+m.nameZh)}" data-width="${m.width}" data-height="${m.height}" data-img="/assets/soul${n}/${m.image.slice(7)}">${t('<template>'+m.zhLayer+'</template>','')}<h3><a class="jump" href="${url('map-'+m.id)}">${name(m)}</a></h3><div class="links"><a href="${url('map-'+m.id)}">${t('区域原页','Area page')} ↗</a> ${step?`<a href="${url(step[0])}">${t('流程攻略','Walkthrough')} ↗</a>`:''}</div><ul>${entries}</ul></section>`
 }).join('')
 return `<!doctype html><html lang="${t('zh-CN','en')}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${heading} | ${title} | GAME NOTE</title>${meta}<link rel="canonical" href="${full}"><link rel="stylesheet" href="/assets/soul3/leaflet/leaflet.css"><link rel="stylesheet" href="/assets/tunic-map/style.css"><link rel="stylesheet" href="/assets/souls-world.css"><script defer src="/assets/soul3/leaflet/leaflet.js"></script><script defer src="/assets/souls-world.js"></script></head>
<body><main class="app" data-game="${n}"><aside class="side"><header class="side-h"><h1>${title}</h1>
<nav class="map-nav"><a href="${url('')}">${t('攻略主页','Guide home')}</a><a href="${t('/','/en/')}">${t('网站主页','Site home')}</a></nav>
<details class="language-menu"><summary>◎ ${t('简体中文','English')}</summary><div class="language-menu-options"><a aria-current="page" href="${full}">${t('简体中文','English')}</a><a id="language" href="${other}">${t('English','简体中文')}</a></div></details></header>
<div class="controls side-sec"><label class="lab" for="area">${t('区域','Area')}</label><select id="area" class="sel"><option value="">${t('全图','World')} · ${count}</option>${areas.map(m=>`<option value="${m.id}">${name(m)} · ${m.markers.length}</option>`).join('')}</select></div>
<div class="side-sec"><div class="controls"><label class="lab" for="search">${t('搜索','Search')}</label><input id="search" type="search" class="inp" placeholder="${t('搜索地点、标记或道具...','Search areas, markers or items...')}"><div class="side-row"><button class="btn" id="all">${t('全部显示','Show all')}</button><button class="btn" id="none">${t('全部隐藏','Hide all')}</button><button class="btn" id="reset">${t('重置视野','Reset view')}</button></div></div>
<div id="directory"><p class="search-empty" hidden>${t('没有匹配结果','No matches')}</p>${groups}</div></div>
<div class="controls"><h2>${t('地图图层','Layers')}</h2><div class="cats">${filters}</div><div class="checks">${t('<label><input type="checkbox" checked id="translate">中文标注</label>','')}<label><input type="checkbox" id="names" checked>${t('区域名称','Labels')}</label><label><input type="checkbox" id="frames" checked>${t('区域边框','Borders')}</label><label><input type="checkbox" id="pending">${t('仅未完成','Remaining')}</label></div></div></aside>
<div class="main"><div id="map"></div><div class="map-toolbar"><button id="toggle-side">${t('搜索与筛选','Search & filter')}</button><button id="out" aria-label="${t('缩小','Zoom out')}">−</button><button id="in" aria-label="${t('放大','Zoom in')}">+</button><button id="home">${t('全图','Overview')}</button><button id="fit">${t('复位','Fit')}</button><button id="full">${t('全屏','Fullscreen')}</button></div><div class="status"></div><div class="map-legend">${t('点击区域放大 · 拖动平移','Select an area · Drag to pan')}</div></div></main></body></html>`
}
