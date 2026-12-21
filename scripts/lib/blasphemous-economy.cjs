const skills=[
 ['连击','Combo',[
  ['遗言','Last Words',1,2000,'连续攻击追加第四击，伤害为力量的 4 倍。','Chain a fourth hit for 4× Strength.'],
  ['飞升之锋','Ascending Edge',2,7000,'第四击按上攻击，向上追斩。高大目标可命中两次，每击 4 倍力量。','Hold up on hit four. The rising finisher can hit tall targets twice for 4× Strength per hit.'],
  ['苍蓝旋风','Azure Cyclone',4,11000,'第四击按下攻击，回旋两次，每击 4 倍力量，收招较慢。','Hold down on hit four. Spin twice for 4× Strength per hit with a long recovery.']
 ]],
 ['蓄力','Charged attacks',[
  ['罪恶之怒','Sinful Wrath',1,500,'按住攻击蓄力，松开重斩，伤害为力量的 4 倍。','Hold attack and release for a strike dealing 4× Strength.'],
  ['神圣之怒','Holy Wrath',3,8000,'缩短蓄满所需时间。','Reach full charge sooner.'],
  ['扭曲者之怒','Wrath of the Twisted One',6,15000,'蓄力斩附带剑气，剑气造成 4 倍力量伤害，可与剑刃同时命中。','Release a wave for 4× Strength. Both the blade and wave can hit the same target.']
 ]],
 ['下砸','Plunging attacks',[
  ['罪恶降临','Weight of Sin',1,500,'空中按住下和攻击，垂直落地，造成 3 倍力量伤害。可破坏脆弱地板。','Hold down and attack in midair. Land for 3× Strength and break fragile floors.'],
  ['正义降临','Weight of Justice',3,2700,'从超过普通跳跃的高度下砸，扩大落地冲击范围。','Plunge from above normal jump height for a wider impact.'],
  ['圣光献祭','Consecration',6,13000,'从高处下砸，在落点引发竖直光柱。','A high plunge creates a vertical beam at the landing point.']
 ]],
 ['突刺','Lunges',[
  ['圣洁穿刺','Sacred Thrust',1,1500,'滑铲时按攻击，向前突刺。','Attack during a slide to thrust forward.'],
  ['圣洁突进','Sacred Lunge',2,2300,'强化突刺，适合从敌人挥空的位置追击。','Improve the thrust to punish a missed swing from farther away.'],
  ['圣洁冲击','Sacred Onslaught',4,9000,'继续强化突刺，伤害达到力量的 4 倍。','Increase thrust damage to 4× Strength.']
 ]],
 ['远程','Ranged attacks',[
  ['狂热之血','Fervorous Blood',2,2000,'轻按远程攻击消耗热情发射血盘。长按会献血，注意区分。','Tap ranged attack to spend Fervour on a blood disc. Holding the button sacrifices health.'],
  ['圣洁之血','Sacred Blood',5,7000,'血盘飞回身边，回程也能命中。','The returning disc can hit enemies again.'],
  ['鲜血奇迹','Bleeding Miracle',7,20000,'血盘在最远处爆炸。调整站位让爆点落在敌人身上。','The disc explodes at maximum range. Aim to place the blast on the target.']
 ]]
];
const shops=[
 ['慈悲梦境','Mercy Dreams','mercy-shop-1',[
  ['长兄会密室钥匙','Key to the Chamber of the Eldest Brother',400,'返回兄弟会开门取恒沙血。','Unlock the Brotherhood chamber for Blood Perpetuated in Sand.','relics#step-1'],
  ['中空宝珠','Hollow Pearl',1000,'打碎摆设回复 3 点热情。','Break props for 3 Fervour.','beads#RB05'],
  ['瓶中苔','Moss Preserved in Glass',1500,'毒素抗性 +25%。','Toxic resistance +25%.','beads#RB09']
 ]],
 ['群峰墓地','Graveyard of the Peaks','graveyard-shop-1',[
  ['破损的婚礼缎带','Torn Bridal Ribbon',800,'三结秘舌的三件祭品之一。','One of three offerings for Three Gnarled Tongues.','altasgracias'],
  ['博学石眼','Calcified Eye of Erudition',1200,'显示受伤敌人的血条。','Reveal enemy health bars after hitting them.','beads#RB37'],
  ['神圣禁忌灰烬','Ember of the Holy Cremation',5000,'物理减伤 15%。','Physical resistance +15%.','beads#RB02']
 ]],
 ['沉睡的画布','The Sleeping Canvases','canvas-shop-1',[
  ['柳条纽结','Wicker Knot',4000,'毒素抗性 +35%。','Toxic resistance +35%.','beads#RB12'],
  ['空血瓶','Empty Bile Vessel',9000,'另付灌装费后增加一次治疗。','Pay separately at a fountain to gain a flask.','vessels#step-7'],
  ['裁判官的钥匙','Key of the Inquisitor',9999,'打开监狱金锁门，用于收集和支线。','Open gold prison cells for loot and quests.','keys#step-5']
 ]]
];
const donations=[
 [2000,'可在捐款箱付费赎罪。','Pay to absolve guilt at the donation box.'],
 [5000,'领取酬善礼石。血瓶用尽后剑伤 +15%。','Receive Token of Appreciation. Sword damage +15% with empty flasks.','beads#RB104'],
 [10000,'祈祷台休息时补满热情。','Resting at a shrine refills Fervour.','fervour'],
 [20000,'解锁已发现祈祷台之间的快速传送。','Warp between discovered shrines.'],
 [30000,'在教堂捐款箱免费赎罪。','Absolve guilt free at the donation box.'],
 [50000,'领取绝尘赤珠，喝血瓶后获得 5 次弹射攻击。','Receive Cloistered Ruby. Drinking a flask charges five projectile attacks.','beads#RB105'],
 [100000,'解锁 Alms for Oblivion 外观，捐款达到上限。','Unlock the Alms for Oblivion skin and reach the donation cap.']
];
const pages=[
 ['skills','技能树与升级费用','Skills and Costs',[
  ['开局先学什么','First purchases','第一座祭坛先花 500 学罪恶降临，方便砸开圣途地板。再花 1,500 学圣洁穿刺。想救高处的月光之子，孽刃达到 2 级后留 2,000 学狂热之血。三项合计 4,000。','Spend 500 on Weight of Sin for the Holy Line floor and 1,500 on Sacred Thrust. At sword level 2 reserve 2,000 for Fervorous Blood to reach distant cages. These three purchases total 4,000.','albero-shrine-1','shrines','children'],
  ['祭坛等级与力量','Shrines and Strength','每座新祭坛首次强化使力量增加 4 点。技能费用按单个节点列出，分支内依次学习。表内倍率以当前力量为基准，实际伤害还受目标抗性和装备影响。','Each new shrine adds 4 Strength. Costs are per node. Buy each branch in order. Multipliers use current Strength before equipment and enemy resistances.','cistern-shrine-1','chalice']
 ]],
 ['donations','教堂捐款奖励','Church Donations',[
  ['什么时候能进教堂','Opening the church','击败三场试炼中的任一首领后，阿尔贝罗救济所右侧的教堂开放。按雪山优先路线，交完热油回村就能进去。到教堂深处的捐款箱分次捐献，达到念珠门槛后离开房间再进来拾取。','The church east of the hospice opens after any one of the Three Humiliations. On the mountain route, visit after delivering the oil. Donate at the far end. Leave and re-enter to collect bead rewards.','albero-shop-2','gemino'],
  ['优先攒到 20,000','Aim for 20,000 first','门槛按累计金额计算。已捐 5,000 时，再捐 15,000 就能传送。若还要回访墓地、洪多和兄弟会，建议先开通传送。执行圣杯试炼时仍要徒步，避免丢失杯中进度。','Thresholds are cumulative. After donating 5,000, add 15,000 to unlock travel. This saves time on return trips to the Graveyard, Jondo and the Brotherhood. Travel on foot during the chalice trial.','albero-shop-2','chalice']
 ]],
 ['shops','商店与商品价格','Shops and Prices',shops.map(([z,e,p],i)=>[z,e,
  ['先买钥匙，再回村交百里香。若预算有限，另外两颗念珠可稍后补买。','想尽早解锁树根，先买缎带。若更需要防御，再攒钱买灰烬。','监狱全收集优先买钥匙。买空瓶后还需到血泉付费灌装。'][i],
  ['Buy the key first, then deliver thyme. Return for the beads later if funds are short.','Buy the ribbon for early access to roots. Save for the ember if you need defence.','Prioritise the key for prison collectibles. Filling the vessel costs extra at a blood fountain.'][i],p])],
 ['keys','钥匙与对应门锁','Keys and Locks',[
  ['长兄会密室钥匙','Key to the Chamber of the Eldest Brother','在慈悲梦境商店花 400 购买。沿圣途回兄弟会，开上锁的密室取恒沙血。装备后红色微粒会变成平台。','Pay 400 in Mercy Dreams. Backtrack along the Holy Line to the Brotherhood and unlock the chamber. Equip the relic inside to form red platforms.','brotherhood-check-2','shops#step-1','relics#step-1'],
  ['扭木之钥','Key Grown from Twisted Wood','先到妹妹墓前取肩衣，和平过桥。在兄弟会上层礼拜堂向埃达斯取钥匙。解决图书馆撞击声后交给管理员，进入暗门找第四张圣颜。','Obtain the scapular and spare Esdras. Meet him in the upper Brotherhood chapel. Give his key to Diosdado after silencing the noise in the library to reach the hidden Visage.','brotherhood-check-1','ending-c#step-2'],
  ['祭司的钥匙 · 铜锁','Key of the Secular · bronze','从监狱入口探索东侧牢区，踩塌中层的脆弱地板，落入下层取钥匙。先开铜锁，寻找通往书记员钥匙的路线。','Explore the eastern prison wing. Break through the middle floor into the cell below for the key. Open bronze doors first to reach the Scribe’s key.','prison-check-2','route-prison'],
  ['书记员的钥匙 · 银锁','Key of the Scribe · silver','从中央竖井往右下进入东南牢区。用铜钥匙开上层牢门取银钥匙，再回东北和东南两区搜银门。别漏掉通往圣油房的暗墙。','Go southeast from the central shaft. Unlock the upper bronze cell for the silver key. Revisit silver cells in both eastern wings and check the false wall near the oil room.','prison-check-8','fervour#step-6','bones'],
  ['裁判官的钥匙 · 金锁','Key of the Inquisitor · gold','在沉睡的画布商店花 9,999 购买。回监狱检查金锁牢房，搜空血瓶和遗骨。若已选择结束索科罗的痛苦，还要用它探望狱中的克莱奥法斯。','Buy for 9,999 in The Sleeping Canvases. Search gold cells for a vessel and bones. If you ended Socorro’s suffering, use it to visit Cleofás in prison.','canvas-shop-1','cleofas#step-5','vessels#step-8'],
  ['高峰钥匙 · 缆车','Key of the High Peaks · cable car','击败奎尔塞后从战场右侧出去，向上再往左绕回塌陷处上方。捡起钥匙，开监狱高处的缆车门，乘车回修道院上层取面具。','Leave Quirce’s arena to the right, climb up and loop west above the broken floor. Take the key to the upper prison cable car and ride to the convent for the mask.','prison-boss-1','quirce','route-prison#step-4']
 ]]
];

function summary(key,t,href,step){
 const fmt=n=>n.toLocaleString('en-US');
 const table=(headers,rows)=>`<div style="max-width:100%;overflow:auto"><table style="width:100%;text-align:left"><thead><tr>${headers.map(h=>'<th scope="col">'+h+'</th>').join('')}</tr></thead><tbody>${rows.map(row=>'<tr>'+row.map(x=>'<td style="padding:6px">'+x+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`;
 const link=(path,label)=>{
  if(!path)return label;
  const [slug,id]=path.split('#');
  return '<a href="'+href(slug)+(id?'#'+id:'')+'">'+label+'</a>';
 };
 if(key==='donations')return table(t(['累计捐款','奖励'],['Total donated','Reward']),donations.map(([n,z,e,path])=>[fmt(n),link(path,t(z,e))]));
 if(key==='shops'){
  if(step!==undefined){
   const list=shops[step][3];
   return table(t(['商品','价格','用途'],['Item','Price','Use']),[
    ...list.map(([a,b,n,c,d,path])=>[link(path,t(a,b)),fmt(n),t(c,d)]),
    [t('小计','Subtotal'),fmt(list.reduce((s,r)=>s+r[2],0)),'']
   ]);
  }
  const total=shops.flatMap(s=>s[3]).reduce((sum,row)=>sum+row[2],0);
  return '<p>'+t('三家店共 9 件商品，买齐需要 ','All nine purchases cost ')+fmt(total)+t(' 赎罪之泪。',' Tears.')+'</p>';
 }
 if(key!=='skills')return '';
 const total=skills.flatMap(s=>s[2]).reduce((sum,row)=>sum+row[3],0);
 return '<p>'+t('五条分支共 15 个技能，全部解锁需要 ','All 15 skills across five branches cost ')+fmt(total)+t(' 赎罪之泪。',' Tears.')+'</p>'+
 table([t('孽刃等级','Sword level'),0,1,2,3,4,5,6,7],[[t('力量','Strength'),10,14,18,22,26,30,34,38]])+
 skills.map(([z,e,list])=>'<h2>'+t(z,e)+'</h2>'+table(t(['技能','等级','费用','操作与效果'],['Skill','Level','Cost','Input and effect']),list.map(([a,b,l,n,c,d])=>[t(a,b),l,fmt(n),t(c,d)]))).join('');
}
module.exports={pages,summary};
