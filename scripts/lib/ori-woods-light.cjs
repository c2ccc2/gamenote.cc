const checks={
  Ss1: ["Es1","从地穴进入森林后，别跳进黑水。贴第一面墙等气泡升起，踩泡弹到悬空墙顶。金圈在能量碎片左下方。","Stay out of the dark water at the entrance. Wait at the first wall and bounce from a bubble onto the floating wall. The ring is southwest of the energy fragment."],
  Ss2: ["Ds1","从西井往左回到守树人基伊所在的平台。用黑子的羽毛扇开树桩右边的落叶，再检查种子标记以西的上层。","Return west from the well to Kii’s platform. Fan the leaves right of the stump with Kuro’s Feather and check the upper level west of the seed."],
  Ss3: ["Ds1","与 S02 相比更靠右、更低。在神秘种子左下方对照树枝和小屋的位置。进屋拿石化玩偶后，出门再看下层。","This ring is below and east of S02. Match the branches and hut southwest of the seed. After collecting the Petrified Doll, check outside on the lower level."],
  Ss4: ["Ts1","从上方挂点向左冲刺爬到高台，再折向右激活西井。金圈在井右侧、第一枚楔石左边，两者要分别拾取。","Grapple up, dash left and climb, then turn right to activate the west well. The ring lies between the well and the first keystone. Collect both separately."],
  Ss5: ["Is2d","四楔石门下方最深的一枚。与库重聚后滑过黑水，先扇开地上的枯叶，再去找能点燃的余烬。","Lowest ring below the four-stone gate. After reuniting with Ku, glide across the dark water and blow away the leaves before looking for embers."],
  Ss6: ["Is2d","在楔石右下方，略高于 S05。扇燃余烬后沿烟柱上升，留意左侧能横飞过去的凹口。","Just southeast of the keystone, above S05. Fan the embers and watch for an opening to the left as you ride the smoke."],
  Ss7: ["Gs2","与矿石大致同高，位置偏左。到烟柱顶部先扇开枯叶，再去引右边的爆炸虫。矿石和光球分别计数。","Look west of the ore at about the same height. Clear the leaves at the top of the plume before luring the explosive insect on the right. Count the ore separately."],
  Ss8: ["Is2b","楔石右上、四楔石门略下方。引爆炸虫撞开木墙后，检查墙后的地面落叶，别直接乘下一股烟上升。","Just northeast of the keystone and below the gate. After luring an insect into the wooden wall, clear the leaves on the far side before riding the next plume."],
  Ss9: ["Js2","门右上方，几乎就在 S08 正上方。乘烟上升后向左滑翔，贴着门右边的天花板找光球。","Above and right of the gate, almost directly over S08. Ride the smoke up and glide left to check the ceiling just right of the door."],
  Ss10: ["Ts2","从东井向左下看，目标比矿石 S19 更靠右。回查黑水段时先看滑翔起点，再借气泡越过水面。","Look southwest of the east well, east of ore S19. Check the takeoff ledge before gliding and bouncing across the dark water."],
  Ss11: ["Gs3","从矿石向左看，S11 与矿石近乎同高。点燃余烬后先查横向通道，再乘气流去上方暗洞取矿。","Look west of the ore at nearly the same height. Check the side passage before riding the updraft to the ore cave."],
  Ss12: ["Rs1a","位于试炼起点以东，几乎与起点同高。在 S11 上方核对树枝高度，别沿试炼路线一直爬向终点。","East of the trial start at almost the same height. Check the branches above S11 before climbing toward the trial finish."],
  Ss13: ["Hs1","从东井借气流上升，走右路越过缺口，在平台末端下落。经过战斗神殿继续向右，贴墙走进暗洞。","Ride the updraft from the east well, take the right path, cross the gap and drop at the end. Walk into the wall beyond the shrine on the right."],
  Ss14: ["Ks1","悲泣山脊的炮弹跳跃树左上方，几乎与树同高。先对齐树顶附近的金圈，再查更高的 S15。","Just northwest of the Launch tree on Weeping Ridge, almost level with the tree. Check this ring before climbing higher for S15."],
  Ss15: ["Ks1","森林清单最高的一枚，在炮弹跳跃树右上方。取得能力后向右上调整发射角度，核对树和山脊矿石之间的高度。","Highest ring on the Woods list, northeast of the Launch tree. Aim up and right after learning Launch and check between the elevations of the tree and ridge ore."],
};
exports.card=(id,index,point,t)=>{
  const [anchor,zh,en]=checks[id],m=index.get(anchor);
  return '<p class="ori-woods-check">'+point(m)+' '+m.label[t('zh','en')]+' · '+t(zh,en)+'</p>';
};
exports.route=(items,link,t)=>{
  const groups=[
    ['入口与西井','Entrance and west well',[1,2,3,4]],
    ['与库同行 · 从低到高','With Ku · Low to high',[5,6,7,8,9]],
    ['东井与试炼','East well and trial',[10,11,12]],
    ['神殿右侧','Beyond the shrine',[13]],
    ['悲泣山脊','Weeping Ridge',[14,15]]
  ];
  return '<p>'+t('烟柱段按金圈高度排列。扇开落叶后再换层，部分落叶与编号的对应关系仍待实机确认。S14 和 S15 留到后期登上山脊时收取。','The plume group follows pin height. Clear leaves before changing levels. Some leaf piles still need in-game checks against the numbers. Save S14 and S15 for the later ridge ascent.')+'</p><ul class="ori-light ori-woods-groups">'+
    groups.map(([zh,en,nums])=>'<li>'+t(zh,en)+' · '+nums.map(n=>link(items.find(m=>m.id==='m_Ss'+n),true)).join(' ')+'</li>').join('')+
    '</ul><p><a href="https://www.neoseeker.com/ori-and-the-will-of-the-wisps/Silent_Woods">Neoseeker</a> · <a href="https://gamerwalkthroughs.com/ori-and-the-will-of-the-wisps/silent-woods/">Gamer Walkthroughs</a></p>';
};
