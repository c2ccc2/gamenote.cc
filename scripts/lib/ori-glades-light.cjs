const checks={
  Sg1: ["Hg1","神殿正下方，靠近西侧水道。先以神殿为竖向参照，再看下层。净水后再查水下支路。","Directly below the shrine near the western channel. Line up with the shrine, check the lower level and revisit submerged paths after purification."],
  Sg2: ["Gg4","矿石下方有两个几乎重合的点。G02 是下面那枚，从水道回查时先核对这一层。","Two rings line up below the ore. G02 is the lower one. Check it first when returning from the waterway."],
  Sg3: ["Gg4","从矿石稍向左下看，先查靠近矿石的上层金圈。若已经降到 G02，回头检查头顶平台。","Look just southwest of the ore for the upper ring. If you have descended to G02, check the ledge overhead."],
  Sg4: ["Gg4","从矿石向右下看，目标在西侧三枚光球和商人洞穴之间。回城时在进入洞穴前核对。","Look southeast of the ore, between the western cluster and the merchant cave. Check before entering the cave on your way back."],
  Sg5: ["Ag1","以交宝石的商人为参照，先查正上方。不要急着砸开洞内地板，先对照上层金圈。","Check above the gem trader first. Compare the upper ring before smashing through the cave floor."],
  Sg6: ["Ag1","与交宝石位置几乎同高，略偏右。找要帽子的莫基时顺路查看，洞内石地板可用精灵重击打破。","Just east of the gem handoff at about the same height. Look around the Moki seeking a hat. Spirit Smash breaks the stone floor inside the cave."],
  Sg7: ["Gg2","矿石右侧偏上，位于商人和井之间的高处。抓钩到手后从树枝上方回看，不要只搜洞底。","Above and east of the ore, high between the merchant and the well. Return with Grapple to inspect the branches above the cave."],
  Sg8: ["Lg2","在生命碎片正下方、电弧正上方。与右边 G12 几乎同高，先找更贴近生命碎片的左点。","Directly below the life fragment and above Arcing. Of the pair at this height, take the left pin closer to the life fragment."],
  Sg9: ["Kg1","先祖之光标记下方偏右。沿树根向下查时先核对靠树的金圈，再看右下角的 G10。","Just southeast of the Ancestral Light marker. Check the ring nearest the roots before looking lower right for G10."],
  Sg10: ["Kg1","树下两枚中较低的一枚，也是村庄主区最低点。地下岔路被荆棘封住时先请格罗姆清理。","The lower of the two rings under the tree and the lowest in the village. Ask Grom to clear thorns if they block the tunnels."],
  Sg11: ["Tg1","井右下方最近的金圈。回村后先看井台下方，再往东沿地下通道找 G13。","The first ring southeast of the well. Check beneath the well platform before looking farther east toward G13."],
  Sg12: ["Tg1","与井几乎在同一竖线上。先对齐井心再向上找，左边紧挨着的另一枚是 G08。","Almost directly above the well. Align with its center before climbing. The neighboring ring on the left is G08."],
  Sg13: ["CLg1","在制图师住宅西侧，靠近井和住宅之间的中段。沿地下通道往东时先查这枚，再查屋旁的 G17。","West of Lupo’s house, midway between it and the well. Check here before continuing east toward G17 by the house."],
  Sg14: ["Ag3","恩赐下方偏右。以制图师为下界，从屋顶向上数，先看高处三枚中的最低一枚。","Southeast of Bounty. Use Lupo as the lower reference and check the lowest of the three elevated rings above the house."],
  Sg15: ["Ag3","在恩赐右下侧，与碎片接近同高。上方还有 G16，切换平台前先对照小图里的金圈。","Just southeast of Bounty at nearly the same height. Check the inset before climbing to G16 above."],
  Sg16: ["Eg1","贴近能量碎片左侧，金圈和蓝色标记容易重叠。住宅建好后进屋核对两种收集物，分别勾选。","Immediately west of the energy fragment. The two markers can overlap. After building the homes, inspect the house and track each pickup separately."],
  Sg17: ["CLg1","制图师左边，几乎与他同高。从井往东进入地下通道，抵达住宅前先查门口附近。","Just west of Lupo at his height. Follow the tunnels east from the well and check near the entrance to his home."],
  Sg18: ["Sw1","跨区点。以泉源顶层井 W34 定位，井左上较近的是 W01，再往上才是 G18。两枚分属不同清单，按金圈高度核对。","Cross-area pin. Use the upper mill well W34. W01 is just above and left of it, while G18 is higher. Compare the two rings before marking either area."],
};
exports.card=(id,index,point,t)=>{
  const [anchor,zh,en]=checks[id],m=index.get(anchor);
  return '<p class="ori-glades-check">'+point(m)+' '+m.label[t('zh','en')]+' · '+t(zh,en)+'</p>';
};
exports.route=(items,link,t)=>{
  const groups=[
    ['井台与树根','Well and roots',[11,12,8,9,10]],
    ['东侧住宅','Eastern homes',[13,17,14,15,16]],
    ['商人洞穴','Merchant cave',[6,5,7]],
    ['西侧水道','Western channel',[4,3,2,1]],
    ['磨坊上层','Upper mill',[18]]
  ];
  return '<p>'+t('从林地井 G32 分段检查。G18 沿用林地编号，位置靠近泉源井 W34。方位按底图标注，部分入口仍待实机核对。','Work outward from G32. G18 retains its Glades number but lies near the mill well W34. Directions follow the map. Some entrances still need in-game confirmation.')+'</p><ul class="ori-light ori-glades-groups">'+
    groups.map(([zh,en,nums])=>'<li>'+t(zh,en)+' · '+nums.map(n=>link(items.find(m=>m.id==='m_Sg'+n),true)).join(' ')+'</li>').join('')+
    '</ul><p><a href="https://gamerwalkthroughs.com/ori-and-the-will-of-the-wisps/wellspring-glades/">Gamer Walkthroughs · Wellspring Glades</a></p>';
};
