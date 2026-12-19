const groups = require('./tunic-content.cjs');
const regions = [
 ['overworld','主世界','Overworld','28','海滩、旧屋、风车、封印神殿、金色纪念碑','Beach, Old House, windmill, Sealed Temple, golden monument','east-forest'],
 ['east-forest','东部森林','East Forest','10–15','东钟塔、英雄之墓、守卫队长、下层森林','Eastern Bell Tower, Hero’s Grave, Guard Captain, Lower Forest','east-forest'],
 ['under-the-well','井下','Under the Well','29','井下雕像、灯笼、通往黑暗墓穴的暗门','Well shrine, lantern, dark doorway toward Dark Tomb','west-garden'],
 ['dark-tomb','黑暗墓穴','Dark Tomb','29','石棺机关、两侧拉杆、出口通往西部花园','Sarcophagus mechanism, two levers, exit to West Garden','west-garden'],
 ['west-garden','西部花园','West Garden','27','魔法匕首、花园骑士、西钟、英雄之墓','Magic Dagger, Garden Knight, western bell, Hero’s Grave','west-garden'],
 ['eastern-vault','东部金库','Eastern Vault','31','森林要塞、地下通路、供电机关、攻城引擎','Forest Fortress, underground passage, power mechanisms, Siege Engine','eastern-vault'],
 ['ruined-atoll','废墟环礁','Ruined Atoll','33','四角方尖碑、东北青蛙领域入口、中央雕像','Four corner obelisks, northeast Frog’s Domain entrance, central statue','ruined-atoll'],
 ['frogs-domain','青蛙领域','Frog’s Domain','35','青蛙守卫、魔法球宝箱、返回环礁的通路','Frog guards, magic orb chest, passage back to the Atoll','ruined-atoll'],
 ['great-library','大图书馆','Great Library','38–41','玻璃展示柜、传送台、英雄之墓、图书管理员','Glass cases, warp pad, Hero’s Grave, Librarian','ruined-atoll'],
 ['quarry','采石场','Quarry','38','修道院、清道夫面具、矿道、通往隐秘地底的大门','Monastery, Scavenger’s Mask, mines, Rooted Ziggurat entrance','quarry'],
 ['rooted-ziggurat','隐秘地底','Rooted Ziggurat','38','工业设施深层、清道夫首领、蓝色钥匙','Deep industrial complex, Boss Scavenger, blue key','quarry'],
 ['swamp','沼泽','Swamp','39','旧墓地、幽灵桥、大教堂入口','Old Burying Ground, spirit bridge, Cathedral approach','cathedral'],
 ['cathedral','大教堂','Cathedral','40','地下竞技场、月桂冠、出口附近英雄之墓','Underground arena, Hero’s Laurels, Hero’s Grave by exit','cathedral'],
 ['far-shore','遥远彼岸','The Far Shore','41','金色传送台、继承者通路、西南隐藏平台','Golden warp pads, route to Heir, concealed southwest platform','ending']
];
groups[0][2].push(['area-index','区域索引','Area index', [['地图查阅','Map reference','下表将区域内的主要地标与对应攻略关联。页码指向可用的说明书地图或相关提示页；未绘制地图的区域通过相邻区域提示定位。','The table links landmarks to the relevant guides. Manual references point to area maps or related clues; areas without their own map use neighboring references.']]]);
module.exports={groups,regions};
