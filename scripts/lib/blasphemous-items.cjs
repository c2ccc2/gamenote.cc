const items=require('../../content/games/blasphemous/items.json');
const assert=require('node:assert/strict');
const byId=new Map(items.map(item=>[item.id,item]));
const books=[
 ['beads','念珠图鉴','Rosary Beads',
  ['共 52 条记录。红蜡、蓝蜡和无暇宝珠按变化阶段分别列出，升级后的数值取代前一阶段。象牙半身像仅见于游戏资料，正常流程无法取得。','52 records, including separate stages of both wax beads and the Immaculate Bead. Each upgrade replaces the previous stage. The unused ivory bust is listed separately.'],
  [
   ['defense','防御与抗性','Defence and resistances','RB01 RB02 RB03 RB08 RB09 RB10 RB11 RB12 RB13 RB14 RB28 RB31 RB32 RB33 RB36 RB201 RB202'],
   ['damage','攻击与祷文','Attacks and prayers','RB06 RB30 RB104 RB105 RB107 RB108 RB301'],
   ['recovery','恢复与收益','Recovery and rewards','RB04 RB05 RB07 RB16 RB34 RB35 RB106 RB204'],
   ['movement','移动与探索','Movement and exploration','RB15 RB20 RB21 RB22 RB37 RB203'],
   ['wax','红蜡与蓝蜡','Wax upgrades','RB17 RB18 RB19 RB24 RB25 RB26'],
   ['guilt','罪孽变化','Guilt stages','RB38 RB39 RB40 RB41'],
   ['penitence','二周目苦修','NG+ penitences','RB101 RB102 RB103'],
   ['unused','未实装','Unused','RB42']
  ]],
 ['prayers','祷文图鉴','Prayers',
  ['热情消耗和冷却按基础状态列出。烟火香心会改变这两项数值，部分祷文只享受部分伤害加成。','Costs and cooldowns are base values. Smoking Heart of Incense changes both. Some prayers receive only a fraction of damage bonuses.'],
  [
   ['attack','直接攻击','Direct damage','PR14 PR03 PR07 PR09 PR12 PR15'],
   ['support','强化与恢复','Buffs and healing','PR01 PR04 PR10 PR11 PR16'],
   ['summon','召唤与防护','Summons and protection','PR05 PR08 PR101 PR201 PR203'],
   ['travel','返回祈祷台','Travel','PR202']
  ]],
 ['hearts','剑心图鉴','Mea Culpa Hearts',
  ['在祈祷台更换剑心。装备纯绝孽刃之心后，本周目无法取下，建议先完成图书馆三书谜题。','Change hearts at a Prie Dieu. Solve the three books puzzle before equipping the Apodictic Heart, which stays equipped for the rest of the cycle.'],
  [
   ['combat','格挡与剑击','Parrying and attacks','HE02 HE11 HE03 HE04 HE10'],
   ['resources','祷文与补给','Prayers and resources','HE01 HE05 HE06 HE07'],
   ['quest','结局与二周目','Ending quest and NG+','HE201 HE101']
  ]]
];
const ids=books.flatMap(book=>book[4].flatMap(section=>section[3].split(' ')));
assert.equal(ids.length,80);
assert.deepEqual(ids.slice().sort(),items.map(item=>item.id).sort());
const pages=books.map(([slug,zh,en])=>[slug,zh,en]);
const sectionsById=new Map();
for(const [slug,,,,sections] of books){
 for(const section of sections)for(const id of section[3].split(' '))sectionsById.set(id,slug);
}
// Each line belongs to a walkthrough step. Keep return visits separate from first visits.
const pickups={
 'route-brotherhood':[[],['PR14'],['RB01'],['HE02']],
 arenas:[['RB38','RB39','RB40','RB41'],[],[],[],[],[],[],['HE10','RB34','RB35','RB36']],
 viridiana:[[],[],[],[],[],['PR08'],['PR08']],
 'route-mercy':[['PR01'],['RB17','RB05','RB09'],[],['RB07']],
 'route-peaks':[[],[],['RB38','RB37','RB02'],['RB15']],
 'route-convent':[['RB24'],['RB18'],[],['RB10','PR04']],
 'route-cistern':[[],[],['RB03'],[]],
 'route-jondo':[['RB13'],['RB22'],['HE06'],[]],
 'route-grievance':[[],[],[],['RB06']],
 'route-bridge':[[],['RB20'],['PR09'],['PR203']],
 'route-patio':[[],[],['RB21'],[]],
 'route-library':[['RB203'],['RB301'],['PR15'],['PR07','RB30']],
 'route-canvas':[[],['PR05','RB12'],[],['RB19','RB26','HE07']],
 'route-mother':[[],['HE01'],[],[]],
 'route-rooftops':[['HE04'],[],['PR11'],[]],
 'route-prison':[['RB11'],['RB16'],[],[]],
 'route-eyes':[[],[],['PR202'],['HE201']],
 'route-summit':[['HE201'],['RB41'],[],[]],
 gemino:[[],[],['RB10','PR04'],['PR04']],
 'crossing-souls':[[],[],['PR11'],[],['PR11','RB21']],
 requiem:[[],['RB10','PR04'],[],['RB104','RB201'],[]],
 secrets:{5:['RB17'],12:['RB301'],17:['HE11'],20:['RB30'],22:['HE07'],24:['RB22','RB20','RB21']},
 wax:[['RB17'],['RB24'],['RB18'],['RB25'],['RB26'],['RB19'],['HE07']],
 tentudia:{4:['PR03']},
 cleofas:[[],[],[],['PR11'],['PR11']],
 arrival:[
  [],['PR14'],['RB01','RB04','HE02']
 ],
 trials:[
  ['PR01','RB05','RB09','RB17'],
  ['RB38','RB32','HE11','RB24','RB18','RB10','PR04'],
  ['RB07','PR203'],
  ['RB13','RB22','HE06','RB03'],
  ['RB20','PR09','RB21']
 ],
 masks:[
  ['RB33','HE01'],
  ['PR07','PR15','RB30','RB203','RB19','RB26','HE07'],
  ['HE04','RB16','RB11'],
  ['PR12','HE201']
 ],
 'ending-c':[[],['RB301','PR15'],['PR202'],['HE201'],[]],
 endings:[[],['RB38','RB39','RB40','RB41'],['HE10','RB34','RB35','RB36'],[]],
 puzzles:[['RB03'],['PR15'],['HE07','RB17','RB18','RB19','RB24','RB25','RB26'],['RB11']],
 redento:[['RB22'],['RB25'],['RB20'],['RB21'],[]],
 altasgracias:[[],[],[],[],['RB06']]
};
const rewards=['RB03','PR15','HE07','RB11'];
function links(key,index,t,href){
 const ids=pickups[key]?.[index];
 if(!ids?.length)return '';
 const list=ids.map(id=>{
  const item=byId.get(id);
  return `<a href="${href(sectionsById.get(id))}#${id}">${t(item.zh,item.en)}</a>`;
 });
 return '<p><strong>'+t('相关图鉴','Related items')+'</strong>　'+list.join(' · ')+'</p>';
}
function render(key,t,href,areas,escape){
 const book=books.find(b=>b[0]===key);
 if(!book)return '';
 const sections=book[4];
 const nav=sections.map(([anchor,z,e,list])=>`<a href="#${anchor}">${t(z,e)} (${list.split(' ').length})</a>`).join(' · ');
 function card(id){
  const {zh,en,map,cost,cooldown,effect,how}=byId.get(id);
  const area=areas.find(a=>a[0]===map);
  assert(area||map==='-',id);
  const stats=cost===undefined?'':`<p><strong>${t('热情消耗','Fervour cost')} ${cost}　${t('冷却','Cooldown')} ${cooldown} ${t('秒','s')}</strong></p>`;
  const link=area?`<a href="${href('interactive-map')}?map=${map}" target="_blank" rel="noopener">${t(area[1],area[2])} ↗</a>`:'';
  const puzzle=rewards.indexOf(id);
  const quest={PR03:"tentudia",RB21:"crossing-souls",HE10:"arenas",RB34:"arenas",RB35:"arenas",RB36:"arenas",RB41:"arenas",PR08:'viridiana',RB10:'gemino',PR04:'gemino',PR11:'cleofas'}[id];
  const candle=pickups.wax.findIndex(row=>row.includes(id));
  const waxLink=candle<0?'':'<p><a href="'+href('wax')+'#step-'+(candle+1)+'">'+t('六处烛台与蜡珠升级路线','Six candles and wax upgrades')+' →</a></p>';
  const used=builds.flatMap(([z,e,,,ids],i)=>ids.includes(id)?['<a href="'+href('builds')+'#step-'+(i+1)+'">'+t(z,e)+'</a>']:[]);
  const usage=used.length?'<p>'+t('推荐搭配','Used in')+'　'+used.join(' · ')+'</p>':'';
  const solution=quest?`<p><a href="${href(quest)}">${t('查看支线与分支结果','View quest and outcomes')} →</a></p>`:puzzle<0?'':`<p><a href="${href('puzzles')}#step-${puzzle+1}">${t('查看解谜步骤','View puzzle solution')} →</a></p>`;
  return `<h3 id="${id}">${escape(t(zh,en))} <small>· ${id}</small></h3><div class="classic-entry">${stats}<p><strong>${t('效果','Effect')}</strong>　${escape(t(...effect))}</p><p><strong>${t('获取方式','How to obtain')}</strong>　${escape(t(...how))} ${link}</p>${solution}${waxLink}${usage}</div>`;
 }
 return '<p>'+t(...book[3])+'</p><nav>'+nav+'</nav>'+sections.map(([anchor,z,e,list])=>`<h2 id="${anchor}">${t(z,e)}</h2>`+list.split(' ').map(card).join('')).join('');
}
const builds=require('../../content/games/blasphemous/builds.json');
const buildPage=['builds','装备搭配与战斗流派','Equipment Builds',builds];
function renderBuild(ids,t,href,escape){
 const parts=ids.map(id=>byId.get(id));
 assert.equal(new Set(ids).size,ids.length);
 assert.equal(ids.filter(id=>id.startsWith('PR')).length,1);
 assert.equal(ids.filter(id=>id.startsWith('HE')).length,1);
 const prayer=parts.find(item=>item.id.startsWith('PR'));
 const beads=ids.filter(id=>id.startsWith('RB')).length;
 const stats=t('念珠 '+beads+' 槽 · 祷文基础消耗 '+prayer.cost+' 热情 · 基础冷却 '+prayer.cooldown+' 秒',
  beads+' bead slots · Base cost '+prayer.cost+' Fervour · Base cooldown '+prayer.cooldown+' s');
 let slot=0;
 return '<p><strong>'+stats+'</strong></p><ol>'+parts.map(({id,zh,en,effect,how})=>{
  const book=sectionsById.get(id);
  const label=book==='beads'?t('念珠','Bead')+' '+(++slot):book==='hearts'?t('剑心','Heart'):t('祷文','Prayer');
  return '<li><strong>'+label+'　<a href="'+href(book)+'#'+id+'">'+escape(t(zh,en))+'</a></strong>　'+escape(t(...effect))+'<br>'+escape(t(...how))+'</li>';
 }).join('')+'</ol>';
}
module.exports={pages,render,links,buildPage,renderBuild};
