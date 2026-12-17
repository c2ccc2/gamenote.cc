// The last two fields are the shard names. Omit the rate for event rewards.
function row(id, zh, en, item, material, shard, name, rate) {
  const prefix = String(id).padStart(3, '0')+' '
  const suffix = rate ? ' '+rate+'%' : ''
  return [prefix+zh,prefix+en,item||'无',material||'None',(shard||'无')+suffix,(name||'None')+suffix]
}

module.exports = [
  ['隐藏沙漠 · 068–072','Hidden Desert · 068–072','缺丝绸可以一起打 069 和 072。想拆解装备则找 068 收集溶解剂。','Both 069 and 072 drop Silk. Hunt 068 for Alkahest to dismantle equipment.',[
    row(68,'艾米','Amy','溶解剂 12%、灵质 10%','Alkahest 12%, Ectoplasm 10%','迟缓','Lethargy',5),
    row(69,'阿洛塞尔','Allocer','羊毛 10%、丝绸 5%','Wool 10%, Silk 5%','体质增强','Augment CON',4),
    row(70,'乌尔莎','Vul’sha','神馔 6%','Ambrosia 6%','光束','Tis Raiff',4),
    row(71,'活化石','Living Fossil','水晶 8%、龙骨 5%','Crystal 8%, Dragon Bone 5%','突刺抗性','Resist Thrust',5),
    row(72,'洛奇','Rocky','恶魔牙 8%、丝绸 5%','Demon Fang 8%, Silk 5%','打击抗性','Resist Strike',5)
  ]],
  ['秘密巫术实验室 · 073–075','Secret Sorcery Lab · 073–075','从水道沉底进入。需要钻石时，073 的基础掉率为 4%，高于大教堂 049 的 0.5%。','Use Deep Sinker in the waterway to reach this lab. For Diamonds, 073 offers a 4% base rate compared with 0.5% from 049 in the Cathedral.',[
    row(73,'暗元素','Dark Elemental','钻石 4%、暗物质 1%','Diamond 4%, Dark Matter 1%','黑暗抗性','Resist Darkness',4),
    row(74,'拉玛什图','Lamashtu','女王尾巴 10%、女王之泪 6%','Queen’s Tail 10%, Queen’s Tears 6%','鞭术精通','Whip Expertise',4),
    row(75,'马卡龙','Macaron','猫耳 8%、恶魔毛皮 4%','Cat Ears 8%, Demon Pelt 4%','毒风暴','Toxic Storm',5)
  ]],
  ['地狱炎窟 · 076–081','Inferno Cave · 076–081','要刷白金可找 080。收集稀有素材前，可先从 081 取得幸运增强并装备到被动碎片栏。','Farm 080 for Platinum. Before hunting rare materials, get Augment LCK from 081 and equip it in the passive slot.',[
    row(76,'吸血虫','Blood Bug','怪异甲壳 10%、异形甲壳 5%','Grotesque Shell 10%, Inhuman Carapace 5%','红色记忆','Red Remembrance',4),
    row(77,'火元素','Fire Elemental','红宝石 12%、红绿柱石 4%','Ruby 12%, Bixbite 4%','火抗性','Resist Fire',4),
    row(78,'火山莫特','Volcano Morte','恶魔骨 10%、火焰甲 4%','Demon Bone 10%, Flame Mail 4%','喷火','Flamethrower',4),
    row(79,'地狱犬','Hellhound','恶魔爪 5%','Demon Claw 5%','召唤地狱犬','Summon Hellhound',4),
    row(80,'塞帕尔','Zepar','白金 10%','Platinum 10%','投枪','Throw Spear',4),
    row(81,'死亡陷阱','Deathtrap','桃花心木 8%、柏木 4%','Mahogany 8%, Cypress 4%','幸运增强','Augment LCK',4)
  ]],
  ['东方巫术实验室 · 082–086','Oriental Sorcery Lab · 082–086','高跳需要 084 掉落的牛羽毛，不要把它和 050 的飞羽混淆。086 一次能提供忍者服和东方布料两种收集目标。','High Jump requires Bovine Plume from 084. Flight Feather from 050 cannot substitute. Hunt 086 for both Shinobi Garb and Eastern Fabric.',[
    row(82,'古辛','Gusion','红豆 8%、恶魔毛皮 6%','Red Bean 8%, Demon Pelt 6%','扒窃','Pickpocket',4),
    row(83,'盖普','Gaap','恶魔翅膀 10%、恶魔角 5%','Demon Wing 10%, Demon Horn 5%','力量增强','Augment STR',4),
    row(84,'哈艮地','Haagenti','凝乳酶 12%、牛羽毛 6%、飞牛肉 1%','Rennet 12%, Bovine Plume 6%, Flying Beef 1%','石化吐息','Petra Breath',5),
    row(85,'神风','Kamikaze','丝绸 8%','Silk 8%','旋风斩','Tornado Slicer',5),
    row(86,'忍者','Ninja','东方布料 10%、忍者服 6%、绯红矿 4%','Eastern Fabric 10%, Shinobi Garb 6%, Crimsonite 4%','手里剑','Shuriken',4)
  ]],
  ['巨兽之巢 · 087–097','Den of Behemoths · 087–097','刷龙蛋可反复找 096，每次掉落两枚。097 要通过竞速取得碎片，先到达终点即可。','Hunt 096 for a chance at two Dragon Eggs per drop. To claim the shard from 097, win the race by crossing the finish line first.',[
    row(87,'巨型莫可草','Giant Moco','莫可油 ×4 12%、凶叶 8%','Moco Oil ×4 12%, Fell Leaf 8%','捕蝇草','Flytrap',5),
    row(88,'巨型蝙蝠','Giant Bat','恶魔牙 12%、恶魔翅膀 10%','Demon Fang 12%, Demon Wing 10%','召唤蝙蝠','Summon Bat',5),
    row(89,'巨型蟾蜍','Giant Toad','恶魔之眼 12%、恶魔心脏 10%','Demon’s Eye 12%, Demon Heart 10%','释放蟾蜍','Release Toad',5),
    row(90,'巨型炮台','Giant Cannon','火药 ×5 10%、柏木 5%','Gunpowder ×5 10%, Cypress 5%','火焰加农炮','Flame Cannon',5),
    row(91,'巨型莫特','Giant Morte'),
    row(92,'巨型布耶尔','Giant Buer','羊绒 5%','Cashmere 5%','使魔·布耶尔','Familiar: Buer',5),
    row(93,'战车布耶尔','Chariot Buer',null,null,'枪械精通','Firearm Expertise',4),
    row(94,'玛巴斯','Marbas','魔王牙 8%、狮王鬃毛 5%','Fiend Fang 8%, Lion Lord’s Mane 5%','吸取','Drain',5),
    row(95,'银狼人','Silver Wolfman','魔王牙 8%、魔王毛皮 5%','Fiend Fang 8%, Fiend Pelt 5%','野性之爪','Feral Claws',5),
    row(96,'深渊守护者','Abyssal Guardian','龙蛋 ×2 10%、龙之逆鳞 8%、龙心 5%','Dragon Egg ×2 10%, Dragon’s Wrath 8%, Dragon Heart 5%','虚空射线','Void Ray',6),
    row(97,'竞速者','Harrier',null,null,'加速（竞速获胜）','Accelerator (win the race)')
  ]],
  ['冰墓 · 098–102','Glacial Tomb · 098–102','需要钻石或变石就找冰元素。山铜与魔王心脏的掉率都只有 2%，刷之前先核对目标编号。','Ice Elemental drops both Diamonds and Alexandrite. Orichalcum and Fiend Heart each have a 2% rate, so check the demon number before farming.',[
    row(98,'冰元素','Ice Elemental','蓝宝石 12%、钻石 6%、变石 2%','Sapphire 12%, Diamond 6%, Alexandrite 2%','冰抗性','Resist Ice',4),
    row(99,'追踪者','Tracer','魔王眼 5%','Fiend Eye 5%','召唤追踪者','Summon Tracer',4),
    row(100,'古辛炮台','Gusion Cannon','柏木 2%','Cypress 2%','枪械精通','Firearm Expertise',4),
    row(101,'巨斧异邦人','G Axe Outsider','魔王头骨 5%、山铜 2%','Fiend Skull 5%, Orichalcum 2%','巨斧重击','Axe Strike',4),
    row(102,'恶魔领主','Demon Lord','魔王心脏 2%','Fiend Heart 2%','黑暗魔法','Fald Ciu',5)
  ]],
  ['8 位噩梦 · 103–106','8-bit Nightmare · 103–106','在终焉之间打破宝箱密室左墙，调查书架进入。106 掉落的同名素材和火焰碎片分别计算。','Break the left wall in the Hall of Termination treasure room and inspect the bookcase. The material and shard from 106 have separate drop rates.',[
    row(103,'8 位僵尸','Eight Bit Zombie',null,null,'召唤 8 位僵尸','Summon 8-bit Zombie',4),
    row(104,'8 位幽灵','Eight Bit Ghost',null,null,'召唤 8 位幽灵','Summon 8-bit Ghost',4),
    row(105,'8 位骷髅','Eight Bit Skull',null,null,'8 位火球','8-bit Fire Ball',4),
    row(106,'8 位霸主','Eight Bit Overlord','8 位噩梦 8%','8-bit Nightmare 8%','8 位火焰','8-bit Flame',4)
  ]],
  ['钥匙房首领 · 107–109','Locked rooms · 107–109','107 在东方巫术实验室，108 在寂静花园，109 在终焉之间。木匠有时会造出普通宝箱，开箱也能拿染血的骨头。','Visit the Oriental Sorcery Lab for 107, Garden of Silence for 108 and Hall of Termination for 109. If the carpenter builds a regular chest, open it for an Imbrued Bone.',[
    row(107,'木匠大师','Master Carpenter','染血的骨头 12%','Imbrued Bone 12%','凿子弹幕','Chisel Barrage',15),
    row(108,'亡灵','Revenant','染血的头骨 12%','Imbrued Skull 12%','毁灭十字架','Ruinous Rood',12),
    row(109,'富翁的灾祸','Millionaire’s Bane','染血的牙 12%','Imbrued Fang 12%','头奖','Jackpot',12)
  ]]
]

// Boss rows use the middle column for the encounter location.
module.exports.push(
  ['主线首领 · 110–126（含剧透）','Story bosses · 110–126 (spoilers)','按图鉴编号排列。117 吉贝尔可以提前遇到，走真结局路线要先取得斩月刀，等月亮变红再斩月。119 战后到电梯中层拿深潜者。','Listed by archive ID. You can reach 117 early. For the true ending, bring Zangetsuto and cut the moon when it turns red. After 119, take the lift to the middle floor for Deep Sinker.',[
    row(110,'海魔','Vepar','米涅瓦号','Galleon Minerva','狂乱触手','Thrashing Tentacle',100),
    row(111,'斩月（初战）','Zangetsu I','城堡入口','Entrance'),
    row(112,'巨手','Craftwork','狄恩斯赫特大教堂','Dian Cécht Cathedral','巨手','Craftwork',100),
    row(113,'安德雷斐斯','Andrealphus','里弗人工意识','Livre Ex Machina','二段跳','Double Jump',100),
    row(114,'双龙','Valac','双龙之塔','Towers of Twin Dragons','地狱吐息','Inferno Breath',100),
    row(115,'暴食列车','Glutton Train','恶之桥','Bridge of Evil','重锤拳','Hammer Knuckle',100),
    row(116,'巴钦','Bathin','地下巫术实验室','Underground Sorcery Lab','反射器射线','Reflector Ray',100),
    row(117,'吉贝尔','Gebel','终焉之间','Hall of Termination'),
    row(118,'浴血贵妇','Bloodless','狄恩斯赫特大教堂','Dian Cécht Cathedral','吸血','Blood Steal',100),
    row(119,'阿尔弗雷德','Alfred','隐藏沙漠','Hidden Desert'),
    row(120,'分身','Doppelganger','秘密巫术实验室','Secret Sorcery Lab','暗影追踪','Shadow Tracer',100),
    row(121,'欧若博司','Orobas','地狱炎窟','Inferno Cave','颠倒','Invert',100),
    row(122,'斩月（再战）','Zangetsu II','东方巫术实验室','Oriental Sorcery Lab'),
    row(123,'华利弗','Valefar','巨兽之巢','Den of Behemoths','黄金子弹','Gold Bullet',100),
    row(124,'格莫瑞','Gremory','冰墓','Glacial Tomb','次元转移','Dimension Shift',100),
    row(125,'多米尼克','Dominique','冰墓','Glacial Tomb'),
    row(126,'巴尔','Bael','冰墓','Glacial Tomb')
  ],'boss'],
  ['隐藏首领 · 127','Secret boss · 127','地图探索率达到 99% 后，到里弗人工意识找 O.D. 借《征服之书》。带书进入冰墓，走过入口附近的走廊触发战斗。若没有遇到他，先确认借的是这一本书。','At 99% map completion, visit O.D. in Livre Ex Machina and borrow the Tome of Conquest. Carry it into the early corridor of Glacial Tomb. If the fight does not trigger, check which book you borrowed.',[
    row(127,'奥洛克·德古拉（O.D.）','Orlok Dracule (O.D.)','冰墓','Glacial Tomb','时间停止','Standstill',100)
  ],'boss']
)
