const checkpoints = {
 'east-forest':[
  ['离开东部森林前','Before leaving East Forest','已装备剑；守卫队长已击败；东钟已响；已开启返回主世界中央雕像的捷径。若遗漏旧屋钥匙、盾牌或灯笼，可在下一章继续取得。','Check the sword is equipped, Guard Captain defeated, east bell rung and the shortcut to the central shrine open. The house key, shield and lantern belong to the next stage.'],
  ['可顺路完成','Optional nearby pickups','第一守卫所和首领房后各有一瓶完整药水；下层森林有硬币及炸弹。此处仍不能完整收集遗迹高台、夜间妖精。','Two whole potions are available around Guardhouse 1 and the boss exit; Lower Forest has a coin and bombs. The high ledge treasure and nighttime fairy require later equipment.']
 ],
 'west-garden':[
  ['准备挑战花园骑士','Garden Knight checklist','确认盾与灯笼已经获得，魔法匕首可用；装备合适能力卡，献祭攻击和防御祭品，准备回复药水。打开返回前一座雕像的捷径。','Check the shield, lantern and magic dagger. Equip suitable cards, offer attack and defense upgrades, refill potions and open the shortcut to the previous shrine.'],
  ['离开花园前','Before leaving the garden','东西两钟均已敲响，主世界神殿可以进入；从神殿获得24–25页，记住三钥匙插槽。46–47页留待月桂冠获得后。','Both bells are rung and the Temple is open. Collect pages 24–25 and note the three key slots. Save pages 46–47 for after the Laurels.']
 ],
 'eastern-vault':[
  ['金库主门检查','Vault gate checklist','若主门一侧仍暗，先检查地下、主层和外侧庭院方尖碑是否全部亮起；庭院有蜡烛环绕的供电机关，启动后回主门两侧再祈祷。','If either side of the main gate remains dark, check the underground, main-floor and courtyard obelisks. Power the candle-ringed courtyard mechanism and return to pray at both gate pylons.'],
  ['红钥匙完成条件','Red key completion','击败攻城引擎后确认取得掉落的金库部件，并实际用它取得红色钥匙。先记下东侧英雄之墓、开启传送台，再离开区域。','Confirm the machine component is collected and used to obtain the red key. Note the eastern Hero’s Grave and activate the warp before leaving.']
 ],
 'ruined-atoll':[
  ['环礁激活检查','Atoll activation checklist','四角方尖碑的供电线路全部点亮，中央雕像才能用于传送。魔法球已装备；如果有孤立平台无法通过，寻找周围金属钩点。','All four corner cables must be lit before the central statue teleports. Equip the orb and look for anchor points near isolated platforms.'],
  ['进入采石场前','Before Quarry','确认绿钥匙和魔法球均已取得，检查大图书馆三组展示柜书页。魔法球是推荐采石场路线的重要通行能力。','Confirm the green key and orb are obtained, and check all three Library manual sheets. The orb enables the recommended Quarry approach.']
 ],
 'quarry':[
  ['下矿前的必要准备','Before going deeper','确认清道夫面具已装在能力卡槽。若生命上限已被侵蚀，先回已供电的雕像休息；继续检查轨道路线是否通向下层大门。','Equip the Scavenger’s Mask in a card slot. Recover lost maximum health at an active shrine and check the railway approach to the lower door.'],
  ['蓝钥匙完成条件','Blue key completion','隐藏金库存档点及传送台已激活、清道夫首领已击败、蓝钥匙已经拿到。回神殿时确认另外两枚钥匙也已取得。','Confirm the hidden vault shrine and warp are active, Boss Scavenger is defeated and the blue key collected. Verify the other two keys before returning to the Temple.']
 ],
 'cathedral':[
  ['竞技场准备与资源分配','Arena preparation','电梯底部雕像休息后进入竞技场。六座敌人祭坛与一座恢复祭坛可分开操作；恢复祭坛建议在消耗较多药水后再启用。','Rest at the shrine below the elevator. The six enemy altars and one healing altar operate separately; save the healing altar until after significant potion use.'],
  ['离开竞技场前','Before leaving the arena','六组敌人全部击败后，必须打开中央宝箱取得月桂冠。确认闪避已经变为瞬移，沿出口石阶跨过断口，旧墓地英雄之墓是下一步。','After all six challenges, open the central chest for the Laurels. Check that dodge is now a teleport, cross the stepping-stone exit and proceed to the Old Burying Ground grave.']
 ],
 'ending':[
  ['六项能力检查','Six-stat checklist','旧墓地体力、东部金库生命、东部森林攻击、大图书馆魔力、西部花园防御、修道院药水效果。每座墓内跨过断口领取祭品后才算完成。','Recover stamina in the burying ground, health at the Vault, attack in East Forest, magic at the Library, defense in West Garden and potion strength in the Monastery. Cross the gap inside each grave to claim its offering.'],
  ['结局分流','Ending checklist','希望同时取得战斗结局和说明书成就的玩家，先保留至少一组纸页，击败继承者后从结局选项返回存档，再补全28组纸页并前往继承者场地。','For both ending and manual achievements, keep at least one sheet missing for the combat ending. Retry from the ending options, complete all 28 sheets and then approach the Heir again.']
 ]
};
module.exports=checkpoints;
