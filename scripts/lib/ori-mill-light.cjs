const checks={
  Sw1: ["Tw1","从顶层井看左上方，先查离井近的金圈。再往上是林地清单的 G18，两处分别勾选。","Check just above and left of the upper well. The higher ring is G18 in the Glades list. Mark each separately."],
  Sw2: ["Tw1","井右侧略低处。向右找神秘种子时，先核对井和种子之间靠井的这一枚。","Slightly below and east of the well. On the way toward the seed, check the ring closer to the well first."],
  Sw3: ["Gw7","以顶层两块矿石为参照，金圈在 W28 左下、W27 左上。不要只检查井台所在高度。","Use the two upper ore pins as guides. Look below and left of W28 but above and left of W27, one level below the well."],
  Sw4: ["CLw1","制图师右上方。W04 与 W05 几乎竖直对齐，先核对高于商人的一枚，再往下找另一枚。","Northeast of Lupo. W04 and W05 line up vertically. Check the one above the map seller before descending."],
  Sw5: ["Ew3","能量碎片左下、制图师右下。向下跳之前先检查右侧凹处，别把上方 W04 重复计入。","Below the gap between Lupo and the energy fragment. Inspect the recess on the right before dropping and distinguish it from W04 above."],
  Sw6: ["Kw1","与抓钩树几乎同高，位于树右侧。对照下方 W08，先看这一层的轮缘和通道。","East of Grapple at nearly the same height. Inspect the wheel rim and passage here before checking W08 below."],
  Sw7: ["Kw1","抓钩树右上。学会抓钩后，抓树上的挂点，跳到右墙，沿墙爬进上方暗室。","Northeast of Grapple. After gaining the ability, pull up from the tree hook, jump to the right wall and climb to the hidden room above."],
  Sw8: ["Kw1","树右下方，与 W06 横向位置几乎相同。沿转轮下缘移动时，先看清下方挂点再松手。","Southeast of the tree, almost directly below W06. Follow the underside of the wheel and locate the next hook before letting go."],
  Sw9: ["Aw3","本区最西点，在荆棘碎片上方。沿第一扇大门左侧下坑时先看半途，坑底才是碎片。","The westernmost ring sits above Thorn. Check partway down the pit left of the first large door before descending to the shard."],
  Sw10: ["Lw1","生命碎片左上，低于 W08。借蓝花回到门顶附近时，先向左查看，再去拿右下方的生命碎片。","Northwest of the life fragment, below W08. Look left when grappling back above the door before collecting the fragment to the southeast."],
  Sw11: ["Gw5","在矿石正下方略偏右。对照上层矿石和下方生命收割碎片，查两者之间靠左的金圈。","Just below and right of the ore. Look between the ore above and Life Harvest below, toward the ore side."],
  Sw12: ["Aw2","生命收割右上，接近试炼终点所在高度。先沿高处核对，落到碎片平台后再抬头看右侧。","Northeast of Life Harvest, close to the finish line’s height. Check the high passage or look up and right from the shard platform."],
  Sw13: ["Rw1a","从试炼起点向左看，金圈比起点略低。下方还叠着能量碎片，先核对与起点同层的目标。","Look just below and west of the trial start. The energy fragment lies farther down, so check near the start’s elevation first."],
  Sw14: ["Gw4","矿石右下方，介于矿石与水下能量碎片之间。沿下层回查时，先搜水面附近再下潜。","Southeast of the ore, between it and the submerged energy fragment. Check near the surface before diving."],
  Sw15: ["Ew2","本区最低点。在底层门旁斜坡下找到洞口，净水后再探水道。金圈在能量碎片左上方。","Lowest ring in the area. Find the cave below the ramp by the bottom door and revisit after purification. Look northwest of the energy fragment."],
  Sw16: ["Gw3","从东侧矿石向左上看。与 W15 相比更靠右、位置稍高，净水回访时别漏掉东侧这一段。","Northwest of the eastern ore. This ring is farther east and slightly higher than W15. Recheck this side after purification."],
};
exports.card=(id,index,point,t)=>{
  const [anchor,zh,en]=checks[id],m=index.get(anchor);
  return '<p class="ori-mill-check">'+point(m)+' '+m.label[t('zh','en')]+' · '+t(zh,en)+'</p>';
};
exports.route=(items,link,t)=>{
  const groups=[
    ['底门与水道','Bottom door and channels',[14,16,15]],
    ['抓钩树与轮缘','Grapple and wheels',[9,7,6,8,10]],
    ['制图师上下层','Above and below Lupo',[4,5]],
    ['大厅与试炼','Main hall and trial',[11,12,13]],
    ['顶层井','Upper well',[1,2,3]]
  ];
  return '<p>'+t('进门后先对照门内地图。转轮房可借中间轮子弹到房顶找光球。拿到抓钩后检查树右上暗室，净水后再查底层水道。分组按底图位置整理，部分入口与编号尚待实机核对。','Check the interior map after each doorway. Ride the middle wheel to the ceiling for a pickup. With Grapple, check the room above the tree on the right. Revisit lower channels after purification. Groups follow map positions. Some entrances still need in-game confirmation.')+'</p><ul class="ori-light ori-mill-groups">'+
    groups.map(([zh,en,nums])=>'<li>'+t(zh,en)+' · '+nums.map(n=>link(items.find(m=>m.id==='m_Sw'+n),true)).join(' ')+'</li>').join('')+
    '</ul><p><a href="https://www.neoseeker.com/ori-and-the-will-of-the-wisps/The_Wellspring">Neoseeker</a> · <a href="https://gamerwalkthroughs.com/ori-and-the-will-of-the-wisps/the-wellspring/">Gamer Walkthroughs</a></p>';
};
