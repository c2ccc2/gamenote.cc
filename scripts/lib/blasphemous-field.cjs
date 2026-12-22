const chapters=require('../../content/games/blasphemous/chapters.json');
const secrets=require('../../content/games/blasphemous/secrets.json');
const stages=[
['尸堆向右到圣途，取遗村歌。救济所先上阁楼拿头骨，再下楼破墙。荒野断桥先下行，起点高笼留到树根长出。','Go east to the Holy Line for Verdiales. Loot the hospice attic before breaking through downstairs. Descend at the broken bridge. Save the starting cage for roots.',[1,3,4],'tentudia'],
['双梯上层找红烛，陷阱走廊尽头拿空瓶。商店买钥匙，开传送门后回村交百里香。暂不进首领房。','Check the twin ladders for red wax and the trap corridor for a vessel. Buy the key, open the portal and return with Thyme. Leave the boss alive.',[5,6,7],'tirso#step-2'],
['树下领顶针，左洞拿香蒜。绕回升降井取绳结，东侧顺风取瓶。木栈道旁灌两瓶共需 1,250。','Take the thimble and collect Garlic in the left cave. Check the lift for a knot and ride the east wind for a vessel. Reserve 1,250 for two fills by the walkway.',[8,9],'fountains#step-1'],
['前庭开近路后再打圣母。后室拿圣痕，装油下山，先交树人再回救济所交第二份药。','Open the shortcut before fighting Our Lady. Claim the Wound, fill the thimble, deliver the oil and hand in herb two at the hospice.',[18],'gemino'],
['传回慈悲梦境击败神父，穿过圣所到水池。先查升降井画像，走上层西口。泥水宝箱等拿到破土圣指。','Warp to Mercy Dreams, defeat Ten Piedad and cross the sanctuary. Check the lift painting and exit west above the water. Return with the Nail for submerged loot.',[19,10],'puzzles'],
['雷击树后下洪多，绕到对岸开平台。回梯顶取干丁香，下到右侧拿迷迭香，交够三份药再敲钟。','Descend past the lightning tree. Loop across to start the platforms. Collect Clove above the ladder and Rosemary below on the right. Deliver three herbs before ringing the bell.',[],'redento'],
['先拿肺再进毒雾，拿下层绳结。打完三姐妹回祭坛核对祭品，换卵后折返雷击树，再回村赐福。','Take the Lung before entering the gas for the knot. After Tres Angustias check the offerings, hatch the egg at the lightning tree and bless it in Albero.',[],'altasgracias'],
['想保留结局 C，踏上大桥前先去妹妹墓。和平过桥后回兄弟会礼拜堂拿钥匙，顺路带血台和树根能力扫起点。','For ending C visit the sister’s grave before crossing. After a peaceful crossing take the chapel key and revisit the starting hall with blood platforms and roots.',[],'ending-c'],
['从上层落下拿橄榄种子。想拿灵魂交际就让瑞登托留在庭院。想先拿破土圣指则完成对话，去教堂雕像。','Drop from above for Olive Seeds. Leave Redento here for Crossing Souls, or speak now to get the Nail sooner at the church statue.',[20],'crossing-souls'],
['先查书架和竖井底，再进三书房。解谜后才考虑锁定剑心。扭木门后接双眼任务，普通线可直接往画廊。','Check the shelves and shaft bottom before the book puzzle. Solve it before locking your heart. Accept the eye quest behind the twisted key door or continue to the gallery.',[11,12,13,21],'puzzles#step-2'],
['取烟熏蒜回村，打弃婴前累计交四份。公牛画核对 20 名奖励，战后搜井底，再沿升降机折返。','Take Sooty Garlic home. Deliver four herbs before Expósito. Check the 20-child reward by the bull painting, then search the shaft after the fight and ride back.',[22,23,24],'children'],
['确认交药五份。若已集齐三趾，雕像后拿圣指再进一次。回圣途和水池清泥水房，再去香炉后打大主教。','Confirm five herbs. With all three toes, enter twice behind the statue. Clear the Holy Line and Cistern with the Nail before fighting Melquíades past the censer.',[25,2],'cleofas'],
['电梯装两张面具，逐层清圣膏军。回教堂交三印，确认绳索分支后再去屋顶悬崖，最后向西入狱。','Fit two masks, defeat the guards and return all three marks at the church. Decide the cord outcome before the rooftop ledge. Head west to prison.',[],'cleofas#step-4'],
['交满六份药。升降机连通后按银门、西南金门、东北金门回收。击败奎尔塞乘缆车拿面具，再回村领绳结。','Deliver all six herbs. Use the lift to revisit silver, southwest gold and northeast gold cells. After Quirce take the cable car for the mask and return to Tirso.',[14,15,16,17],'tirso#step-8'],
['普通线跳到终章。真结局先回藏骨堂，再去船骸。交双眼后装心前清三书房，核对遗骨 44、月光之子 38 并领奖。','Skip this leg on a regular run. Otherwise clear the Ossuary and wrecks. Before equipping the heart finish the books, check 44 bones and 38 children and claim rewards.',[],'ending-c'],
['想先看 B，留一座雕像挑战未完成。通关读档后再清最后一座看 A。走 C 线时，领取最后圣痕前先核对结局顺序。','For B leave one arena unfinished. Reload after the credits and clear it for A. On the C route check the ending order before collecting the final Wound.',[],'endings']
];
const fights={
warden:['起跳时往落点内侧滑，转身只砍两刀。看见烛台举起就退，等砸地结束再贴身。','Slide under the leap and turn for two cuts. Back out as the censer rises and close after impact.'],
'charred-visage':['手掌放小弹时留在地面小步穿缝。大橙球贴身再挥剑。双手交叉射击时放弃这轮跳斩，下一轮从额头侧面起跳。','Walk between small shots and bat large orange orbs back at close range. Skip a jump during crossfire and approach the forehead from the side on the next opening.'],
'ten-piedad':['抬脚就往空地退，等最后一根地刺冒出再进。若背后有种子，先清种子再引踩地，别在墙角硬挡。','Back into open space as the foot lifts. Wait for the last thorn before closing. Cut seeds behind you before baiting a stomp near the wall.'],
'tres-angustias':['先选下一块能落脚的平台再出剑。长矛封住上方就横跳换边，合体光柱落定后从安全侧上斩一次，立即继续爬。','Pick your next landing before attacking. Change sides if a lance blocks your ascent. Once the beams settle, slash up once from safety and resume climbing.'],
esdras:['旋转冲锋逼近再跳，落地别立刻反追。等尾端雷击落完再靠近。妹妹俯冲与冲锋重叠时先让出斜线。','Jump late over the spin and wait for trailing lightning before chasing. When both siblings attack, clear the diagonal dive path first.'],
exposito:['脚下出现抓取圈就横移离开，别原地跳。等蛇脸贴近再短打，头和身体弱点重叠才花热情。','Run sideways out of the grab circle. Strike when the face comes close and save Fervour until both weak points overlap.'],
melquiades:['权杖举起时停手找光柱间隙。在间隙打最近的托手，倒地才转火头部。起身时回场中，避免下一轮被堵在角落。','Find a gap as the staff rises. Strike the nearest supporting hand from there. Focus the head on collapse and reset to centre as he rises.'],
quirce:['剑离手时先跳过第一程，落地面向回程留出再跳的距离。等火柱消退再滑近，落地硬直只选补血或追击其中一项。','Jump the outbound blade and leave room for another jump on its return. Close after the flames fade. Use his landing for either healing or attacks.'],
isidora:['镰刀连冲时每挡一次都重新面向她。火球逼近就绕向空侧，等最后一冲结束再折回，别在火球堆里反击。','Face her again after each block. Lead the orbs away and double back after the last dash. Avoid a riposte inside the cluster.'],
sierpes:['先在平台中段引雷，预警出现后移到另一侧。张嘴时短跳打舌头，合口即落地，留出下次横移空间。','Bait lightning near mid-platform and step aside at the warning. Short-hop to strike the tongue and land when the jaws shut, leaving room to dodge.'],
crisanta:['横冲先挡，斜冲先避开落点再跳过地波。连续冲刺时每次换边都转身，等她停步再还一刀，不要追到屏幕边。','Block horizontal rushes. Clear the diagonal landing and jump the wave. Turn after each pass and punish the pause with one cut instead of chasing to the edge.'],
escribar:['第一阶段先避开弹道再靠近。第二阶段把打剑和爬台分开，眼睛还没破就留在低处。面具打开才登台，来不及就等下一轮。','Clear projectiles before closing in phase one. Stay low while hitting the sword eye in phase two. Climb only once the mask opens and skip a late ascent.']
};
const rescue={
tirso:['背包还有药就立即回村交。若村外已出现病人坟墓，补交可继续领报酬，但本档这一轮无法补回全员存活。','Hand in carried herbs now. Graves mean the all-survivors achievement must wait for another run. Keep delivering herbs for rewards.'],
gemino:['木化后检查树下掉落。错过送油路线，等救出 20 名月光之子换金丝布，从墓室上方深坑下落补搜。','Check beneath the petrified tree. If the oil route closed, earn the Linen from 20 children and drop into the tomb from above.'],
redento:['雕像不动先查三枚脚趾是否同时戴上。缺大趾回庭院，缺槽先交绳结。朝圣者已离开庭院就无法再安排灵魂交际。','Equip all three toes. Check the Patio for the big toe and turn in a knot if short on slots. Crossing Souls closes once he leaves the Patio.'],
cleofas:['要救人就先查背包有无绳索，缺少时回阿尔贝罗教堂窗口。若已经坠落，先检查遗体，再看瑞登托是否仍在庭院。','For Rebirth check for the cord before speaking. Visit the Albero church window if missing. After a fall check the body and look for Redento in the Patio.'],
viridiana:['漏了一次助战，可在弃婴或大主教门前补邀。可邀战斗都结束仍不足三次，就去终章找她拿祷文，最后一息需另开一轮。','Make up a missed assist at Expósito or Melquíades. If fewer than three remain completed after all eligible fights, collect the prayer in the finale and retry Last Breath next run.'],
altasgracias:['树枝没有长出就检查卵的状态。仍是未孵化的卵，放到雷击树后离开再回来。孵化后带去村中喷泉，换到圣物还要装备。','If roots stay dormant, check the egg. Place it in the burnt tree, leave and return. Bless the hatched egg in the village fountain and equip the relic.'],
tentudia:['只交了一两件就回看荒野、枯树区和群峰墓地。三件都交教堂窗口，藏骨堂的 44 件遗骨另算。','Check the Wasteland, Withered Olive Trees and Graveyard. All three remains go to the church window, separate from the 44 Ossuary bones.']
};
function render(key,t,related,href){
 const h=(z,e,id)=>'<h2 id="'+id+'">'+t(z,e)+'</h2>';
 const p=(z,e)=>'<p>'+t(z,e)+'</p>';
 const index=chapters.findIndex(a=>a[0]===key);
 const route='<a href="'+href('completion')+'#first-run">'+t('一周目收集路线','First-run collection route')+'</a>';
 function stage(i){
  const [z,e,ids,target]=stages[i];
  return p(z,e)+'<p>'+[target,...ids.map(n=>'secrets#step-'+n)].map(related).join(' · ')+'</p>';
 }
 if(index>=0){
  const rooms=stages[index][2].map(n=>{
   const [,,zh,en]=secrets[n-1];
   return '<li>'+related('secrets#step-'+n)+p(zh,en)+'</li>';
  });
  return h('沿途收集与折返','Pickups and return trips','pickups')+
   p(...stages[index].slice(0,2))+(rooms.length?'<ol>'+rooms.join('')+'</ol>':'')+
   '<p>'+related(stages[index][3])+' · '+route+'</p>';
 }
 if(fights[key])return h('看招与出手时机','Attack cues and openings','openings')+p(...fights[key])+'<p>'+related('builds')+' · '+related('requiem')+'</p>';
 if(rescue[key])return h('卡住或错过后怎么办','If progress stalls','recovery')+p(...rescue[key])+route;
 if(key==='completion')return h('一周目收集路线','First-run collection route','first-run')+p('以保留结局选择和收集奖励为先。兄长决斗与和平过桥、重生与灵魂交际分别互斥。想救人就让瑞登托正常前进，把灵魂交际留给另一轮。','This route favours rewards and ending options. Fighting Esdras excludes a peaceful crossing. Rebirth excludes Crossing Souls. For the rescue route let Redento proceed and save Crossing Souls for another run.')+'<ol>'+chapters.map(([k],i)=>'<li>'+related(k)+stage(i)+'</li>').join('')+'</ol>';
 if(key==='achievements')return route;
 if(key==='secrets')return h('按回访顺序查漏','Revisit by milestone','returns')+[[0,1,2,3,4],[8,9,10],[11,13]].map((group,i)=>'<h3>'+t(['过桥前','庭院至画布','取得圣指或牢房钥匙后'][i],['Before the bridge','Patio through Canvases','After the Nail or prison keys'][i])+'</h3><p>'+group.flatMap(n=>stages[n][2]).map(n=>'<a href="#step-'+n+'">'+t(...secrets[n-1].slice(0,2))+'</a>').join(' · ')+'</p>').join('')+route;
 if(['prayers','hearts','beads','builds'].includes(key)){
  const rows=require('../../content/games/blasphemous/items.json').filter(a=>a.id.startsWith('PR'));
  return h('装备叠加与取舍','Combining equipment','combos')+
   p('酬善礼石与明灯女神之光都在血瓶全空时生效，分别提供剑伤 +15% 和减伤 20%。喝掉最后一瓶前先确认是否要保留治疗。','With empty flasks, Token of Appreciation boosts sword damage by 15% and Light of the Lady of the Lamp gives 20% damage reduction. Decide whether you need the last heal before activating both.')+
   p('金丝珠把喝药动作从 2 秒缩至 1 秒，鹈鹕塑像只保护喝药动作。热血之熔心每瓶少回 20 点，未强化时只剩 20 点，强化一次回 50 点。','Bead of Gold Thread cuts drinking from 2 seconds to 1. Pelican Effigy protects only the drinking animation. Molten Heart subtracts 20 HP per flask, leaving 20 at base or 50 after one upgrade.')+
   p('凝结墨滴对不同祷文的加成有差异，不能把标称加成直接乘进每段伤害。烟火香心额外消耗 20 热情，非零冷却增加 5 秒。下表按无其他修正计算。','Ink bonuses vary by prayer. Avoid applying a single multiplier to every hit. Smoking Heart adds 20 Fervour and 5 seconds to nonzero cooldowns. Values below assume no other modifiers.')+
   (key==='prayers'?'<div style="overflow:auto"><table><thead><tr>'+t(['祷文','热情变化','冷却变化（秒）'],['Prayer','Fervour','Cooldown (s)']).map(v=>'<th>'+v+'</th>').join('')+'</tr></thead><tbody>'+rows.map(a=>'<tr><th scope="row">'+t(a.zh,a.en)+'</th><td>'+a.cost+' → '+(+a.cost+20)+'</td><td>'+a.cooldown+' → '+(a.cooldown?+a.cooldown+5:0)+'</td></tr>').join('')+'</tbody></table></div>':'<a href="'+href('prayers')+'#combos">'+t('查看烟火香心消耗对照表','Smoking Heart cost table')+'</a>');
 }
 return '';
}
module.exports={render};
