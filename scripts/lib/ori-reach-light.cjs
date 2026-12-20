const checks={
  Sb1: ["Gb1","入口下层，位于西端矿石右下。推下巨石砸断树枝后，从开口落下，扇出火球，用猛击把火球送向左侧冰墙。","Below and east of the western ore. Drop through the branch broken by the boulder. Fan a fireball from the pot and Bash it into the ice on the left."],
  Sb2: ["Gb1","本区最西的光球，紧靠矿石左侧。回访时点亮冰瀑顶端的灯笼，沿融开的通道向左搜索。","The westernmost ring is just left of the ore. On your return, light the lantern above the frozen falls and search the newly opened passage to the left."],
  Sb3: ["Gb1","矿石右上方，比 B04 高。沿食人花上攀时别在花口停留，跳向左侧垂藤，借藤上升看高台。","Northeast of the ore and higher than B04. Jump off the snapping plant toward the hanging vine on the left and ride it up to inspect the ledge."],
  Sb4: ["Gb1","与西端矿石接近同高，在 B03 右下。爬回巨石原来的平台上方，等触手发射火球再借力上跳。","Nearly level with the ore, southeast of B03. Climb above the former boulder platform and Bash upward off a shot from the tentacle."],
  Sb5: ["CLb1","制图师左下方，入口低处两枚中偏左、较高的一枚。从下层火盆往回走时先看左壁的缺口。","Southwest of Lupo and the higher, western ring of the lower pair. Check the left wall on the return from the lower fire pot."],
  Sb6: ["CLb1","在 B05 右下，几乎与 B01 同高。沿底部通道向右探到尽头，遇到木板封墙就打破检查。","Southeast of B05, nearly level with B01. Follow the lower passage to its right end and break any wooden barrier you encounter."],
  Sb7: ["Gb2","矿石正下方两枚中较低的一枚，与制图师近乎同高。先以洞口为准横向找，别直接沿藤升到上层。","Lower of the two rings beneath the ore, almost level with Lupo. Check across from the cave opening before riding the vine upward."],
  Sb8: ["Gb2","在 B07 正上方。靠近制图师洞口的藤蔓时，从藤底向左跳接冲刺。高度不足可装备三段跳再试。","Directly above B07. At the vine near Lupo’s cave, jump from the lower tip and dash left. Equip Triple Jump if you fall short."],
  Sb9: ["Ab1","生命之力左下方。从碎片所在位置下落后立即向左冲刺，检查下方隐藏平台。","Southwest of Lifeforce. Drop from the shard location and dash left immediately to check the concealed ledge below."],
  Sb10: ["CLb1","制图师正下方。从垂藤跳进右侧洞口确认位置，再回藤上往下看，先核对洞底附近的金圈。","Immediately below Lupo. Locate the cave by jumping right from the vine, then return to the vine and look below the entrance."],
  Sb11: ["Lb1","本区最低的光球，位于生命碎片左下。点亮悬灯打开地板后，先用羽毛缓降检查下方，避开尖刺再乘风返回。","Lowest ring in the Reach, southwest of the life fragment. When the hanging torch opens the floor, glide down carefully past the spikes before riding the draft back up."],
  Sb12: ["Lb1","在 B11 右上，仍低于生命碎片。沿气流上升时找右壁没有尖刺的一小段，从那里滑进凹室。","Above and right of B11 but still below the life fragment. On the updraft, look for a gap in the spikes on the right wall and glide inside."],
  Sb13: ["Lb1","生命碎片左上方，位于下层两枚之上。先从风道上口查平台，再核对沙层。生命碎片需要挖掘，可留待以后。","Northwest of the life fragment and above the lower pair. Check the upper exit of the air shaft first. Save the buried life fragment for Burrow."],
  Sb14: ["Ib1a","第一组楔石下方、精灵之井右上。爬冰瀑到火盆旁时先看脚下能穿过的树枝，再向上搜楔石。","Below the first keystone and northeast of the well. At the pot above the frozen falls, check for a branch you can drop through before climbing for the stones."],
  Sb15: ["Ib1c","本区最高的光球，在尖刺旁楔石右下。借右侧树枝起跳，再用猛击借来弹升高，取楔石时顺路检查右上角。","Highest ring, southeast of the keystone by the spikes. Spring from the right branch and Bash off a projectile. Check the upper-right corner on the keystone run."],
  Sb16: ["Jb1","第一道楔石门右下方。开门后先核对门槛下方的金圈，再往右下找灵光迸射树。","Just southeast of the first gate. Check beneath the threshold before continuing toward the Light Burst tree."],
  Sb17: ["Db1","在神秘种子左边，几乎与技能树同高。离开树向右走，进小屋前先跳进沿途的小井找暗格。","West of the seed at nearly the same height as the ability tree. Walk right from the tree and jump into the small well before entering the house."],
  Sb18: ["Kb1","技能树左下方。先在树干左侧对齐金圈，回到树下时再核对右边的 B19。","Just southwest of the ability tree. Align with the left side of the trunk first, then check B19 on the opposite side."],
  Sb19: ["Kb1","技能树右下方，与 B18 几乎同高。向右去小屋前，先看树根右侧，别把靠近种子的 B17 算在这里。","Southeast of the tree and nearly level with B18. Check the right side of the roots before heading to the house. B17 is farther east by the seed."],
  Sb20: ["Ib2c","第二组楔石所在的下层岔路。金圈在这枚楔石右上方、分裂碎片右下方。往东开试炼门之前先核对。","On the lower fork with the second set of keystones. Check northeast of this stone and southeast of Fracture before proceeding east toward the trial."],
};
exports.card=(id,index,point,t)=>{
  const [anchor,zh,en]=checks[id],m=index.get(anchor);
  return '<p class="ori-reach-check">'+point(m)+' '+m.label[t('zh','en')]+' · '+t(zh,en)+'</p>';
};
exports.route=(items,link,t)=>{
  const groups=[
    ['入口与西坡','Entrance and west slope',[1,4,3,2,9]],
    ['制图师与垂藤','Lupo and the vine',[5,6,7,8,10]],
    ['冰瀑与第一道门','Frozen falls and first gate',[14,15,16]],
    ['灵光迸射树与小屋','Light Burst tree and cabin',[18,19,17]],
    ['融冰回访与下层风道','Thaw and revisit the lower shaft',[11,12,13,20]]
  ];
  return '<p>'+t('初次上山可从火盆扇出火球，再用猛击改变方向。学会灵光迸射后，回头点亮冰瀑灯笼和下层悬灯。分组按底图地标整理，部分机关与编号仍待实机核对。','On the first ascent, fan fireballs from pots and redirect them with Bash. Return with Light Burst to ignite the lantern above the falls and the hanging torch below. Groups follow map landmarks. Some puzzle locations still need in-game confirmation against the pins.')+'</p><ul class="ori-light ori-reach-groups">'+
    groups.map(([zh,en,nums])=>'<li>'+t(zh,en)+' · '+nums.map(n=>link(items.find(m=>m.id==='m_Sb'+n),true)).join(' ')+'</li>').join('')+
    '</ul><p><a href="https://www.neoseeker.com/ori-and-the-will-of-the-wisps/Baur%27s_Reach">Neoseeker</a> · <a href="https://gamerwalkthroughs.com/ori-and-the-will-of-the-wisps/baurs-reach/">Gamer Walkthroughs</a></p>';
};
