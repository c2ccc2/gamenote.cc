const data = require('../../assets/ori-map/data.json');
const {escape} = require('../../assets/routes.js');
const language = require('./classic-language.cjs');
const {regions,markers,layers} = data;
const assert = require('node:assert/strict');
assert.equal(new Set(markers.map(m=>m.id)).size,388);
assert.equal(markers.length,388);
for (const l of layers) assert.equal(markers.filter(m=>m.layer===l.id).length,l.count);
for (const r of regions) assert.equal(markers.filter(m=>m.region===r.code).length,r.count);
for (const m of markers) {
  assert(regions.some(r=>r.code===m.region) && layers.some(l=>l.id===m.layer));
  assert(require('node:fs').existsSync('assets/ori-map/icons/'+m.icon+'.png'));
}
const targets = {
  m_Km1:'into-the-burrows#reverse',m_Jm1:'into-the-burrows#tablet',
  m_Im1a:'into-the-burrows#tablet',m_Im1b:'into-the-burrows#tablet',m_Im1c:'into-the-burrows#tablet',m_Im1d:'into-the-burrows#tablet',
  m_CLg1:'lupo#house',m_CLi1:'lupo#early',m_CLm1:'lupo#later',m_CLl1:'lupo#later',m_CLb1:'lupo#later',
  m_CLt1:'lupo#later',m_CLd1:'lupo#later',m_CLe1:'lupo#later',
  m_Dl1:'tuley#moss',m_Db1:'tuley#spring',m_Dd1:'tuley#lantern',m_Dt1:'tuley#wild',
  m_Ts1:'silent-woods#well', m_Is1a:'silent-woods#stones', m_Is1b:'silent-woods#stones', m_Js1:'silent-woods#gate',
  m_Is2a:'ku-flight#stones', m_Is2b:'ku-flight#stones', m_Is2c:'ku-flight#stones', m_Is2d:'ku-flight#stones',
  m_Js2:'ku-flight#gate', m_Ts2:'ku-flight#well', m_Ds1:'tree-keeper#seed', m_Kg1:'tree-keeper#light',
  m_Kb1:'baurs-reach#burst', m_Kl1:'luma-pools#swim', m_Kd1:'mouldwood-depths#flash', m_Kt1:'windswept-wastes#burrow',
  m_Kk3:'ability-order#feather', m_Ks1:'weeping-ridge#launch',
  m_Tb1:'baurs-reach#well',m_Wb1:'mountain-escape#summit',m_Tl1:'luma-pools#entry',
  m_Tl2:'luma-pools-depths#west',m_Wl1:'luma-pools-depths#memory',
  m_Td1:'mouldwood-depths#well',m_Wd1:'moras-lair#cocoon',
  m_Tt1:'windswept-wastes#hide',m_Tt3:'windswept-wastes#ruins',
  m_Tr1:'windtorn-ruins#shrine',m_Wr1:'windtorn-ruins#shrine',m_Te1:'willows-end#well',
  m_OHe1:'willows-end#check', m_OHe2:'willows-end#check', m_OHe3:'willows-end#check',
  m_OHe4:'willows-end#check', m_OHe5:'willows-end#check', m_OHe6:'willows-end#check',
  m_OHe7:'willows-end#check',
  m_Tg1:'wellspring-glades#well', m_Kw1:'wellspring#grapple', m_CLw1:'wellspring#lupo',
  m_Aw3:'wellspring#thorn', m_Dw1:'mill-escape#seed', m_Tw1:'mill-escape#well',
  k_dash:'kwoloks-hollow#dash', k_bash:'bash#tree',
  k_torch:'inkwater-marsh#torch', k_regen:'marsh-return#heal', k_sword:'howls-den#blade',
  k_doublejump:'howls-den#jump', k_bow:'spirit-arc#arc', m_Ii1a:'inkwater-marsh#moss',
  m_Ii1b:'inkwater-marsh#gate', m_Ii2a:'marsh-return#gate', m_Ii2b:'marsh-return#beam',
  m_Ii3a:'spirit-arc#first', m_Ii3b:'spirit-arc#second'
};
for(const [code,number,letters,step] of [
  ['b',1,'abcd','baurs-reach#stones'],['b',2,'abcd','mountain-escape#trial'],
  ['l',1,'abcd','luma-pools#stones'],['d',1,'ab','mouldwood-depths#first'],
  ['d',2,'ab','mouldwood-depths#second'],['t',1,'ab','windswept-wastes#keys']
]){
  targets['m_J'+code+number]=step;
  for(const letter of letters)targets['m_I'+code+number+letter]=step;
}
const notes = [
 ['从巢穴下层取得二段跳，再返回上层取弓。两颗眼石在弓的上方和右上方。','Learn Double Jump below the den and return to the upper passages for the bow. Look above it and to the northeast for the eyes.'],
 ['从沼泽东侧进入。先找冲刺和猛击，再回头检查先前够不到的平台。','Enter from the east side of the marsh. Look for Dash and Bash before revisiting high ledges.'],
 ['以精灵之井为回程点，分开检查林地建筑和地下通道。','Use the Spirit Well as a return point. Check the buildings and the passages beneath them separately.'],
 ['将水车各层分开查看，取得抓钩后再检查高处。','Work through the waterwheel one level at a time and revisit the upper paths with Grapple.'],
 ['往东接近沙漠，往下通向森林深处。先标出精灵之井，再沿横向通道搜索。','The desert lies east. Mark the wells first, then follow each horizontal passage into the woods.'],
 ['位于水墨沼泽下方。进洞后按各传送口的出口位置核对楔石。','Below Inkwater Marsh, match each portal exit to the nearby keystones.'],
 ['从泉源西侧向水下探索，取得水中冲刺后回查狭窄水道。','Explore west of the Wellspring. Return to narrow underwater channels with Swim Dash.'],
 ['从林地向雪山高处走。取得灵光迸射后，回查结冰的通道。','Climb from the glades toward the snowy peaks. Revisit icy passages with Light Burst.'],
 ['位于森林下方。以发光处为落脚点，取得闪光后再搜索暗处。','Descend below the woods. Move between light sources and sweep the dark passages with Flash.'],
 ['沿东侧沙地寻找挖掘能力，再进入沙层寻找遗漏的收集品。','Look for Burrow in the eastern sands, then trace the tunnels inside the sand for pickups.'],
 ['从沙漠东侧进入。这里点位较少，先核对精灵之井，再看遗迹内部。','Enter from the east of the wastes. Check the well before exploring the interior.'],
 ['以中央通道为参照，逐条检查分支末端的脓包。','Use the central passage as a reference and check the corruption at the end of each branch.']
];
regions.forEach((r,i)=>{
  r.note=notes[i];
  if(r.code==='k') r.name.zh='夸洛克地穴';
  markers.filter(m=>m.region===r.code).forEach((m,j)=>{
    m.num=r.code.toUpperCase()+String(j+1).padStart(2,'0');
    m.guide=targets[m.id]||targets[m.icon];
    if(!m.guide&&m.layer==='A'&&r.code!=='k')m.guide='shards#'+m.id.slice(2);
    if(r.code==='k')m.guide=m.guide||({a:'kwoloks-hollow#quickshot',t:'kwoloks-hollow#well',c_lupo:'kwoloks-hollow#lupo'})[m.icon];
  });
});
const group=['地图','Maps',[
 ['regional-maps','区域地图','Regional maps',[]],['world-map','总地图','World map',[]],
 ['interactive-map','交互地图 ↗','Interactive map ↗',[]]
]];
function render({key,t,en,route,prefix,game,go}) {
 const lang=en?'en':'zh', url=k=>prefix+route(k);
 const open=(hash,text)=>'<a target="_blank" rel="noopener" href="'+url('interactive-map')+'#'+hash+'">'+escape(text)+' ↗</a>';
 const base='/assets/ori-map/';
 const layer=m=>layers.find(l=>l.id===m.layer);
 const jump=m=>{
   if(!m.guide)return '';
   const [page,id]=m.guide.split('#');
   return ' · <a href="'+url(page)+'#'+id+'">'+t('路线','Route')+'</a>';
 };
 function diagram(r){
   const [x,y,u,v]=r?r.bboxPx:[580,1690,3510,2490];
   const w=u-x+110,h=v-y+110;
   const points=r?markers.filter(m=>m.region===r.code):regions;
   const labels=[];
   const shapes=points.map(m=>{
     const [a,b,c,d]=m.bboxPx||[];
     const px=r?m.px:(a+c)/2,py=r?m.py:(b+d)/2;
     const size=w/(r?72:62),name=r?m.num:m.name[lang];
     let tx=px,ty=py;
     if(r){
       for(let i=1;labels.some(([lx,ly])=>Math.abs(lx-tx)<size*3&&Math.abs(ly-ty)<size*1.65)&&i<300;i++){
         tx=px+Math.cos(i*2.4)*size*Math.sqrt(i);
         ty=py+Math.sin(i*2.4)*size*Math.sqrt(i);
       }
       labels.push([tx,ty]);
     }
     const color=r?layer(m).color:'#ffe1a6';
     const href=r?'#'+m.num:url('regional-maps')+'#region-'+m.code;
     return `<a href="${href}"><path d="M${px} ${py} L${tx} ${ty}" stroke="${color}"/><circle cx="${px}" cy="${py}" r="${size*.26}" fill="${color}"/><text x="${tx}" y="${ty}" text-anchor="middle" dy=".35em" fill="${color}" stroke="#06121e" stroke-width="${size*.38}" paint-order="stroke" font-size="${size}" font-weight="bold">${escape(name)}</text></a>`;
   }).join('');
   return `<div style="overflow:auto;background:#05070a"><svg style="display:block;width:100%;min-width:860px" viewBox="${x-55} ${y-55} ${w} ${h}" role="group" aria-label="${escape(r?r.name[lang]:game)}"><image href="${base}world.webp" width="4096" height="4096"/>${shapes}</svg></div>`;
 }
 const nav=regions.map(r=>'<a href="'+url('regional-maps')+'#region-'+r.code+'">'+escape(r.name[lang])+'</a>').join(' · ');
 if(key==='world-map')return '<p>'+go('interactive-map')+' · '+go('regional-maps')+'</p>'+diagram()+'<p>'+t('横向滚动查看东西两端。点区域名称可查看分区图。','Scroll sideways to see both ends. Select a region name for its local map.')+'</p>'+nav+
 regions.map(r=>'<h2>'+escape(r.name[lang])+'</h2><p>'+t(...r.note)+' '+open('region='+r.code,t('定位','Locate'))+'</p>').join('');
 if(key==='regional-maps')return '<p>'+go('world-map')+' · '+go('interactive-map')+'</p><nav id="areas">'+nav+'</nav><p>'+t('点图中编号跳到清单，点清单编号打开交互地图。小屏可横向拖动地图。','Select a number on the map for its entry, then the entry number for the interactive map. Swipe sideways on small screens.')+'</p>'+
 regions.map(r=>`<section id="region-${r.code}"><h2>${escape(r.name[lang])} · ${r.count}</h2><p>${t(...r.note)}</p><p>${open('region='+r.code,t('定位本区','Locate region'))} · <a href="${r.source}" target="_blank" rel="noopener">IGN ↗</a> · <a href="#areas">${t('区域目录','Regions')}</a></p>${diagram(r)}<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:6px;padding:12px 0">${markers.filter(m=>m.region===r.code).map(m=>`<div id="${m.num}" style="background:#fffefb;padding:6px;font-size:14px">${open('point='+m.num,m.num)} <img width="22" style="vertical-align:middle;background:#122136" src="${base}icons/${m.icon}.png" alt="${escape(layer(m).name[lang])}"> ${escape(m.label[lang])}${jump(m)}</div>`).join('')}</div></section>`).join('');
 return `<link rel="stylesheet" href="${base}vendor/leaflet/leaflet.css"><link rel="stylesheet" href="${base}map.css">
 <aside id="panel"><h1>${game}</h1><nav><a href="${url('')}">${t('攻略首页','Guide home')}</a> · <a href="${prefix}/">GAME NOTE</a> · <a href="${url('regional-maps')}">${t('区域地图','Regions')}</a></nav>
 ${language(route(key),en)}
 <input type="search" id="search" placeholder="${t('搜索名称、区域或编号','Find a place, item or ID')}"><div id="hits"></div>
 <div class="actions"><button id="all">${t('全部显示','Show all')}</button><button id="none">${t('全部隐藏','Hide all')}</button><button id="reset">${t('重置视野','Fit map')}</button></div>
 <div id="layers"></div><h2>${t('区域','Regions')}</h2><label><input id="names" type="checkbox">${t('区域名','Names')}</label> <label><input id="boxes" type="checkbox">${t('区域框','Bounds')}</label>
 <div><label><input id="only" type="checkbox">${t('只显示所选区域','Only show selected region')}</label></div>
 <div id="regions"></div><p>Moon Studios / Xbox Game Studios · <a href="https://ailothaen.fr/ori/wotw-map/">Ailothaen</a> · Tigrex Dai</p></aside>
 <main><div id="map"></div><div class="tools"><button id="filters">${t('搜索与筛选','Search & filters')}</button><button id="plus">＋</button><button id="minus">−</button><button id="fit">⤢</button><button id="full">⛶</button></div><div id="legend"></div></main>
 <noscript><a href="${url('regional-maps')}">${t('查看静态区域图','View static maps')}</a></noscript>
 <script type="application/json" id="points">${JSON.stringify(data).replaceAll('<','\\u003c')}</script><script src="${base}vendor/leaflet/leaflet.js"></script><script src="${base}map.js"></script>`;
}
function locations(key,id,t,url){
  return markers.filter(m=>m.guide===key+'#'+id).map(m=>
    '<p><a href="'+url+'#point='+m.num+'" target="_blank" rel="noopener">'+t('地图定位','Locate on map')+' · '+m.num+' ↗</a></p>'
  ).join('');
}
module.exports={group,render,locations};
