// Landmark IDs refer to the same map data as the collection cards.
const checks={
  Si1:['Li1','西端高处。对照生命碎片的位置，继续向左上查看。下方两枚光球在更靠近地穴的低层。','Check the high western end, above and left of the life fragment. The other two western pins are lower down toward the Burrows.'],
  Si2:['Ai1','地穴入口上层。以生命契约为参照，往左下核对第一处金圈。先记住这一层的墙形，再查更低的 I03。','Use Life Pact as a reference. Look southwest for the upper of two western rings. Note the wall profile before checking I03 below.'],
  Si3:['Tm1','午夜地牢井在下方偏右。若已经走到铃花入口，先回看沼泽一侧的上层，再与 I02 对照。','The Burrows well lies southeast. At the bell entrance, check the upper passage on the marsh side and compare it with I02.'],
  Si4:['Ii1a','从西侧楔石往右下核对低处。沿尖刺竖井下到底时，先打破右边的木枝，再往左迎战。','Look southeast of the western keystone. At the foot of the spike shaft, break the sticks on the right before heading left into the fight.'],
  Si5:['Ii1b','拿到火把后沿托克左边的墙攀上去，穿过木桥下落，烧开左侧木障。若看到更低的金圈，那是 I04。','With the torch, climb the wall left of Tokk and drop through the bridge. Burn the wooden barrier on the left. The lower ring is I04.'],
  Si6:['Ti1','从起始井向西看，金圈与井几乎同高。先查这一层，再往下找韧性碎片，避免把两处标记混在一起。','Look west from the starting well at nearly the same height. Check this level before dropping toward Resilience.'],
  Si7:['Ti1','井东紧邻的两个点中，先查离井较近的一个。沿途若遇到会塌的横木，先检查木头左侧的凹口。','Check the nearer of the two pins east of the well. At the collapsing log, inspect the recess on the left before dropping.'],
  Si8:['Li2','与 I07 相距很近，但位置偏右下。对照上方的生命碎片，查它左下方的通道，确认两个光球分别入账。','Just below and right of I07. Check the passage southwest of the life fragment and mark the two pickups separately.'],
  Si9:['CLi1','在制图师左边，接近同一高度。初次看到向下穿过薄木台的提示时，先往右进暗洞取光球，再回木台下落。','Look west of Lupo at about his height. At the first drop-through prompt, step right into the concealed pocket before dropping through the platform.'],
  Si10:['Ai3','鲁莽碎片以东、巢穴大门上方。豪尔退走后向左穿过燃烧残骸，进洞先查左下角，再往右下避刺。','East of Reckless and above the den gate. After Howl retreats, cross the burning debris to the left. Check the lower-left recess in the cave before dropping right past spikes.'],
  Si11:['Ki3','精灵之刃树左下方，巢穴井左上方。从树返回时检查这两处之间的平台，别沿右墙一路爬向磁力碎片。','Below and left of Spirit Edge, above and left of the den well. Check the platforms between them before climbing the right wall toward Magnet.'],
  Si12:['Ki4','二段跳树右边几乎同高。拿到能力后先往右查树旁的低层，再回上方检查吸附碎片。','Almost level with the Double Jump tree on its right. Check the lower passage after learning the skill, then return above for Sticky.'],
  Si13:['Ri1a','位于试炼起点左上方。先按试炼石座确定横向位置，向上核对金圈。更高的蓝色点是能量碎片。','Look above and left of the trial start. Align with the pedestal before checking overhead. The higher blue marker is an energy fragment.'],
  Si14:['Ki5','弓树左侧，与树几乎同高。先查左边，再操作升降台。树右边的能量碎片需另行收取。','Check immediately west of the Spirit Arc tree before operating the lift. The energy fragment east of the tree is a separate pickup.'],
  Si15:['Ji1','第一扇大门右上方，制图师偏东。对照门顶高度找上层凹口，别把门下方的恢复树当成目标。','Above and right of the first gate, east of Lupo. Check the upper recess against the top of the gate. Regenerate is on the lower level.'],
  Si16:['Hi2','从奥菲尔下方的战斗神殿向右下对照金圈。神殿首胜给碎片槽，完成战斗后还要单独核对光球。','Check southeast of the combat shrine below Opher. Winning the shrine grants a shard slot. Check the nearby Spirit Light separately.']
};
module.exports=(id,index,point,t)=>{
  const [anchor,zh,en]=checks[id];
  const m=index.get(anchor);
  return '<p class="ori-marsh-check">'+point(m)+' '+m.label[t('zh','en')]+' · '+t(zh,en)+'</p>';
};
