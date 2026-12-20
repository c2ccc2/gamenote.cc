const update = {
  date:'2026-12-20',
  summary:['主线、支线和收集攻略已齐，交互地图可查 388 个点位。','Story, quest and collection guides are complete. Explore 388 interactive map pins.'],
  details:['从水墨沼泽一路到柳树尽头，每个区域都能对照地图查攻略。补收集时，可按精灵之井查找 149 个精灵之光点位，勾选已拿到的光球，再切换到“只看未完成”。中英文清单在同一浏览器内共用进度。','Follow the walkthrough from Inkwater Marsh to Willow’s End. For cleanup, use Spirit Wells to find all 149 Spirit Light pins. Check off each pickup and select “Show unfinished” to see what remains. Both languages share progress in the same browser.']
};
const stages=[
  ['水墨沼泽与夸洛克地穴','Marsh and Hollow','inkwater-marsh'],
  ['泉源林地与水磨','Glades and mill','wellspring-glades'],
  ['寂静森林与库','Silent Woods and Ku','silent-woods'],
  ['寻找灵光','Gather the wisps','wisps'],
  ['遗迹与最终决战','Ruins and finale','windtorn-ruins']
];
module.exports=function home({game,t,go,groups,sequence,cover,credits}){
  const heading=(n,name)=>'<h2><small>'+n+'</small>'+name+'</h2>';
  const rows=stages.map(([zh,en,first],i)=>{
    const start=sequence.indexOf(first);
    const stop=i+1===stages.length?sequence.length:sequence.indexOf(stages[i+1][2]);
    return '<section><h3>'+t(zh,en)+'</h3><ol>'+sequence.slice(start,stop).map((key,j)=>
      '<li><b>'+String(start+j+1).padStart(2,'0')+'</b>'+go(key)+'</li>').join('')+'</ol></section>';
  }).join('');
  const library=groups.slice(1).map(([zh,en,items])=>
    '<section><h3>'+t(zh,en)+'</h3><div>'+items.map(([id])=>go(id)).join('')+'</div></section>').join('');
  return `<div class="ori-home">
    <header><div><small>${t('尼文森林 · 攻略手册','NIWEN · FIELD GUIDE')}</small>
    <h1>${game}</h1><p>${t('跟随奥日穿过水墨沼泽，寻找失散的库。第一次来可以从火把与楔石开始，途中卡关时按所在区域查找下一步。','Follow Ori through Inkwater Marsh in search of Ku. Start with the torch and keystones, or pick up the trail in your current region.')}</p>
    <a class="ori-start" href="${cover.start}">${t('从水墨沼泽开始','Start in Inkwater Marsh')} →</a></div>
    <img src="${cover.img}" width="460" height="215" alt="${t('奥日与库在森林中','Ori and Ku in the forest')}"></header>
    <div class="ori-status"><strong>${t('攻略已完成','Complete')}</strong><time datetime="${update.date}">${update.date}</time><span>${t(...update.summary)}</span><a href="#update">${t('更新详情','Details')} →</a></div>
    ${heading('01',t('主线流程','Walkthrough'))}
    <p>${t('编号按推荐阅读顺序排列。拿到羽毛后，雪山、光之池与沃林深处可自由选择先后。','Numbers suggest a reading order. After obtaining the feather, visit the mountain, pools and depths in any order.')}</p>
    <div class="ori-stages">${rows}</div>
    ${heading('02',t('攻略手册','Field guide'))}<div class="ori-library">${library}</div>
    <section id="update"><h3>${t('专题更新','Guide update')} · ${update.date}</h3><p>${t(...update.details)}</p><p>${go('interactive-map')} · ${go('spirit-light')} · ${go('completion')} · ${go('achievements')}</p></section>
    ${heading('03',t('游戏资料','Game information'))}
    <dl>${[[t('开发商','Developer'),'Moon Studios'],[t('发行商','Publisher'),'Xbox Game Studios'],[t('首发日期','Launch date'),'2020-03-11'],[t('平台','Platforms'),'Xbox One · Xbox Series X|S · PC · Nintendo Switch']].map(([a,b])=>'<div><dt>'+a+'</dt><dd>'+b+'</dd></div>').join('')}</dl>
    <footer><p><a href="https://news.xbox.com/en-us/2020/03/11/ori-and-the-will-of-the-wisps-available-now/">Xbox Wire</a> · <a href="https://store.steampowered.com/app/1057090/">Steam</a></p>${credits}</footer></div>`;
};
