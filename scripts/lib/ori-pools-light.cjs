const checks={
  Sl1: ["Tl2","西井下方，三枚中最低。学会挖掘后回西井，从左侧潜水，检查沙层后的暗道。","Lowest of the three rings at the west well. Return with Burrow, dive to the left and check the passage behind the sand."],
  Sl2: ["Tl2","西井略偏右上，离井台最近。先贴着平台边缘对照金圈，再检查上方暗格，避免和 L03 重复勾选。","The closest ring to the west well is just above and right of it. Check the platform edge before searching the higher recess for L03."],
  Sl3: ["Tl2","井上方偏左。从左侧水面向上冲出，接二段跳探入井台上方的隐藏空间。","Above and slightly left of the well. Swim Dash up from the water on the left and double jump into the recess overhead."],
  Sl4: ["El3","西北能量碎片正下方，与 L06 高度相近。对照蓝色碎片向下找，别把井台上的 L03 算在这里。","Look directly below the northwest energy fragment, near the height of L06. This is much higher than L03 above the well."],
  Sl5: ["Il1a","最西侧楔石上方的一对金圈中较高的一枚。沿气泡升高时，从桥面上方先看右侧。","Higher of the two rings above the westernmost keystone. As you rise on bubbles, look right from above the bridge."],
  Sl6: ["Il1a","与 L05 很近，略偏左下。走到木桥时向下穿过桥面，避开鱼群，检查桥底。","Just southwest of L05. Drop through the wooden bridge and check underneath while avoiding the fish."],
  Sl7: ["Kl1","水下冲刺树左上方。站在树左边，朝头顶缺口抛光球，跳起用猛击借力进入。","Above and left of the Swim Dash tree. Toss Light Burst up from the left of the trunk and Bash into the opening."],
  Sl8: ["Jl1","楔石门下方。学会水下冲刺后从树旁潜向左下，迎着水流冲进去，搜完再返回上层。","Below the keystone gate. After learning Swim Dash, dive southwest of the tree and dash against the current before returning above."],
  Sl9: ["CLl1","制图师左下方，比试炼起点低。沿下层水道查找，遇到压石时先引它落下，退回安全处等它抬起。","Southwest of Lupo, below the trial start. In the lower channel, bait the crusher and retreat until it rises."],
  Sl10: ["CLl1","制图师左边，几乎与他同高。先触发蓝色机关放出鱿鱼，引到右上方紫墙旁，用猛击把它弹向墙面，再爬出水面。","Just west of Lupo at his height. Open the squid gate with the blue switch, lure the squid to the upper-right purple wall and Bash it into the barrier. Climb out."],
  Sl11: ["Ll1","生命碎片右侧、东井左上方。从紫墙附近沿左壁下落时，先看通往入口的水道，再落回井台。","East of the life fragment and northwest of the east well. On the descent by the purple wall, inspect the return channel before dropping to the well."],
  Sl12: ["Gl2","降水房矿石右上方。水位降低后先看冒泡处的两侧和露出的墙面，再查下面的 L13。","Northeast of the ore in the drainage room. Check both sides of the bubble stream and the exposed walls before descending toward L13."],
  Sl13: ["Gl2","矿石右下方。两枚横向并排的光球中，这是靠近东井的左点。下潜后先向西核对。","Southeast of the ore. This is the left of two nearly level rings, closer to the east well. Look west after diving."],
  Sl14: ["Gl1","与 L13 几乎同高，位于另一块矿石左下。沿水道向东回查，若水流把你推回，取得水下冲刺后再来。","Nearly level with L13, southwest of the next ore. Check east along the channel. Return with Swim Dash if the current pushes you back."],
  Sl15: ["Gl1","本区最低的金圈，在托克附近矿石的右下方。检查下层积水和转角，别只追着气泡上升。","Lowest ring in the Pools, southeast of the ore near Tokk. Check submerged corners before following the bubbles up."],
  Sl16: ["El1","入口能量碎片左上方。遇到转轮时引植物的弹丸击破上方堵塞物，借转轮升高检查右墙。","Northwest of the entrance energy fragment. At the wheel, lure a plant shot into the obstruction above and ride the wheel up to inspect the right wall."],
  Sl17: ["El1","入口能量碎片右上方。下水前先检查上层枝叶背后，水下左侧薄墙内的蓝色碎片另算。","Northeast of the entrance energy fragment. Check behind the foliage before diving. The blue fragment behind the weak underwater wall is separate."],
  Sl18: ["Ll3","从水磨坊方向进入时最靠东的金圈，在生命碎片右边。先沿入口水道看两侧凹口，再往西找 L17。","Easternmost ring on the approach from the mill, right of the life fragment. Check the recesses along the entrance channel before heading west to L17."],
};
exports.card=(id,index,point,t)=>{
  const [anchor,zh,en]=checks[id],m=index.get(anchor);
  return '<p class="ori-pools-check">'+point(m)+' '+m.label[t('zh','en')]+' · '+t(zh,en)+'</p>';
};
exports.route=(items,link,t)=>{
  const groups=[
    ['磨坊入口与转轮','Mill entrance and wheel',[18,17,16]],
    ['降水房与东井','Drainage room and east well',[15,14,13,12,11]],
    ['制图师与冲刺树','Lupo and Swim Dash',[10,9,8,7]],
    ['楔石与木桥','Keystones and bridge',[6,5,4]],
    ['西井 · 从井台到高处，最后钻沙','West well · Ledge, overhead recess, then sand',[2,3,1]]
  ];
  return '<p>'+t('由东向西分段查漏。逆流水道留到学会水下冲刺后，西井沙层还需挖掘。金圈按底图定位，部分机关与编号的对应关系仍待实机核对。','Sweep from east to west. Return with Swim Dash for strong currents and Burrow for the sand by the west well. Pins follow the map. Some puzzle locations still need in-game confirmation against the numbers.')+'</p><ul class="ori-light ori-pools-groups">'+
    groups.map(([zh,en,nums])=>'<li>'+t(zh,en)+' · '+nums.map(n=>link(items.find(m=>m.id==='m_Sl'+n),true)).join(' ')+'</li>').join('')+
    '</ul><p><a href="https://www.neoseeker.com/ori-and-the-will-of-the-wisps/Luma_Pools">Neoseeker · Luma Pools</a></p>';
};
