const fs = require('node:fs');
const path = require('node:path');
const {breadcrumb,schema,escape} = require('../assets/routes.js');
const language = require('./lib/classic-language.cjs');
const write = require('./lib/write-file.cjs');
const origin='https://gamenote.cc', urls=[];
const route=k=>'/games/blasphemous'+(k?'/'+k:'')+'.html';
const order='brotherhood holy_line albero wasteland mercy cistern mountains jondo grievance wither graveyard convent bridge patio mother library canvas prison rooftops mourning full'.split(' ');
const names='无言悲痛兄弟会 圣途 阿尔贝罗 焦土教堂荒野 慈悲梦境 亵渎之池与盐之回响 暮色群山 洪多 怨念之崖 橄榄树枯萎之地 群峰墓地 焦容圣母修道院 三圣哉桥 静步庭院 万母之母 禁书图书馆 沉睡的画布 神圣禁忌之墙 大教堂屋顶 哀伤与浩劫 全境总图'.split(' ');
global.window={};
require('../assets/blasphemous/maps-data.js');
const areas=order.map((id,i)=>[id,names[i],id==='cistern'?'Desecrated Cistern / Echoes of Salt':window.MAPS_INDEX.find(m=>m.id===id).name]);
const groups=[
['主线流程','Walkthrough',[
['arrival','从兄弟会到阿尔贝罗','The Brotherhood to Albero',[
['离开起点','Leave the Brotherhood','沿尸堆向右，先在祈祷台休息。进入空旷大厅前补满生命，击败守望者后从右门出去。','Head right across the bodies and rest at the Prie Dieu. Heal before entering the hall. Defeat the Warden and leave through the right door.','brotherhood'],
['穿过圣途','Cross the Holy Line','遇到低矮通道就滑铲通过。看见高处的红色微粒先记下位置，初次经过时还无法踩上去。沿地面向右走到村庄。','Slide through low openings. Mark floating red specks for a later visit when you can turn them into platforms. Follow the ground east to the village.','holy_line'],
['以村庄为据点','Set up in Albero','在村内存档，记住教堂和救济所的位置。向右进入荒野，第一次到岔路时，建议先下行去慈悲梦境。探索完、开好传送门后，先别打这里的首领，以免影响树人支线。先走雪山路线，击败焦容圣母，给树人送回热油，再回慈悲梦境挑战首领。','Rest in Albero and locate the church and hospice. Head east into the wasteland and take the lower path at the first fork to Mercy Dreams. Explore the area and unlock the portal, but save Ten Piedad for later to protect Gémino’s quest. Climb the snowy peaks, defeat Our Lady of the Charred Visage and return the hot oil to Gémino before coming back to fight Ten Piedad.','albero']]],
['trials','三场试炼与大桥','Three Humiliations and the Bridge',[
['先开慈悲梦境的传送门','Unlock the Mercy Dreams portal','从荒野下方的竖井进入慈悲梦境，逐层探索，拉动机关打开铁门。开启传送门后，先别进底层的首领房，返回荒野，改走上山的路。','Descend the shaft from the wasteland into Mercy Dreams. Explore each floor and pull the levers to open the gates. Activate the portal, then leave the boss room at the bottom for later. Return to the wasteland and take the uphill path.','mercy'],
['先上雪山，给树人送回热油','Climb the peaks and bring Gémino the oil','进入橄榄树枯萎之地后，先和树人交谈，拿到金顶针。穿过群峰墓地时，看准雪花飘向，顺风跳过长缺口。到修道院击败焦容圣母，进后室领取圣痕，用金顶针盛取热油，原路返回交给树人。','Speak to Gémino in Where Olive Trees Wither and take the Golden Thimble. In Graveyard of the Peaks, watch the snow and jump across long gaps with the wind. Defeat Our Lady of the Charred Visage in the convent, claim the Holy Wound beyond her chamber and fill the thimble with hot oil. Retrace your steps and give it to Gémino.','graveyard'],
['返回慈悲梦境挑战首领','Return to Mercy Dreams for Ten Piedad','送完热油后，回到慈悲梦境，沿已打开的通路下到底层，击败首领 Ten Piedad。继续走进圣所，与圣颜交谈，取得第二道圣痕。','Once Gémino has the oil, return to Mercy Dreams. Follow the shortcuts down to the bottom and defeat Ten Piedad. Continue into the sanctuary and speak to the Holy Visage for your second Holy Wound.','mercy'],
['敲响洪多的大钟','Ring the bell in Jondo','从阿尔贝罗下到蓄水池，向左穿过暮色群山进入洪多。沿两侧外围绕行，分别破坏固定大钟的两座雕像。回中央击打响铃机关，随地板下落进入怨念之崖。击败三姐妹后进入圣所。','Descend beneath Albero and head west through the cistern and Mountains of the Endless Dusk. Loop around both sides of Jondo to break the two statues holding the bell. Strike the central bell mechanism to drop into Grievance Ascends. Defeat Tres Angustias and visit the sanctuary.','jondo'],
['过桥前的结局分岔','Before crossing the bridge','想保留结局 C，先去盐之回响寻找妹妹的安息之地，在墓前取得未完成的肩衣，再从荒野向右上桥。若已在桥上杀死埃达斯，本周目无法再走这条路线。普通路线则准备迎战，过桥后穿过静步庭院。','For Ending C, visit the Resting Place of the Sister in Echoes of Salt and receive the Incomplete Scapular before confronting Esdras. Killing him locks that route for this run. Otherwise expect a duel on the bridge east of the wasteland. Continue through the Patio of the Silent Steps.','bridge']]],
['masks','三张面具与屋顶升降机','Three Masks and the Rooftop Lift',[
['教堂内的第一张面具','Inside the church','从庭院进入万母之母，沿大厅向上探索。击打抬着大主教的手臂，等头部落下再集中攻击。战后继续进入相邻房间取面具。','Enter Mother of Mothers from the patio. Climb through the nave to Melquíades. Strike the arms carrying him, then hit his head when it drops. Search the chamber beyond for a mask.','mother'],
['从图书馆去画廊','Through the library','从教堂下层进入禁书图书馆，向下穿到沉睡的画布。迎战弃婴时避开婴儿伸手抓取的位置，攻击蛇身上露出的脸。战后沿通路取第二张面具。','Take the lower exit to the Library of the Negated Words and descend to The Sleeping Canvases. Avoid the infant’s grab and hit the exposed face on the serpent during the Expósito fight. Follow the passage beyond to collect another mask.','canvas'],
['监狱与修道院','From prison to convent','把已有面具交给屋顶升降机的雕像，向左进入监狱。击败火焰首领后取得高墙钥匙，用它打开通往缆车的门。坐车回到修道院上层，取走最后一张面具。','Place the masks on the rooftop lift statue and head west into the prison. After Quirce, collect the Key of the High Peaks and unlock the cable car. Ride back to the upper convent for the last mask.','prison'],
['登顶前存档','Before the summit','回到屋顶装上最后一张面具，乘升降机到顶层。若追求结局 C，先完成第四张圣颜的双眼任务并装备对应剑心，再挑战克蕾莎。普通通关可直接穿过她身后的通道前往最终战。','Install the last mask and ride to the summit. For Ending C, return both eyes to the Fourth Visage and equip the Apodictic Heart of Mea Culpa before fighting Crisanta. For a normal clear, follow the passage behind her to the final battle.','rooftops']]]]],
['地图','Maps',[['atlas','区域地图','Area maps'],['interactive-map','交互地图 ↗','Interactive map ↗']]],
['首领','Bosses',[['warden','无言悲痛守望者','Warden of the Silent Sorrow',[
['跳砸','Leaping slam','开战先走到场地中段。守望者跳起后往他身下滑，落地时转身砍两刀。若背靠墙，优先换到场地较宽的一侧。','Start near the middle. Slide under the Warden as he jumps, turn and strike twice when he lands. If cornered, use the jump to swap sides.','brotherhood'],
['烛台砸地','Candelabrum slam','看见他在原地举高烛台就停手，退到砸击范围外。等冲击波贴近时跳过，落地再靠近。需要喝药时，把一次跳砸后的反击换成治疗。','When he raises the candelabrum on the spot, back out of its reach. Jump the approaching shockwave and close in as you land. To heal safely, give up your next counterattack after a leaping slam.','brotherhood']]]]]];
const {bosses,endings,trueEnding}=require('./lib/blasphemous-progression.cjs');
const chapters=groups[0][2];
chapters.unshift(require('./lib/blasphemous-tips.cjs'));
const detailed=require('../content/games/blasphemous/chapters.json');
const quick=chapters.splice(1,3,...detailed);
groups.splice(1,0,['流程速查','Quick routes',quick]);
chapters.push(endings,trueEnding);
groups.at(-1)[2].push(...bosses);
const {relics,quests}=require('./lib/blasphemous-relics.cjs');
const {tirso,gemino,cleofas}=require('./lib/blasphemous-npcs.cjs');
quests.splice(1,0,tirso,gemino);
quests.push(['viridiana','维里迪安娜与最后一息','Viridiana and Dying Breath',[
 ['慈悲梦境初探先开传送门','First visit to Mercy Dreams','想拿「最后一息」，需要让修女协助击败五位可选首领中的三位。初探时先开传送门，暂缓挑战沉眠神父。等雪山归来再找她，仍能把这场算进去。只想拿祷文可直接看最后一节。','For Dying Breath, defeat three of the five eligible bosses with Viridiana. Open the portal and leave Ten Piedad alive on this visit. You can still ask for help when you return from the mountains. For the prayer alone, see the last section.','mercy-boss-1','route-mercy#step-3'],
 ['第一场：焦容圣母','First fight · Our Lady of the Charred Visage','按雪山优先路线，在修道院首领房前答应修女的请求。她会在你血量低时施法，治疗有延迟，先躲开手掌和火球，别站着等回血。','On the mountain route, accept her offer outside the Convent arena. Her low-health heal takes time. Keep dodging the palm and fireballs while she casts.','convent-boss-1','charred-visage'],
 ['第二场：沉眠神父','Second fight · Ten Piedad','给树人交完热油再传回慈悲梦境。从首领前的祈祷台往上找修女，进门前同意助战。若雪山没请她帮忙，从这场开始也来得及。','Deliver the oil to Gémino and warp back to Mercy Dreams. Go up from the last Prie Dieu and accept her help before entering. You can start here even if you fought alone at the Convent.','mercy-boss-1','gemino','ten-piedad'],
 ['第三场：三姐妹','Third fight · Tres Angustias','如果前两场都接受了帮助，在怨念之崖再请她出战就能完成三次。胜利后留在场内找她，先对话再去见圣颜。','If she helped in both earlier victories, accept her offer in Grievance Ascends for the third time. Stay in the arena afterwards and speak to her before visiting the Visage.','grievance-boss-1','tres-angustias'],
 ['过桥后还能补几次','Remaining chances after the bridge','过桥后只剩沉睡画布的弃婴和万母之母大教堂的大主教。已完成一次就要两场都请她，已完成两次任选一场。若此前一次也没有，本周目已无法达成成就。','Only Expósito in Sleeping Canvases and Melquíades in Mother of Mothers remain. With one assisted victory you need both. With two, either fight will do. With none, the achievement must wait for another run.','canvas-boss-1','exposito','melquiades','route-mother#step-3'],
 ['第三次胜利后领取庇护所舞曲','Collect Zarabanda after the third win','第三次助战胜利后，修女会耗尽生命。等她出现并听完遗言，取得祷文。若当时直接离场，回到第三次助战的首领房检查遗体。下方地图按前三战都请她助战的路线标注。','Viridiana dies after her third assisted victory. Wait for her and hear her last words to receive the prayer. If you left early, check her body in the third arena. The map assumes she helped in the first three fights.','grievance-boss-1'],
 ['修女存活：圣王回廊领祷文','If she survives · Deambulatory of His Holiness','助战不足三次时，在最终战前的祈祷台旁和她交谈，同样能拿到庇护所舞曲。她不会参加最终战，领取祷文也不会补发「最后一息」。','With fewer than three assisted wins, talk to her beside the Prie Dieu before the final boss for the same prayer. She cannot join this fight. Receiving the prayer here does not unlock Dying Breath.','rooftops-check-5','route-summit#step-3']
]]);
const arenas=require('./lib/blasphemous-arenas.cjs');
const wax=require('../content/games/blasphemous/wax.json');
quests.push(wax,require('../content/games/blasphemous/tentudia.json'),arenas,cleofas,['crossing-souls','灵魂交际与重生','Crossing Souls and Rebirth',[
 ['庭院对话前选路线','Choose before speaking in the Patio','两项成就要求克莱奥法斯有不同的结局，同一条存档进度只能选一个。两条路线都能拿到棘发曲。想拿「灵魂交际」，先帮瑞登托通过暮色群山、兄弟会和荒野，让他走到静步庭院。进入庭院后暂时不要与他对话，清掉守卫直接进教堂。若他已经到了万母之母，本周目改走「重生」。','Cleofás must meet different fates for these achievements. Choose one per run. Both award Tiento. For Crossing Souls, guide Redento through the Mountains, Brotherhood and Wasteland to the Patio. Defeat the guard and enter the church without speaking to Redento here. If he has already reached Mother of Mothers, pursue Rebirth instead.','patio-check-2','redento','route-patio#step-3'],
 ['共同步骤 · 献上三枚印记','Both paths · offer all three marks','在万母之母与索科罗旁的克莱奥法斯交谈，先别结束她的痛苦。去大教堂屋顶击败三处圣膏军，带三枚庇护印记回来献给索科罗，再与克莱奥法斯交谈。接下来按目标选第三步或第四步。若已选择结束痛苦，查看监狱分支。','Speak to Cleofás beside Socorro in Mother of Mothers. Leave her alive. Defeat the three anointed knights on the Rooftops and offer all three Marks of Refuge to Socorro. Speak to Cleofás again. Choose step 3 or 4 below. If you ended her suffering, see the prison branch.','mother-check-2','cleofas#step-3','cleofas#step-5'],
 ['重生 · 交绳索后回教堂','Rebirth · deliver the cord and return to church','先在阿尔贝罗教堂外的窗口找神父领取绳索。从大主教战场上方的祈祷台向左走，到悬崖边把绳索交给克莱奥法斯。回阿尔贝罗，进教堂找长椅上的他谈话，领棘发曲。这条路线无需再等庭院会面。','Collect the cord at the church window in Albero. Go left from the Prie Dieu above the archbishop’s arena. Hand Cleofás the cord at the ledge. Return to Albero and speak to him on the bench inside the church for Tiento. You can now finish Redento’s pilgrimage.','albero-check-1','cleofas#step-4','redento#step-4'],
 ['灵魂交际 · 暂缓领取绳索','Crossing Souls · leave the cord in Albero','确认瑞登托还在静步庭院。跳过教堂窗口，从大主教战场上方的祈祷台向左走，不带绳索与悬崖边的克莱奥法斯对话，听完后离开房间。再进来确认他已离开，随后返回静步庭院。','Check that Redento is still in the Patio. Skip the church window. Walk left from the Prie Dieu above the archbishop’s arena and exhaust the dialogue with Cleofás at the ledge without carrying the cord. Leave the room, re-enter to check he is gone, then return to the Patio.','rooftops','route-rooftops#step-3'],
 ['庭院会面后继续朝圣','Resume the pilgrimage after the meeting','回到万母之母入口外，在克莱奥法斯的遗体旁与瑞登托交谈，触发「灵魂交际」。检查遗体领取棘发曲。确认已拿到石灰岩大趾，再去万母之母的朝圣者雕像前装备三枚脚趾，补拿破土圣指和念珠绳结。','Outside Mother of Mothers, speak to Redento beside the body of Cleofás for Crossing Souls. Collect Tiento from the body. Check that you have the Big Toe, then equip all three toes at the pilgrim statue in Mother of Mothers to finish the pilgrimage and collect the Nail and the knot.','patio-check-2','redento#step-5','knots']
]]);
const collections=require('./lib/blasphemous-collections.cjs');
const equipment=require('./lib/blasphemous-items.cjs');
const fountains=require('../content/games/blasphemous/fountains.json');
const fountainPeers={},fountainText={},fountainPins=[];
const fountainSteps=fountains.map(([area,room,x,y,wx,wy,z,e,c,d,...links],i)=>{
 const id=area+'-font-'+room,peer='full-font-'+room;
 for(const [region,pin,px,py] of [[area,id,x,y],['full',peer,wx,wy]]){
  const map=window.MAPS_DATA[region];
  if(!map||px<0||py<0||px>=map.width||py>=map.height)throw Error('Invalid fountain '+pin);
  const marker={id:pin,x:px,y:py,categoryId:'cat-font',title:'Blood Fountain · '+e,description:d};
  map.markers.push(marker);
  fountainPins.push([region,marker]);
  fountainText[pin]=['血泉 · '+z,c];
 }
 fountainPeers[id]=peer;
 fountainPeers[peer]=id;
 return [z,e,c,d,id,...links];
});
const upgrades=require('../content/games/blasphemous/upgrades.json');
const upgradePages=upgrades.map(([key,z,e,,,rows])=>[key,z,e,rows]);
const chalice=upgradePages.pop();
const secrets=require('../content/games/blasphemous/secrets.json');
function secretIndex(t){
 const grouped=new Map();
 secrets.forEach(([z,e,,,pin],index)=>{
  const area=pin.split('-')[0];
  if(!grouped.has(area))grouped.set(area,[]);
  grouped.get(area).push('<a href="#step-'+(index+1)+'">'+t(z,e).split(' · ').pop()+'</a>');
 });
 return '<nav>'+Array.from(grouped,([area,links])=>{
  const [,z,e]=areas.find(row=>row[0]===area);
  return '<p><strong>'+t(z,e)+'</strong>　'+links.join(' · ')+'</p>';
 }).join('')+'</nav>';
}
const boneNames=new Map(require('../content/games/blasphemous/bones.json').map(([id,z,e])=>[id,[z,e]]));
collections.pages.push(['secrets','隐藏墙、地板与密室','Hidden Walls and Floors',secrets]);
const enemyGroups=require('../content/games/blasphemous/bestiary.json');
const enemyIds=enemyGroups.flatMap(group=>group[2].map(row=>row[0]));
if(enemyIds.length!==51||new Set(enemyIds).size!==51)throw Error('Expected 51 unique Bestiary IDs');
const enemyRows=enemyGroups.map(([area,chapter,list])=>{
 const [,zh,en]=areas.find(row=>row[0]===area);
 return [zh+'（'+list.length+'）',en+' ('+list.length+')','','',area,chapter];
});
function enemyEntries(i,t){
 return enemyGroups[i][2].map(([id,room,z,e,c,d])=>{
  const summoned=['EN08','EN10','EV05'].includes(id);
  const label=summoned?t('召唤者房间','Source room'):t('示例房间','Example room');
  return '<h3 id="'+id+'">'+escape(t(z,e))+' <small>· '+id+'</small></h3><div class="classic-entry"><p>'+escape(t(c,d))+'</p><p>'+label+' <code>'+room+'</code></p></div>';
 }).join('');
}
collections.pages.push(['bestiary','怪物图鉴 · 51 种敌人','Bestiary · 51 Enemies',enemyRows]);
const lastWords=require('../content/games/blasphemous/last-words.json');
const wordRows=lastWords.map(([area,target,z,e,c,d],i)=>{
 const [,zh,en]=areas.find(a=>a[0]===area);
 const num=area==='rooftops'?'':String(i+1).padStart(2,'0')+' ';
 return [num+zh+' · '+z,num+en+' · '+e,c,d,area,target];
});
collections.pages.push(['last-words','最后的言语 · 遗体位置','Last Words · Corpse Locations',wordRows],...upgradePages,['fountains','血泉位置与灌装路线','Blood Fountain Locations',fountainSteps]);
relics[3][1].push('last-words');
quests.push(chalice);
function upgradeIntro(key,t,related){
 const guide=upgrades.find(row=>row[0]===key);
 if(!guide)return '';
 let lead='<p>'+t(guide[3],guide[4])+'</p>';
 if(key==='knots'){
  lead+='<p>'+t('雕像前只有两槽？先查群峰墓地升降机和洪多银箱，任选一处拿绳结，交给索莱达后再回来。密室里的绳结要等雕像移开才能拿。若已拿到破土圣指，先出门再进密室，再去圣途地下水道。','Only two slots at the statue? Get a knot from the Graveyard lift or the silver chest in Jondo and give it to Soledad. The knot behind the statue requires three slots to reach. Once you have the Nail, leave and re-enter the chamber before heading to the Holy Line sewers.')+'</p><p>'+['redento#step-5','tirso#step-8','beads','builds'].map(k=>related(k)).join(' · ')+'</p>';
 }
 if(!['vessels','quicksilver'].includes(key))return lead;
 const filling=key==='vessels';
 lead+='<p>'+related(filling?'quicksilver':'vessels')+' · '+related('fountains')+'</p>';
 const heads=filling?t(['灌装顺序','本次费用','累计费用'],['Vessel','Tears','Total spent']):
  t(['强化次数','本次费用','剩余瓶数','单瓶回复','总回复'],['Upgrades','Tears','Flasks','HP per flask','Total HP']);
 let total=0;
 const costs=filling?[500,750,900,1250,1500,1850,2250,3000]:[0,1000,3000,7000,14000,21000];
 const body=costs.map((cost,i)=>{
  total+=cost;
  const heal=40+30*i;
  const cells=filling?[i+1,cost,total]:[i,cost,10-i,heal,(10-i)*heal];
  return '<tr>'+cells.map(v=>'<td>'+v.toLocaleString('en-US')+'</td>').join('')+'</tr>';
 }).join('');
 const note=filling?t('费用单位为赎罪之泪，取决于灌装次序，与拾取地点无关。','Prices in Tears follow filling order regardless of pickup location.'):
  t('按已灌满全部 8 个空瓶、无装备修正且不溢出治疗计算。强化 4 次时总回复最高，第 5 次适合想用更少次数快速回血的玩家。','Assumes eight filled vessels, no modifiers and no overhealing. Four upgrades maximise total healing. A fifth favours stronger individual heals.');
 const table=(titles,rows)=>'<div style="overflow-x:auto"><table style="width:100%;text-align:center"><thead><tr>'+titles.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+rows+'</tbody></table></div>';
 const summary=lead+'<p>'+note+'</p>'+table(heads,body);
 if(filling)return summary;
 const plans=Array.from({length:9},(_,filled)=>{
  const capacity=2+filled;
  const healing=costs.map((_,level)=>(capacity-level)*(40+30*level));
  const best=Math.max(...healing);
  const level=healing.indexOf(best);
  const spent=costs.slice(0,level+1).reduce((sum,n)=>sum+n,0);
  return '<tr><th scope="row">'+filled+'</th>'+[level,capacity-level,best,spent].map(n=>'<td>'+n.toLocaleString('en-US')+'</td>').join('')+'</tr>';
 }).join('');
 return summary+'<h2 id="flask-plan">'+t('空瓶还没找齐，强化几次合适？','How far should you upgrade before finding every vessel?')+'</h2><p>'+t('用血瓶总槽数加上已强化次数，再减去初始的 2 瓶，得到已灌装数。按总回复最高选档，费用只算水银强化。','Add your current flask capacity and upgrades already made, then subtract the two starting flasks. Look up that many filled vessels below. Each row maximises total healing. Costs cover upgrades alone.')+'</p><p>'+t('例如雪山途中灌了两瓶，共有 4 槽。强化一次后可喝 3 次，共回 210 点。再强化只剩 2 次，共回 200 点，建议先留着第二份水银。','For example, filling two vessels on the mountain gives you four slots. One upgrade gives three heals worth 210 HP in total. A second leaves two heals worth 200 HP, so save that Quicksilver for later.')+'</p>'+table(t(['已灌装数','累计强化','剩余瓶数','总回复','累计强化费'],['Vessels filled','Upgrades','Flasks left','Total HP','Total upgrade cost']),plans);
}
const economy=require('./lib/blasphemous-economy.cjs');
const [skills,donations,shops,keys]=economy.pages;
groups.splice(3,0,['成就','Achievements',[['achievements','全成就清单（45 项）','All 45 Achievements'],['completion','100% 存档查漏','100% Save Checklist'],...require('./lib/blasphemous-achievements.cjs')]],['介绍','Basics',[skills,donations,shops]],['装备','Equipment',[equipment.buildPage,relics,...equipment.pages,keys]],['收集','Collectibles',collections.pages],['支线','Side quests',[...quests,require('./lib/blasphemous-puzzles.cjs')]]);
const connect=(chapter,step,...targets)=>[...quick,...chapters].find(p=>p[0]===chapter)[3][step-1].push(...targets);
for(const [index,[area,step]] of [['mercy',3],['convent',3],['cistern',1],['grievance',3],['canvas',3],['mother',3],['summit',3]].entries()){
 connect('route-'+area,step,'viridiana#step-'+[1,2,3,4,5,5,7][index]);
}
for(const [chapter,step,index] of [
 ['mercy',3,1],['peaks',1,2],['convent',1,6],['cistern',3,9],['grievance',1,11],['bridge',2,12],
 ['patio',1,13],['mother',2,14],['library',1,17],['canvas',1,19],['prison',1,23],['summit',1,27]
])connect('route-'+chapter,step,'last-words#step-'+index);
enemyGroups.forEach(([,chapter],i)=>connect(chapter,[2,4,1,1,3,1,3,1,3,1,1,2,1,1,2,1][i],'bestiary#step-'+(i+1)));
connect('route-jondo',1,'achievements');
connect('route-brotherhood',1,'achievements','bronze-medal','requiem');
connect('route-brotherhood',1,'route-mercy#step-4','relics#step-4');
connect('route-brotherhood',2,'quicksilver#step-1','bones#CO04');
connect('route-brotherhood',3,'bones#CO43','bones#CO16');
connect('route-brotherhood',4,'bones#CO14','bones#CO36','gemino');
connect('route-mercy',2,'shops','fountains#step-1','skills');
connect('route-mercy',3,'bronze-medal#step-2');
connect('route-grievance',4,'bronze-medal#step-5','requiem#step-3');
connect('route-bridge',1,'requiem#step-3');
connect('route-bridge',3,'bronze-medal#step-6');
connect('route-summit',3,'requiem#step-5');
connect('route-bridge',2,'crossing-souls');
connect('route-patio',3,'crossing-souls');
connect('route-mother',1,'crossing-souls#step-5');
connect('route-mother',4,'crossing-souls#step-4');
connect('route-rooftops',3,'crossing-souls#step-4');
connect('endings',3,'arenas');
connect('ending-c',5,'arenas');
for(const [i,[area,step]] of [['peaks',3],['cistern',1],['grievance',1],['bridge',4],['library',3],['mother',2],['prison',2]].entries()){
 connect('route-'+area,step,'arenas#step-'+(i+1));
}
connect('route-brotherhood',3,'skills');
connect('route-mercy',2,'wax#step-1');
connect('route-convent',1,'wax#step-2');
connect('route-convent',2,'wax#step-3');
connect('route-jondo',2,'wax#step-4');
connect('route-canvas',4,'wax');
connect('route-mercy',2,'shops#step-1','keys#step-1');
connect('route-convent',4,'donations');
connect('route-peaks',3,'shops#step-2');
connect('route-canvas',2,'shops#step-3');
connect('route-prison',2,'keys');
connect('route-prison',4,'keys#step-6');
connect('route-brotherhood',3,'tentudia');
connect('route-mercy',4,'tentudia#step-2');
connect('route-peaks',2,'tentudia#step-3');
connect('route-grievance',4,'tentudia#step-4');
connect('route-bridge',2,'tentudia#step-5');
connect('route-canvas',3,'tentudia');
connect('route-summit',4,'completion');
connect('endings',4,'completion');
connect('tips',2,'builds');
connect('route-mercy',2,'builds#step-1');
connect('route-convent',3,'builds#step-2');
connect('route-cistern',1,'builds#step-3');
connect('route-bridge',3,'builds#step-4');
connect('route-canvas',3,'builds#step-5');
connect('route-summit',1,'builds#step-6');
arenas[3][7].push('builds#step-8');
skills[3][0].push('builds#step-8');
connect('tips',6,'skills#step-1','secrets#step-1','secrets#step-8','secrets#step-11');
connect('tips',7,'secrets');
connect('route-convent',1,'secrets#step-18');
connect('route-grievance',4,'secrets#step-19');
connect('route-patio',4,'secrets#step-20');
connect('route-library',4,'secrets#step-21');
connect('route-canvas',2,'secrets#step-22','secrets#step-23');
connect('route-canvas',4,'secrets#step-24');
connect('route-mother',1,'secrets#step-25');
connect('route-brotherhood',2,'secrets#step-1','secrets#step-2');
connect('route-brotherhood',3,'secrets#step-3');
connect('route-brotherhood',4,'secrets#step-4');
connect('route-mercy',1,'secrets#step-5');
connect('route-mercy',2,'secrets#step-6');
connect('route-mercy',3,'secrets#step-7');
connect('route-peaks',4,'secrets#step-8','secrets#step-9');
connect('route-cistern',4,'secrets#step-10');
connect('route-library',1,'secrets#step-12');
connect('route-library',2,'secrets#step-13');
connect('route-library',4,'secrets#step-11');
connect('route-prison',2,'secrets#step-14','secrets#step-15','secrets#step-16','secrets#step-17');
relics[3][6].push('secrets');
connect('tips',1,'fountains');
connect('route-mercy',3,'fountains#step-1');
connect('route-peaks',4,'fountains#step-1');
connect('route-cistern',3,'fountains#step-2');
connect('route-jondo',3,'fountains#step-3');
connect('route-grievance',3,'fountains#step-4');
connect('route-bridge',1,'fountains#step-5');
connect('route-library',4,'fountains#step-6');
connect('route-mother',2,'fountains#step-7');
const vesselRows=upgradePages.find(row=>row[0]==='vessels')[3];
[1,1,2,3,3,6,6,7].forEach((step,i)=>vesselRows[i].push('fountains#step-'+step));
connect('tips',3,'vessels','quicksilver');
connect('tips',5,'fervour');
connect('route-brotherhood',3,'shrines#step-1');
connect('route-mercy',3,'vessels#step-1');
connect('route-peaks',4,'health#step-1','knots#step-1','fervour#step-1');
connect('route-convent',3,'shrines#step-2','health#step-2');
connect('route-cistern',2,'health#step-3','quicksilver');
connect('route-jondo',2,'vessels#step-4','shrines#step-3');
connect('route-jondo',3,'knots#step-2','quicksilver#step-2');
connect('route-grievance',1,'knots#step-3','fervour#step-3');
connect('route-bridge',4,'quicksilver#step-3');
connect('route-patio',1,'quicksilver#step-4','relics#step-4');
connect('route-canvas',4,'children');
connect('route-rooftops',1,'cleofas#step-3');
connect('route-eyes',1,'relics#step-7','blessings#step-3');
connect('route-summit',1,'last-words#step-27');
connect('route-library',4,'vessels#step-6','health#step-5');
connect('route-canvas',2,'quicksilver#step-5','vessels#step-7');
connect('route-canvas',4,'shrines#step-4');
connect('route-mother',1,'knots#step-5');
connect('route-mother',3,'shrines#step-5');
connect('route-rooftops',2,'shrines#step-6');
connect('route-prison',2,'vessels#step-8','fervour#step-6');
connect('route-prison',4,'chalice','knots#step-6');
connect('route-prison',4,'route-summit');
connect('arrival',1,'route-brotherhood');
connect('trials',1,'route-mercy');
connect('trials',2,'route-peaks','route-convent');
connect('trials',3,'route-cistern');
connect('trials',4,'route-jondo','route-grievance');
connect('trials',5,'route-bridge','route-patio');
connect('masks',1,'route-mother');
connect('masks',2,'route-library','route-canvas');
connect('masks',3,'route-rooftops','route-prison');
connect('masks',4,'route-eyes','route-summit');
connect('arrival',1,'warden');
connect('arrival',2,'relics#step-1');
connect('arrival',3,'tirso','blessings');
connect('trials',1,'tirso#step-2');
connect('trials',2,'gemino');
connect('trials',3,'tirso#step-3');
connect('trials',4,'tirso#step-4','tirso#step-5');
connect('trials',5,'tirso#step-6');
connect('masks',1,'cleofas');
connect('masks',2,'tirso#step-7');
connect('masks',3,'tirso#step-8','cleofas#step-5');
connect('masks',4,'cleofas#step-2');
connect('trials',1,'relics#step-1');
connect('trials',4,'puzzles#step-1','redento','relics#step-3','altasgracias');
connect('trials',2,'altasgracias#step-2');
connect('trials',5,'redento#step-3');
connect('masks',1,'redento#step-5');
connect('masks',2,'relics#step-5','puzzles#step-2','puzzles#step-3');
connect('masks',3,'puzzles#step-4');
connect('ending-c',4,'puzzles#step-2');
connect('ending-c',2,'relics#step-1');
trueEnding[3][0][4]='cistern-check-1';
connect('trials',5,'ending-c');
connect('masks',4,'ending-c#step-4','endings','escribar');
for(const [key,,,steps] of bosses){
 const [chapter,step]=steps[0][5].split('#step-');
 if(chapter!=='ending-c'&&chapter!=='endings')connect(chapter,step,key);
}
const achievementGroups=require('../content/games/blasphemous/achievements.json');
const achievementNames=achievementGroups.flatMap(group=>group[2].map(row=>row[1]));
if(achievementNames.length!==45||new Set(achievementNames).size!==45)throw Error('Expected 45 distinct Steam achievements');
function renderAchievements(t,related){
 const lead=t('按 Steam 本体 45 项整理，中文小标题便于查找，英文名用于对照。开局先决定是否挑战安魂曲和不死之铜。过桥前留意佩佩塔与埃达斯，进庭院后先决定瑞登托是否留步。','All 45 Steam achievements. Decide on Requiem Aeternam and Bronze Medal at the start. Plan for Perpetva and Esdras before the bridge, then decide whether to keep Redento in the Patio.');
 const nav=achievementGroups.map(([z,e,list],i)=>'<a href="#group-'+i+'">'+t(z,e)+' ('+list.length+')</a>').join(' · ');
 return '<p>'+lead+'</p><p>'+['requiem','bronze-medal','crossing-souls'].map(related).join(' · ')+'</p><nav>'+nav+'</nav>'+achievementGroups.map(([z,e,list],i)=>
  '<h2 id="group-'+i+'">'+t(z,e)+'</h2>'+list.map(([a,b,c,d,targets],j)=>
   '<h3 id="achievement-'+i+'-'+j+'">'+escape(t(a+' · '+b,b))+'</h3><div class="classic-entry"><p>'+escape(t(c,d))+'</p><p>'+targets.map(related).join(' · ')+'</p></div>'
  ).join('')).join('')+'<p><a href="https://steamcommunity.com/stats/774361/achievements/">'+t('对照 Steam 成就列表','Compare with Steam achievements')+'</a></p>';
}
const statues=arenas[3].slice(0,7).map(row=>row[4]);
const pages=[['','攻略首页','Guide home'],...groups.flatMap(g=>g[2])];
const byKey=new Map(pages.map(page=>[page[0],page]));
byKey.get('requiem')[3][3].push('builds#step-7');
byKey.get('puzzles')[3][2].push('wax');
byKey.get('redento')[3][1].push('wax#step-4');
byKey.get('secrets')[3][22].push('wax');
const markerAreas=new Map();
for(const [area,data] of Object.entries(window.MAPS_DATA)){
 for(const marker of data.markers)markerAreas.set(marker.id,area);
}
const guides={};
for(const [slug,,,steps] of pages){
 steps?.forEach(([zh,en,,,id],i)=>{
  if(slug==='builds')return;
  if(markerAreas.has(id)){
   (guides[id]??=[]).push([slug+'.html#step-'+(i+1),zh,en]);
  }else if(!order.includes(id))throw Error('Unknown map location '+id);
 });
}
const marks=['rooftops-check-1','rooftops-check-2','rooftops-check-3'];
for(const pin of marks.slice(1)){
 if(!markerAreas.has(pin))throw Error('Missing mark '+pin);
 guides[pin]=[...guides[marks[0]]];
}
for(const row of fountainSteps)guides[fountainPeers[row[4]]]=guides[row[4]];
const pairs=collections.index(window.MAPS_DATA,guides);
const candlePeers={};
for(const [i,[z,e,,,id]] of wax[3].entries()){
 const marker=window.MAPS_DATA[markerAreas.get(id)].markers.find(m=>m.id===id);
 const matches=window.MAPS_DATA.full.markers.filter(m=>m.title===marker.title&&m.description===marker.description);
 if(matches.length!==1)throw Error('Expected one world map candle for '+id);
 const peer=matches[0].id;
 candlePeers[id]=peer;
 candlePeers[peer]=id;
 (guides[peer]??=[]).push(['wax.html#step-'+(i+1),z,e]);
}
// Regional copies share text with the world map, never their icon or progress ID.
const translations=require('../content/games/blasphemous/markers-zh.json');
const markerZh={},localized=new Map();
const signature=m=>JSON.stringify([m.title,m.description]);
for(const m of window.MAPS_DATA.full.markers){
 const entry=translations[m.id];
 if(!entry)continue;
 const key=signature(m);
 if(localized.has(key)&&JSON.stringify(localized.get(key))!==JSON.stringify(entry))throw Error('Ambiguous map translation '+m.id);
 localized.set(key,entry);
}
for(const [area,data] of Object.entries(window.MAPS_DATA)){
 for(const m of data.markers){
  const label=fountainText[m.id]||localized.get(signature(m));
  if(label)markerZh[m.id]=label;
  else if(!pairs[m.id]||pairs[m.id][4])throw Error('Missing Chinese map text '+m.id);
 }
}
// Generic skill shop names repeat across seven distinct shrines.
for(const [i,region] of ['brotherhood','cistern','mother','library','rooftops','convent','albero'].entries()){
 const [,name]=areas.find(a=>a[0]===region);
 const row=upgrades.find(a=>a[0]==='shrines')[5].find(a=>a[4]===region+'-shrine-1');
 for(const id of [region+'-shop-1','full-shop-'+(i+1)]){
  markerZh[id]=[name+' · 孽刃技能商店',row[2]];
 }
}
for(const [region,data] of Object.entries(window.MAPS_DATA)){
 const seen=new Set();
 for(const m of data.markers){
  if(seen.has(m.id)||!(m.x>=0&&m.x<=data.width&&m.y>=0&&m.y<=data.height))throw Error('Invalid map pin '+m.id);
  seen.add(m.id);
  const pair=pairs[m.id];
  const [name,desc]=markerZh[m.id]||[pair?.[2],pair?.[5]];
  if(![name,desc].every(v=>v&&/[一-龥]/.test(v)))throw Error('Incomplete Chinese pin '+m.id);
 }
}
write('assets/blasphemous/areas.js','window.areas='+JSON.stringify(areas)+';\nwindow.markerGuides='+JSON.stringify(guides)+';\nwindow.markerPairs='+JSON.stringify(pairs)+';\nwindow.markerZh='+JSON.stringify(markerZh)+';\nwindow.candlePeers='+JSON.stringify(candlePeers)+';\nwindow.fountainPeers='+JSON.stringify(fountainPeers)+';\nwindow.fountainPins='+JSON.stringify(fountainPins)+';\n');
for(const en of [false,true]){
 const prefix=en?'/en':'', t=(a,b)=>en?b:a, game=t('神之亵渎','Blasphemous');
 const info=t('扮演忏悔者，穿过荒野与地下钟楼，收集三道圣痕，打开通往大教堂的大门。','Lead the Penitent One across the wasteland and through a buried bell tower. Claim three Holy Wounds to open the way to the cathedral.');
 const href=k=>prefix+route(k);
 const locate=(id,basePin=false)=>{
  const area=markerAreas.get(id);
  const query=area?area+'&amp;marker='+id+(basePin?'&amp;variant=base':''):id;
  return '<a target="_blank" rel="noopener" href="'+href('interactive-map')+'?map='+query+'">'+t('地图定位','Open map')+' ↗</a>';
 };
 for(const [key,a,b,rows] of pages){
 const title=t(a,b),url=href(key);

    const link = ([id, a, b]) => '<a href="' + prefix + route(id) + '"' + (id === 'interactive-map' ? ' target="_blank" rel="noopener noreferrer"' : '') + (id === key ? ' aria-current="page"' : '') + '>' + escape(t(a,b)) + '</a>';
    const menu = '<div class="classic-nav-home">'+link(pages[0])+'<button class="classic-collapse-all" type="button" aria-expanded="true" aria-label="'+t('收起所有二级菜单','Collapse all submenu groups')+'">'+t('全部收起','Collapse all')+'</button></div>'+groups.map(([a,b,items])=>{
      const id = 'blasphemous-menu-'+items[0][0];
      const label = escape(t(a,b));
      return '<section class="classic-nav-group"><div class="classic-nav-group-heading"><h2>'+label+'</h2><button class="classic-group-toggle" type="button" aria-expanded="true" aria-controls="'+id+'" aria-label="'+t('收起','Collapse ')+label+'">−</button></div><div class="classic-nav-group-items" id="'+id+'">'+items.map(link).join('')+'</div></section>';
    }).join('');
    const crumbs = [{label:'GAME NOTE',href:prefix+'/'},{label:t('攻略','Guides'),href:prefix+'/games.html'},{label:game,href:prefix+route('')}];
    if (key) crumbs.push({label:title,href:url});
 const base='/assets/blasphemous/';
 const head=`<!doctype html><html data-theme="classic" lang="${t('zh-CN','en')}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | ${game} | GAME NOTE</title><meta name="description" content="${title} · ${rows?t(rows[0][2],rows[0][3]):info}"><link rel="canonical" href="${origin+url}"><link rel="alternate" hreflang="zh-CN" href="${origin+route(key)}"><link rel="alternate" hreflang="en" href="${origin+'/en'+route(key)}"><script type="application/ld+json">${schema(crumbs)}</script><link rel="stylesheet" href="/assets/classic-language.css">`;
 const home=`<section class="hero"><div><h1>${game}</h1><p>${info}</p><a href="${href('route-brotherhood')}">${t('从兄弟会出发','Start at the Brotherhood')} →</a> · <a href="${href('completion')}">${t('100% 存档查漏','100% Save Checklist')}</a></div><img src="/assets/catalog/blasphemous.jpg" alt="${game}"></section>
 <p>${t('编写中','In progress')} · 2026-12-21 · ${t('新增六类强化收集攻略与圣杯试炼','Six upgrade guides and the chalice trial')} · <a href="#changes">${t('更新详情','Update details')}</a></p>
 <h2>${t('游戏资料','Game details')}</h2><p>The Game Kitchen · ${t('类银河恶魔城','Metroidvania')} · PC / PS4 / Xbox One / Switch · 2019-09-10</p>
 <a href="${prefix}/catalog/blasphemous.html">${t('游戏图鉴','Game profile')}</a> · <a href="https://store.steampowered.com/app/774361/">Steam</a> · <a href="https://www.blasphemousthegame.com/">${t('官网','Official site')}</a>
 ${groups.map(([z,e,list])=>'<h2>'+t(z,e)+'</h2><ol>'+list.map(p=>'<li>'+link(p)+'</li>').join('')+'</ol>').join('')}
 <h2 id="changes">2026-12-21</h2><p>${t('新增七处血泉定位、六处烛台路线、100% 存档查漏清单、特图狄拉支线、八套装备搭配、25 处隐藏地点与机关、51 种敌人图鉴、遗言遗体分区路线、Steam 45 项成就清单、三小时过桥、首领战禁用血瓶、「灵魂交际」与「重生」分支、七座忏悔雕像定位及奖励、维里迪安娜助战路线、技能费用、教堂捐款、商店价格与钥匙指南。强化指南涵盖空血瓶、水银、念珠绳结、生命与热情上限、孽刃祭坛及圣杯试炼。16 章区域攻略按雪山优先路线串联首领、支线与收集。第 15 章为结局 C 的双眼任务，其他路线可从第 14 章跳至终章。原有三篇概览保留在流程速查。','Added seven blood fountains, the six candle locations, a 100% save checklist, Tentudía’s quest, eight equipment builds, 25 secret locations, a 51-enemy bestiary, a Last Words route, all 45 Steam achievements, Bronze Medal, Requiem Aeternam, Crossing Souls and Rebirth routes, arena locations and rewards, Viridiana’s quest, skill costs, church rewards, shop prices and key locations. Upgrade guides cover flask, Quicksilver, knot, health, Fervour, shrine and chalice guides. The 16 chapters follow the mountain-first route. Chapter 15 covers the eyes for Ending C. Other routes can skip from chapter 14 to the finale. The original summaries remain under Quick routes.')}</p>
 <p><a href="https://blasphemous.wiki.gg/wiki/Confessor_Dungeons">Confessor Dungeons</a> · <a href="https://blasphemous.wiki.gg/wiki/Thorn">${t('荆棘与雕像','Thorn and arenas')}</a> · <a href="https://github.com/xuhangc/Blasphemous-Document/blob/main/Mechanics/Endings.md">${t('结局条件','Ending requirements')}</a> · <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=2457207670">${t('首领打法参考','Boss tactics')}</a></p>
 <p>${t('图鉴名称及祷文基础消耗取自《薄暮之伤》游戏资源。路线参考全成就攻略库 P1–P18，效果、冷却与获取条件另参考以下资料。','Names and base Fervour costs come from Wounds of Eventide game data. Routes draw on the 18-part achievement guide. Additional references for effects, cooldowns and locations follow.')} <a href="https://blasphemous.wiki.gg/wiki/Rosary_Beads">Rosary Beads</a> · <a href="https://blasphemous.wiki.gg/wiki/Prayers">Prayers</a> · <a href="https://blasphemous.wiki.gg/wiki/Mea_Culpa_Hearts">Mea Culpa Hearts</a> · <a href="https://meowdb.com/db/blasphemous/rosary-beads">NiaMeowDB</a></p>
 <p>${t('机关解谜参考','Puzzle references')} · <a href="https://blasphemous.wiki.gg/wiki/Anatomy_Books_Puzzle">Anatomy Books</a> · <a href="https://blasphemous.wiki.gg/wiki/Elevator_Puzzle">Elevator</a> · <a href="https://gameplay.tips/guides/5301-blasphemous.html">Roman Numerals</a> · <a href="https://meowdb.com/db/blasphemous/sword-hearts/molten-heart-of-boiling-blood">Candle Puzzle</a></p>
 <p>${t('收集路线参考','Collection references')} · <a href="https://www.neoseeker.com/blasphemous/Collectibles">Neoseeker · Bones</a> · <a href="https://www.neoseeker.com/blasphemous/Children_of_the_Moonlight_Locations">Neoseeker · Children</a> · <a href="https://blasphemous.wiki.gg/wiki/Collectibles">Blasphemous Wiki</a></p>
 <p><a href="https://www.playstationtrophies.org/game/blasphemous/trophy/276905-bronze-medal.html">Bronze Medal</a> · <a href="https://blasphemous.wiki.gg/wiki/How_to_get_the_Requiem_Aeternam_achievement">Requiem Aeternam</a> · <a href="https://www.trueachievements.com/a281847/crossing-souls-achievement">Crossing Souls</a> · <a href="https://blasphemous.wiki.gg/wiki/Viridiana">Viridiana</a> · <a href="https://www.playstationtrophies.org/game/blasphemous-retail/trophy/376817-dying-breath.html">Dying Breath</a> · <a href="https://www.neoseeker.com/blasphemous/Library_of_the_Negated_Worlds">Library</a> · <a href="https://www.neoseeker.com/blasphemous/Mother_of_Mothers">Mother of Mothers</a> · <a href="https://www.neoseeker.com/blasphemous/Graveyard_of_the_Peaks">Graveyard</a> · <a href="https://blasphemous.wiki.gg/wiki/True_Shrine_quest">True Shrine</a> · <a href="https://blasphemous.wiki.gg/wiki/Tirso">Tirso</a> · <a href="https://blasphemous.wiki.gg/wiki/G%C3%A9mino">Gémino</a> · <a href="https://blasphemous.wiki.gg/wiki/Lady_of_the_Perpetual_Agony_quest">Cleofás &amp; Socorro</a></p>
 <p>${t('强化资料参考','Upgrade references')} · <a href="https://blasphemous.wiki.gg/wiki/Bile_Flasks">Bile Flasks</a> · <a href="https://blasphemous.wiki.gg/wiki/Empty_Bile_Vessel">Empty Bile Vessel</a> · <a href="https://blasphemous.wiki.gg/wiki/Quicksilver">Quicksilver</a> · <a href="https://blasphemous.wiki.gg/wiki/Knot_of_Rosary_Rope">Knots</a> · <a href="https://blasphemous.wiki.gg/wiki/Lady_of_the_Six_Sorrows">Health</a> · <a href="https://blasphemous.wiki.gg/wiki/Fervour">Fervour</a> · <a href="https://blasphemous.wiki.gg/wiki/Mea_Culpa_Shrine">Mea Culpa</a></p>
 <p><a href="https://blasphemous.wiki.gg/wiki/Mea_Culpa">Mea Culpa</a> · <a href="https://blasphemous.wiki.gg/wiki/Church_of_the_Order_of_the_True_Shrine">Church</a> · <a href="https://blasphemous.wiki.gg/wiki/Candelaria">Candelaria</a> · <a href="https://blasphemous.wiki.gg/wiki/Key_of_the_Scribe">Key of the Scribe</a></p>
 <footer><a href="https://steamcommunity.com/sharedfiles/filedetails/?id=2444792335">${t('灯笼跳参考','Lantern jumps')}</a> · <a href="https://blasphemous.wiki.gg/wiki/Relics">Blasphemous Wiki · Relics</a> · <a href="https://blas.huijiwiki.com/wiki/圣物">Blasphemous Wiki · 中文</a> · © The Game Kitchen / Team17 · <a href="https://blasphemous.wiki.gg/wiki/Esdras,_of_the_Anointed_Legion_(boss)">Blasphemous Wiki</a> · <a href="https://demajen.co.uk/">Demajen</a> · <a href="https://psntracker.app/game/blasphemous/interactive-map">MapForge</a> · <a href="https://github.com/sassyvania/Blasphemous-Randomizer-Maptracker">Sassyvania &amp; ViviMayoi</a> · Leaflet</footer>`;
 const atlas='<nav>'+areas.map(([id,z,e])=>'<a href="#'+id+'">'+t(z,e)+'</a>').join(' · ')+'</nav>'+areas.map(([id,z,e])=>`<h2 id="${id}">${t(z,e)}</h2><div class="classic-entry"><a href="${base}maps/${id}.webp" target="_blank" rel="noopener"><img loading="lazy" src="${base}maps/${id}.webp" alt="${t(z,e)}"></a>${locate(id)} · ${window.MAPS_DATA[id].markers.length} ${t('个标记','markers')}</div>`).join('');
 const i=pages.findIndex(p=>p[0]===key);
 const related=target=>{
  const [slug,anchor]=target.split('#');
  const page=byKey.get(slug);
  const [zh,english]=slug==='bones'&&anchor?boneNames.get(anchor):slug==='atlas'&&anchor?areas.find(a=>a[0]===anchor).slice(1):anchor?page[3][Number(anchor.slice(5))-1]:page.slice(1);
  return '<a href="'+href(slug)+(anchor?'#'+anchor:'')+'">'+t(zh,english)+'</a>';
 };
 function entry([z,e,c,d,id,...targets],n){
  const links=targets.map(related);
  if((key==='route-convent'&&n===0)||(key==='route-grievance'&&n===3)){
   links.push('<a href="'+href('hearts')+'#HE03">'+t('硝石血心','Heart of Saltpeter Blood')+'</a>');
  }
  if(key==='builds'){
   return '<h2 id="step-'+(n+1)+'">'+t(z,e)+'</h2><div class="classic-entry"><p>'+t(c,d)+'</p>'+equipment.renderBuild(id,t,href,escape)+'<p>'+links.join(' · ')+'</p></div>';
  }
  if(key==='bestiary'){
   links.push(locate(id).replace(t('地图定位','Open map'),t('区域地图','Area map')));
   return '<h2 id="step-'+(n+1)+'">'+t(z,e)+'</h2><p>'+links.join(' · ')+'</p>'+enemyEntries(n,t);
  }
  if((key==='relics'&&n===4)||(key==='masks'&&n===1))links.push(related('children'));
  if((key==='isidora'&&n===0)||(key==='ending-c'&&n===2))links.push(related('bones'));
  if(key==='relics'&&n===4)links.push('<a target="_blank" rel="noopener" href="'+href('interactive-map')+'?map=full&amp;layer=cat-cherub">'+t('月光之子相关标记','Children of Moonlight markers')+' ↗</a>');
  if(key==='cleofas'&&n===2){
   marks.forEach((pin,i)=>links.push(locate(pin).replace(t('地图定位','Open map'),t('庇护印记 ','Mark of Refuge ')+(i+1))));
  }else if(key==='endings'&&n===2){
   for(const pin of statues){
    const area=markerAreas.get(pin);
    const [,zh,english]=areas.find(a=>a[0]===area);
    links.push(locate(pin).replace(t('地图定位','Open map'),t(zh,english)));
   }
  }else if(key==='last-words'){
   const stamp=lastWords[n][6];
   const [min,sec]=stamp.split(':').map(Number);
   const video=id==='rooftops'?'IG8VpGaEbTY':'gvRhWRDzlQk';
   links.push(locate(id).replace(t('地图定位','Open map'),t('区域地图','Area map')));
   links.push('<a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v='+video+'&amp;t='+(min*60+sec)+'s">'+t('区域视频','Area video')+' '+stamp+' ↗</a>');
  }else links.push(locate(id,key==='wax'&&!!pairs[id]));
  if((key==='isidora'&&n===0)||(key==='ending-c'&&n===2)){
   links.push('<a target="_blank" rel="noopener" href="'+href('interactive-map')+'?map=full&amp;layer=cat-bone">'+t('遗骨分布','Bone locations')+' ↗</a>');
  }
  return `<h2 id="step-${n+1}">${t(z,e)}</h2><div class="classic-entry"><p>${t(c,d)}</p>${key==='shops'?economy.summary(key,t,href,n):''}${equipment.links(key,n,t,href)}<p>${links.join(' · ')}</p></div>`;
 }
 const intro=key==='fountains'?'<p>'+t('捡到空瓶后，到任意血泉支付赎罪之泪。第一次 500，第二次 750，费用按灌装顺序递增。回祈祷台休息只能补充已有血瓶。圣油提升热情上限，水银用来强化单瓶回复量。','Take empty vessels to any blood fountain. The first fill costs 500 Tears and the second 750. Resting at a shrine replenishes existing flasks. Oil raises maximum Fervour and Quicksilver improves healing per flask.')+'</p><p><a target="_blank" rel="noopener" href="'+href('interactive-map')+'?map=full&amp;layer=cat-font">'+t('只看七处血泉','Show all seven fountains')+' ↗</a> · '+related('vessels')+' · '+related('quicksilver')+'</p>':key==='wax'?'<p>'+t('先拿慈悲梦境的小型红蜡和修道院的小型蓝蜡。之后同色的两处烛台可以交换顺序，每次升级会替换旧珠。红蜡提高生命上限，蓝蜡提高热情上限，小、中、大分别增加 10、20、30 点。','Start with small red wax in Mercy Dreams and small blue wax in the Convent. Visit the two remaining candles of each colour in either order. Each upgrade replaces the old bead. Red increases maximum health and blue increases maximum Fervour by 10, 20 or 30 points.')+'</p>':key==='builds'?'<p>'+t('念珠按推荐优先级排列，槽位不足就从前往后装。祷文数值为基础值，剑心在祈祷台更换。已装备纯绝孽刃之心时，本周目无法再换剑心，沿用下面的念珠和祷文即可。','Equip beads in the order shown until slots run out. Prayer costs and cooldowns are base values. Change hearts at a Prie Dieu. If you have locked in the Apodictic Heart for this run, use only the suggested beads and prayer.')+'</p><p>'+related('knots')+' · '+related('hearts')+'</p>':key==='secrets'?'<p>'+t('先用普通攻击试墙。遇到裂地，在孽刃一级时花 500 赎罪之泪学「罪恶降临」，跳到裂缝上方按住下和攻击。拿到慈主的不朽手后，听到铃声就检查附近墙面。地图标记指向奖励或入口，方向以正文为准。','Strike walls with a normal attack. For brittle floors, spend 500 Tears on Weight of Sin at sword level one. Jump over the cracks and hold down and attack. If the Incorrupt Hand rings, check nearby walls. Map pins mark rewards or entrances. Follow the directions below for the breakable surface.')+'</p><p>'+related('skills')+' · '+related('relics#step-7')+'</p>':key==='bestiary'?'<p>'+t('每种至少击败一次。编号取自游戏成就 AC39，名称按外形和招式简写。每种只列一个推荐区域，房间代码供查阅游戏数据时对照，地图链接打开整个区域。','Defeat each type once. IDs come from achievement AC39 in the game data. Names describe appearance or attacks. Each entry lists one suggested region. Room codes are internal references and map links open the region.')+'</p><p>'+t('优先补查亵渎之池的病弱随从、图书馆两种头颅，以及雪壁和岩壁的两种伏兵。','Check the Bellman’s followers, both thrown heads in the Library and both wall ambushers first.')+'</p><p>'+related('achievements')+' · '+related('tips')+'</p>':key==='last-words'?'<p>'+t('先给蒂尔索送一份药材，带亚麻布到阿尔贝罗喷泉接受赐福。手动装备幻罪布巾，靠近冒白雾的遗体并互动。拾取遗骨另算。','Give Tirso an herb and take the linen cloth to the Albero fountain. Equip the Shroud of Dreamt Sins and interact with bodies emitting white wisps. Bones count separately.')+'</p><p>'+related('blessings')+' · '+related('achievements')+'</p><p>'+t('Steam 要求听取本体 26 具遗体的遗言。下方按区域列出 26 处，另附屋顶补查点。地图打开所在区域，视频按该区的演示顺序播放。数字房左右两具要分别互动。','Steam requires 26 original corpses. The route includes 26 stops plus an extra rooftop check. Maps open the region. Video timestamps follow the demonstration order within each area. Speak to both bodies in the numeral room.')+'</p>':key==='relics'?'<p>'+t('最多同时装备三件圣物。按当前障碍查找对应能力，离开区域后可以随时换下。','Equip up to three relics at once. Choose a traversal ability for the obstacle ahead and swap it out after leaving the area.')+'</p>':'';
 const contents=key==='secrets'?secretIndex(t):key==='last-words'?'<nav>'+wordRows.map(([z,e,,,id],i)=>i&&wordRows[i-1][4]===id?'':'<a href="#step-'+(i+1)+'">'+t(z,e).split(' · ')[0]+'</a>').filter(Boolean).join(' · ')+'</nav>':upgrades.some(p=>p[0]===key)||key.startsWith('route-')||['fountains','wax','tentudia','builds','bestiary','bronze-medal','requiem','crossing-souls','arenas','viridiana','keys','relics','tips','puzzles','tirso','gemino','cleofas'].includes(key)?'<nav>'+rows.map(([z,e],n)=>'<a href="#step-'+(n+1)+'">'+t(z,e)+'</a>').join(' · ')+'</nav>':'';
 const chapterIndex=detailed.findIndex(p=>p[0]===key);
 const chapterNav=chapterIndex<0?'':'<p>'+t('第 '+(chapterIndex+1)+' 章，共 16 章','Chapter '+(chapterIndex+1)+' of 16')+' · '+related(quick[chapterIndex<1?0:chapterIndex<9?1:2][0])+'</p>';
 const body=!key?home:'<h1>'+title+'</h1>'+chapterNav+intro+upgradeIntro(key,t,related)+economy.summary(key,t,href)+contents+(key==='completion'?require('./lib/blasphemous-review.cjs').render(t,related,pairs):key==='achievements'?renderAchievements(t,related):rows?rows.map(entry).join(''):equipment.render(key,t,href,areas,escape)||collections.render(key,t,href,areas,escape)||atlas)+require('./lib/blasphemous-field.cjs').render(key,t,related,href)+'<nav class="classic-pager">'+[pages[i-1],pages[i+1]].filter(Boolean).map(link).join('')+'</nav>';
 const lang=language(route(key),en);
 const html=key==='interactive-map'?head+`
 <link rel="stylesheet" href="${base}leaflet/leaflet.css"><link rel="stylesheet" href="${base}map.css"></head><body>
 <noscript><style>aside{display:block!important;position:static!important;width:100%!important}main,aside select,aside input,aside button,aside h2,aside label{display:none!important}</style></noscript><aside><h1>${game}</h1><a href="${prefix}/">GAME NOTE</a> · ${link(pages[0])} · ${link(byKey.get('atlas'))}${lang}
 <select id="region" aria-label="${t('区域','Area')}"></select><input type="search" placeholder="${t('搜索区域或标记（支持中英文）','Search maps and markers')}"><div id="hits"></div>
 <h2>${t('图层','Layers')}</h2><button id="all">${t('全部显示','Show all')}</button><button id="none">${t('全部隐藏','Hide all')}</button><div id="layers"></div><p id="progress"></p><label><input type="checkbox" id="hide">${t('隐藏已收集','Hide collected')}</label></aside>
 <main><div id="map"></div><div class="tools"><button id="toggle">${t('搜索与筛选','Search & filters')}</button><button id="fit">${t('适应窗口','Fit')}</button><button id="expand">${t('全屏','Fullscreen')}</button></div></main>
 ${['leaflet/leaflet','maps-data','areas','map'].map(s=>'<script src="'+base+s+'.js"></script>').join('')}</body></html>`:head+`
 <link rel="stylesheet" href="/assets/classic.css"><link rel="stylesheet" href="/assets/classic-menu.css"><style>.collect-list{padding:0;list-style:none}.collect-list li{padding:10px 0;border-bottom:1px solid #b5b2a8}.collect-list label{cursor:pointer}.collect-list input{width:18px;height:18px;vertical-align:middle;accent-color:#79342b}.collect-list li:target{background:#fff0c8}.collect-list p{margin:4px 0 0 25px}.classic-sidebar{min-width:0}.hero{display:flex;flex-wrap:wrap;align-items:center;gap:22px;padding:24px;background:#f3ecdc;border:1px solid #baa78a}.hero div{flex:1 1 260px}.hero img{width:min(360px,100%)}.hero a{display:inline-block;background:#79342b;color:white;padding:10px 18px}.classic-main img{max-width:100%;height:auto;display:block}.classic-main{overflow-wrap:anywhere}</style><script defer src="/assets/classic.js"></script></head><body class="classic"><div class="classic-shell"><aside class="classic-sidebar" data-pagefind-ignore><a class="classic-brand" href="${prefix}/">GAME NOTE CLASSIC</a><details open><summary>${t('攻略目录','Guide contents')}</summary><nav class="classic-nav">${menu}</nav></details></aside><main id="main" class="classic-main" data-pagefind-body>${breadcrumb(crumbs,'classic')+lang+body}</main></div><script>document.querySelectorAll('a[hreflang]').forEach(a=>a.onclick=()=>{a.hash=location.hash})</script></body></html>`;
    const directory = url.slice(1,-5);
    fs.mkdirSync(directory,{recursive:true});
    write(path.join(directory,'index.html'),html);
    write(url.slice(1),html);
    urls.push(origin+url);
  }
  for (const file of [prefix.slice(1)+(en?'/':'')+'index.html',prefix.slice(1)+(en?'/':'')+'games/index.html']) {
    const html = fs.readFileSync(file,'utf8');
    const href = prefix+route('');
    const card = '<article class="game-card"><a class="game-cover-link" href="'+href+'"><img src="/assets/catalog/blasphemous.jpg" alt="'+game+'" loading="lazy"></a><div class="game-copy"><div class="card-topline"><span class="status status--ongoing">'+t('编写中','In progress')+'</span></div><h3><a href="'+href+'">'+game+'</a></h3><p>'+info+'</p><a class="text-link" href="'+href+'">'+t('打开攻略档案','Open guide')+' →</a></div></article>';
    if(!html.includes(href)) write(file,html.replace('<article class="game-card">',card+'<article class="game-card">'));
  }
}
const sitemap=fs.readFileSync('sitemap.xml','utf8');

write('sitemap.xml', sitemap.replace('</urlset>',urls.filter(url=>!sitemap.includes('<loc>'+url+'</loc>')).map(url=>'<url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>'));
