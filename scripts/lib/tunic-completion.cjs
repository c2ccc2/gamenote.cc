const {groups,regions,related}=require('./tunic-bosses.cjs');
const potionRows=[
 ['完整药水 · 商店1','Potion · Shop 1','花费300金币购买，库存随流程开放。','Purchase for 300 gems when stocked.'],
 ['完整药水 · 商店2','Potion · Shop 2','第一瓶购入后，后续库存售价1000金币。','A later replacement costs 1000 gems.'],
 ['完整药水 · 东部森林1','Potion · East Forest 1','东钟塔地下出口后进入第一守卫所，清敌后爬梯至高台宝箱。','From the belltower basement exit enter Guardhouse 1 and climb to the upper chest after clearing enemies.'],
 ['完整药水 · 东部森林2','Potion · East Forest 2','打倒守卫队长，在战斗房后方房间开箱。','Open the chest in the room beyond Guard Captain.'],
 ['完整药水 · 隐秘地底','Potion · Rooted Ziggurat','深层紫色池上方发光步道附近，两台自动炮守卫的宝箱。','Chest guarded by two turrets near the glowing walkways above corruption.'],
 ['碎片1 · 主世界石阶','Shard 1 · Overworld stairs','取得剑后回起始大台阶，清掉左侧雕像旁的灌木开箱。','Return to the opening staircase with the sword and cut bushes by the left statue.'],
 ['碎片2 · 封印神殿附近','Shard 2 · Sealed Temple','利用魔法球越过第一处断口，再用月桂冠到达宝箱平台。','Grapple across the first gap and use Laurels for the second.'],
 ['碎片3 · 东部森林','Shard 3 · East Forest','拿剑后进入第二守卫所，室内宝箱。','Use the sword to access Guardhouse 2 and open its chest.'],
 ['碎片4 · 井下','Shard 4 · Under the Well','雕像房西南邻室爬梯，调查暗墙，沿通道抵达雕像上层右侧宝箱。','Climb in the room southwest of the shrine and open the false wall; take the right chest above the shrine.'],
 ['碎片5 · 黑暗墓穴','Shard 5 · Dark Tomb','从上层下梯后进入尖刺房，搜索上侧角落。','Descend from the upper floor and search the upper corner of the spike chamber.'],
 ['碎片6 · 东部金库','Shard 6 · Eastern Vault','最东侧楼梯顶端用爆炸炸弹炸开裂墙。','Bomb the wall at the top of the easternmost stairs.'],
 ['碎片7 · 环礁','Shard 7 · Ruined Atoll','东北高地绕边拾取钥匙，回南侧砖屋开门，爬梯到残破屋顶。','Find the key around the northeastern ledge, unlock the southern brick house and climb to its roof.'],
 ['碎片8 · 青蛙领域','Shard 8 · Frog’s Domain','拿魔法球后从雕像进入绿色门檐下的通路，右转清敌，从房间角落孤立钩点抓至隐室。','After obtaining the orb, enter under the green awning by the shrine, turn right and grapple to the isolated corner hook.'],
 ['碎片9 · 采石场下层','Shard 9 · Lower Quarry','练习射击区域清敌，打碎靶旁木箱，沿崖边走进雾中调查隐藏宝箱。','Clear the firing range, break boxes next to the targets, and follow the cliff into the mist to interact with the chest.'],
 ['碎片10 · 采石场瀑布','Shard 10 · Quarry waterfall','在上一个碎片位置上方，沿瀑布附近崖缘绕至隐藏宝箱。','Above the previous shard, follow the cliff edge near the waterfall.'],
 ['碎片11 · 旧墓地','Shard 11 · Old Burying Ground','东侧桥与石柱附近，绕石柱寻找上坡暗路至崖上宝箱。','Near the eastern bridge and columns, circle a column to find the hidden slope uphill.'],
 ['碎片12 · 大教堂','Shard 12 · Cathedral','上层有发光乌鸦和鸟笼的长廊，检查东角笼间宝箱。','Search the eastern corner between cages in the upper glowing-raven hall.']
];
potionRows.unshift(['容量与使用','Capacity and use','一周目有5瓶完整药水、12个碎片，每3个碎片增加一瓶，最多9瓶。狐狸雕像休息会补满药水；献祭灰烬可提高单瓶回复量。','One playthrough offers five whole potions and twelve shards; every three shards add one bottle, for nine total. Rest at a fox shrine to refill and offer ash to improve recovery.']);
const requirements=[
 ['A Stick!','取得起始洞穴的木棍。','Collect the stick in the starting cave.'],
 ['A Sword!','在东部森林英雄之墓取得剑。','Take the sword from the East Forest grave.'],
 ['What just happened?','死亡后复活。','Respawn after a defeat.'],
 ['Ding','敲响东钟。','Ring the eastern bell.'],
 ['Dong','敲响西钟。','Ring the western bell.'],
 ['You hear a strange hum','使用祈祷激活机关。','Activate a mechanism with prayer.'],
 ['Your gift is accepted','在狐狸雕像献祭一次。','Offer an upgrade at a fox shrine.'],
 ['Deep In The Forest','取得红钥匙。','Collect the red key.'],
 ['High Above The Clouds','取得绿钥匙。','Collect the green key.'],
 ['At The Root of The World','取得蓝钥匙。','Collect the blue key.'],
 ['What now?','把三枚钥匙归还封印神殿。','Return all three keys to the Sealed Temple.'],
 ['You feel a tingling...','通过大教堂竞技场领取月桂冠。','Win the Cathedral arena and earn the Laurels.'],
 ['Your body is restored.','恢复六座英雄之墓的全部属性。','Restore all six stats at the Hero’s Graves.'],
 ['Game Over','击败最终首领继承者，完成战斗结局。','Defeat the Heir for the combat ending.'],
 ['Thank you for playing!','收齐说明书全部28组纸页。','Complete the manual’s 28 sheets.'],
 ["I’m free!",'释放一只妖精。','Release your first fairy.']
];
const treasureNames=['Mr Mayor','A Secret Legend','Sacred Geometry','Vintage','Just Some Pals','Regal Weasel','Spring Falls','Power Up','Back to Work','Phonomath','Dusty','Forever Friend'];
treasureNames.forEach((name,i)=>requirements.push([name,'获得秘密宝藏 #'+(i+1)+'，具体路线见秘密宝藏攻略。','Collect treasure #'+(i+1)+'; see the secret treasure guide.']));
requirements.push(
 ['Lawnmower','用剑累计砍掉1000株草。','Cut 1,000 blades of grass.'],
 ['Too Cute to Smash','同时持有10个存钱罐，不要提前打碎。','Hold ten moneybanks at once.'],
 ['Nothing happened...','在井边投出第一枚金色硬币。','Offer your first gold coin at a well.'],
 ['Well done!','任意井累计投币15枚。','Offer fifteen coins across any wells.'],
 ['It uses stamina','成功施展特殊剑技：翻滚后接攻击练习。','Execute the special sword technique by practicing a roll followed by an attack.'],
 ['Bring it to the Wrong Fight','提前取得枪，在获得剑之前完成；建议单独存档挑战。','Obtain the gun before the sword; use a separate save for this challenge.'],
 ['Whoops','使用冰炸弹时让自己也处于冻结范围。','Freeze yourself within the blast of an ice bomb.'],
 ['Your pocket feels heavier...','参照说明书第17页边缘的方向提示，在游戏中输入神圣十字。','Follow the directional clue in the margin on page 17 and enter it as a Holy Cross code.']
);
const achievementNames = ['一根木棍！','一把剑！','刚才发生了什么？','叮','咚','听到奇怪的嗡鸣','你的献礼已被接受','森林深处','云层之上','世界之根','接下来呢？','感觉一阵刺麻……','身体已经恢复','游戏结束','感谢游玩！','我自由了！','市长','秘密传说','神圣几何','复古','一些伙伴','皇家黄鼠狼','泉瀑','能量提升','返回工作','音数谜题','尘封','永远的朋友','割草机','太可爱舍不得砸','什么也没发生……','干得好！','这会消耗体力','带错武器的战斗','哎呀','口袋变重了……'];
const achievements=requirements.map(([name,zh,en],i)=>[achievementNames[i],name,zh,en]);
groups.find(group=>group[0]==='装备与道具')[2].push(['potions','药水与碎片全收集','Potions and shards',potionRows]);
groups.find(group=>group[0]==='收集与解谜')[2].push(['achievements','成就与奖杯','Achievements and trophies',achievements]);
related.potions=['upgrades','area-index','gold-coins'];related.achievements=['treasures','fairies','manual-pages','gold-coins','ending'];
module.exports={groups,regions,related};
