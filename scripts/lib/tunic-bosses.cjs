const {groups,regions,related}=require('./tunic-items.cjs');
const pages = new Map(groups.flatMap(group=>group[2]).map(page=>[page[0],page[3]]));
const bosses = {
 'guard-captain':[
 ['位置与准备','Location and preparation','东部森林通往东钟塔的通道。先取得英雄之墓的剑，木棍伤害较低。入场时留出空间将两名敌人分开。','On the route from East Forest to the eastern bell. Collect the sword first and use the open space to separate the two guards.'],
 ['近身攻击','Close combat','观察队长举剑，向其侧方滚动；小兵靠近时优先解决，避免同时被两把剑压制。','Watch the captain raise its sword, roll to the side and remove the smaller guard when it closes in.'],
 ['获胜之后','After victory','继续上行到东钟塔敲响第一座钟，再从上方返回主世界。','Continue upward, ring the eastern bell and take the upper route to the Overworld.']
 ],
 'garden-knight':[
 ['位置与装备','Location and preparation','西部花园出口前。说明书第19页提示攻击、防御达到3；提前取得匕首及适量炸弹。','Near the exit from West Garden. Manual page 19 suggests attack and defense of 3. Bring the dagger and some bombs.'],
 ['剑技和远程攻击','Sword and ranged attacks','三段横斩需要等完整连击结束；旋斩后往往接上挑。拉远时会发射连续三枚远程弹，侧向跑动避开。','Wait for the whole triple slash to finish. The rotating sword motion can lead into an upward blow. At range, move sideways to evade the three shots.'],
 ['反击节奏','Punish windows','每次结束动作打1–2剑后退开，魔法匕首能暂时冻结它，使你有机会补充攻击。缺体力时停止连砍。','Land one or two sword hits after recovery, then retreat. The ice dagger briefly freezes it for extra damage. Stop swinging when stamina runs low.'],
 ['获胜之后','After victory','前方道路通往西钟。两座钟均响起以后返回封印神殿。','The onward path leads to the western bell. Return to the Temple once both bells are rung.']
 ],
 'siege-engine':[
 ['位置与准备','Location and preparation','东部金库大门两侧的方尖碑均通电后即可进入，先在门后狐狸雕像恢复状态。建议携带剑、盾、魔杖、炸弹。','Activate both pylons by the vault gate and rest at the shrine beyond. Bring the sword, shield, wand and bombs.'],
 ['机体弱点与攻击窗口','Weak spots and openings','机体转向时向侧面跑动，利用它展开攻击或移动后的空档靠近。优先打后部发光弱点，正面受阻时不要强行继续输出。','Move to the flank as the machine turns, close during recovery and focus attacks on the glowing rear weak point. Disengage if blocked at the front.'],
 ['远程火力','Ranged fire','看见激光瞄准时持续横移，炸弹落地后离开范围。保持足够体力从大型机械腿旁撤走。','Strafe when the laser tracks you, clear bomb landing zones and save enough stamina to get away from the mechanical legs.'],
 ['获胜之后','After victory','收下首领掉落的机械部件，在场地附近装置使用，取得红色钥匙。','Collect the component dropped by the boss and use it at the nearby mechanism to obtain the red key.']
 ],
 'librarian':[
 ['位置与准备','Location and preparation','大图书馆屋顶。准备魔法球、魔杖和回复魔力的蓝果，在下方雕像休息。','On the Library roof. Bring the orb, wand and blue fruit, and rest at the shrine below.'],
 ['雷击与剑波','Lightning and energy waves','敌人消失时注意屋顶的落雷；蓄力后冲刺横斩时侧向闪避。紫色剑气经过后会留下危险区域，绕开地面残余能量。','Watch for lightning after the boss vanishes, evade sideways when it charges, and avoid residual energy left by purple projectiles.'],
 ['恢复输出','Recover and attack','魔法球拉近后短打并留体力，距离太远可用魔杖。召唤敌人出现时优先清除，以免被多个方向围攻。','Use the orb to bring it within striking range, attack briefly and preserve stamina. Use the wand at a distance; clear summoned enemies before they surround you.'],
 ['获胜之后','After victory','取得绿色钥匙，并检查大图书馆玻璃展示柜中的三个说明书纸页。','Collect the green key and check the three manual sheets inside the Library display cases.']
 ],
 'boss-scavenger':[
 ['位置与准备','Location and preparation','隐秘地底深处。带枪或魔法匕首、回复道具；装备清道夫面具便于沿途通行。','Deep within the Rooted Ziggurat. Bring the gun or dagger and recovery items; equip the mask for traversal.'],
 ['连击与冲击波','Combos and shockwaves','能量爪会进行连续横斩或远距离突进，跳起重砸后会形成方形冲击波。观察蓄力，向侧面闪避，不要一直靠盾硬接。','Energy claws perform short combos and lunges. An overhead slam sends out a square shockwave; evade sideways after the wind-up.'],
 ['枪火、炸弹和踢击','Gunfire, bombs and kicks','中距离警惕霰弹，远距离离开手雷落点。贴身过久会被快速踢退，格挡会消耗大量体力。','At mid-range watch for the shotgun, and move away from distant grenades. Staying close invites a quick kick that heavily drains blocking stamina.'],
 ['反击与掉落','Punish and reward','等重击或突进结束，短打后撤。敌人举盾时调整站位；战胜后取得蓝色钥匙。','Punish the end of a slam or lunge with a brief combo. Reposition when the shield is raised and collect the blue key upon victory.']
 ],
 'heir':[
 ['两次遭遇','Two encounters','三枚钥匙归还神殿后，从遥远彼岸中央平台进入首次战斗，剧情失败进入幽灵阶段。恢复六座英雄之墓属性之后再挑战最终战。','After returning all three keys, enter the first encounter from the central Far Shore pad. The story defeat leads to the ghost phase. Restore the six grave stats before returning.'],
 ['第一阶段','First phase','横斩通常连打数次，结束后才反击。前冲刺击闪向侧面；重砸发射地面冲击波，站在波与波之间。','Wait through multi-hit slashes before attacking. Evade to the side of thrusts and stand between the ground waves produced by slams.'],
 ['第二阶段','Second phase','第二段生命条的范围波和侵蚀地面更危险。保留月桂冠闪避次数，不要站在紫色残留区域。远离后重新接近时观察落点的光效。','The second health bar brings more dangerous waves and corruption. Save stamina for Laurels dodges and move away from purple residue. Watch landing markers while closing the gap.'],
 ['其他结局','Alternative ending','如果目的是分享智慧结局，先集齐完整说明书，再前往继承者所在地。','For the wisdom-sharing ending, complete the manual before approaching the Heir.']
 ]
};
for(const [key,entries] of Object.entries(bosses))pages.set(key,entries);
for(const page of groups.at(-1)[2])page[3]=pages.get(page[0]);
const arena=[
 ['位置与准备','Where to prepare','大教堂电梯底部附近有商店，补充蓝果等消耗品后进入竞技场。点燃对应雕像前蜡烛启动六组敌人，顺序可自行安排。','A shop near the Cathedral lift bottom sells supplies. Enter the arena and light statue candles to initiate six challenges in any order.'],
 ['妖精','Fairies','持续移动避开射线，用魔杖逐只远程清除。魔力不足时拾取敌人掉落补充。','Keep moving to avoid beams and use the wand to eliminate fairies individually. Collect magic drops when needed.'],
 ['骨兵','Fleemers','沿场地外侧移动，使近身敌人聚拢，再利用剑的范围攻击或炸弹。','Circle the room to bunch melee enemies, then use sweeping sword attacks or bombs.'],
 ['守护者','Custodians','先处理威胁较大的远程敌人，用魔法球将分散的敌人拉到近身。','Prioritize ranged threats and use the orb to bring isolated foes into melee range.'],
 ['花园骑士','Garden Knights','双骑士挑战建议优先完成，保存魔力，用魔法球拉近打断动作，专注一只直到击败。','Consider tackling the two-knight challenge early. Use the orb to disrupt attacks and focus one knight at a time.'],
 ['青蛙','Frogs','注意舌头和贴身攻击，在青蛙出现后快速削减数量，避免让多只敌人同时活跃。','Watch for tongue and close-range attacks. Defeat each frog promptly so the arena does not fill up.'],
 ['游荡士兵','Rudelings','普通守卫后会出现队长与盾兵，绕侧攻击盾兵或用魔法匕首创造机会。','The first guards are followed by a captain and shielded soldiers. Flank blockers or open a window using the dagger.'],
 ['挑战奖励','Reward','完成全部六组挑战取得月桂冠，从出口使用瞬移通过石阶和断口。','Complete all six challenges for the Laurels, then use the dash across the exit gaps.']
];
groups.at(-1)[2].splice(-1,0,['cathedral-arena','大教堂竞技场','Cathedral arena',arena]);
related.cathedral.push('cathedral-arena'); related['cathedral-arena']=['cathedral','garden-knight','equipment'];
const stuck=[
 ['双钟已响但不知道去哪','Both bells rung','回主世界北部的封印神殿，进入大门。阅读24–25页确认三枚颜色钥匙。','Return to the northern Overworld Temple and enter. Read pages 24–25 for the three colored keys.'],
 ['电源机关无法启动','Power mechanism will not activate','站在方尖碑前长按闪避键触发祈祷，沿连接的线寻找其他尚未启动的方尖碑。','Hold dodge in place at an obelisk to pray, then trace the cables to any other unpowered pylon.'],
 ['环礁中央无法传送','Atoll statue will not warp','检查四角方尖碑是否亮起，前往中央雕像长按闪避键祈祷。','Check that all four corner obelisks are lit and pray at the central statue.'],
 ['采石场生命上限一直减少','Quarry keeps draining HP','先进入修道院取得清道夫面具，在能力卡槽装备后再深入矿区。','Retrieve the Scavenger’s Mask from the Monastery and equip it before going deeper.'],
 ['三枚钥匙归还后无路可走','All three keys returned','从金色平台传送至遥远彼岸，使用中央平台进入继承者首次遭遇。幽灵化后走主世界东南幽灵桥。','Warp to the Far Shore and use its central pad for the first Heir encounter. As a ghost take the southeast spirit bridge.'],
 ['获得月桂冠仍是幽灵','Still a ghost with Laurels','依次回访六座英雄之墓，祈祷进入内部并跨过断口取得属性祭品，全部恢复后回旧屋切换昼夜。','Pray at all six graves and dash across their gaps to recover the offerings. After restoration the Old House bed can change time.'],
 ['缺封面或最后一页','Missing cover or final sheet','封面需黄金之路；末尾纸页需救出10只妖精并在秘密集会点领取。另外检查大图书馆玻璃展示柜内的三组纸页。','The cover needs the Golden Path, and the final sheet requires ten fairies at the gathering place. Check all three Library display cases as well.']
];
groups.find(group=>group[0]==='介绍')[2].push(['stuck','卡关与回访','Stuck and backtracking',stuck]);
related.stuck=['world-map','manual-pages','ending','fairies','golden-path'];
module.exports={groups,regions,related};
