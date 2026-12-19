const titles=require('../../content/games/ori-and-the-will-of-the-wisps/field-titles.json');
const records={
  ...require('../../content/games/ori-and-the-will-of-the-wisps/basics-and-quests.json'),
  ...require('../../content/games/ori-and-the-will-of-the-wisps/field-guide.json'),
  ...require('../../content/games/ori-and-the-will-of-the-wisps/shards.json')
};
const quests=[
  ['fang','水墨沼泽 · 莫基','Marsh · Moki','二段跳后回战场捡獠牙，交还得矿石。','Return with Double Jump and trade the fang for ore.'],
  ['into-the-burrows','水墨沼泽 · 托克','Marsh · Tokk','学会猛击后敲铃花，交石板得精灵之光。','Bash the bells and return the tablet for Spirit Light.'],
  ['hand-to-hand','夸洛克地穴 · 莫基','Hollow · Moki','首次见夸洛克后拿地图，交换到遗迹碎片，揭示地图秘密。','Take the map after meeting Kwolok. Trade up to a fragment to reveal secrets.'],
  ['rebuilding-the-glades','泉源林地 · 格罗姆','Glades · Grom','交矿完成七项工程，开放住宅、通路和支线。','Spend ore on seven projects for homes, paths and quests.'],
  ['regrowing-the-glades','泉源林地 · 图里','Glades · Tuley','交齐六颗种子并种植，开放新攀爬点。','Plant six seeds to open new climbing routes.'],
  ['family-reunion','泉源林地 · 莫基','Glades · Moki','修缮住宅后拿钥匙，交回玩偶，再搜空屋。','Repair dwellings, return the doll and search the empty hut.'],
  ['into-the-darkness','泉源林地 · 莫基','Glades · Moki','清洞口后带闪光找橡果，交还得精灵之光。','Clear the cave and retrieve the acorn with Flash for Spirit Light.'],
  ['silent-map','泉源林地 · 制图师','Glades · Lupo','净水后拜访住所，探索森林并回报，解锁半价地图。','Visit his house after the mill and report on Silent Woods for half-price maps.'],
  ['lost-compass','泉源 · 托克','Mill · Tokk','用抓钩进入第二道门，交铁针得矿石。','Grapple to the second door and return the needle for ore.'],
  ['tree-keeper','寂静森林 · Kii','Woods · Kii','请图里检查枯枝，交付最后的种子，吸收先祖之光。','Show Tuley the branch, plant the last seed and absorb Ancestral Light.'],
  ['kwoloks-wisdom','光之池 · 莫基','Pools · Moki','战后回来拿护符，在地穴供奉得精灵之光。','Return after the fight and place the amulet in the Hollow for Spirit Light.'],
  ['diamond-in-the-rough','风袭废墟 · 托克','Wastes · Tokk','挖掘铁铲旁的宝石，交给碎片商人得奥秘。','Burrow by the shovel and deliver the gem to Twillen for Secret.']
];
records.quests=quests.map(([id,a,b,c,d])=>[id,a,b,c,d,id]);
records['shard-upgrades']=records.shards.filter(r=>r[3].includes('→')||r[0]==='Aw1')
  .map(([id,a,b,c,d])=>[id,a,b,c,d,'shards#'+id]);
records.twillen.push(...records.shards.filter(r=>r.length===5).map(([id,a,b,c,d])=>[id,a,b,c,d,'shards#'+id]));
const links={
  'beginners#spend':'opher,grom,lupo','controls#wheel':'abilities','combat#reserve':'kwolok',
  'movement#anchors':'ability-order','shard-builds#early':'shards','shard-builds#boss':'shard-upgrades',
  'characters#glades':'opher,twillen,lupo,grom,tuley,motay','characters#guides':'tokk,kwoloks-hollow',
  'characters#forest':'tree-keeper,family-reunion','tokk#marsh':'into-the-burrows','tokk#trades':'hand-to-hand,lost-compass',
  'tokk#sand':'diamond-in-the-rough','motay#trade':'hand-to-hand#canteen','rebuilding-the-glades#start':'grom',
  'regrowing-the-glades#order':'tuley','into-the-darkness#cave':'grom#cave,mouldwood-depths#flash',
  'silent-map#house':'lupo','kwoloks-wisdom#request':'luma-pools-depths','diamond-in-the-rough#gem':'windswept-wastes#burrow',
  'abilities#passive':'ability-index','abilities#active':'weapons','abilities#slots':'shards,shard-builds',
  'hand-to-hand#soup':'baurs-reach','hand-to-hand#silk':'mouldwood-depths#second','hand-to-hand#stone':'windtorn-ruins#return'
};
const page=id=>[id,...titles[id],records[id]];
function add(groups){
  const [story,basics,side,bosses]=groups;
  const intro=basics[2];
  intro.unshift(...['beginners','controls','combat','movement'].map(page));
  intro.push(page('shard-builds'));
  const equipment=['能力与装备','Abilities and equipment',['ability-index','weapons','shards','weapon-upgrades','shard-upgrades'].map(page)];
  const people=['人物与商人','Characters and merchants',['characters','opher','twillen','lupo','grom','tuley','tokk','motay'].map(page)];
  const old=new Map(side[2].map(p=>[p[0],p]));
  const hand=old.get('hand-to-hand');
  hand.splice(1,2,...titles['hand-to-hand']);
  hand[3].push(...records['hand-to-hand']);
  side[2]=['quests','fang','into-the-burrows','hand-to-hand','rebuilding-the-glades','regrowing-the-glades','into-the-darkness','silent-map','lost-compass','tree-keeper','family-reunion','kwoloks-wisdom','diamond-in-the-rough'].map(id=>old.get(id)||page(id));
  groups.splice(0,groups.length,story,basics,equipment,people,side,bosses);
  return side[2].map(p=>p[0]);
}
function render(key,entries,t,go,url,maps,pages){
  const ref=target=>{
    const [slug,hash]=target.split('#');
    if(!hash)return go(slug);
    const [,a,b]=pages.find(p=>p[0]===slug)[3].find(row=>row[0]===hash);
    return '<a href="'+url(slug)+'#'+hash+'">'+t(a,b)+'</a>';
  };
  const note={
    'shards':t('按地图区域排列，最后八项由 Twillen 出售。箭头表示强化后的数值。','Listed by area, followed by eight purchases from Twillen. Arrows show successive levels.'),
    'shard-upgrades':t('先取得碎片，再到 Twillen 的强化栏查看。下表列出已核对的等级变化。各级费用与总价尚待核对，请以当前存档报价为准。','Obtain the shard and visit Twillen’s upgrade tab. Verified level changes appear below. Individual prices and totals still need checking against the shop.'),
    'weapon-upgrades':t('以下按 PC Gamer 记录的精灵之光报价举例，实际费用以当前难度的商店为准。合计按原价 800 计算，首购半价时减 400。','Examples use PC Gamer’s prices. Check your shop for difficulty differences. Totals include 800 Spirit Light for the base skill. Subtract 400 for a half-price purchase.'),
    'twillen':t('以下八种碎片可直接购买。单价尚待核对。','Eight purchasable shards are listed below. Shop prices are pending verification.'),
    'quests':t('按委托人所在区域查找。点击任务名查看步骤。','Find the quest giver by region. Select a quest for the full route.')
  }[key];
  const table=['quests','weapon-upgrades','shard-upgrades'].includes(key);
  const anchor=([id,a,b])=>'<a href="#'+id+'">'+t(a,b)+'</a>';
  const nav=key==='shards'?'<nav>'+[0,5,6,9,12,13,14,16,19,21,23].map((idx,i)=>
    '<a href="#'+entries[idx][0]+'">'+t(['水墨沼泽','夸洛克地穴','泉源林地','泉源','寂静森林','午夜地牢','光之池','鲍尔之触','沃林深处','风袭废墟','商店'][i],['Marsh','Hollow','Glades','Mill','Woods','Burrows','Pools','Mountain','Depths','Wastes','Shop'][i])+'</a>').join(' · ')+'</nav>':
    table?'':'<nav>'+entries.map(anchor).join(' · ')+'</nav>';
  let body=nav+(note?'<p>'+note+'</p>':'');
  if(table){
    const heads=key==='quests'?t(['任务','区域与委托人','条件与奖励'],['Quest','Location and giver','Requirements and rewards']):
      key==='weapon-upgrades'?t(['升级','效果','强化费','合计'],['Upgrade','Effect','Upgrade cost','Total']):
      t(['碎片','强化变化','获取'],['Shard','Progression','Source']);
    body+='<div class="ori-table"><table><thead><tr>'+heads.map(v=>'<th scope="col">'+v+'</th>').join('')+'</tr></thead><tbody>';
    for(const [id,a,b,c,d,x] of entries){
      const cells=key==='quests'?[go(id),t(a,b),t(c,d)]:key==='weapon-upgrades'?[t(a,b),t(c,d),x,Number(x)+800]:[t(a,b),t(c,d),ref(x)];
      body+='<tr id="'+id+'"><th scope="row">'+cells[0]+'</th>'+cells.slice(1).map(v=>'<td>'+v+'</td>').join('')+'</tr>';
    }
    return body+'</tbody></table></div>';
  }
  return body+entries.map(([id,a,b,c,d,x,y])=>{
    const refs=key==='shards'?'':x;
    const extra=key==='shards'?'<p>'+t('获取方式 · ','Source · ')+(x?t(x,y):go('twillen'))+'</p>':
      key==='weapons'&&x.startsWith('weapon-upgrades')?'<p>'+t('常规售价 800 精灵之光，首购 400。','Regular price 800 Spirit Light. First purchase 400.')+'</p>':'';
    const details=[refs,links[key+'#'+id]].filter(Boolean).join(',').split(',').filter(Boolean).map(ref);
    const map=maps.locations(key,id,t,url('interactive-map')) ||
      (key==='shards'&&id==='Ak1'?ref('kwoloks-hollow#quickshot'):key==='shards'&&id==='Aw3'?ref('wellspring#thorn'):'');
    return '<section id="'+id+'"><h2>'+t(a,b)+'</h2><div class="ori-note">'+t(c,d)+extra+(details.length?'<p>'+details.join(' · ')+'</p>':'')+map+'</div></section>';
  }).join('');
}
module.exports={add,render,records,links};
