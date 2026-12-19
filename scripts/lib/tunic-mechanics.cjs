const mechanics = {
 beginner: [
 ['移动与冲刺','Movement and sprinting','轻按闪避键翻滚，持续按住并向前移动可进入冲刺。赶路时优先冲刺，体力仍能恢复；连续翻滚会让角色在遭遇敌人时缺乏余力。','Tap dodge to roll, or hold it while moving to sprint. Sprint between encounters because stamina can recover while running; repeated rolling leaves less stamina for combat.'],
 ['锁定、举盾与弹反','Lock-on, blocking and parrying','锁定敌人后可更容易调整朝向。持续按盾键进行格挡，轻按盾键可尝试弹反；需要观察敌人的攻击前摇。弹反成功后抓住硬直反击，光环宝石能延长判定时机。','Lock on to maintain facing. Hold the shield button to block or tap it to attempt a timed parry. Watch the enemy wind-up and punish the resulting stagger; Aura’s Gem extends the parry window.'],
 ['体力耗尽与防御','Exhaustion and defense','翻滚和格挡消耗体力，举盾时体力恢复变慢。体力耗尽时只能短距离跳步，且更容易受到伤害。拉开距离、放下盾并暂停翻滚，等体力恢复再接敌。','Rolling and blocking spend stamina, and holding the shield slows recovery. At zero stamina you can only make short hops and take increased damage. Disengage, lower the shield and allow stamina to recover.'],
 ['翻滚突刺','Rolling stab','装备剑，移动中同时按下闪避键和剑的使用键，可施展翻滚突刺。适合在确定敌人攻击结束后快速接近，成功施展还能解锁对应成就。','Equip the sword and press dodge and its item button together while moving to perform a rolling stab. Use it after enemy recovery; executing it successfully also unlocks an achievement.'],
 ['药水与雕像','Potions and shrines','药水使用后消耗一次充能。收集完整药水或每三片碎片增加一次可用次数；在狐狸雕像休息可补充生命、魔力、体力和药水，同时刷新普通敌人。灰烬祭品提高单瓶药水治疗效果。','A potion consumes one charge. Whole bottles or sets of three shards add capacity. Resting at a fox shrine restores health, magic, stamina and potion charges, while respawning regular enemies. Ash improves potion strength.'],
 ['死亡与灵魂回声','Death and soul echoes','生命耗尽会回到存档点，死亡地点留下灵魂回声。再次到达时触碰回声可取回掉落的金币，并产生爆炸效果；若再次死亡，之前的回声可能消失。响亮回声与魔法回声改变其效果。','Defeat returns you to a checkpoint and leaves a soul echo. Touch the echo to reclaim lost gems and trigger an explosion. Another defeat can replace the previous echo. Louder Echo and Magic Echo modify the recovery effect.'],
 ['能力卡装备','Equipping ability cards','从物品栏选择能力卡槽与卡片。能力卡可随挑战更换，金色硬币投入井中累计3、6、10、15次分别增加槽位，最多五张。采石场务必确认清道夫面具已实际装备。','Select a card slot in the inventory and assign a card. Change cards for different encounters. Wish at wells with golden coins at totals of 3, 6, 10 and 15 to unlock extra slots, up to five. Equip the Scavenger’s Mask in the Quarry.']
 ],
 manual:[
 ['阅读地图与切换区域','Reading maps and changing areas','说明书的区域地图记录地形、机关与部分收藏线索，角色标记表示当前位置。先找附近雕像、桥梁和楼梯，把地图与实际通路对应；有些门只能从另一侧开启。','Area maps show terrain, mechanisms and collectible clues. The player marker indicates your position. Match nearby shrines, bridges and stairs to the map; some shortcuts must be opened from the far side.'],
 ['祈祷与神圣十字','Prayer and the Holy Cross','祈祷是静止时长按闪避键，主要用于方尖碑、金色传送台和英雄之墓。神圣十字是按顺序输入方向键，主要用于带图案的隐藏门与谜题。两种操作用途不同。','Prayer is holding dodge while standing still, used for obelisks, warp pads and graves. The Holy Cross uses ordered directional inputs to solve patterned doors and puzzles.'],
 ['存档与昼夜','Saves and day or night','狐狸雕像是主要恢复及存档点。后期恢复六座英雄之墓属性后，旧屋床可切换白天与夜晚；某些路线、敌人及妖精谜题随时间变化。','Fox shrines are recovery and save points. After restoring all six grave stats, the Old House bed switches day and night; routes, enemies and some fairy puzzles change with time.']
 ]
};
const magic = [
 ['魔力管理','Managing magic','魔法武器消耗魔力。魔力可通过雕像休息、蓝色果实和部分敌人掉落恢复。面对首领前先补满，保留足够魔力应付召唤敌人或紧急冻结。','Magic weapons spend MP. Refill at shrines, with blue fruit or drops from certain enemies. Reserve enough magic for summoned enemies and emergency freezing.'],
 ['魔杖与魔法匕首','Wand and dagger combination','将魔杖和魔法匕首分别装备到两个道具键，同时按下可发射远距离冻结弹，用于冻结高台敌人或制造反击机会。','Assign the wand and magic dagger to separate item buttons and activate both together to fire a freezing projectile. This freezes distant enemies and creates openings.'],
 ['魔法球与冻结敌人','Orb and frozen targets','魔法球可以抓取固定钩点或拉近普通敌人；对冻结或体型较大的敌人使用时可将自己拉过去。东部森林高台宝藏需要先远程冻结，再抓向冻结的史莱姆。','The orb grapples fixed anchors or pulls smaller enemies toward you. Against frozen or large enemies it pulls you toward them. Freeze the ledge slime from range, then grapple to reach the Lower Forest treasure.'],
 ['枪与沙漏','Gun and hourglass','枪适合近距离爆发，消耗较多魔力；等敌人完成攻击动作再使用。沙漏可减缓角色及敌人的速度，持续消耗魔力；再次使用关闭效果。','The gun is a close-range burst weapon with a high MP cost; use it during recovery windows. The hourglass slows the player and enemies while draining MP; use it again to stop the effect.'],
 ['炸弹与隐藏补给','Bombs and hidden supplies','爆炸炸弹能破坏部分墙面，冰炸弹冻结目标，火焰炸弹引燃目标。说明书第17页提示频繁使用炸弹可解锁额外补给；使用冰炸弹时注意自身也可能被冻结。','Explosive bombs break certain walls, ice freezes and fire ignites. Page 17 hints at extra bomb supplies earned through use. Stay out of ice-bomb blasts to avoid freezing yourself.']
];
const accessibility = [
 ['降低战斗强度','Reduced combat difficulty','更新后的版本在额外选项中提供普通或降低战斗难度。若主要目标是探索和解谜，可以在卡住时降低难度，再按需要恢复。','Updated versions offer Normal and Reduced combat difficulty in Extra Options. Reduce combat difficulty when exploration or puzzles are the focus, and switch back when desired.'],
 ['无失败和体力辅助','No Fail and stamina assistance','辅助功能菜单可启用无失败模式，避免战斗伤害导致死亡；无体力限制选项可减轻翻滚、格挡的体力压力。设置名称随平台和语言可能略有不同。','Accessibility includes No Fail Mode and an option to remove stamina restrictions. These reduce death and stamina barriers. Labels may vary by platform and language.'],
 ['方向序列辅助','Sequence assistance','后期方向谜题可使用序列辅助界面，查看已输入的方向并减轻连续按键的时间压力。先在辅助功能菜单检查选项是否已随流程解锁。','The late-game sequence assistance interface displays entered directions and removes timing pressure for complex inputs. Check Accessibility once the relevant option unlocks.'],
 ['音频谜题辅助','Audio puzzle assistance','难以辨认风铃等音频谜题时，可在辅助功能菜单查看音频谜题辅助。也可参考秘密宝藏或妖精攻略上的方向指令。','For audio clues such as chimes, look for Audio Puzzle Assistance in Accessibility. The treasure and fairy guides also include directional solutions.']
];
module.exports={mechanics,magic,accessibility};
