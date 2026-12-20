const tips={
  i: ["从起始井往西核对池岸，净水后再下潜。回东侧时把巢穴底部和上层木架分开查，遇到沙层等学会挖掘再来。","Check the banks west of the starting well and dive after restoring clean water. On the east side, sweep the den floor separately from the platforms above. Save sand pockets for Burrow."],
  k: ["先顺降水路线下行，沿途记下头顶的凹口。学会冲刺和猛击后反向上爬，用来弹垫高，最后检查夸洛克下方的水道。","Follow the draining chambers down and note overhead recesses. Climb back with Dash and Bash, using incoming shots for height. Check the water below Kwolok after purification."],
  g: ["以村庄为界，先查东侧地面，再向西检查住宅屋顶。高处够不到时先找格罗姆扩建住宅，水下支路留到修复磨坊后。","Start east of the village at ground level, then sweep west across the roofs. Ask Grom to expand the homes for extra footholds. Return to submerged paths after repairing the mill."],
  w: ["从底门起逐层进出，出门先看门框上方。拿到抓钩后沿蓝苔轮上行，净水后再回大厅底部搜水下转轮。","Work upward from the lowest door, checking above each doorway as you exit. Grapple up the mossy wheels, then return to the submerged wheel at the bottom after purification."],
  s: ["第一遍沿森林横道向东，遇到上下重叠的金圈先查下层。与库同行时利用烟柱升高，后期取得发射后再回查山脊高处。","Sweep east along the forest floor and check the lower of any stacked rings first. Ride smoke columns with Ku. Revisit the ridge heights once you have Launch."],
  m: ["本区只有一个固定点。先用入口钟谜打开通道，进传送口后对照出口的墙形和小图，确认所在房间再找金圈。","There is one fixed pickup here. Solve the entrance bells, then match the walls at each portal exit to the inset before searching for the ring."],
  l: ["从东侧入口向西游，先查冒泡处两侧的水下凹口。学会水下冲刺后原路返回，从水面正下方垂直冲出，检查池顶。","Swim west from the eastern entrance and inspect recesses beside bubble streams. Retrace the pools with Swim Dash, bursting straight through the surface to inspect overhead ledges."],
  b: ["沿冰瀑往上时，先查火盆旁能向下穿过的树枝。学会灵光迸射后从高处折返，点燃灯笼融冰，再查原先封住的岔口。","On the way up the frozen falls, check branches beneath braziers for drop-through paths. Return downhill with Light Burst, lighting lanterns to thaw blocked branches."],
  d: ["从入口沿亮点推进，先查吊台上方。取得闪光后再离开光源搜索两侧暗墙，能量不足时退回亮处。击败莫拉后再查深水通道。","Follow the lights inward and check above moving platforms. With Flash, search dark side walls and retreat to light before energy runs out. Dive into the deep channels after Mora."],
  t: ["从西侧沙桥到挖掘树，学会挖掘后先折回入口沙层，再向东推进。遇到分叉先走下支，回到原岔口再钻上支。","Travel from the western sand bridge to the Burrow tree. Double back for the sand pockets near the entrance, then head east. At each fork clear the lower tunnel before returning for the upper one."],
  e: ["以中央通道为起点，每查完一条支路就返回。进转轮前记下入口方向，出传送门后重新对照小图，分开检查出口两侧。","Return to the central passage after each branch. Note the entrance before entering a wheel. After a portal, match the inset again and check both sides of the exit."],
};

module.exports=function lightRoute(code,items,t){
  const link=(m,track=false)=>'<a '+(track?'data-light ':'')+'href="#'+m.id.slice(2)+'">'+m.num+'</a>';
  const edge=(axis,sign)=>items.reduce((a,b)=>sign*a[axis]>sign*b[axis]?a:b);
  const limits=items.length===1?link(items[0]):[
    [t('最西','West'),'px',-1],[t('最东','East'),'px',1],
    [t('最高','Top'),'py',-1],[t('最低','Bottom'),'py',1]
  ].map(([name,axis,sign])=>name+' '+link(edge(axis,sign))).join(' · ');
  const marsh=code==='i'?'<p>'+t('开场往右爬上第一棵树，先向下看，捡走树下的光球。下列地标按底图相对位置标注，部分流程提示与编号尚待实机核对。开场与巢穴流程参考','At the start, climb the first tree to the right and drop below it for the orb. Landmarks use map coordinates. Some walkthrough steps still need in-game confirmation against pin numbers. Opening and den references')+' · <a href="https://gamerwalkthroughs.com/ori-and-the-will-of-the-wisps/inkwater-marsh/">Gamer Walkthroughs</a> · <a href="https://www.neoseeker.com/ori-and-the-will-of-the-wisps/Inkwater_Marsh">Neoseeker</a></p>':'';
  const hollow=code==='k'?'<p>'+t('按地标分段查漏。方向来自底图，机关走法是沿途提示，部分编号与实际入口仍待实机核对。','Check by landmark. Directions follow the map. The puzzle tips cover the surrounding route. Some entrances still need in-game checks against the pins.')+'</p><ul class="ori-light ori-hollow-groups">'+
    [['推石与降水','Boulder and drainage',[1,2]],['冲刺树与回程','Dash and return climb',[6,5,4,3]],['井与矿石','Well and ore',[7,8]],['猛击树与上层','Bash and upper passages',[11,9,10,12]],['夸洛克附近','Near Kwolok',[13,14]]].map(([a,b,nums])=>'<li>'+t(a,b)+' · '+nums.map(n=>link(items.find(m=>m.id==='m_Sk'+n),true)).join(' ')+'</li>').join('')+
    '</ul><p><a href="https://www.neoseeker.com/ori-and-the-will-of-the-wisps/Kwolok%27s_Hollow">Neoseeker</a> · <a href="https://gamerwalkthroughs.com/ori-and-the-will-of-the-wisps/kwoloks-hollow/">Gamer Walkthroughs</a></p>':'';
  const area={g:require('./ori-glades-light.cjs'),w:require('./ori-mill-light.cjs'),s:require('./ori-woods-light.cjs'),l:require('./ori-pools-light.cjs'),b:require('./ori-reach-light.cjs')}[code];
  return '<div class="ori-light-route"><p><strong>'+t('建议回收顺序','Suggested sweep')+'</strong> · '+t(...tips[code])+'</p><p>'+t('本区点位边界','Outer pins')+' · '+limits+'</p></div>'+marsh+hollow+(area?area.route(items,link,t):require('./ori-light-checks.cjs').route(code,items,link,t));
};
