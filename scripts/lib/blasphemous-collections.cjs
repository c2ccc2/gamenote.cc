const assert=require('node:assert/strict');
const bones=require('../../content/games/blasphemous/bones.json');
const routes=require('../../content/games/blasphemous/children.json');
const pages=[['children','月光之子','Children of Moonlight'],['bones','遗骨图鉴','Ossuary Bones']];
const records={children:[],bones:[]};
const pairs={};
function index(maps,guides){
 const add=(key,area,marker,id,zh,en,notes)=>{
  const matches=maps.full.markers.filter(m=>m.title===marker.title&&m.description===marker.description);
  assert.equal(matches.length,1,marker.id);
  const other=matches[0].id;
  const layer=key==='bones'?'cat-bone':'cat-cherub';
  // Preserve existing checks for other tasks that occupy the same map pin.
  const prefix=marker.categoryId===layer?'':'collect:';
  const row={key,area,id,zh,en,notes,marker:marker.id,other,prefix};
  records[key].push(row);
  for(const [from,to] of [[marker.id,other],[other,marker.id]]){
   assert(!pairs[from],from);
   pairs[from]=[to,layer,zh,en,prefix,...notes];
   (guides[from]??=[]).push([key+'.html#'+id,zh,en]);
  }
 };
 for(const [area,notes] of Object.entries(routes)){
  const children=maps[area].markers.filter(m=>m.description?.includes('FREE HIM'));
  assert(children.length,area);
  for(const marker of children){
   const number=String(records.children.length+1).padStart(2,'0');
   add('children',area,marker,'child-'+number,'月光之子 '+number,'Child of Moonlight '+number,notes);
  }
 }
 for(const [id,zh,en,pin,...notes] of bones){
  const area=pin.split('-')[0];
  add('bones',area,maps[area].markers.find(m=>m.id===pin),id,zh,en,notes);
 }
 assert.equal(records.children.length,38);
 assert.equal(new Set(records.bones.map(r=>r.id)).size,44);
 return pairs;
}
function wall(rows,t,areas,escape){
 const slots=require('../../content/games/blasphemous/ossuary.json');
 assert.equal(slots.length,44);
 assert.equal(new Set(slots.map(a=>a[0])).size,44);
 const pins=slots.map(([id,x,y])=>{
  const r=rows.find(a=>a.id===id);
  const [,z,e]=areas.find(a=>a[0]===r.area);
  const title=escape(id+' · '+t(r.zh,r.en)+' · '+t(z,e));
  // Scene coordinates in level1436, projected onto the 3653 x 1931 reference.
  const left=(490+192*x)/36.53,top=(1045-192*y)/19.31;
  return `<a href="#${id}" title="${title}" aria-label="${title}" style="left:${left.toFixed(2)}%;top:${top.toFixed(2)}%">${id.slice(2)}</a>`;
 }).join('');
 return `<link rel="stylesheet" href="/assets/blasphemous/ossuary.css"><h2 id="ossuary">${t('藏骨堂空位查找','Find an empty niche')}</h2>
 <p>${t('对照游戏里的空格，点同一位置的编号查看取法。双格柜左右分开选。底图仅供对照，绿色勾表示本机已标记。小屏可横向滑动。','Select the number over the empty spot in your game. Each double niche has two targets. The background is a reference. Green ticks show local progress. Swipe sideways on small screens.')}</p>
 <div class="oss-scroll"><div class="oss-wall">${pins}</div></div><div id="oss-detail" aria-live="polite"></div>`;
}
function render(key,t,href,areas,escape){
 const rows=records[key];
 if(!rows)return '';
 const kids=key==='children';
 const intro=kids?t('击破笼子即可救出月光之子。救出 20 名后去沉睡的画布找约西内罗领取金丝布，救满 38 名再去领取礼颂奥耀拉之子。编号按本页路线排列。','Break cages to free the children. Visit Jocinero in The Sleeping Canvases at 20 for the Linen of Golden Thread and at 38 for Campanillero to the Sons of the Aurora. Numbers follow this route.'):
 t('从阿尔贝罗救济所下到底层，打破右墙进入藏骨堂。交付 30 件可挑战伊西多拉，交齐 44 件解锁藏骨堂守望者外观。CO 编号对应游戏内物品编号。','Break the right wall beneath the Albero hospice to reach the Ossuary. Deliver 30 bones to challenge Isidora and all 44 to unlock the Warden of the Ossuary skin. CO codes are game item IDs.');
 const reward=kids?'canvas-cherub-1':'albero-bone-1';
 const map=(area,id,label)=>`<a href="${href('interactive-map')}?map=${area}&amp;marker=${id}" target="_blank" rel="noopener">${label} ↗</a>`;
 const groups=[...new Set(rows.map(r=>r.area))].map(area=>{
  const [,zh,en]=areas.find(a=>a[0]===area);
  const list=rows.filter(r=>r.area===area);
  const label=t(zh,en)+' ('+list.length+')';
  const route=kids?'<p>'+t(...routes[area])+'</p>':'';
  const cards=list.map(r=>{
   const title=escape(t(r.zh,r.en));
   return `<li id="${r.id}"><label><input type="checkbox" data-pin="${r.marker}" data-pair="${r.other}" data-prefix="${r.prefix}"> <strong>${title}</strong></label> ${kids?'':'<small>'+r.id+'</small>'} ${map(area,r.marker,t('地图定位','Locate'))}${kids?'':'<p>'+escape(t(...r.notes))+'</p>'}</li>`;
  }).join('');
  return [`<a href="#${area}">${label}</a>`,`<h2 id="${area}">${label}</h2><div class="classic-entry">${route}<ul class="collect-list">${cards}</ul></div>`];
 });
 return `<p>${intro}</p><p>${map(reward.split('-')[0],reward,t('领奖位置','Reward location'))} · <a href="${href(kids?'prayers':'isidora')}${kids?'#PR05':''}">${kids?t('祷文效果','Prayer stats'):t('伊西多拉打法','Isidora tactics')}</a></p>
 <p id="collect-count" aria-live="polite"></p>${kids?'':wall(rows,t,areas,escape)}<nav>${groups.map(g=>g[0]).join(' · ')}</nav>${groups.map(g=>g[1]).join('')}
 <script src="/assets/blasphemous/checklist.js" defer></script>`;
}
module.exports={pages,index,render};
