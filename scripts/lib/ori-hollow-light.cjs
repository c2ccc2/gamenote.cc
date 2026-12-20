// Groups are keyed by stable marker IDs. Directions describe map positions.
const checks={
  Sk1:['Ak1','高速射击左上方，靠近沼泽边界。先找最西面的金圈，再向东核对同一高度的 K02。','Look northwest of Quickshot at the marsh boundary. Check the westernmost ring before moving east to K02 at nearly the same height.'],
  Sk2:['Ak1','这枚在高速射击正上方。回到推石机关附近，从解谜用的蓝靶下方落下，先查看左岔，再回主路。','Look directly above Quickshot. Back at the boulder puzzle, drop below the blue switch and check the left branch before returning to the main passage.'],
  Sk3:['Kk1','冲刺树上方有两枚几乎对齐的光球，这是较高的一枚。回程爬到路线向左转时，先看右侧缺口，二段跳接冲刺试探落点。','This is the higher of two rings almost directly above Dash. Where the return climb bends left, look for an opening on the right and double jump into a dash.'],
  Sk4:['Kk1','从冲刺树往左上看，先核对离树较近的金圈。回程遇到左侧看似封死的墙面时，贴墙走一次，检查暗洞。','Look just northwest of Dash for the lower ring. On the climb back, walk into the apparent dead end on the left to check for a concealed cave.'],
  Sk5:['Kk2','猛击树右下方，位于冲刺树和猛击树之间的高度。若从冲刺树过来，穿过右侧压石后先查上行段，别直接折回制图师处。','Southeast of Bash, between the heights of the two ability trees. From Dash, pass the crushers to the right and inspect the ascent before returning to Lupo.'],
  Sk6:['Kk1','地穴最低的一枚，紧靠冲刺树右边。等压石抬起再冲过，先检查贴地的凹处，再往上爬找 K05。','The lowest pin in the Hollow lies just east of Dash. Wait for the crushers to rise, dash through and inspect the floor recesses before climbing toward K05.'],
  Sk7:['Gk1','从井向右上看，矿石下方偏右是 K07。若已爬到矿石高度，回看脚下的平台，再往右找 K08。','Look northeast of the well, just below and right of the ore. At ore height, check the ledge beneath you before looking east for K08.'],
  Sk8:['Gk1','矿石右侧的第二枚，比 K07 略高。把矿石和两枚光球分开核对，击破石墙取矿后仍要查看右侧。','The second ring east of the ore sits slightly above K07. Check the right side after breaking the ore wall and count both orbs separately.'],
  Sk9:['Ek3','在能量碎片左上、猛击树右上。由树向上时借光点抬升，遇紫色石障就等来弹，用猛击把弹丸送向障碍。','Northwest of the energy fragment and northeast of Bash. Bash off the lights on the ascent and redirect an incoming shot into the purple barrier.'],
  Sk10:['Ek3','本区最高的金圈，在能量碎片右上方。若已经沿水道下潜找蓝色碎片，返回高处检查上层，不要继续向下。','The highest ring lies northeast of the energy fragment. If you dived for the blue fragment, return to the upper passage instead of swimming deeper.'],
  Sk11:['Kk2','从猛击树往左上看。先借光点升到树上方的墙边，再向左二段跳接冲刺，检查上方小平台。','Look just northwest of Bash. Launch off a light toward the wall above the tree, then double jump and dash left to check the small ledge.'],
  Sk12:['Lk3','在生命碎片上方偏右。猛击开路后拉杆过门，先沿第一条竖道上爬，核对红色碎片上方，再往东去见夸洛克。','Above and just east of the life fragment. Pull the lever after the Bash climb, pass the door and check the first shaft above the red fragment before going east to Kwolok.'],
  Sk13:['Wk1','森林之声正下方，东端两枚光球中靠左的一枚。先对齐灵光标记，再查下方。右下方还有 K14。','The left ring of the eastern pair is directly below the Voice of the Forest. Align with the wisp marker and check underneath. K14 is farther down and right.'],
  Sk14:['Kk3','本区最东的一枚，在扇动标记下方。净水后从夸洛克下方入水，向右上检查水室时，分清金圈和更靠东的矿石。','The easternmost ring is below Flap. After purification, dive beneath Kwolok. When checking the upper-right side of the pool, distinguish this pin from the ore farther east.']
};
module.exports=(id,index,point,t)=>{
  const [anchor,zh,en]=checks[id],m=index.get(anchor);
  return '<p class="ori-hollow-check">'+point(m)+' '+m.label[t('zh','en')]+' · '+t(zh,en)+'</p>';
};
