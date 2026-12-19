const additions = {
 'guard-captain':[
 ['开场与分离敌人','Opening and enemy separation','进入场地先向侧面移动，等小兵追来后集中攻击。两名敌人重叠时可用火焰炸弹造成范围伤害；只有木棍时建议先返回东部森林取剑。','Move sideways at the entrance and focus the smaller guard when it approaches. Use a fire bomb if both enemies are close together. Return for the sword if you only have the stick.'],
 ['恢复与战后宝箱','Recovery and reward chest','队长攻击落空后短打，再利用后撤空档喝药。击败两名敌人后操作拉杆，进入下一房间开启完整药水宝箱，然后上行敲东钟。','Land a short combo after the captain misses, then heal at a safe distance. Operate the lever after both guards are defeated, collect the full potion in the next room and climb to ring the bell.']
 ],
 'garden-knight':[
 ['战前检查','Pre-fight checklist','优先提升攻击与防御、补满药水和魔力。护腕或香水适合已取得对应卡片的回访挑战；初次战斗主要依靠剑、盾、魔法匕首和炸弹。','Upgrade attack and defense, refill potions and magic. Bracer or Perfume can help on a return visit; your initial tools are the sword, shield, magic dagger and bombs.'],
 ['三连击与远程三发','Three-hit combo and volleys','近身时先辨认连续横斩与旋转上挑，等完整动作收尾再攻击。远处看见连续发射时横向冲刺，三发结束后再进入近战距离。冰冻适合打断进攻节奏，留出体力撤离。','Wait for the full slash combo or rotating uppercut to end. At range, sprint sideways through the three-shot volley before closing in. Freeze the knight to create an opening and keep stamina for retreat.']
 ],
 'siege-engine':[
 ['机枪、手臂和激光','Gunfire, arm swipes and laser','机枪连发时横移并避免被逼到场边，手臂扫击向外闪避；激光瞄准期间持续侧移。机体结束动作时从侧后方靠近发光核心，通常比正面攻击容易安全输出。','Strafe during gun bursts, evade outward from arm sweeps and keep moving sideways while the laser tracks you. Approach the glowing rear core when attacks finish.'],
 ['召唤支援与射远目标','Summoned support and ranged targets','场地出现妖精炮时优先用魔杖清除，减少远程干扰。若机体快速转向，先重新站位再进攻；治疗用道具留给首领攻击后的空档。','Use the wand to clear summoned Fairies and reduce projectile pressure. Reposition when the machine turns rapidly, and heal during an attack recovery window.']
 ],
 'librarian':[
 ['屋顶管理与魔力补充','Roof positioning and magic recovery','保持在屋顶内部有撤退空间的位置，紫色剑波留下的侵蚀不能直接穿过。召出的敌人可提供魔力补充机会；携带蓝果避免魔力耗空后无法使用魔法球。','Leave room to retreat on the roof and avoid lingering corruption. Summoned foes provide opportunities to recover magic; carry blue fruit to keep the orb usable.'],
 ['落地反击与远程冻结','Landing punish and ranged freeze','首领发动俯冲或突刺结束后再使用魔法球拉近，接一至两次剑击。获得魔杖与魔法匕首后，也可尝试同时发动远程冻结创造安全窗口。','Grapple after a diving or lunging attack ends and follow with one or two sword strikes. With both the wand and dagger, try the ranged freeze combination to create a safer window.']
 ],
 'boss-scavenger':[
 ['盾牌反击与踢击','Shield and kick response','首领举盾时暂缓攻击，等待突刺或砸地后侧闪反击。快速踢击会压缩体力，应减少贴身停留时间。正面霰弹蓄力时侧滚，手雷落地后离开爆炸范围。','Stop attacking while the shield is raised and punish a missed lunge or slam from the side. Avoid staying close enough for repeated kicks. Roll sideways away from shotgun wind-ups and clear grenade landing zones.'],
 ['枪械爆发与魔力分配','Gun bursts and MP planning','取得枪后，可在首领重击结束或被冻结的时机贴近射击。枪消耗较多魔力，建议准备蓝果并保留剑作为持续输出手段。','If you have the gun, shoot at close range after a heavy attack or freeze. Carry blue fruit for its high MP cost and keep the sword available between gun openings.']
 ],
 'cathedral-arena':[
 ['六组敌人顺序与恢复祭坛','Round lineup and healing altar','场地有六座敌人祭坛以及一座独立恢复祭坛。由左向右分别是妖精、骨兵、守护者、两名花园骑士、青蛙、游荡士兵。可自行选择顺序；恢复祭坛能补充生命与药水，建议保留至困难挑战结束后再用。','Six enemy altars and a separate healing altar are available. Left to right: Fairies, Fleemers, Custodians, two Garden Knights, Frogs and Rudelings. Choose any order; save the healing altar until difficult rounds have drained your supplies.'],
 ['敌人组合与战术分配','Enemy combinations and resource allocation','妖精组适合保留魔杖魔力；骨兵组含巨型骨兵，先拉开距离清理小怪。守护者组优先远程目标；两名花园骑士先后登场。青蛙组及士兵组会分波加入更强的敌人，避免在新一波生成时处于低体力状态。','Reserve wand magic for Fairies. The skeleton group includes a giant Fleemer; clear small foes while maintaining space. Prioritize ranged Custodians. The two knights appear in succession. Frogs and Rudelings arrive in waves with stronger enemies, so recover stamina before the next spawn.']
 ],
 'heir':[
 ['战前配装与结局选择','Preparation and ending choice','建议恢复六项属性、补满药水与魔力，装备月桂冠。可带魔法球、魔法匕首、诱饵和蓝果；若要解锁战斗结局成就，必须在打倒继承者前保留至少一组未收集的说明书。','Restore all six stats, refill potions and magic, and equip Laurels. Bring the orb, dagger, lure and blue fruit. Leave at least one manual sheet missing if you intend to unlock the combat ending.'],
 ['空中落弹与连续冲击波','Falling projectiles and repeated waves','观察地面亮起的落点，持续移动离开弹雨标记。面对连续环形冲击波，按波次利用月桂冠瞬移穿过，不要过早连续消耗体力；第二阶段斩击后的侵蚀地面要保持距离。','Watch illuminated ground markers and move away from projectile rain. Dash through each expanding wave separately to preserve stamina, and avoid corruption pools after second-phase slashes.'],
 ['恢复时机与战斗结束','Healing windows and completion','若生命较低，可利用诱饵争取喝药的时间，或等继承者完成连击后拉开距离。击败两段生命条后进入战斗结局，字幕后可选择重试，继续补齐说明书。','Use a lure to buy time for a potion when low on health, or retreat after a full combo. Deplete both health bars for the combat ending, then retry after the credits to finish the manual.']
 ]
};
const bossMarkers={
 'guard-captain':['bBLF7Y9ovU','e2HLAx8jd7'],
 'garden-knight':['MqBRRJOCNP'],
 'siege-engine':['6860koCyGs','CvxtG6eLbL'],
 'librarian':['g6TZPmZDLH'],
 'boss-scavenger':['M5dctXMEw6'],
 'cathedral-arena':['uy7fG7ctGP'],
 'heir':['Xrj18u71vF']
};
module.exports={additions,bossMarkers};
