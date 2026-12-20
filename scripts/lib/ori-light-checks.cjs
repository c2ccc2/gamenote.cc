const checks={
  Sm1: ["Km1","先祖之光正西，几乎同高。解开铃花谜题后先查入口竖井上方，再往下走。托克交任务给的光球另算。","Almost level with Ancestral Light on its west side. After the bell puzzle, check above the entrance shaft before descending. Tokk’s quest reward is separate."],
  Sd1: ["Ad1","散射碎片左上方，本区最高点。入口分叉先探死路，取光后退回亮处再下行。","Highest ring, northwest of Splinter. Check the dead end at the entrance fork and return to light before descending."],
  Sd2: ["Gd1","矿石左上方，靠近吊台。先借抓钩拉下平台，随它升起时留意左壁缺口。","Northwest of the ore near the lift. Pull the platform down and watch the left wall as it rises."],
  Sd3: ["Id1a","楔石正上方，比 D02 更低、更靠左。够不到左壁时可换三段跳，从亮处起跳探洞。","Above the keystone and southwest of D02. Try Triple Jump from a lit ledge to reach the left wall."],
  Sd4: ["Td1","从井向左查靠近井台高度的横道。经过抓点战斗房时，清场后先看右上角再离开。","Check west at roughly well height. Before leaving the grapple arena, clear the enemies and inspect its upper-right corner."],
  Sd5: ["Dd1","种子正上方、井的左下方。沿光源下落时贴右壁缓降，落到种子高度前先看侧洞。","Above the seed and southwest of the well. Follow the moving light down, gliding beside the right wall to check recesses before seed level."],
  Sd6: ["Gd2","本区最低点，在矿石左下、试炼起点以西。取得闪光后从试炼平台回查下层，留够能量返回亮处。","Lowest ring, southwest of the ore and west of the trial start. Return with Flash and keep enough energy to reach the lit platform."],
  Sd7: ["Ld2","生命碎片右侧，几乎同高。开闪光进双楔石房，先确认左上落脚点，再横跳到右壁查漏。","Just east of the life fragment. Use Flash in the two-stone room, locate the upper-left foothold and jump across to inspect the right wall."],
  Sd8: ["Kd1","闪光树右上方。学会闪光后立即开启，沿右墙向上爬，拿到光球再折回。","Northeast of the Flash tree. Activate Flash as soon as you learn it and climb the right wall before backtracking."],
  St1: ["Tt1","入口井正下方。先搜井下的低处，再往东走。神殿右侧暗洞归寂静森林 S13。","Just below the entrance well. Check low ground before continuing east. The shrine cave belongs to Silent Woods S13."],
  St2: ["Rt1a","试炼起点右上方。过塌桥时先看对岸平台，失足可用灵光迸射配合猛击回到高处。","Northeast of the trial start. Check the far ledge across the collapsing bridge. Bash off Light Burst to regain height."],
  St3: ["Kt1","挖掘树右下两枚中较低的一枚。取得挖掘后折返，从右侧沙坑向下钻。","Lower of the pair southeast of Burrow. Return after learning the ability and dig down through the right sand pit."],
  St4: ["Kt1","在 T03 上方稍偏左。回到沙坑时对准顶部开口，向上冲出沙层再跳。","Just above and left of T03. Line up with the opening and jump as you burst out of the sand."],
  St5: ["Gt2","矿石左上方。经过吊锅时先看头顶，借锅下的沙层垂直冲入暗室。","Northwest of the ore. Look above the hanging pot and burst straight up from the sand below."],
  St6: ["Lt1","生命碎片右上方。过桥后注意蓝苔转轮，抓住轮缘升高，从左上缺口进洞。","Northeast of the life fragment. At the mossy wheel, grapple to the rim and jump toward the upper-left opening."],
  St7: ["Lt3","生命碎片左上方，低于背水一战。沿沙路向下时先探左支，再回分叉找右侧低点。","Northwest of the life fragment and below Last Stand. Inspect the left fork before checking the low ground to the right."],
  St8: ["Lt3","同一生命碎片右上方。与 T07 隔着沙层，先在地图上对准右边的金圈再选择出口。","Northeast of the same fragment. Align with the eastern ring before leaving the sand to distinguish it from T07."],
  St9: ["At1","背水一战正西。沿同高度往左找，记下分叉位置，方便折返上行找 T11。","Due west of Last Stand. Note the fork at this height so you can return to climb toward T11."],
  St10: ["Lt2","生命碎片紧邻的左点。分叉先上后下可到生命碎片附近，出沙前核对左右两种标记。","Immediately west of the life fragment. Take the upper fork then the lower one and distinguish the two markers before exiting."],
  St11: ["Et2","能量碎片右下方。连续两次选上岔，看到沙下光球时先查下方，再向上钻取蓝色碎片。","Southeast of the energy fragment. Take two upper forks. Check below for the orb before burrowing upward to the blue fragment."],
  St12: ["Lt2","生命碎片正上方。由 T10 回到分叉时改走高处，出沙后检查天花板缺口。","Directly above the life fragment. Return from T10 and take the high fork. Check overhead as you emerge."],
  St13: ["Jt1","楔石门左下，进门前先看脚下。若已走到门后高处，回到门槛下方查漏。","Southwest of the keystone gate. Check below the threshold before moving to the upper route."],
  St14: ["Gt3","矿石右上方，介于矿石与门后能量碎片之间。先查上升通道，别只敲井西侧的矿墙。","Northeast of the ore, between it and the energy fragment. Inspect the ascent as well as the ore wall west of the well."],
  St15: ["Lt4","生命碎片左上方。引爆炸怪破墙前，先看激光沙道出口上方的凹处。","Northwest of the life fragment. Check above the laser tunnel exit before luring a bomber to the wall."],
  St16: ["Et3","能量碎片左上方。过门后向上抛光球，借猛击升高，检查蓝色碎片旁的上层。","Northwest of the energy fragment. Beyond the gate, Bash off Light Burst and check the ledge above the blue fragment."],
  St17: ["Et3","本区最高点，几乎就在能量碎片正上方。遇到顶部沙层时尝试垂直向上钻。","Highest ring, almost directly above the energy fragment. Try burrowing vertically into the overhead sand."],
  St18: ["Tt3","上层井左下并排两枚中的左点。从井向左查时越过较近的 T19，再确认第二枚。","Western ring of the pair southwest of the upper well. Pass the closer T19 when coming from the well."],
  St19: ["Tt3","更靠近上层井的一枚。两点高度接近，先以井台为准核对右点，再向左找 T18。","The ring closer to the upper well. Check the eastern one first, then look left for T18 at the same height."],
  Se1: ["OHe1","顶部脓包左下方。进入高处支路时观察旋转出口，等方向对准左上再借力，检查上方凹室。","Southwest of the upper node. Wait for the rotating exit to point northwest and inspect the high recess."],
  Se2: ["OHe1","同一脓包右下方，比 E01 更低。遇到激光先等光束熄灭，冲过后向上发射。","Southeast of the same node and lower than E01. Wait for the laser to switch off, dash across and Launch upward."],
  Se3: ["OHe4","东侧脓包正上方。离开传送口先看右壁和头顶，打掉脓包后按金圈高度复查。","Above the eastern node. Check the right wall and ceiling after the portal and compare elevations after destroying the node."],
  Se4: ["OHe3","入口脓包右边，与它几乎同高。先从入口向上发射查平台，再走脓包上方传送门找生命碎片。","Just east of the entrance node at the same height. Launch up to check the ledge before using the portal above the node for the life fragment."],
};
const routes={
  m:['Midnight_Burrows',['铃花入口','Bell entrance',[1]]],
  d:['Mouldwood_Depths',['入口与吊台','Entrance and lifts',[1,2,3]],['井与种子','Well and seed',[4,5]],['闪光与回访','Flash and backtracking',[8,7,6]]],
  t:['Windswept_Wastes',['入口与挖掘树','Entrance and Burrow',[1,2,3,4,5]],['沙桥下层','Lower bridges',[6,7,8]],['沙道分叉','Sand forks',[9,10,11,12]],['楔石门','Keystone gate',[13,14,15]],['遗迹入口','Ruins approach',[16,17,18,19]]],
  e:['Willow%27s_End',['入口与东侧','Entrance and east branch',[4,3]],['顶部支路','Upper branches',[2,1]]]
};
exports.card=(id,index,point,t)=>{
  const [anchor,zh,en]=checks[id],m=index.get(anchor);
  return '<p class="ori-landmark-check">'+point(m)+' '+m.label[t('zh','en')]+' · '+t(zh,en)+'</p>';
};
exports.route=(code,items,link,t)=>{
  if(!routes[code])return '';
  const [source,...groups]=routes[code];
  return '<p>'+t('按地标分段查漏。方向取自底图，机关走法供沿途参考，部分入口与编号仍待实机确认。','Use the map bearings to check each group. Puzzle tips cover the surrounding passages. Some entrances still need in-game confirmation against the pins.')+'</p><ul class="ori-light ori-extra-groups">'+
    groups.map(([zh,en,nums])=>'<li>'+t(zh,en)+' · '+nums.map(n=>link(items.find(m=>m.id==='m_S'+code+n),true)).join(' ')+'</li>').join('')+
    '</ul><p><a href="https://www.neoseeker.com/ori-and-the-will-of-the-wisps/'+source+'">Neoseeker · '+decodeURIComponent(source).replaceAll('_',' ')+'</a></p>';
};
