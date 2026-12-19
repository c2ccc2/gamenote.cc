const groups = require('./tunic-guide.cjs');
const cards = [
 ['橙色危机戒指','Orange Peril Ring','低血量时增强攻击；黑暗墓穴石棺房。','Low-health attack boost; Dark Tomb sarcophagus chamber.'],
 ['青色危机戒指','Cyan Peril Ring','低血量时提高防御；西部花园英雄之墓附近，需月桂冠跨越断口。','Low-health defense boost; near the West Garden grave, using Laurels.'],
 ['逆转灰烬','Inverted Ash','药水改为恢复魔力；主世界西北角。','Potions replenish MP; northwest Overworld.'],
 ['脚链','Anklet','略微提高移动速度；森林要塞英雄之墓背后。','Slightly faster movement; behind the Forest Fortress grave.'],
 ['香水','Perfume','加快体力恢复；沼泽通往骷髅区域的梯子上方。','Faster stamina recovery; above the Swamp ladder toward the skulls.'],
 ['骨头','The Bone','翻滚无敌时间加倍；环礁西北角花朵旁用炸弹破墙。','Doubles roll immunity; bomb the wall by the flower in northwest Atoll.'],
 ['酊剂','Tincture','增攻击、减防御；环礁西侧高个绿色敌人背后。','Trades defense for attack; behind the tall green enemy in western Atoll.'],
 ['护腕','Bracer','降低格挡体力消耗；环礁海滩存档点东侧。','Cheaper blocking; east of the Atoll beach shrine.'],
 ['幸运杯','Lucky Cup','敌人有15%概率掉落回复生命的心；主世界西南角。','15% chance of healing hearts from foes; southwest Overworld.'],
 ['消音铃','Muffling Bell','缩短敌人警戒范围；东部金库地下瀑布背后。','Shortens enemy detection; behind the falls beneath Eastern Vault.'],
 ['响亮回声','Louder Echo','增强灵魂回声爆炸伤害和范围；井下西北角。','Stronger, wider soul echo blast; northwest flooded well.'],
 ['清道夫面具','Scavenger’s Mask','抵抗紫色侵蚀；采石场修道院。','Resists corruption; Quarry Monastery.'],
 ['匕首绑带','Dagger Strap','缩短魔法匕首施法时间；沼泽雕像南侧。','Faster ice dagger casting; south of the Swamp shrine.'],
 ['魔法回声','Magic Echo','回收灵魂回声时回复魔力；环礁南门。','Recover MP from your echo; southern Atoll gate.'],
 ['火焰剑','Fire Sword','剑击点燃敌人，生命上限变为1；主世界东南锁门后。','Igniting sword strikes, maximum HP becomes 1; behind a locked southeast Overworld door.'],
 ['光环宝石','Aura’s Gem','延长盾牌弹反时机；采石场东北角。','Longer parry window; northeast Quarry.']
];
const manual = [
 ['封面 / 1','Cover / 1','山门后的山顶；需解开黄金之路。','Mountain summit beyond the Golden Path door.'],
 ['2–3','2–3','起始海滩附近传送平台通往的枢纽。','Fast-travel hub accessed from the starting beach.'],
 ['4–5','4–5','黑暗墓穴入口附近；需月桂冠。','Near Dark Tomb entrance; Laurels needed.'],
 ['6–7','6–7','森林要塞通往金库地下的梯子旁。','By the ladder below the vault in Forest Fortress.'],
 ['8–9','8–9','主世界通往旧墓地的路边；需月桂冠。','Path to the Old Burying Ground; Laurels needed.'],
 ['10–11','10–11','前往东部森林的道路。','Road toward East Forest.'],
 ['12–13','12–13','东钟塔。','Eastern Bell Tower.'],
 ['14–15','14–15','东部森林传送平台。','East Forest warp pad.'],
 ['16–17','16–17','旧屋附近传送平台。','Warp pad near Old House.'],
 ['18–19','18–19','井下入口梯子附近。','By the ladder into the well.'],
 ['20–21','20–21','山门前。','Outside Mountain Door.'],
 ['22–23','22–23','28–29页所在路径深处，需月桂冠。','Beyond pages 28–29, with Laurels.'],
 ['24–25','24–25','封印神殿内，两钟敲响之后。','Inside Sealed Temple after both bells.'],
 ['26–27','26–27','西部花园第一座雕像后，沿北侧窄道。','Narrow northward path after the first West Garden shrine.'],
 ['28–29','28–29','主世界东钟塔附近，砍开灌木后过木桥。','Near Eastern Bell Tower, beyond bushes and a wooden bridge.'],
 ['30–31','30–31','井下至黑暗墓穴的通路，取得灯笼后寻找暗门。','Well-to-Dark-Tomb passage; use lantern to spot the door.'],
 ['32–33','32–33','主世界海滩，从旧屋钥匙处下梯子绕过瀑布。','Beach below the Old House key area, via the waterfall.'],
 ['34–35','34–35','井下雕像之后的房间。','Room after the well shrine.'],
 ['36–37','36–37','东部金库第一座方尖碑后，上楼进入高架通道。','Elevated passage reached after the first Eastern Vault obelisk.'],
 ['38–39','38–39','大图书馆；击碎展示柜。','Great Library; break a display case.'],
 ['40–41','40–41','大图书馆；击碎展示柜。','Great Library; break a display case.'],
 ['42–43','42–43','旧屋下方水中小平台；需月桂冠。','Small island below Old House; Laurels needed.'],
 ['44–45','44–45','42–43页附近的神圣十字门。','Holy Cross door near pages 42–43.'],
 ['46–47','46–47','西部花园魔法匕首建筑后方；开启传送平台后使用月桂冠跨越。','Behind the dagger building; activate West Garden warp and use Laurels.'],
 ['48–49','48–49','主世界金色纪念碑前输入神圣十字。','Holy Cross input at the Overworld golden monument.'],
 ['50–51','50–51','大图书馆；击碎展示柜。','Great Library; break a display case.'],
 ['52–53','52–53','取得盾牌的房间深处，解开神圣十字门。','Holy Cross door beyond the shield room.'],
 ['54 / 封底','54 / Back cover','瀑布后的秘密集会点；救出10只妖精后领取。','Secret gathering place behind waterfall; rescue ten fairies.']
];
groups.find(group=>group[0]==='装备与道具')[2].push(['ability-cards','能力卡图鉴','Ability cards',cards]);
groups.find(group=>group[0]==='收集与解谜')[2].unshift(['manual-pages','说明书全页收集','All manual pages',manual]);
module.exports = groups;
