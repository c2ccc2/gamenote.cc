const {markers,regions}=require('../../assets/ori-map/data.json');
const assert=require('node:assert/strict');
const index=new Map(markers.map(m=>[m.id.slice(2),m]));
const definitions=[
 ['life-cells','生命核心','Life Cells','L',24,'每两枚碎片增加一格生命上限。卸下生命和交换碎片后再核对永久格数。','Two fragments add one permanent life cell. Remove Vitality and Swap before checking the permanent total.'],
 ['energy-cells','能量核心','Energy Cells','E',24,'每两枚碎片增加一格能量上限。蓝色水晶只补充当前能量，不计入这张清单。','Two fragments add one permanent energy cell. Blue crystals refill energy and do not count here.'],
 ['gorlek-ore','格勒克矿石','Gorlek Ore','G',40,'格罗姆七项工程共需 40 块。已交付的矿石不会留在背包里，核对时把已建工程费用加回来。豪尔的獠牙和遗失的罗盘各奖励一块，不要把奖励另加到 40 之上。','Grom’s seven projects cost 40 ore. Add the cost of completed projects to your remaining ore. A Little Braver and The Lost Compass each award one ore. Do not add those rewards on top of 40.'],
 ['seeds','神秘种子','Mysterious Seeds','D',6,'五处野外种子加守树人的最后一颗种子。捡到后回泉源林地找图里，选择对应植物才算完成种植。','Collect five wild seeds and the Last Seed from Kii. Bring each to Tuley in the Glades and select the matching plant.'],
 ['keystones','楔石与精灵大门','Keystones and Spirit Gates','J',12,'按门查找对应的一组石头。地图将两颗雕像眼石归在楔石图层，本页单独列出。编号表示位置，不表示拾取顺序。','Look up each gate with its matching stones. The map groups two statue eyes with the keystones. They have their own entry here. Numbers identify locations, not pickup order.'],
 ['spirit-light','精灵之光','Spirit Light','S',149,'这里只计地图标出的固定点位。敌人掉落和任务奖励另算。先对照区域编号，再查看小图里的上下层，避免从错误的一侧绕路。','Only fixed map pins appear here. Enemy drops and quest rewards are separate. Compare the upper and lower passages in the inset before choosing an approach.'],
 ['wisp-index','灵光与先祖之光','Wisps and Ancestral Light','W',5,'五道剧情灵光用于推进主线。另有两棵可选精灵树，分别提供永久伤害加成，不能替代剧情灵光。','Five story wisps advance the quest. Two optional trees grant permanent damage bonuses and do not count toward the five.'],
 ['spirit-wells','精灵之井','Spirit Wells','T',17,'首次抵达时先互动，确认地图上的传送点可用。林地的井要先找格罗姆修复。','Interact on arrival and check the travel destination on your map. Repair the Glades well with Grom first.'],
 ['spirit-trials','精灵试炼','Spirit Trials','R',16,'每条路线有起点和终点。先找到试炼石座激活路线，再回起点挑战。沿途跟随竞速影子，比对每段落地的先后，跑赢目标时间取得精灵之光。','Each race has two pins. Activate the course at its pedestal, then return to the start. Compare your landings to the ghost and beat the target time for Spirit Light.'],
 ['combat-shrines','战斗神殿','Combat Shrines','H',5,'互动后场地封闭，连续清完所有波次才算通过。每座首次通关增加一个碎片槽。开战前换好碎片，在最后一只敌人倒下前捡回能量。','Activating the shrine seals the arena. Clear every wave for an extra shard slot on your first win at each shrine. Equip shards first and gather energy before finishing a wave.'],
 ['midnight-burrows','午夜地牢','Midnight Burrows','m',10,'从水墨沼泽底部见托克，猛击铃花：左、中、右、右、左、中、左。落入地牢后先开西井，以传送门大厅为中心搜四块楔石。','Find Tokk below the marsh. Bash left, middle, right, right, left, middle, left. Activate the western well and use the portal hall as a hub for the four stones.'],
 ['quest-rewards','支线奖励汇总','Quest rewards','Q',12,'按回报查委托。先看交付条件，再点任务名查看完整步骤。矿石和种子计入对应清单，不重复累加。','Find a quest by its reward. Select its name for the hand-in route. Ore and seeds already count toward their respective totals.']
];
const notes={
 Li1:["从起始精灵之井向左走，拉开挡路的石块，检查石块后的凹室。","Walk left from the starting well. Pull the boulder away and step into the recess behind it."],
 Li2:["拿到抓钩后回起始井。向右走几步就抬头找抓点，拉上头顶的平台。","Return with Grapple. Just east of the starting well, look up and pull yourself onto the ledge overhead."],
 Li3:["打开嚎叫巢穴的楔石门，打碎左墙。沿蓝苔绕过毒水，攀左壁钻进左上角。","Open the keystone gate in Howl’s Den and smash the left wall. Cross the toxic pool on blue moss and climb into the upper-left recess."],
 Li4:["爬出巢穴时踩木架跨过毒水。爬到路线向左折返处，转身打破右墙。","Cross the wooden platforms over the poisoned pool on your way out of the den. Where the climb turns left, break the wall on your right."],
 Li5:["站到桥面中央，跳起后用精灵重击向下砸，落进桥下洞穴。","Jump above the middle of the bridge and strike downward with Spirit Smash to enter the cave below."],
 Lk2:["入口的压石落下后立刻跳上石顶，随它升高，跳进上方暗道。","Trigger the crusher at the entrance. Jump onto its top as it rises and ride it to the hidden passage."],
 Lk1:["学会冲刺后往上折返。到蓝色弹垫旁向右二段跳接冲刺，沿缺口爬到尽头。","On the return climb after learning Dash, double jump and dash right from beside the blue spring. Climb through the gap and follow the passage."],
 Lk3:["学会猛击并打开第一道门后，等投射物飞近，连续借力向上穿过竖井。","Beyond the first gate after learning Bash, wait for incoming shots and chain upward Bashes to scale the shaft."],
 Lg1:["在林地东端挖穿沙层，入水后贴着右下方的通道游到底。","Burrow through the sand at the east end of the Glades. Dive and follow the lower-right channel."],
 Lg2:["从林地精灵之井往上找高台。后期取得 Launch 后，站在开阔处向上发射，再修正落点。","Look above the Glades well. Once you have Launch, take off vertically from clear ground and steer onto the ledge."],
 Lg3:["从林地向西走到水磨坊交界，按金圈对准试炼起点上方偏左的高处。可留到取得 Launch 后回收。","Go west to the Wellspring boundary. Aim for the high ground just left of the trial start shown on the map. Return with Launch for extra height."],
 Lw1:["从地面大门前抓住左上方的蓝果，再向右抓过尖刺，落到门顶。","Grapple to the blue fruit above and left of the large ground-level door. Swing right across the spikes to land above the door."],
 Lw2:["修好水磨坊后回来，扳动开关降低水位，从露出的缺口落下，再向左走。","Return after repairing the mill. Drain the lower chamber with the switch, drop through the exposed opening and turn left."],
 Ld1:["从试炼起点向上看，用抓钩拉下藤蔓，借它攀上右壁。拿到闪光再来可避免摸黑攀爬。","Look up from the trial start. Pull down the vine with Grapple and use it to climb the right wall. Flash makes the ascent safer."],
 Ld2:["开闪光，从试炼起点上行到第二道门的双楔石房。先爬到左上角，再二段跳接冲刺横穿到右上角。","Use Flash and climb from the trial to the room with two keystones for the second door. From the upper left, double jump and dash across to the upper right."],
 Lb1:["先去沙漠学挖掘，再回雪山。对准沙层向左钻，穿出沙层后收取。","Learn Burrow in the Wastes first. Return to the snowfield and tunnel left through the sand pocket."],
 Ll1:["学会水下冲刺后，在通往托克的落差前引鱿鱼出水。和它一起跳起，用猛击把它弹向右侧紫墙。","Before dropping toward Tokk after Swim Dash, lure a squid out of the water. Jump alongside it and Bash it into the purple wall on the right."],
 Ll2:["回到会封门刷怪的房间，清完敌人等门打开。踩气泡升到房顶检查。","Revisit the arena that locks during combat. Clear the waves, wait for the gate to reopen and ride a bubble to the ceiling."],
 Ll3:["回光之池入口，垂直水下冲刺跃出水面，用抓钩绕过尖刺，再游进洞穴。","At the Pools entrance, Swim Dash straight out of the water. Grapple around the spikes and swim into the cave."],
 Lt1:["过第一座塌陷沙桥，在吊锅前向上抛光球，跳起猛击借力进入头顶暗室。","Past the first collapsing sand bridge, stop before the hanging pot. Toss Light Burst overhead and Bash upward into the concealed chamber."],
 Lt2:["从开关右侧钻入沙道，第一处分叉向上，第二处向下。若连续向上，会走向能量碎片。","Burrow right of the switch. Take the upper fork, then the lower one. Two upward turns lead toward an energy fragment."],
 Lt3:["越过两座桥找到路牌，到路牌右侧向下挖，落入沙层下的低洼处。","Cross the two bridges and find the sign. Dig down just to its right and drop into the hollow beneath the sand."],
 Lt4:["穿过激光沙道后，引爆炸怪一路追到右下方，贴近裂墙再躲开，让爆炸打开入口。","Beyond the laser tunnels, lure a bomber down the lower-right passage. Dodge beside the cracked wall so the blast opens it."],
 Le1:["从入口向左绕到第一个腐化核心，打掉后进入它正上方的传送门。","Loop left from the entrance to the first corruption node. Destroy it and enter the portal directly above it."],
 Ei1:["走通往光之池的上层路线，爬到尖刺房顶部后贴右侧搜索。","Take the upper passage toward Luma Pools. Climb the spike chamber and check its upper-right corner."],
 Ei2:["从起始井往右，在第一个落差下去再向右。用猛击借白果弹上高台。","Head right from the first well, drop down and continue east. Bash off the white fruit to reach the ledge."],
 Ei3:["回到火把与恢复树之间的低处。检查上方抓点和拉杆，拉杆开门后回到下层搜门内。","Return to the low passage between the torch and Regenerate. Check above for grapple points and a lever, then descend to inspect the gate below."],
 Ei4:["在弓树下方检查高处缺口。可向正上方抛出光球，跳起用猛击借力升高。","Check the high opening below the Spirit Arc tree. Throw Light Burst vertically and Bash off it for extra height."],
 Ei5:["在精灵弧击树旁射上方蓝靶。站在升起的石座上，等它下降，把你送进暗室。","Shoot the blue switch above the Spirit Arc tree. Stand on the raised stone base and let it descend into the hidden room."],
 Ei6:["初遇奥菲后下落打破木障，向右找到两个转轮。踩第二朵蓝花弹向左上缺口。","Drop below Opher’s first meeting spot and break the log. Go right to the wheels and bounce from the second blue flower toward the upper-left gap."],
 Ek1:["推石压住开关降水后，沿新露出的通道下行，敲开左侧薄石墙。","After weighing down the switch with the rock, descend through the drained passage and smash the weak wall on the left."],
 Ek2:["回到通往猛击树的塌地附近，从尖刺左侧落下。装备三段跳，借左壁起跳，向右上冲刺。","At the collapsed floor on the way to Bash, drop left of the spikes. Equip Triple Jump and use the left wall to dash toward the upper right."],
 Ek3:["完成水磨坊净水后再来，从金圈上方入水，潜到水底检查。","Restore clean water at the mill, then dive directly above the marker and search the bottom."],
 Eg1:["用矿石请格罗姆建完住宅，进入标记处的房屋，一直下到屋底。","Finish Grom’s housing projects with Gorlek Ore. Enter the marked home and descend to the lowest floor."],
 Eg2:["净水后从村西入水，向左潜过水下通道，沿通道游到底。","After purification, dive west of the village. Swim left through the submerged passage to its end."],
 Ew1:["在水磨坊大厅沿右壁连续抓取上升，遇到挡路木板时打碎检查后方。","Scale the mill hall’s right wall with Grapple. Break the wooden barrier and check behind it."],
 Ew2:["净水后回到底层门旁，从斜坡下进洞，潜到洞底一直向右游。","Once the water is safe, enter beneath the ramp beside the lowest door. Dive to the floor and swim right."],
 Ew3:["拿到抓钩后沿右上方的蓝苔转轮攀升，从轮缘抓向高处。","After learning Grapple, climb the blue-moss wheels to the upper right and grapple from the rim to the ledge."],
 Es1:["先在光之池取得水下冲刺。游到金圈正下方，朝上冲出水面。","Learn Swim Dash in Luma Pools. Line up directly beneath the ring and dash vertically through the surface."],
 Ed1:["击败莫拉后下潜，先在右侧第一个开口换气，再往右下方游。","After Mora, dive and surface in the first air pocket on the right. Continue down and right."],
 Ed2:["击败莫拉后沿深水通道潜到底。经过换气口时补满氧气，再绕过障碍游到末端。","After Mora, follow the deep channel. Refill your air at the openings before weaving past hazards to the far end."],
 El1:["从水磨坊游入池区，在食人花之间引右侧植物射击，躲开让弹丸打穿左墙。","Enter from the mill. Among the snapping plants, bait a shot from the right and dodge so it hits the fragile left wall."],
 El2:["从水下冲刺树往右进下一间，贴左壁向上找暗洞。","Enter the room right of the Swim Dash tree. Follow the left wall up into the concealed alcove."],
 El3:["在楔石附近用光球配合猛击升高。开右上机关，乘气泡到左上方开门。","Gain height near the keystones with Light Burst and Bash. Hit the upper-right switch and ride bubbles to the upper-left gate."],
 Et1:["找到支线宝石所在的沙地，移到宝石右侧，直直向下钻。","Find the sand pocket with the quest gem. Move just right of the gem and Burrow straight down."],
 Et2:["开关右侧沙道连续两次向上。看到下方的精灵之光容器时，向上钻进暗洞。","Take both upper forks right of the switch. When a Spirit Light container appears below, tunnel straight up into the cavity."],
 Et3:["穿过楔石门后向上抛光球，起跳用猛击弹入门上方的暗道。","Beyond the keystone gate, throw Light Burst overhead and Bash upward into the secret passage."],
 Er1:["完成遗迹剧情再传送回井，往左走到沙层，向下挖入下层空间。","Finish the ruins and warp back to the well. Walk left to the sand and Burrow down into the lower chamber."],
 Ii3a:['用弓射击蓝靶，从尖刺间的弹跳植物上升，越过石墙。','Shoot the blue target and bounce from the plant between spikes to clear the wall.'],
 Ii3b:['在东侧横杆上荡起，空中射靶，再荡一次穿门。','Swing up from the eastern pole, shoot in midair and swing again through the gate.'],
 Wl1:['光之池西侧战胜夸洛克后沿藤蔓向上，完成对话。','Climb the vines after defeating Kwolok in the western pools and speak with him.'],
 Wb1:['雪山顶部借蓄力火球登台，拿到灵光后立即准备雪崩逃生。','Bash up from a charged fireball at the summit and prepare for the avalanche.'],
 Wd1:['精灵之井东侧靠近白茧触发战斗。携带闪光应对莫拉。','Approach the cocoon east of the well. Equip Flash for Mora.'],
 Wr1:['集齐其他灵光后进遗迹，在破损壁画下方向西前往祭坛。','Bring the other wisps to the ruins and head west below the broken mural.'],
 Am1:['取得第一块楔石后检查下一间传送门房间，装备后可近战弹开来弹。','Check the portal room after the first stone. Equip Deflector to repel shots with melee.'],
 CLm1:['从下层传送门回到左上方找制图师，原价 250 精灵之光。','Take the lower portal to the upper left for Lupo. The regular price is 250 Spirit Light.'],
 Ti1:['沼泽西侧返程点。向东找奥菲尔，向下返回最初的门。','Use the western marsh well to revisit Opher to the east or the first gate below.'],
 Ti2:['取得精灵之刃后沿平台向下再向右，井下方是神殿。','After Spirit Edge, descend and turn right. The shrine is below this well.'],
 Tk1:['射击紫色机关穿门，进入角甲虫场地前先存档。','Shoot the purple switch and save before the beetle arena.'],
 Tg1:['交一块矿石修井。附近可找格罗姆和碎片商人。','Repair with one ore for access to Grom and Twillen.'],
 Tw1:['最后一道水磨门内先向左走，激活后再向东取种子。','Turn left inside the last mill door before collecting the seed to the east.'],
 Ts1:['踩气泡登上竖木，抓蓝花往右。往西可接守树人任务。','Bounce onto the logs and grapple right. Visit Kii west of the well.'],
 Ts2:['与库同行时经过骸骨和木桩。回访可从这里向东去沙地。','Pass the bones and logs with Ku. Head east from here for the wastes.'],
 Tm1:['铃花入口下方往西走，先激活再探索传送门大厅。','Travel west below the bells before exploring the portal hall.'],
 Tl1:['从水磨外侧潜水进入光之池，先在东边的井落脚。','Swim from the mill to the eastern well in the pools.'],
 Tl2:['学会水下冲刺后穿过西侧石闸，从尽头冲出水面。','Swim Dash through the western crushers and burst out at the end.'],
 Tb1:['用锅里的火球点亮石灯，沿解冻的舌头往上爬。','Light the lanterns with fire from the pots and climb the thawed tongues.'],
 Td1:['从虫巢清开紫色障碍，沿右上方通路找井。','Clear the purple growth by the hive and take the upper-right passage.'],
 Tt1:['躲过史雷克后入洞，向西可返回觅食场。','Enter the cave after escaping Shriek. The Feeding Grounds lie west.'],
 Tt2:['沙地东侧中层，适合向西回查炮台区和混乱碎片。','Use the middle eastern well for the turrets and Turmoil to the west.'],
 Tt3:['沿上层沙道越过激光，是进入遗迹前的回访点。','Follow the upper sand route past the beams to return to the ruins entrance.'],
 Tr1:['从破损壁画下方钻入右侧沙层，再向西找祭坛。','Burrow right below the broken mural. Return west for the shrine.'],
 Te1:['中央入口左侧，终战前可从这里传送离开补漏。','Left of the central entrance. Travel from here before the finale.'],
 Ri1a:['从奥菲尔下方树洞往东找石座。抓钩离花后再冲刺，别在短台上多跳。','Go east from the log below Opher. Dash after releasing a flower and skip extra jumps on short ledges.'],
 Rk1a:['从井往西下到水边，在制图师前的岔路往上。下行段贴内侧落下，留冲刺修正落点。','Descend west from the well. Turn up before Lupo. Drop along the inside edge and keep Dash for corrections.'],
 Rw1a:['从水磨上层向东滑翔找入口。利用水轮上升侧起跳，接蓝花越过空隙。','Glide east from the upper mill. Jump from the rising side of a wheel and grapple across gaps.'],
 Rs1a:['从东井向西找起点，借抓钩上到石座。踩泡前看下一面墙，减少悬停。','Go west from the eastern well and grapple up to the pedestal. Choose the next wall before bouncing.'],
 Rl1a:['从水下冲刺树往西，蹬竖木跳向右台。斜冲出水，避免撞在岸壁上。','Move west of Swim Dash and jump from the log to the right platform. Exit water diagonally to clear banks.'],
 Rb1a:['从技能树向东走下层岔路，收齐第二组四块楔石开门。冰杆上立即起跳。','Take the lower fork east of the ability tree. Open the second four-stone gate. Jump quickly from icy poles.'],
 Rd1a:['从闪光树往西越过尖刺，拉开两片蓝叶。抓下一片前先把方向对准落点。','Cross the spikes west of Flash and pull both blue leaves. Aim for the landing before the next grapple.'],
 Rt1a:['从挖掘树向西钻沙，冲到上方平台。钻出前对准下一颗沙球的中心。','Burrow west from the tree and burst onto the upper ledge. Line up the next sandball before exiting.'],
 Jk1:['地穴井旁的门对应紫色机关，回上层射击圆靶。地图没有为此门提供单独的楔石组。','The gate near the Hollow well uses the purple switch above. No separate pair of stones is mapped here.'],
 Im1a:['检查大厅西侧的传送口，落下后借灯笼调整方向。','Check the western portal and steer with the lantern after dropping.'],
 Im1b:['在上层拉杆附近抬头，借蓄力火球向上猛击。','Look above the upper lever and Bash off a charged Light Burst.'],
 Im1c:['下层连续穿过两个传送口，跳离尖刺，再打开回沼泽的捷径。','Chain the two lower portals, jump clear of the spikes and open the marsh shortcut.'],
 Im1d:['从入口下方的门回到竖木。进入循环下落区后向西滑翔避开尖刺。','Return to the upright log via the portal below the entrance. Glide west out of the falling loop.'],
 Km1:['把石板带回托克，铃花倒序为左、中、左、右、右、中、左。','Take the tablet to Tokk. Reverse the tune to left, middle, left, right, right, middle, left.'],
 Kg1:['交付守树人的种子后去林地碎片商人旁吸收。','Plant Kii’s seed and visit the tree near Twillen.'],
 Wk1:['前往寂静森林后返回夸洛克地穴，检查灵光任务。','Check the wisp quest upon returning from Silent Woods.']
};
const pages=definitions.map(([slug,zh,en])=>[slug,zh,en,[]]);
const info=new Map(definitions.map(d=>[d[0],d]));
const ids=m=>m.id.slice(2);
const counts={};
const extras={Ji1:'inkwater-marsh#gate',Ji2:'marsh-return#gate',Jk1:'kwoloks-hollow#well',Wk1:'wisps#order',Tm1:'into-the-burrows#bells'};
function rows(kind){
  if(kind==='Q')return require('./ori-field.cjs').records.quests;
  if(kind==='m')return markers.filter(m=>m.region==='m');
  const list=markers.filter(m=>m.layer===kind);
  if(kind==='J')return [...list,...markers.filter(m=>m.icon==='i_eye')];
  if(kind==='W')return [...list,index.get('Kg1'),index.get('Km1')];
  return kind==='R'?list.filter(m=>m.id.endsWith('a')):list;
}
for(const [slug,,,kind,total] of definitions){
  const list=rows(kind);
  assert.equal(kind==='m'||kind==='Q'?list.length:markers.filter(m=>m.layer===kind).length,total);
  counts[slug]=list.length;
}
function add(groups){
  groups.splice(3,0,['收集品','Collectibles',pages.slice(0,7)],['探索与挑战','Exploration and challenges',pages.slice(7,11)]);
  groups.at(-2)[2].push(pages.at(-1));
  for(const [slug,,,kind] of definitions){
    if(kind==='Q')continue;
    for(const m of rows(kind)){
      if(m.layer==='H')m.label={zh:'战斗神殿',en:'Combat Shrine'};
      if(!m.guide)m.guide=slug+'#'+ids(m);
      if(kind==='R')index.get(ids(m).replace(/a$/,'b')).guide=slug+'#'+ids(m);
    }
  }
}
const wells=markers.filter(m=>m.layer==='T');
const distance=(m,n)=>Math.hypot(m.px-n.px,m.py-n.py);
function render(key,t,url,go){
  const [,,,kind,,zh,en]=info.get(key);
  const list=rows(kind);
  let html='<p>'+t(zh,en)+'</p>';
  if(kind==='R')html+='<p>'+t('首次挑战时认准默认紫色影子。记录目标时间时，别抄排行榜玩家、自己上次的成绩或演示视频时长。下方链接直达各赛道的通关演示。','Look for the default purple ghost on your first attempt. Keep its time separate from leaderboard entries, your previous run and video lengths. Each course links to its own demonstration.')+' <a href="https://trophieshunter.com/games/ori-and-the-will-of-the-wisps-steam/achievements/speed-demon">Speed Demon</a></p>';
  if(kind==='H')html+='<p>'+t('初始 3 个碎片槽，五座首胜后共 8 个。水墨沼泽有两座，I56 在豪尔巢穴，I57 在奥菲尔下方。若只差一槽，先核对这两处。','Start with three slots and reach eight after five first clears. If you are one short, check both marsh shrines first. I56 is in Howl’s Den and I57 is below Opher.')+'</p><p>'+t('参考','References')+' · <a href="https://gamerwalkthroughs.com/ori-and-the-will-of-the-wisps/inkwater-marsh/">Gamer Walkthroughs · I57</a> · <a href="https://video-game-guide-walkthrough.supersoluce.com/solution/ori-and-the-will-of-the-wisps-guide-walkthrough/spirit-shrines/">Game of Guides · Spirit Shrines</a></p>';
  if(kind==='R')html+='<p>'+t('共 8 项。以游戏内默认竞速影子的成绩为目标，跑得更快才算胜出。首胜每项奖励 1,000 精灵之光。先跟跑认路，再比较自己从哪个落点开始落后。','There are eight trials. Beat the default ghost for 1,000 Spirit Light on your first win per course. Follow it once to learn the turns, then find the first landing where you lose ground.')+' <a href="https://www.bilibili.com/video/BV1W7411f7Gs/">'+t('八区跑法演示','Eight course demos (Chinese)')+'</a></p>';
  if(kind==='Q'){
    const rewards=[
      ['格勒克矿石','Gorlek Ore',['fang','lost-compass']],
      ['精灵之光','Spirit Light',['into-the-burrows','into-the-darkness','kwoloks-wisdom']],
      ['地图与折扣','Map reveals and discounts',['hand-to-hand','silent-map']],
      ['能力与碎片','Abilities and shards',['tree-keeper','diamond-in-the-rough']],
      ['林地建设与住宅','Glades and housing',['rebuilding-the-glades','regrowing-the-glades','family-reunion']]
    ];
    return html+rewards.map(([a,b,keys])=>'<h2>'+t(a,b)+'</h2>'+keys.map(k=>{
      const [,c,d,e,f]=list.find(r=>r[0]===k);
      return '<div class="ori-note">'+go(k)+' · '+t(c,d)+'<br>'+t(e,f)+'</div>';
    }).join('')).join('');
  }
  const lang=t('zh','en');
  if(kind==='L'||kind==='E'){
    for(const m of list)assert(notes[ids(m)]?.every(Boolean),m.id);
    const cells=kind==='L'?'Life_Cells':'Energy_Cells';
    html+='<p>'+t('路线参考','Route reference')+' · <a href="https://www.neoseeker.com/ori-and-the-will-of-the-wisps/'+cells+'">Neoseeker · '+cells.replace('_',' ')+'</a></p>';
  }
  html+='<div data-tracker="'+key+'"><div class="ori-progress" hidden><output aria-live="polite"></output> <button type="button"></button> <small>'+t('本页进度保存在当前浏览器，中英文共用。','Progress for this page is shared across languages in this browser.')+'</small></div>';
  const point=m=>'<a target="_blank" rel="noopener" href="'+url('interactive-map')+'#point='+m.num+'">'+m.num+' ↗</a>';
  const byRegion=regions.map(r=>[r,list.filter(m=>m.region===r.code)]).filter(([,items])=>items.length);
  const ref=target=>{
    const [slug,hash]=target.split('#');
    return '<a href="'+url(slug)+'#'+hash+'">'+t('查看步骤','Walkthrough')+'</a>';
  };
  const support={G:['grom','fang','lost-compass'],D:['tuley','tree-keeper'],J:['spirit-arc'],S:['quest-rewards','spirit-trials'],W:['wisps'],T:['beginners'],H:['shard-builds'],m:['into-the-burrows'],R:['movement'],L:['lupo'],E:['lupo']};
  html+='<p>'+support[kind].map(go).join(' · ')+'</p><nav id="areas">'+byRegion.map(([r,items])=>'<a href="#area-'+r.code+'">'+r.name[lang]+' (<span data-area-count>'+items.length+'</span>)</a>').join(' · ')+'</nav>';
  html+='<p>'+t('金圈标明点位。井的方位按同区域直线距离估算，实际通道可能需要绕行。点编号可在交互地图定位。','Gold rings mark locations. Well references use straight-line distance within each area, not traversable paths. Select a number to open the interactive map.')+'</p>';
  if(kind==='G')html+='<p>'+t('按地标查路线，按下方地图编号勾选。路线顺序与编号无关。','Use landmarks to find routes and map pins to track pickups. Route order differs from pin order.')+' <a href="https://www.neoseeker.com/ori-and-the-will-of-the-wisps/Gorlek_Ore">Neoseeker · Gorlek Ore</a></p>';
  const closestWell=m=>ids(m)==='Sg18'?index.get('Tw1'):wells.filter(w=>w.region===m.region).reduce((a,b)=>distance(a,m)<distance(b,m)?a:b);
  if(kind==='S')html+='<p>'+t('先选参照井，再按方位查漏。每组按离井的直线距离从近到远排列，编号可跳到下方小图。编号挤在一起时，先核对上下层再勾选。','Choose a well and scan one direction at a time. Pins are sorted by straight-line distance from the well. Follow a number to its inset and check the floor before marking nearby pins.')+'</p>';
  for(const [r,items] of byRegion){
    let routes='';
    if(kind==='S'){
      const groups=new Map();
      for(const m of items){
        const w=closestWell(m);
        const x=Math.abs(m.px-w.px)>10?(m.px<w.px?t('西','W'):t('东','E')):'';
        const y=Math.abs(m.py-w.py)>10?(m.py<w.py?t('北','N'):t('南','S')):'';
        const direction=t(x+y,y+x)||t('附近','Nearby');
        const label=point(w)+' · '+direction;
        if(!groups.has(label))groups.set(label,{w,pins:[]});
        groups.get(label).pins.push(m);
      }
      routes=require('./ori-light.cjs')(r.code,items,t)+'<ul class="ori-light">'+[...groups].sort(([a],[b])=>a.localeCompare(b)).map(([label,{w,pins}])=>{
        pins.sort((a,b)=>distance(a,w)-distance(b,w));
        return '<li>'+label+' ('+pins.length+') '+pins.map(m=>'<a data-light href="#'+ids(m)+'">'+m.num+'</a>').join(' ')+'</li>';
      }).join('')+'</ul>';
    }
    if(kind==='G'){
      const ore=require('./ori-ore.cjs')[r.code];
      assert.equal(ore.length,items.length);
      routes='<ul class="ori-ore">'+ore.map(row=>'<li>'+t(...row)+'</li>').join('')+'</ul>';
    }
    html+='<h2 id="area-'+r.code+'">'+r.name[lang]+' · '+items.length+'</h2><div><p>'+t(...r.note)+' <a href="'+url('regional-maps')+'#region-'+r.code+'">'+t('区域图','Area map')+'</a></p>'+routes+'</div><div class="ori-points">';
    for(const m of items){
      const id=ids(m);
      const well=closestWell(m);
      const x=m.px-well.px,y=m.py-well.py;
      const dir=(Math.abs(y)>10?(y>0?t('南','south'):t('北','north')):'')+(Math.abs(x)>10?(x>0?t('东','east'):t('西','west')):'');
      const near=m.layer==='T'?t('井的位置','Well coordinates'):point(well)+' '+t('井附近','nearby');
      const where=m.layer==='T'?near+' · '+Math.round(m.px)+', '+Math.round(m.py):
        t('参照井 '+point(well)+' · '+((Math.abs(x)>10?(x>0?'东':'西'):'')+(Math.abs(y)>10?(y>0?'南':'北'):'')||'附近'),(dir||'near')+(dir?' of ':' ')+point(well));
      const title=m.icon==='i_eye'?t('雕像眼石','Eyestone'):m.layer==='R'?t('起点','Start'):m.label[lang];
      const pair=['Ei3 Ei4','Ed1 Ed2','Ll1 Ll2','Ew1 Ew3','Li4 Li5','Ek1 Ek2'].find(s=>s.split(' ').includes(id));
      let body=notes[id]?'<p>'+t(...notes[id])+'</p>':'';
      if(kind==='H')body=require('./ori-shrines.cjs')(id,t);
      if(pair){
        const other=pair.split(' ').find(code=>code!==id);
        body='<p>'+t('这两处的路线与编号尚待实机核对，请按地形辨认。','The two routes may be reversed. Match them by terrain until the pins are verified in game.')+'</p>'+body+
          '<p><a href="#'+other+'">'+t('对照','Compare')+' '+index.get(other).num+'</a> · '+t(...notes[other])+'</p>';
      }
      if('LEGS'.includes(m.layer)){
        const anchor=markers.filter(n=>n.region===well.region&&['K','J','H','R','CL','D'].includes(n.layer)&&n!==m).sort((a,b)=>distance(a,m)-distance(b,m))[0];
        body+='<p>'+t('底图坐标','Map coordinates')+' · '+Math.round(m.px)+' / '+Math.round(m.py)+'</p>';
        if(anchor)body+='<p>'+t('附近地标','Nearby landmark')+' · '+point(anchor)+' '+anchor.label[lang]+'</p>';
      }
      if(kind==='R')body+='<p>'+t('起点','Start')+' '+point(m)+' → '+t('终点','Finish')+' '+point(index.get(id.replace(/a$/,'b')))+'</p>'+require('./ori-trials.cjs')(id,t);
      if(m.layer==='J'){
        const stones=markers.filter(n=>n.layer==='I'&&ids(n).startsWith('I'+id.slice(1)));
        if(stones.length)body+='<p>'+t('楔石','Keystones')+' × '+stones.length+' · '+stones.map(point).join(' · ')+'</p>';
      }
      if(m.layer==='D'){
        const plant={w:'flower',l:'moss',b:'spring',s:'last',t:'wild',d:'lantern'}[m.region];
        const row=require('./ori-field.cjs').records.tuley.find(a=>a[0]===plant);
        body+='<p>'+t(row[3],row[4])+'</p>';
      }
      const dest=extras[id]||m.guide;
      if(kind==='T'){
        const [page,cn,en]=require('./ori-wells.cjs')[id];
        body+='<p class="ori-well-trip">'+t(cn,en)+'</p><p>'+go(page)+'</p>';
        const nearby=markers.filter(n=>n.region===r.code&&['L','E','G','S'].includes(n.layer)&&closestWell(n)===m);
        const links=['L','E','G','S'].map(layer=>{
          const pins=nearby.filter(n=>n.layer===layer).sort((a,b)=>distance(a,m)-distance(b,m));
          if(!pins.length)return '';
          const [slug,zh,en]=definitions.find(row=>row[3]===layer);
          return '<a href="'+url(slug)+'#'+ids(pins[0])+'">'+t(zh,en)+' '+pins[0].num+'</a>';
        }).filter(Boolean);
        if(links.length)body+='<p>'+t('以此井为参照的各类最近点（直线距离）','Closest pins assigned to this well by straight-line distance')+' · '+links.join(' · ')+'</p>';
      }else if(['L','E','G','S','H'].includes(kind)){
        body+='<p><a href="'+url('spirit-wells')+'#'+ids(well)+'">'+t('如何抵达参照井','How to reach the well')+' '+well.num+'</a></p>';
      }
      if(kind==='S'){
        if(r.code==='i')body=require('./ori-marsh-light.cjs')(id,index,point,t)+body;
        if(r.code==='k')body=require('./ori-hollow-light.cjs')(id,index,point,t)+body;
        if(r.code==='g')body=require('./ori-glades-light.cjs').card(id,index,point,t)+body;
        if(r.code==='w')body=require('./ori-mill-light.cjs').card(id,index,point,t)+body;
        if(r.code==='s')body=require('./ori-woods-light.cjs').card(id,index,point,t)+body;
        if(r.code==='l')body=require('./ori-pools-light.cjs').card(id,index,point,t)+body;
        if(r.code==='b')body=require('./ori-reach-light.cjs').card(id,index,point,t)+body;
        if('mdte'.includes(r.code))body=require('./ori-light-checks.cjs').card(id,index,point,t)+body;
        const stacked=items.filter(n=>n!==m&&Math.abs(n.px-m.px)<25&&Math.abs(n.py-m.py)>15);
        if(stacked.length)body+='<p>'+t('同列查漏','Check nearby levels')+' · '+stacked.map(n=>
          (n.py<m.py?t('上方','Above'):t('下方','Below'))+' <a href="#'+ids(n)+'">'+n.num+'</a>').join(' · ')+'</p>';
        body+='<p><a href="#area-'+r.code+'">'+t('返回本区方位表','Back to local groups')+'</a></p>';
      }
      if(dest&&!dest.startsWith(key+'#'))body+='<p>'+ref(dest)+'</p>';
      body+='<label hidden class="ori-tick"><input type="checkbox" value="'+id+'"> '+t('已完成','Completed')+' · '+m.num+'</label>';
      html+='<section id="'+id+'"><h3>'+point(m)+' · '+title+'</h3><div class="ori-note"><svg aria-hidden="true" viewBox="'+(m.px-88)+' '+(m.py-44)+' 176 88"><image href="/assets/ori-map/world.webp" width="4096" height="4096"/><circle cx="'+m.px+'" cy="'+m.py+'" r="5" fill="none" stroke="#ffcc55" stroke-width="1.8"/></svg><p>'+where+'</p>'+body+'</div></section>';
    }
    html+='</div><a href="#areas">'+t('返回区域索引','Back to areas')+'</a>';
  }
  return html+'</div><script defer src="/assets/ori-checklist.js"></script>'+(kind==='R'?'<script defer src="/assets/ori-times.js"></script>':'');
}
module.exports={add,render,counts,info};
