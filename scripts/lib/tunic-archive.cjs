const {groups,regions,related,wikiBase,regionSources,nodes}=require('./tunic-maps.cjs');
const enemies=[
 ['史莱姆','Blob','主世界、东部森林、金库。小型和大型蓝色个体的攻击范围不同；击倒后约1–3金币。','Overworld, East Forest, Vault. Small and large blue variants differ in reach; yield about 1–3 gems.'],
 ['游荡士兵','Rudeling','主世界、东部森林、井下、西部花园。红色持剑、蓝色持盾、紫色更大，绕盾攻击。红蓝8–9金币，紫色19–20。','Overworld, East Forest, Well, West Garden. Red swordsmen, blue shield guards and larger purple soldiers; flank shields. Red/blue 8–9 gems, purple 19–20.'],
 ['刺猬','Hedgehog','主世界、东部森林。粉色射单发，蓝色射多发，侧向接近。掉落约2–5金币。','Overworld and East Forest. Pink single shots, blue volleys; approach from the side. Around 2–5 gems.'],
 ['自动炮','Autobolt','主世界、井下、青蛙领域、隐秘地底。用盾接近或使用魔法球拉向炮台，近战破坏。','Overworld, Well, Frog’s Domain, Rooted Ziggurat. Approach behind a shield or grapple to the turret, then strike.'],
 ['长矛守卫','Envoy','主世界、东部森林、环礁。盾牌保护正面，闪避到侧面攻击，击倒约36金币。','Overworld, East Forest, Atoll. Dodge around the frontal shield to strike from the side. Yield about 36 gems.'],
 ['骷髅怪','Phrend','主世界、井下、黑暗墓穴、金库地下、沼泽。从骷髅中出现，靠近可疑骷髅时保留闪避空间。','Overworld, Well, Dark Tomb, beneath Vault, Swamp. Emerges from skulls; preserve room to dodge.'],
 ['黄纹蜘蛛与蓝纹蜘蛛','Spyrite / Sappharach','东部森林与金库地下。小蜘蛛背部黄色标记，大型蓝色标记；分别掉落约6及24金币。','East Forest and beneath the Vault. Small yellow-marked and large blue-marked spiders; about 6 and 24 gems.'],
 ['爆炸史莱姆','Slorm','井下、环礁。格挡可令其失衡，死后爆炸；环礁变种爆炸带侵蚀。约6金币、2魔力。','Well and Atoll. Blocking briefly stuns it; it explodes on death. Corrupted versions leave miasma. About six gems and two MP.'],
 ['触手','Tentacle','井下、沼泽。从水下冒出攻击，等待缩回或攻击结束后反击。','Well and Swamp. Attacks from water; wait for its strike to finish before approaching.'],
 ['骨兵','Fleemer','黑暗墓穴、沼泽。分为大小、盾牌和巨棒变种，先处理小型敌人，再绕盾攻击。','Dark Tomb and Swamp. Small, large, shielded and club variants; remove small enemies, then flank shields.'],
 ['鳄形怪','Chompignom','西部花园。冲锋速度较快但转向能力有限，侧滚躲过直线攻击。普通约7–8金币。','West Garden. Fast charges with slow turning; dodge sideways. Normal variants yield about 7–8 gems.'],
 ['妖精炮','Fairy','西部花园、环礁、隐秘地底。光束或冰束攻击，可用魔杖远程破坏，掉落魔力。','West Garden, Atoll, Rooted Ziggurat. Beam or ice attacks; use the wand at range and collect MP.'],
 ['守护者','Custodian','东部金库。近战与法杖变种混合出现，优先解决高台远程攻击者。','Eastern Vault. Melee and staff variants appear together; prioritize elevated ranged attackers.'],
 ['青蛙','Frog','青蛙领域、环礁。部分个体配有舌头抓取和武器攻击，分开处理。','Frog’s Domain and Atoll. Some variants use tongue pulls or weapons; separate them where possible.'],
 ['清道夫','Scavenger','采石场及其附近，分步枪、大剑、炸弹等变种。利用掩体规避枪弹，优先处理远程敌人。','Quarry and nearby routes. Rifle, greatsword and bomb variants; use cover and clear ranged enemies first.'],
 ['遗忘追寻者','Oblivion Seeker','大教堂。含快慢两种，观察接近速度，绕开侵蚀攻击后短打。','Cathedral. Fast and slow variants; judge approach speed, evade corruption and use short counters.']
];
const stock=[
 ['爆炸炸弹 ×3','Explosive Bomb ×3','100','开局','Initial','不限','Unlimited'],
 ['火焰炸弹 ×3','Fire Bomb ×3','150','访问西部花园商店','Visit West Garden shop','不限','Unlimited'],
 ['红色果实','Red Fruit','100','完成井下','Finish the Well','不限','Unlimited'],
 ['完整药水1','Potion 1','300','开局','Initial','1','1'],
 ['完整药水2','Potion 2','1000','访问西部花园商店','Visit West Garden shop','1','1'],
 ['诱饵','Lure','150','进入东部金库主层','Reach Eastern Vault main floor','不限','Unlimited'],
 ['蓝色果实','Blue Fruit','150','进入东部金库主层','Reach Eastern Vault main floor','不限','Unlimited'],
 ['金色硬币1','Golden Coin 1','999','完成井下','Finish the Well','1','1'],
 ['金色硬币2','Golden Coin 2','999','访问沼泽商店','Visit Swamp shop','1','1'],
 ['常春藤','Ivy','90','访问西部花园商店','Visit West Garden shop','不限','Unlimited']
];
const shop=[
 ['商店位置','Shop locations','主世界风车内、西部花园、东部金库、环礁、采石场、沼泽和大教堂均有商店入口。部分库存需到指定区域才开放。','Shop entrances are found at the Overworld windmill, West Garden, Vault, Atoll, Quarry, Swamp and Cathedral. Some stock unlocks only when visiting specified areas.'],
 ['有限资源','Limited resources','冰炸弹和辣椒没有店铺无限供应，合理分配宝箱中取得的数量。','Ice bombs and hot peppers have no unlimited shop supply. Allocate treasure chest supplies accordingly.']
];
groups.find(group=>group[0]==='装备与道具')[2].push(['shop','商店与商品','Shops and stock',shop]);
groups.find(group=>group[0]==='介绍')[2].push(['enemies','常见怪物图鉴','Common enemy archive',enemies]);
related.shop=['potions','gold-coins','consumables'];related.enemies=['beginner','equipment','cathedral-arena'];
const consumables=groups.flatMap(group=>group[2]).find(page=>page[0]==='consumables')[3];
const ice=consumables.find(entry=>entry[1]==='Ice Bomb');
ice[2]='冻结敌人。获取：世界宝箱；商店没有无限库存。';ice[3]='Freezes enemies. Found in world chests; no unlimited shop stock.';
consumables.push(['辣椒','Hot Pepper','暂时增强攻击。获取：世界宝箱，数量有限。','Temporarily boosts attack. Found in world chests, in limited quantities.'],['常春藤','Ivy','提高短时间内的体力恢复能力。获取：世界宝箱或访问西部花园商店后花90金币购买。','Temporarily improves stamina recovery. Found in chests or bought for 90 gems after visiting the West Garden shop.']);
module.exports={groups,regions,related,wikiBase,regionSources,nodes,stock};
