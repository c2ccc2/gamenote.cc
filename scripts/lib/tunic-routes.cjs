const groups = require('./tunic-puzzles.cjs');
const byId = new Map(groups.flatMap(group=>group[2]).map(page=>[page[0],page[3]]));
byId.get('east-forest').splice(1,0,
 ['森林存档点','Forest checkpoint','进入钟塔内部后下行至东部森林。沿东北道路经过井，到狐狸雕像存档并在金色平台拾取14–15页。','Descend through the bell tower into East Forest. Follow the northeast path by the well to the shrine and collect pages 14–15 on the golden pad.'],
 ['打开英雄之墓的门','Open the grave gate','从存档点沿英雄之墓标牌向东，沿坡道绕到门顶，从另一侧操作拉杆，再返回门前进入取剑。','Follow signs east from the shrine toward the Hero’s Grave. Take the ramp over the gate, operate its lever on the far side, then return through the opened gate to collect the sword.']);
byId.get('east-forest').push(['回访目标','Return visit','下层森林的高台宝藏需要魔法匕首、魔杖和魔法球配合；夜间还可回来解妖精谜题。','The high ledge treasure in Lower Forest requires the dagger, wand and orb together. Return at night for the fairy puzzle.']);
byId.get('west-garden').unshift(['旧屋与盾牌','Old House and shield','回主世界后沿风车南侧道路下行，击败持盾长矛敌人或绕开它取得旧屋钥匙。进旧屋拿盾，并检查屋内连接井下的路径。','Head south of the windmill after returning to the Overworld. Defeat or bypass the shielded spear enemy to retrieve the Old House key. Enter the house for the shield and check its route toward the well.']);
byId.get('west-garden').push(['回访目标','Return visit','取得月桂冠后，激活西部花园传送平台旁的方尖碑，经传送点跳过水中断口，可拾取46–47页。','After obtaining the Laurels, activate the obelisk beside the garden warp pad, then travel through it and dash over water gaps for pages 46–47.']);
byId.get('eastern-vault').unshift(['神殿后方与魔杖','Temple rear and wand','从封印神殿内部通到后方道路，沿高处木桥前往金色纪念碑拾取魔杖。之后往东，经过瀑布附近路线抵达森林要塞。','Exit behind the Sealed Temple, cross the high wooden bridge to collect the wand at the golden monument, then head east past the waterfall toward Forest Fortress.']);
byId.get('quarry').push(['顺路取得枪','Collect the gun','修道院取得面具后，进入采石场下层，检查西北角清道夫练习射击的平台附近宝箱。枪消耗魔力并适合近距离爆发。','After getting the mask at the Monastery, reach the lower Quarry and check chests near the northwestern scavenger shooting area. The gun uses magic for close-range burst damage.']);
byId.get('ending').splice(1,0,
 ['六座墓与恢复属性','Six graves and restored stats','沼泽／大教堂：体力；东部金库：生命；西部花园：防御；大图书馆：魔力；东部森林：攻击；采石场修道院：药水效果。每次进入墓中空间后用月桂冠跨越平台间断口。','Swamp/Cathedral: stamina; Eastern Vault: health; West Garden: defense; Great Library: magic; East Forest: attack; Quarry Monastery: potion strength. Inside each grave, dash across the gap to reclaim its upgrade.'],
 ['白天与夜晚','Day and night','恢复全部属性后可回旧屋使用床，在白天和夜间切换。被紫色物质阻断的路线可根据时间切换处理。','After restoring all stats, use the bed in Old House to change between day and night. Switch time when corruption blocks a route.']);
byId.get('equipment').splice(5,0,['魔杖','Magic Wand','消耗魔力发射远程弹；封印神殿后方西北高地金色纪念碑前。与魔法匕首同时使用可远程冻结。','Spend MP on ranged projectiles; at the golden monument northwest of the Sealed Temple. Combine with the dagger for ranged freezing.']);
byId.get('equipment').splice(-1,0,['枪','Gun','消耗魔力发射近距离高威力弹；采石场下层西北角宝箱。','Spend MP on powerful close-range shots; chest in the northwest of lower Quarry.']);
const consumables = [
 ['红色果实','Red Fruit','回复生命。获取：各区域宝箱、商店。','Restores health. Found in chests and shops.'],
 ['蓝色果实','Blue Fruit','回复魔力。获取：各区域宝箱、商店。','Restores magic. Found in chests and shops.'],
 ['爆炸炸弹','Explosive Bomb','造成范围伤害，炸开部分隐蔽墙壁。获取：宝箱和商店。','Area damage and breaks certain hidden walls. Found in chests and shops.'],
 ['火焰炸弹','Fire Bomb','造成火焰伤害。获取：宝箱和商店。','Deals fire damage. Found in chests and shops.'],
 ['冰炸弹','Ice Bomb','冻结敌人。获取：宝箱和商店。','Freezes enemies. Found in chests and shops.'],
 ['诱饵','Lure','引开敌人的注意力。获取：宝箱和商店。','Distracts enemies. Found in chests and shops.'],
 ['金色硬币','Golden Coin','投入井中扩大能力卡槽位，累计15枚可达到5槽。获取：世界宝箱及商店。','Offer at wells to add card slots. Fifteen offerings unlock five slots. Found in world chests and shops.'],
 ['药水碎片','Potion Shard','收集3片组成一瓶可在雕像恢复的治疗药水。获取：世界宝箱。','Three form a refillable healing potion. Found in world chests.']
];
groups.find(group=>group[0]==='装备与道具')[2].push(['consumables','消耗品与收集道具','Consumables and collectible items',consumables]);
module.exports = groups;
