const {groups,regions}=require('./tunic-areas.cjs');
const coins=[
 ['投币与槽位','Coin offerings and slots','装备金色硬币，在任意井旁使用。累计投币3、6、10、15枚分别增加一个槽位，初始1槽，最终5槽。全地图15个宝箱与商店2枚硬币可以任意选择凑足15枚。','Equip a coin and use it beside any well. Offers at totals of 3, 6, 10 and 15 unlock an extra slot each, up to five. Combine the 15 chest coins and two shop coins to reach 15.'],
 ['主世界 · 城镇暗梯','Overworld · Town stairs','旧屋附近城镇铁门旁的隐蔽台阶，沿楼梯进入小房取宝箱。','Find the concealed stairs near the town gate by Old House and descend to a chest.'],
 ['主世界 · 海滩桥下','Overworld · Under the beach bridge','从城镇南方下梯至海滩，沿瀑布背后绕至桥下。','Descend south of town to the beach, pass behind the waterfall and continue beneath the bridge.'],
 ['主世界 · 西部海上小岛','Overworld · Western islet','取得魔法球后，从西部海滩抓取钩点到孤岛宝箱。','After getting the orb, grapple from the western beach to the isolated chest.'],
 ['东部森林 · 下层','East Forest · Lower Forest','蜘蛛平台附近走树木或岩壁后的窄路，寻找位置较低的宝箱。','Find the lower chest near the spider platform via the concealed ledge path.'],
 ['井下 · 雕像上层','Under the Well · Shrine ledge','灯笼之前邻近雕像的梯子顶端，调查墙面打开秘密通路，沿高台取宝箱。','Before the lantern, inspect the false wall near the shrine-room ladder and follow the upper ledge.'],
 ['井下 · 供电暗室','Under the Well · Powered room','祈祷激活灯笼附近方尖碑，沿亮起的线路返回地下暗门。','Pray at the obelisk near the lantern, then follow the lit cable back to the secret doorway.'],
 ['黑暗墓穴 · 激光房','Dark Tomb · Laser chamber','找到激光交错的房间，破坏最上方发射器，查看其原先照射的墙面。','In the intersecting laser chamber, destroy the upper emitter and inspect the wall it aimed at.'],
 ['西部花园 · 传送机关','West Garden · Warp mechanism','激活西部传送台的方尖碑下方，调查隐藏墙进入密室。','Inspect the concealed wall beneath the obelisk that powers the garden warp pad.'],
 ['东部金库 · 地下通道','Eastern Vault · Underground passage','地下区域末端阳台，打碎木桶并穿过墙缝取宝箱。','At the underground section’s final balcony, break barrels and squeeze through the wall opening.'],
 ['采石场 · 修道院外','Quarry · Outside Monastery','上层雕像附近梯子上行，沿修道院入口旁路径取宝箱。','Climb by the upper checkpoint and follow the path near the monastery entrance.'],
 ['旧墓地 · 南部墓石','Old Burying Ground · Southern tombstone','南边大型墓碑附近，清理骷髅敌人后开箱。','Clear the skeleton group by the large southern grave and open the chest.'],
 ['旧墓地 · 东侧山坡','Old Burying Ground · Eastern hill','穿过沼泽东侧幽灵，从坡道登上环绕小路取宝箱。','Pass the eastern ghosts and take the ramp around the hill to the chest.'],
 ['旧墓地 · 岩壁夹缝','Old Burying Ground · Cliff gap','墓地后方角落沿岩壁寻找可穿过的狭窄空隙。','Look for a narrow opening in the cliffs at the rear of the graveyard.'],
 ['旧墓地 · 水中石柱','Old Burying Ground · Stepping pillars','取得月桂冠后沿水中连续石柱瞬移，到岸边高地取宝箱。','With Hero’s Laurels, dash across the chain of pillars to a chest on a cliff.'],
 ['大教堂 · 鸟笼房','Cathedral · Birdcage room','在鸟笼房调查隐藏墙。此外可检查同房间的药水碎片。','Inspect the hidden wall in the birdcage room. Also check the room for a potion shard.'],
 ['商店 · 第1枚','Shop · First coin','商店内花费999金购买。','Buy the stocked coin for 999 gems.'],
 ['商店 · 第2枚','Shop · Second coin','继续推进游戏后回访商店，花费999金购买。','Return to the shop after further progress and spend 999 gems.']
];
const upgrades=[
 ['牙齿','Tooth','提升攻击。世界宝箱获得牙齿后，在雕像献祭；常见前四次费用依次100、150、200、250。','Raises ATT. Offer chest-found teeth at a shrine; the first four usual costs are 100, 150, 200, 250.'],
 ['狐狸小像','Effigy Statue','提升防御。宝箱获得祭品，前四次费用100、150、200、250。','Raises DEF. Offer the statue found in chests; the first four costs are 100, 150, 200, 250.'],
 ['灰烬','Ash','提升药水恢复效果。宝箱取得，前三次升级费用100、300、1000。','Improves potion strength. Obtain ashes from chests; first three costs: 100, 300, 1000.'],
 ['花朵','Flower','提升生命上限。宝箱取得；六次升级费用依次为200、250、300、350、400、450金币。','Raises maximum HP. Found in chests; the six upgrade costs are 200, 250, 300, 350, 400 and 450 gems.'],
 ['羽毛','Feather','提升体力上限。宝箱取得；前两次费用200、400。','Raises maximum SP. Found in chests; first two costs: 200, 400.'],
 ['蘑菇','Mushroom','提升魔力上限。宝箱取得；前两次费用300、350。','Raises maximum MP. Found in chests; first two costs: 300, 350.']
];
groups.find(group=>group[0]==='装备与道具')[2].push(['upgrades','属性升级祭品','Stat upgrade offerings',upgrades]);
groups.find(group=>group[0]==='收集与解谜')[2].push(['gold-coins','金色硬币全收集','Gold coin checklist',coins]);
const related={
 'east-forest':['guard-captain','equipment','manual-pages','gold-coins'],
 'west-garden':['garden-knight','equipment','ability-cards','gold-coins'],
 'eastern-vault':['siege-engine','upgrades','gold-coins'],
 'ruined-atoll':['librarian','equipment','manual-pages'],
 'quarry':['boss-scavenger','ability-cards','gold-coins'],
 'cathedral':['equipment','gold-coins','treasures'],
 'ending':['heir','manual-pages','fairies','golden-path'],
 'guard-captain':['east-forest'],'garden-knight':['west-garden'],'siege-engine':['eastern-vault'],'librarian':['ruined-atoll'],'boss-scavenger':['quarry'],'heir':['ending'],
 'ability-cards':['gold-coins','upgrades'],'gold-coins':['ability-cards','area-index'],'manual-pages':['fairies','golden-path'],'fairies':['manual-pages','treasures'],'golden-path':['manual-pages','ending']
};
module.exports={groups,regions,related};
