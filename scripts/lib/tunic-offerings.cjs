const {groups,regions,related,wikiBase,regionSources,nodes,stock}=require('./tunic-techniques.cjs');
const banks=[
 ['主世界 · 东部森林入口上方','Overworld · Above Forest entrance','查看通往东部森林门洞上方的平台宝箱。','Search the platform above the East Forest entrance.'],
 ['主世界 · 西南桥','Overworld · Southwestern bridge','沿主世界西南方向桥梁检查宝箱。','Check the chest on the southwest bridge.'],
 ['西部花园 · 中央区域','West Garden · Center','沿花园中央区域探索宝箱。','Explore chests around the center of the garden.'],
 ['西部花园 · 东北小岛','West Garden · Northeastern islet','在花园东北侧小岛检查宝箱。','Check the chest on the northeastern island.'],
 ['主世界 · 通往花园','Overworld · Garden approach','沿主世界前往西部花园的通道搜索。','Search the approach from Overworld to West Garden.'],
 ['井下 · 上层暗路','Under the Well · Upper hidden path','在井下上层寻找隐藏通道到达宝箱。','Find the hidden route to the upper chest in the well.'],
 ['东部森林 · 英雄之墓','East Forest · Hero’s Grave','在通往英雄之墓的路径末端寻找隐藏小路。','Look for the concealed side path near the Hero’s Grave.'],
 ['环礁 · 西南建筑','Ruined Atoll · Southwest structure','沿西南建筑底层隐蔽通道绕行至宝箱。','Follow the hidden ground-level path around the southwestern structure.'],
 ['旧墓地 · 北部断墙','Old Burying Ground · North wall','北部残破石墙后方寻找隐蔽路径。','Find the concealed route behind the ruined northern wall.'],
 ['大教堂 · 秘密通道','Cathedral · Secret passage','在通往秘密宝藏 A Secret Legend 的隐藏路线中开普通宝箱。','Open the ordinary chest along the hidden route to A Secret Legend.'],
 ['大图书馆 · 黑板后','Great Library · Behind blackboard','传送平台左边黑板后方宝箱。','Chest behind the blackboard to the left of the warp pad.'],
 ['采石场 · 南部','Quarry · South','采石场南侧宝箱；深入前先装备清道夫面具。','South Quarry chest; equip the Scavenger Mask before going deeper.']
];
banks.unshift(['存钱罐与成就','Moneybanks and achievement','共12个存钱罐，成就 Too Cute to Smash 要求同时持有10个。获得成就前不要使用存钱罐；之后可打碎换取金币。','There are twelve moneybanks. Too Cute to Smash requires ten held at once. Preserve the banks until the achievement, then break them for currency.']);
const offerings=[
 ['攻击1 · 旧屋出口','Attack 1 · Old House exit','从旧屋通道出来后，坡道顶部宝箱。','Chest at the top of the ramp outside the Old House passage.'],
 ['攻击2 · 西部花园','Attack 2 · West Garden','花园骑士前沿发光线路旁梯子登上平台。','Climb the ladder by the glowing cable before Garden Knight.'],
 ['攻击3 · 青蛙领域','Attack 3 · Frog’s Domain','最下层金色大门旁宝箱。','Chest by the large golden doors at the bottom.'],
 ['攻击4 · 采石场','Attack 4 · Quarry','入场桥后经过第二个破损方尖碑，右转开启小桥过桥取箱。','Beyond the second broken obelisk, turn right, extend the bridge and cross.'],
 ['防御1 · 井下','Defense 1 · Under the Well','雕像房西侧房间爬梯，高台上的宝箱。','Climb the ladder in the room west of the shrine.'],
 ['防御2 · 黑暗墓穴出口','Defense 2 · Dark Tomb exit','前往西部花园途中大型粉色发光装置旁。','Next to the large pink glowing structure on the garden route.'],
 ['防御3 · 废墟环礁','Defense 3 · Ruined Atoll','青蛙领域出口蛙形岩口，使用魔法球抓向对岸小桥取箱。','Grapple from the frog-shaped entrance to the opposite bridge.'],
 ['防御4 · 采石场','Defense 4 · Quarry','下层侵蚀区南侧轨道附近，第一座可启动的小桥旁。','By the southern rail near the first activated bridge in lower corruption.'],
 ['药水效果1 · 主世界','Potion strength 1 · Overworld','城镇南面下梯到西部海滩，再绕到断桥下沿坡道开箱。','Descend south of town to the western beach and take the ramp below the broken bridge.'],
 ['药水效果2 · 东部森林','Potion strength 2 · East Forest','东钟响后，返回路线砍掉墙缝旁灌木进入室外宝箱处。','On the return from the eastern bell, cut bushes by the wall opening and exit to the chest.'],
 ['药水效果3 · 井下','Potion strength 3 · Under the Well','第一间水域房清理士兵和史莱姆，土堆平台上的宝箱。','Clear the guard and slime in the first flooded chamber; chest on the dirt mound.'],
 ['生命1 · 城镇西侧','Health 1 · Town west','主世界城镇广场西面下层，有光的房屋入口进入后方房间。','Enter the lit doorway on the lower west side of the town square and check the back room.'],
 ['生命2 · 主世界西侧','Health 2 · Overworld west','旧屋出口往西到篝火处，清敌后爬附近梯子到崖上。','Head west from Old House toward the fire, clear foes and climb the nearby ladders.'],
 ['生命3 · 东部森林下层','Health 3 · Lower Forest','东侧断桥先用魔法球，再用月桂冠穿过第二段缺口。','Grapple along the eastern broken bridge, then use Laurels across the next gap.'],
 ['生命4 · 西部花园','Health 4 · West Garden','找到水下小路，使用月桂冠跨越断口抵达小岛。','Follow the submerged path and dash across the gap to the island.'],
 ['生命5 · 金库地下','Health 5 · Beneath Vault','监牢区域离开前查看右侧最后一间有点亮火把的牢房。','Before leaving the prison section check the last right-hand cell by the lit torch.'],
 ['生命6 · 青蛙领域','Health 6 · Frog’s Domain','从雕像穿过绿色门檐右转，在战斗房清理青蛙并登阶开箱。','Take the green-awning door from the shrine, turn right and climb the stairs after clearing frogs.'],
 ['体力1 · 西部花园','Stamina 1 · West Garden','第二雕像北面平台，打倒鳄形怪与队长后，上梯打骑士前先往东。','North of the second shrine, clear foes and detour east before climbing to the boss.'],
 ['体力2 · 东部金库','Stamina 2 · Eastern Vault','从地下上到主层，在阳台左侧门内检查宝箱。','After emerging from underground, use the balcony’s left doorway.'],
 ['魔力1 · 金库地下','Magic 1 · Beneath Vault','蜘蛛区地下河小岛，魔杖击中对岸开关架桥；也可沿下一房的桥绕回用剑。','Hit the far switch with the wand to extend a bridge to the island, or circle around and hit it with the sword.'],
 ['魔力2 · 废墟环礁','Magic 2 · Ruined Atoll','中央平台向北延伸的道路，击败侵蚀大鸟后开箱。','On the northern arm of the central platform, defeat the corrupted bird and open the chest.'],
 ['魔力3 · 采石场','Magic 3 · Quarry','拿月桂冠之后回采石场，沿上层路线瞬移到此前隔着断口的宝箱。','Return with Laurels and dash to the previously unreachable upper-route chest.']
];
groups.find(group=>group[0]==='收集与解谜')[2].push(['moneybanks','存钱罐全收集','Moneybank checklist',banks]);
groups.find(group=>group[0]==='装备与道具')[2].push(['offering-locations','升级祭品位置','Upgrade offering locations',offerings]);
related.moneybanks=['achievements','achievement-tips','area-index'];related['offering-locations']=['upgrades','area-index'];related.upgrades=['offering-locations','potions'];related.achievements.push('moneybanks');
module.exports={groups,regions,related,wikiBase,regionSources,nodes,stock};
