const titles=require('../../content/games/ori-and-the-will-of-the-wisps/field-titles.json');
const stock={
  vitality:[200,'配合韧性碎片练首领。若只差一枚生命碎片就能合成一格，也可以先回收集区。','Pair with Resilience for boss practice. If one fragment would complete a permanent cell, consider collecting it first.'],
  energy:[200,'常用弓或闪光时优先买。它提高上限，连续施法仍要安排补给。','Prioritize this for frequent bow shots or Flash. A larger pool still needs refills.'],
  harvest:[250,'沿路反复打小怪时装备，准备挑战首领前把槽位换给生存或输出。','Equip while clearing groups on repeat visits. Swap to defense or damage before a boss.'],
  overcharge:[300,'先在熟悉的房间试用。练新首领时避免与鲁莽同时装备，两者都会增加承伤。','Test in familiar rooms. Avoid combining with Reckless while learning a boss, since both increase incoming damage.'],
  swap:[300,'能量上限较高时可换出更多生命。交换后再检查能否负担照明和恢复。','Trade a larger energy pool for health. Check that you can still afford Flash and Regenerate afterward.'],
  finesse:[200,'适合持续连击。需要一击清掉小怪时，按未触发增伤的情况安排下一次闪避。','Use for sustained attacks. When planning a dodge, assume the bonus will not trigger.'],
  wingclip:[200,'配精灵之弧清理空中目标。进入地面战前换回通用碎片。','Pair with Spirit Arc for airborne targets. Switch back to a general shard for ground fights.'],
  triple:[2200,'集中回收高台物品时再买。若卡在沙层或水下通道，先推进挖掘或水下冲刺。','Buy for a sweep of high ledges. For sand or underwater barriers, pursue Burrow or Swim Dash first.']
};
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
const shardLevels={Ai2:4,Ai3:3,Ai4:2,Aw1:2,Aw3:2,Al1:2,Ab1:3,Ab3:2,Ad1:3,Ad2:2,vitality:3,energy:3,harvest:3,finesse:2};
records['shard-upgrades']=records.shards.filter(r=>Object.hasOwn(shardLevels,r[0]))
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
    'shard-upgrades':t('31 种碎片中有 14 种可以强化。取得时按 1 级计，全部升满共需强化 22 次。表内初购价不含强化费，各级强化费请查看 Twillen 当前报价。','14 of the 31 shards can be upgraded. Counting each starting tier as level 1, maxing all shards takes 22 upgrades. Purchase prices exclude upgrades. Check Twillen’s menu for each upgrade fee.'),
    'weapon-upgrades':t('以下按 PC Gamer 记录的精灵之光报价举例，实际费用以当前难度的商店为准。合计按原价 800 计算，首购半价时减 400。','Examples use PC Gamer’s prices. Check your shop for difficulty differences. Totals include 800 Spirit Light for the base skill. Subtract 400 for a half-price purchase.'),
    'twillen':t('八件初购合计 3,850 精灵之光，暂缓三段跳则需 1,650。生命和能量一起买需 400，再加光芒收割共 650。以上均不含强化费。','All eight cost 3,850 Spirit Light, or 1,650 without Triple Jump. Vitality and Energy together cost 400, or 650 with Light Harvest. Upgrades cost extra.'),
    'quests':t('按委托人所在区域查找。点击任务名查看步骤。','Find the quest giver by region. Select a quest for the full route.')
  }[key];
  const table=['quests','weapon-upgrades','shard-upgrades'].includes(key);
  const anchor=([id,a,b])=>'<a href="#'+id+'">'+t(a,b)+'</a>';
  const nav=key==='shards'?'<nav>'+[0,5,6,9,12,13,14,16,19,21,23].map((idx,i)=>
    '<a href="#'+entries[idx][0]+'">'+t(['水墨沼泽','夸洛克地穴','泉源林地','泉源','寂静森林','午夜地牢','光之池','鲍尔之触','沃林深处','风袭废墟','商店'][i],['Marsh','Hollow','Glades','Mill','Woods','Burrows','Pools','Mountain','Depths','Wastes','Shop'][i])+'</a>').join(' · ')+'</nav>':
    table?'':'<nav>'+entries.map(anchor).join(' · ')+'</nav>';
  let body=nav+(note?'<p>'+note+'</p>':'');
  if(key==='shard-upgrades'){
    body+='<h2>'+t('全强化要留多少精灵之光？','How much should I save?')+'</h2><p>'+
      t('全强化可先按约 <strong>13,000</strong> 精灵之光规划。来源未列难度和逐级报价，预算表只累计实际填写的费用。','Use roughly <strong>13,000</strong> Spirit Light as a planning estimate for all upgrades. The source gives no difficulty or itemized prices. Only entered fees count toward your upgrade budget.')+
      ' <a href="https://gamefaqs.gamespot.com/xboxone/211254-ori-and-the-will-of-the-wisps/faqs/78217/upgrades-spirit-shards">GameFAQs · Spirit Shards</a></p>'+
      '<p>'+t('若只为强化买齐前置碎片，先买生命、能量、巧劲和光芒收割。四件初购共 850，其他四件商店碎片无法强化。','For the upgradeable shop shards, buy Vitality, Energy, Finesse and Light Harvest for 850 total. The other four purchases have no upgrades.')+' '+go('twillen')+'</p>'+
      '<p>'+t('八场试炼全部首胜可得 8,000。若全用于强化，按上述估算还差约 5,000。已领过的奖励不能重复计入。','Eight first wins yield 8,000. Spending it all on upgrades leaves about 5,000 to earn against that estimate. Count each reward only once.')+' '+go('spirit-trials')+'</p>';
  }
  const number='<input type="number" min="0" max="99999999" step="1" inputmode="numeric">';
  const cart=()=>'<p>'+t('勾选准备购买的碎片。单价留空时使用参考价，可按存档改价。买完后取消勾选。购物清单、改价和持有金额在本浏览器的商店与强化页共用。','Select planned purchases. Enter a price from your save or leave it blank to use the reference price. Uncheck purchases once made. Both pages share selections, overrides and balance in this browser.')+'</p><div class="ori-cart">'+
    records.twillen.filter(([id])=>stock[id]).map(([id,a,b])=>'<div><label><input type="checkbox" data-buy="'+id+'" value="'+stock[id][0]+'"> '+t(a,b)+' · '+stock[id][0]+'</label><label>'+t('单价','Price')+' <input type="number" inputmode="numeric" min="0" max="99999999" data-price="'+id+'" placeholder="'+stock[id][0]+'" aria-label="'+t(a+'单价',b+' price')+'"></label></div>').join('')+'</div>';
  if(['shards','shard-upgrades','twillen'].includes(key))body+='<p>'+t('初购金额和合计均按参考价计算。三段跳在普通难度下为 2,200 精灵之光，精灵试炼中无法使用。其他难度请核对商店报价。','Purchase amounts and totals use reference prices. Triple Jump costs 2,200 Spirit Light on Normal and is disabled during Spirit Trials. Check the shop on other difficulties.')+' <a href="https://console.inven.co.kr/oatwotw/guide/242805">Inven · Triple Jump</a></p>';
  if(key==='twillen'){
    body+='<p>'+t('首次见面在水墨沼泽通往夸洛克地穴的交界。回访时传送到林地井 G32，向西进入村庄左侧洞穴。井未修好时，先找格罗姆交一块矿石。','Meet Twillen at the crossing from Inkwater Marsh into Kwolok’s Hollow. On return, warp to G32 and enter the cave on the west side of the village. Give Grom one ore to repair the well if needed.')+' <a href="'+url('spirit-wells')+'#Tg1">G32</a> · '+go('kwoloks-hollow')+'</p>';
    body+='<h2>'+t('强化栏 · 14 种','Upgrade menu · 14 shards')+'</h2><p>'+records['shard-upgrades'].map(([id,a,b])=>'<a href="'+url('shard-upgrades')+'#'+id+'">'+t(a,b)+'</a>').join(' · ')+'</p>';
    body+='<div id="ori-budget" hidden><h2>'+t('初购预算','Shopping list')+'</h2><label>'+t('持有精灵之光','Spirit Light on hand')+' '+number+'</label>'+cart()+'<p><output aria-live="polite"></output></p><small></small><a href="'+url('shard-upgrades')+'#ori-budget">'+t('合并计算强化开销','Add upgrade costs')+'</a></div><script defer src="/assets/ori-budget.js"></script>';
  }
  if(['shards','twillen','shard-upgrades'].includes(key))body+='<p>'+t('初购价参考','Purchase prices from')+' · <a href="https://www.jeuxvideo.com/wikis-soluce-astuces/1194621/fragments-spirituels-fragments-vendus-par-twillen.htm">Jeuxvideo.com · Twillen</a></p>';
  if(table){
    const heads=key==='quests'?t(['任务','区域与委托人','条件与奖励'],['Quest','Location and giver','Requirements and rewards']):
      key==='weapon-upgrades'?t(['升级','效果','强化费','合计'],['Upgrade','Effect','Upgrade cost','Total']):
      t(['碎片','强化变化','获取'],['Shard','Progression','Source']);
    body+='<div class="ori-table"><table><thead><tr>'+heads.map(v=>'<th scope="col">'+v+'</th>').join('')+'</tr></thead><tbody>';
    for(const [id,a,b,c,d,x] of entries){
      const cells=key==='quests'?[go(id),t(a,b),t(c,d)]:key==='weapon-upgrades'?[t(a,b),t(c,d),x,Number(x)+800]:[t(a,b)+'<br>'+t('满级 '+shardLevels[id],'Max Lv. '+shardLevels[id]),t(c,d),ref(x)+(stock[id]?'<br><a href="'+url('twillen')+'#'+id+'">'+t('初购 ','Buy for ')+stock[id][0]+'</a>':'')];
      body+='<tr id="'+id+'"><th scope="row">'+cells[0]+'</th>'+cells.slice(1).map(v=>'<td>'+v+'</td>').join('')+'</tr>';
    }
    body+='</tbody></table></div>';
    if(key==='shard-upgrades'){
      body+='<div id="ori-budget" hidden><h2>'+t('剩余强化预算','Remaining upgrade budget')+'</h2><p>'+
        t('按存档选择当前等级，未取得的按 1 级估算。填入各级报价，未知留空。合计包含已勾选的初购价和全部已填的剩余强化费。','Set current levels, starting at 1 for unowned shards. Leave unknown prices blank. The total includes selected purchases and all priced upgrades above your current levels.')+
        '</p><label>'+t('持有精灵之光','Spirit Light on hand')+' '+number+'</label>'+cart()+'<p><output aria-live="polite"></output></p><small></small><div class="ori-cost-grid">'+
        entries.map(([id,a,b])=>{
          const levels=Array.from({length:shardLevels[id]},(_,i)=>i+1);
          return '<fieldset data-shard="'+id+'"><legend><a href="#'+id+'">'+t(a,b)+'</a></legend><label>'+t('当前等级','Current level')+' <select>'+
            levels.map(n=>'<option>'+n+'</option>').join('')+'</select></label>'+
            levels.slice(1).map(n=>'<label>'+t('升级 ','Level ')+(n-1)+' → '+n+' '+number+'</label>').join('')+'</fieldset>';
        }).join('')+'</div><a href="#ori-budget">'+t('查看合计','View summary')+'</a></div><script defer src="/assets/ori-budget.js"></script>';
      body+='<h2>'+t('不可强化的 17 种碎片','17 shards with no upgrades')+'</h2><p class="ori-fixed-shards">'+records.shards.filter(([id])=>!shardLevels[id]).map(([id])=>ref('shards#'+id)).join(' · ')+'</p>';
      body+='<p>'+t('等级参考','Upgrade reference')+' · <a href="https://www.xboxachievements.com/game/ori-and-the-will-of-the-wisps/achievement/192638-shard-hunter.html">XboxAchievements · Shard Hunter</a></p>';
    }
    return body;
  }
  return body+entries.map(([id,a,b,c,d,x,y])=>{
    const refs=key==='shards'?'':x;
    const item=['shards','twillen'].includes(key)&&stock[id];
    const level=key==='shards'||item?'<p class="ori-tier">'+(shardLevels[id]?'<a href="'+url('shard-upgrades')+'#'+id+'">'+t('最高 '+shardLevels[id]+' 级 · 查看强化效果','Max level '+shardLevels[id]+' · View upgrades')+'</a>':t('不可强化','No upgrades'))+'</p>':'';
    const extra=level+(item?'<p class="ori-price"><strong>'+t('初购 '+item[0]+' 精灵之光','Purchase for '+item[0]+' Spirit Light')+'</strong> · '+
      (key==='shards'?'<a href="'+url('twillen')+'#'+id+'">Twillen</a>':t('商店','Shop'))+'</p><p>'+t(item[1],item[2])+'</p>':
      key==='shards'?'<p>'+t('获取方式 · ','Source · ')+(x?t(x,y):go('twillen'))+'</p>':
      key==='weapons'&&x.startsWith('weapon-upgrades')?'<p>'+t('常规售价 800 精灵之光，首购 400。','Regular price 800 Spirit Light. First purchase 400.')+'</p>':'');
    const details=[refs,links[key+'#'+id]].filter(Boolean).join(',').split(',').filter(Boolean).map(ref);
    const map=maps.locations(key,id,t,url('interactive-map')) ||
      (key==='shards'&&id==='Ak1'?ref('kwoloks-hollow#quickshot'):key==='shards'&&id==='Aw3'?ref('wellspring#thorn'):'');
    return '<section id="'+id+'"><h2>'+t(a,b)+'</h2><div class="ori-note">'+t(c,d)+extra+(details.length?'<p>'+details.join(' · ')+'</p>':'')+map+'</div></section>';
  }).join('');
}
module.exports={add,render,records,links};
