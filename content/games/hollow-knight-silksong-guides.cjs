// Bilingual guide entries. Keep keys stable for saved checklists.
// Reference tables: https://hollowknight.wiki/w/Wishes and https://hollowknight.wiki/w/Skills
const entries = text => text.trim().split('\n').map(line => {
  const fields = line.split('|');
  if (fields.length !== 5 || fields.some(value => !value)) throw Error(line);
  return fields;
});

const skills = entries(`
casting|出发前怎么选|Before leaving the bench|在长椅上把技能装入纹章的丝技能槽。六招基础消耗都是 4 格灵丝。先看缚丝所需的刻度，血少时把这部分留给治疗。建筑师纹章没有丝技能槽，想施放技能先换纹章。|Equip a skill in a Crest’s Silk slot at a bench. Each cast costs 4 Silk before modifiers. Check the Bind threshold and save enough to heal when hurt. Switch out of Architect if you want to cast spells.
silkspear|丝之矛|Silkspear|从髓骨洞窟绕回苔穴，走左上方岔路，在墓塔缚丝。织针沿水平方向贯穿敌人。先用猎手纹章练习，跳到与目标同高再出手。解救钟兽时瞄准丝网，打末代裁决者时等她冲过头再回身投掷。|Loop back from the Marrow into Mosshome and bind inside the upper-left spire. Start with Hunter. Jump level with the Bell Beast’s web to cut it. Against Last Judge, turn and throw after she passes you. The needle pierces targets in a line.
storm|丝线风暴|Thread Storm|到灰沼东侧鸦湖，进大屋清完伏击，拉杆放出气球。下劈借力登上北侧墓塔。风暴围绕自身连续命中，适合清理包围自己的小怪。用野兽纹章贴近大型首领，等它落地停住再放，过早施放容易只中第一段。|Clear the ambush in the large building at Craw Lake in eastern Greymoor. Pull the lever and bounce up the balloons to the northern spire. The storm hits repeatedly around Hornet. With Beast, close in after a large foe lands. Cast during its recovery to keep it inside the storm.
cross|十字绣|Cross Stitch|从罪途或腐汁泽进迷雾，在发光丝蝇旁演奏织忆弦针，跟到废鸣管风琴，登顶击败幽影。短暂架势能挡下攻击并反击。用猎手纹章对付蕾丝，等突刺即将碰到自己再按，反击结束先看她是否接第二剑。|Enter the Mist from Sinner’s Road or Bilewater. Play the Needolin beside the glowing flies, follow them to the Exhaust Organ and defeat Phantom upstairs. With Hunter, parry just before Lace’s thrust connects. Watch for a follow-up after the counter instead of immediately attacking.
dart|锐镖|Sharpdart|带织忆弦针去沙噬虫道西侧，在织巢门口演奏，沿内部通道抵达墓塔。飞针索能让进门前的跨越更容易。锐镖向前穿过敌群，配漫游者纹章先打两针再穿身，出手前看好对面有没有尖刺。|Take the Needolin to western Wormways. Use Clawline to cross the gap, play at the door to Weavenest Karn and follow the chambers to the spire. Sharpdart drives through a line of enemies. With Wanderer, land two quick cuts and dash through. Check the landing for spikes first.
runes|符文之怒|Rune Rage|先去腐殖渠拿叛教者钥匙，再进罪石牢狱。常规路线用异端钥匙打开密道所在房间，下到底层开牢门，破坏四道封印并击败原初罪者。符文连续引爆，配萨满纹章等敌群聚拢再用。对单体时别为了多中一道符文硬吃攻击。|Collect the Key of Apostate in Putrified Ducts. In the Slab, use the Key of Heretic to reach the secret passage and unlock the lower cell. Break four seals and beat First Sinner. With Shaman, let a group converge before triggering the runes. Repeated hits on one target have diminishing returns.
nails|苍白之钉|Pale Nails|第三幕取得灵丝升腾后重返摇篮，沿上方竖井升到高处，靠近丝之母的手臂缚丝。飞钉会追踪目标，适合频繁换位的敌人。配萨满纹章，等场上小怪清空再放，飞钉追击期间专心避开地面攻击。|Return to the Cradle with Silk Soar in Act 3. Ascend the upper shaft and bind at Grand Mother Silk’s arm. These homing projectiles suit mobile targets. With Shaman, clear minor enemies first so they do not draw the volley. Dodge ground attacks while the nails track the boss.
`);

const errands = entries(`
repairs|骸底镇修缮与希望的象征|Bone Bottom Repairs and An Icon of Hope|先向骸底镇祈愿墙捐 200 甲壳碎片，修桥再交 300。之后为雕像交 440，回去查看雕像并领取大黄蜂小像。三次捐赠中只有「希望的象征」算普通祈愿的 1 点，桥另作必要条件。|Donate 200 Shell Shards at Bone Bottom, then 300 for the bridge. Return with 440 for the statue and collect the Hornet Statuette. Only An Icon of Hope adds a regular point. The bridge is checked separately.
shawls|朝圣者的服装|Garb of the Pilgrims|在骸底镇接单，沿髓骨洞窟清理披着旧衣的朝圣者，记得拾取遗落的披肩。集齐 12 件回祈愿墙交付，领取念珠项链。|Accept at Bone Bottom. Hunt haunted pilgrims in the Marrow, picking up shawls after each kill. Turn in 12 at the wall for a Rosary Necklace.
flint|易爆火石甲虫|Volatile Flintbeetles|骸底镇接单后检查髓骨洞窟的碎石和粪便，沿线索追三只甲虫。击杀后先避开爆炸，再回来捡火石，带齐三份换纪念盒。|Start at Bone Bottom. Inspect stone chips and dung in the Marrow to track three beetles. Back off as each explodes, collect its Flintgem and return all three for a Memory Locket.
tyrant|可怕的暴君|The Terrible Tyrant|从骸底镇祈愿墙出发，到髓骨洞窟下层追踪颅骨暴君。等落石停下再追头部，战后捡起王冠碎片交回镇上，领取沉重念珠项链。|Check Bone Bottom’s wall and pursue Skull Tyrant in the lower Marrow. Let the rocks fall before approaching its head. Pick up the Crown Fragment and return it for a Heavy Rosary Necklace.
pollip|珊瑚虫仪式|Rite of the Pollip|在壳木林找灰根，沿紫花生长的墙面和平台寻找花心，收集 6 颗交给她换花芯囊。先完成需要缚丝回血的战斗，再继续她的重生仪式。|Speak to Greyroot in Shellwood. Check the walls and ledges with purple blooms for six Pollip Hearts. Exchange them for Pollip Pouch. Finish fights where you rely on healing before accepting her next rite.
town|钟心镇重建与荣光|Restoration of Bellhart and Bellhart’s Glory|解救钟心镇后在祈愿墙分两次捐款，共备 650 念珠。每次交完离开再回来看新委托，最后找帕沃领钟屋钥匙。进屋确认已开门再去做后续支线。|After freeing Bellhart, budget 650 Rosaries for both donations at the wall. Leave and return between requests. Speak to Pavo for the Bellhome Key and check that you can enter your home.
bells|银铃|Silver Bells|接钟心镇委托后，绕镇子上方和下方的铃脉通道各跑一圈。银铃随机掉落，装磁石骰子可提高机会。捡满 8 枚交回祈愿墙换念珠项链。|Accept in Bellhart. Loop through the bellvein tunnels above and below town. Drops are random, so equip Magnetite Dice to improve your odds. Hand in eight Silver Bells for a Rosary Necklace.
courier|失踪的信使|My Missing Courier|在钟心镇接芙蕾的委托，去壳木林下层逐件检查散落货物，一路追到骸底镇北部，找到蒂普后清掉围攻者并交谈。回镇查看芙蕾的新货，留 270 念珠买灵丝轴碎片。|Accept Frey’s request in Bellhart. Follow the dropped parcels from lower Shellwood into northern Bone Bottom, fight off Tipp’s attackers and speak to him. Return to Frey with 270 Rosaries for the newly stocked Spool Fragment.
brother|失踪的兄弟|My Missing Brother|先救蒂普，再与看守人交谈或接「纺络美味」。回钟心镇接单，从灰沼下层顺货物进罪途中段，击败围住皮尔的两只敌人。回镇找兄弟俩开启配送。|Rescue Tipp, then speak to the Caretaker or accept Great Taste of Pharloom. Take Tipp’s request in Bellhart. Follow parcels from lower Greymoor into central Sinner’s Road. Defeat both enemies guarding Pill and return to the brothers to unlock deliveries.
bugs|纺络众生|Bugs of Pharloom|在灰沼中途酒馆找努领取猎人日志。记录 100 种敌人后回去换工具袋。同一种击败一次就够，差几种时换区域找没打过的小怪。|Take the Hunter’s Journal from Nuu at Halfway Home. Return with 100 different kills for a Tool Pouch. One kill per species suffices, so change regions rather than finishing research notes.
guts|蟑螂内脏|Roach Guts|在罪途找克鲁尔与本金接任务，猎杀淤秽蟑螂，捡够 10 份内脏交回两人，获得钉刺。顺路可以跟着货物去救皮尔。|Speak to Crull and Benjin on Sinner’s Road. Collect ten guts from Muckroaches and return for Tacks. Follow the nearby cargo trail to rescue Pill on the same trip.
alchemy|炼金术士的助手|Alchemist’s Assistant|在沙噬虫道找炼金术士，拿到储液针管后先在长椅装备。到下层对着生质液花苞蓄力刺入，检查采样进度，采满回去换生质液瓶。|Meet Zylotol in Wormways and equip the Needle Phial at a bench. Charge a stab into Plasmium buds in the lower tunnels. Check the sample meter and return when full for Plasmium Phial.
fly|残暴的兽蝇|Savage Beastfly|击败第四圣咏团后查钟心镇祈愿墙，到远野追踪兽蝇。先处理召来的小怪再打本体，交付得到面具碎片。野兽纹章所在的初战不算这次悬赏。|After Fourth Chorus, check Bellhart’s wall and hunt the Beastfly in Far Fields. Clear summons first and report back for a Mask Shard. The earlier Beast Crest encounter does not complete this hunt.
merchant|流浪商人|The Wandering Merchant|在圣歌盟地接单，去圣咏殿西部下层检查散货，跟到商人藏身处，清敌后与她交谈。回圣歌盟地进店与她再说一次话，为下次营救做准备。|Take the Songclave request. Inspect wares in the lower western Choral Chambers and follow them to Jubilana. Clear her attackers and speak to her. Visit her new shop in Songclave and talk again for the next rescue.
pins|精美的针|Fine Pins|在圣歌盟地接单，去圣咏殿西走廊或东侧竖井找持针的圣咏团成员。捡尸体旁的针，飞来的投射物不能交。交回 12 枚换沉重念珠项链。|Start in Songclave. Hunt Choristors and Reeds in the western halls or eastern shaft of Choral Chambers. Pick up pins left on death, not incoming projectiles. Trade 12 for a Heavy Rosary Necklace.
cloaks|圣咏团披风|Cloaks of the Choir|从圣歌盟地接单，去圣咏殿找披斗篷的敌人。与精美的针一起做，每轮分别检查两种掉落。交 16 件披风，领取沉重念珠项链。|Accept in Songclave and hunt cloaked choirbugs in Choral Chambers. Pair this with Fine Pins and check each drop separately. Turn in 16 cloaks for a Heavy Rosary Necklace.
lost-shop|失踪的商人|The Lost Merchant|先完成圣歌盟地墙上五项任务，包括流浪商人和巩固圣歌盟地，与商人交谈并取得雪灵披风。再接单去忆廊东南，跟散货清完多轮敌人，回镇查看新增商品。|Finish five Songclave wall jobs including The Wandering Merchant and Strengthening Songclave. Speak with Jubilana and get Faydown Cloak. Take the new job, follow merchandise southeast through the Memorium and survive the waves. Return for expanded stock.
audience|最后觐见|Final Audience|接到第二哨兵的挑战后，沿遗留的针走进高庭新开放的小房间。开战前留足缚丝用量，决斗获胜取得储备缚丝。|After the Second Sentinel issues a challenge, follow the trail of pins into the newly opened side room in High Halls. Save Silk for healing before entering. Win the duel for Reserve Bind.
mother|哀嚎的母亲|The Wailing Mother|接圣歌盟地悬赏，进入罪石牢狱跟随黏液痕迹抵达巢室。击败育母后回圣歌盟地交付，领取沉重念珠项链。|Take the Songclave bounty. Follow slime through the Slab to the nest, defeat Broodmother and return to the wall for a Heavy Rosary Necklace.
feast|育母盛宴与小虫盛宴|Broodfeast and Runtfeast|第二幕找腐殖渠女猎手，第三幕若她已不在就找小虫。对有血肉的敌人用工具收尾，爆燃囊烧焦 15 份、机轮刃切碎 35 份、长针穿刺 10 份。先卸花芯囊避免爆炸变毒。两条路线都给长爪，只做一条。|Visit Huntress in Putrified Ducts or Runt if she is gone in Act 3. Finish organic enemies with Pimpillo for 15 seared organs, Cogwork Wheel for 35 shredded and Longpin for 10 skewered. Remove Pollip Pouch to keep fire damage. Either route awards Longclaw once.
`);

const deliveries = entries(`
bone|骸底镇补给|Bone Bottom Supplies|送给修理工弗利克，报酬 150 念珠。先空手走通壳木林到镇北的近路，送货时避开落石。|Take the parcel to Flick for 150 Rosaries. Scout the shortcut through Shellwood to northern Bone Bottom first and wait out falling rocks.
rest|朝圣者歇脚处补给|Pilgrim’s Rest Supplies|送给远野的莫特，报酬 180 念珠。提前开通深坞通道，经过热流时用披风稳住落点。|Deliver to Mort in Far Fields for 180 Rosaries. Open the Deep Docks passage and use the cloak to control landings over updrafts.
egg|女王之卵|Queen’s Egg|经灰沼进罪途，送给斯蒂克斯，报酬 260 念珠。先确认巢穴入口，交付后再回来查看噬丝虫。|Go through Greymoor to Styx in Sinner’s Road for 260 Rosaries. Locate the nest before taking the egg. Check back for more Silkeaters.
clave|圣歌盟地补给|Songclave Supplies|送给看守人，报酬 360 念珠。提前打通圣堡升降梯，竖井有飞敌时先等它飞过。|Deliver to the Caretaker for 360 Rosaries. Activate the Citadel lifts first. Let flying enemies pass before entering a shaft.
flea|蚤托邦补给|Fleatopia Supplies|车队在苍白湖扎营后再找团长交货，报酬 410 念珠。先确认腐殖渠到营地的入口，别去旧营地。|Deliver to Mooshka for 410 Rosaries after the move to Pale Lake. Scout the Putrified Ducts entrance to the new camp first.
lacquer|液态漆|Liquid Lacquer|送给雪灵山的面具制作师，报酬 560 念珠。先练熟上山路线，短跳落稳再起步，留意漆液晃动。只差半点可先选短途。|Take lacquer to Mask Maker on Mount Fay for 560 Rosaries. Practise the climb first. Use short jumps and let the liquid settle. Choose a shorter route if you only need half a point.
`);

const late = entries(`
operation|重生仪式与除虫手术|Rite of Rebirth and Infestation Operation|先在灰沼找到亚纳比，再把腐汁泽的扭曲花蕾交给灰根。缚丝后暂时无法正常治疗。回亚纳比处接手术任务，找罪途两位商人取钢刺，交回亚纳比解除诅咒，获得女巫纹章。|Locate Yarnaby in Greymoor before bringing the Twisted Bud from Bilewater to Greyroot. Binding disables normal healing. Ask Yarnaby for surgery, fetch Steel Spines from Crull and Benjin on Sinner’s Road and return for Witch Crest.
alchemy-two|进阶炼金术|Advanced Alchemy|第三幕再访沙噬虫道的炼金术士，重新装备储液针管。对受感染的活物蓄力刺入，取 10 份血样交回换生质液腺体。花苞只用于上一次委托。|Revisit Zylotol in Wormways in Act 3. Equip the Needle Phial again. Charge stabs into living Plasmium creatures instead of buds. Trade ten blood samples for Plasmium Gland.
resolve|致命决心|Fatal Resolve|先在风蚀长阶飞艇学蓄力斩。第三幕读飞艇内留言，或学会灵丝升腾后看钟心镇祈愿墙。从雪灵山脚追到峰顶，攻击唤醒针姬，获胜拿针徽。|Learn Needle Strike in the Blasted Steps airship. In Act 3 read the note there or check Bellhart’s wall after Silk Soar. Follow Pinstress up Mount Fay, strike to wake her and win the Pin Badge.
trobbio|痛苦、折磨与悲惨|Pain, Anguish and Misery|第三幕重返圣堡舞台，挑战受折磨的特罗比奥。等爆炸散去再靠近，取胜后拿暗镜。初次演出不会给这份奖励。|Return to the Stage in Act 3 to challenge Tormented Trobbio. Let explosions clear before closing in. The rematch awards Dark Mirror.
hero|英雄的呼唤|Hero’s Call|第三幕遇见加蒙德与扎扎三次，或拿到永绽花后，查钟心镇祈愿墙。从风蚀长阶钟道站循呼救声前进，完成救援并检查现场，取得英雄遗物。|Meet Garmond and Zaza three times in Act 3 or obtain Everbloom. Check Bellhart’s wall and follow the cries near Blasted Steps Bellway. Finish the encounter and inspect the scene for Hero’s Memento.
dark|暗黑之心|Dark Hearts|完成等待终末的目标后回钟心镇接单，打破 12 团虚空物质再交付，获得面具碎片。接单前打掉的也计数，先看日志再回头找。|After Awaiting the End, take the Bellhart job and destroy 12 Void Masses for a Mask Shard. Earlier kills count. Check the journal before backtracking.
hunter|隐藏猎手|The Hidden Hunter|学会灵丝升腾并在远野遇见卡梅莉塔后回钟心镇接单。从深坞通往远野的钟殿附近查痕迹，进入猎场击败流放者古尔，交付获得面具碎片。|Get Silk Soar and meet Karmelita in Far Fields. Accept in Bellhart and inspect clues near the bell shrine between Deep Docks and Far Fields. Defeat Gurr the Outcast and report back for a Mask Shard.
race|纺络最快|Fastest in Pharloom|第三幕到远野东端找疾跑大师。从起点先空跑一次记住跳台，按顺序赢三场，依次领念珠项链、兽之碎片和面具碎片。|Find Sprintmaster Swift at the far east of Far Fields in Act 3. Scout the platforms before racing. Win all three races in sequence for a Rosary Necklace, Beast Shard and Mask Shard.
camp|幸存者营地补给|Survivor’s Camp Supplies|第三幕找信使兄弟接单，把物资送到髓骨洞窟幸存者营地的弗利克，报酬 180 念珠。这单无法用来提前开启第三幕。|In Act 3 take the brothers’ parcel to Flick at Survivors’ Camp in the Marrow for 180 Rosaries. This delivery cannot help unlock Act 3.
vassal|失落的侍从 · 钢魂模式|A Vassal Lost · Steel Soul|仅钢魂模式可接。找钢铁先知接委托，按地图标记逐一调查休息处。最后一处先补满生命再进场，击败召来的救主取得生长石。普通存档无需寻找。|Only in Steel Soul, speak to Steel Seer Zi. Inspect the marked resting places in sequence. Heal before the last one and defeat Summoned Saviour for Growstone. Skip this search on normal saves.
`);

const shops = entries(`
budget|第一笔念珠怎么花|First purchases|迷路时先留 70 买罗盘。想尽快增加生命就再留 300 买碎片。准备去深坞时多备 180 买制作套件，三样共 550 念珠。不同商人之间赶路前先把多余念珠串好。以下列的是探索和收集常用商品，标价单位为念珠。|Set aside 70 for navigation, 300 for health and 180 for tool damage. Those three purchases cost 550 Rosaries in total. String spare currency before travelling. Prices below cover key exploration and collection purchases in Rosaries.
peb|骸底镇 · 佩布|Bone Bottom · Pebb|面具碎片 300、制造金属 60、简易钥匙 500。去沙噬虫道拿门前暗墙内的碎片不用买钥匙。第三幕漏买的碎片和钥匙可找格林德尔补，分别涨到 320、600。|Mask Shard 300, Craftmetal 60, Simple Key 500. Skip the key if you only want the shard behind the wall before the Wormways lock. In Act 3 Grindle resells the missed shard for 320 and key for 600.
shakra-map|各地制图点 · 沙克拉|Map stalls · Shakra|循金环和歌声找摊位。罗盘 70，买完到长椅装进黄色槽。地图只画出区域，想看到当前位置还要装备罗盘。后期沿腐汁泽的环追踪她的师父，完成旅途终点得投掷环。|Follow rings and singing to her stall. Buy Compass for 70 and equip it in a yellow slot to see your position on purchased maps. Later, follow the rings through Bilewater to her master for Trail’s End and Throwing Ring.
forge|深坞 · 熔炉之女|Deep Docks · Forge Daughter|制作套件 180。熔岩钟 110、蜇刺碎片 140，每件另需 1 份制造金属。只有一份金属又准备过熔岩时先做钟。带损坏的工具可另花 240 和一份金属修单发丝弹。|Crafting Kit 180. Magma Bell 110 and Sting Shard 140 each need one Craftmetal as well. Prioritise the bell before lava rooms. A Ruined Tool, one metal and 240 buy the single-shot Silkshot repair.
mort|远野 · 莫特|Far Fields · Mort|在朝圣者歇脚处用 220 买工具袋、160 买负重环带。想增加携带量选工具袋。第三幕没赶上这家店，可先去风蚀长阶查格林德尔的补货。|At Pilgrim’s Rest buy Tool Pouch for 220 or Weighted Belt for 160. Choose the pouch for more ammunition. Check Grindle in Blasted Steps for missed stock in Act 3.
skarr|猎者小径 · 斑斓斯卡尔|Hunter’s March · Mottled Skarr|弧爪 140，碎裂面具 260。若商人已经死亡，先查遗骸找面具，再去上方房间找弧爪。第三幕交弧爪升级后记得回来取曲镰。|Curveclaw costs 140 and Fractured Mask 260. If the merchant has died, inspect the body for the mask and the room above for the claw. Collect Curvesickle after handing in Curveclaw in Act 3.
frey|钟心镇 · 芙蕾与信使|Bellhart · Frey and the couriers|先从壳木林跟货物到骸底镇北部救蒂普。芙蕾补货后，灵丝轴碎片 270、多重缚丝器 880。再去罪途救皮尔，回镇找兄弟接配送，跑短途可补买装备的钱。|Follow freight from Shellwood into northern Bone Bottom to rescue Tipp. Frey then offers a Spool Fragment for 270 and Multibinder for 880. Rescue Pill on Sinner’s Road to start earning delivery fees.
architect|圣堡工厂 · 第十二席建筑师|Underworks · Twelfth Architect|制作套件 450。迅捷脊锁 140、锯齿环 230、机轮刃 360，各另交 1 份制造金属。集齐 25 件工具后备 110 买建筑师钥匙。丝弹三连发修复另需 130 和一份金属。|Crafting Kit 450. Scuttlebrace 140, Sawtooth Circlet 230 and Cogwork Wheel 360 each require one Craftmetal. With 25 tools, spend 110 on Architect’s Key. The burst Silkshot repair costs 130 plus one metal.
jubilana|圣歌盟地 · 两次营救|Songclave · Jubilana|第一次从圣咏殿救回商人，可买登极握爪 350、简易钥匙 650、丝轴延展器 720。第二次从忆廊救回后，再备 820 买蛛丝弦 320 和灵丝轴碎片 500。看不到第二次任务先确认已和她交谈。|After the Choral Chambers rescue, check for Ascendant’s Grip 350, Simple Key 650 and Spool Extender 720. After the Memorium rescue, budget 820 for Spider Strings 320 and a Spool Fragment 500. Speak to her in the shop before looking for the second job.
grindle|风蚀长阶 · 格林德尔|Blasted Steps · Grindle|窃贼印记 350。拿到飞针索再来看撬赃钩 740，有雪灵披风后查制作套件 700，配合蛛攀术可买灵丝轴碎片 680。第三幕补卖的旧货和原商店算同一件。|Thief’s Mark 350. Return with Clawline for Snitch Pick 740, Faydown Cloak for Crafting Kit 700 and Cling Grip as well for a Spool Fragment 680. Act 3 replacement stock counts only once.
`);

const secrets = entries(`
first|前期 · 钥匙门前的暗墙|Early detour · Before the lock|从苔穴进沙噬虫道下层。看到简易钥匙门先停下来，沿门前墙面逐段敲击，进暗室拿面具碎片。门仍然上锁是正常的，想救绿王子可以把钥匙留到罪途。|Enter lower Wormways from Mosshome. Test the wall before the Simple Key door and step through for a Mask Shard. The door stays locked. Save the key for Green Prince on Sinner’s Road.
bench|深坞 · 钟道站与熔炉下层|Deep Docks · Two station detours|先从钟道站敲开左墙救跳蚤。再去熔炉之女处走西南出口，下竖井遇到第一个向东的出口就转弯。跳到火房对面拉杆，折返沿平台拿灵丝轴碎片。|Break the Bellway’s left wall for a flea. From Forge Daughter take the southwest exit, descend and turn at the first east opening. Cross the burning room to the lever and double back up the platforms for a Spool Fragment.
inn|灰沼 · 酒馆屋顶上方|Greymoor · Above Halfway Home|学会蛛攀术后从酒馆外墙爬到屋顶，敲开上方暗墙救出跳蚤。再到东北侧竖木板处蹬墙，往东开气球机关，下劈跳到沙克拉长椅上方找灵丝轴碎片。|Climb above the inn with Cling Grip and break the wall for a flea. Continue northeast to the vertical boards. Wall jump, release the balloons to the east and bounce above Shakra’s bench for a Spool Fragment.
mist|迷雾 · 不靠地图找出口|The Mist · Following the flies|带织忆弦针从罪途或腐汁泽进入。每换一间房先停下，在发光虫群旁演奏，看清它们飞向哪一个出口再跟上。抵达废鸣管风琴后向上找幽影，击败她取得十字绣。|Enter from Sinner’s Road or Bilewater with Needolin. Stop in each new room and play beside the luminous flies. Watch which exit they choose before following. Climb the Exhaust Organ and defeat Phantom for Cross Stitch.
shot|腐汁泽 · 隐藏织巢与一次性修复|Bilewater · A permanent repair choice|敲开罪途东墙进入腐汁泽，到东南角演奏开门。拿到损坏的工具先别急着交。带一份制造金属，想要单发去深坞，三连发去圣堡工厂，贯穿光束去雪灵披风取得点下方的工作台。一个存档只能修一种。|Break the eastern wall of Sinner’s Road and play at the southeast Weaver door in Bilewater. Save one Craftmetal and decide before repairing the Ruined Tool. Deep Docks gives a single shot, Underworks a burst and the workbench below Faydown Cloak a piercing beam. Only one version is available per save.
prince|罪途 · 绿王子与失落的翠庭|Sinner’s Road · Green Prince and Lost Verdania|用简易钥匙开囚室，先放出绿王子。第三幕去灰沼东边的翠庭遗迹，在他身边演奏进入忆境。沿途收齐 12 个记忆光球后，上王座厅挑战三叶草舞者，获胜取得古之心。|Unlock Green Prince’s cell with a Simple Key. In Act 3 visit the ruins east of Greymoor. Play beside him to enter Lost Verdania. Gather 12 memory orbs, then climb to the throne room and defeat Clover Dancers for an Old Heart.
atra|阿特拉织巢 · 两处隐藏奖励|Weavenest Atla · Two hidden rewards|演奏开门后向东检查暗墙，收面具碎片。另找隐藏工坊取陷阱设置器。若已找到三份灵魂却无法继续「丝与魂」，先看背包里有没有这件工具。|Play to open the entrance and test the eastern wall for a Mask Shard. Find the hidden workshop separately for Snare Setter. Check for this tool if all three souls are collected but Silk and Soul has stalled.
memory|忆廊 · 取碎片后开回程路|Memorium · Open the return route|从圣脉枢管站下去一层，向西用二段跳接飞针索绕开尖刺，取灵丝轴碎片后向下打断藤蔓。若同时接了失踪的商人，回到下层继续向东南追散落的商品。|Descend one floor from the Ventrica and go west with double jump and Clawline. Clear the spikes, take the Spool Fragment and cut the vines below. For The Lost Merchant return downstairs and follow the goods southeast.
farsight|深渊 · 在存档看完成度|Abyss · Reveal your percentage|探索深渊的阿布索隆织巢时进入东北通道取远见装置。回钟心镇在钟屋内建好，打开背包或看存档栏确认百分比。只拿到装置还不够，建造本身也不加完成度。|Search the upper east passage of Weavenest Absolom in the Abyss for Farsight. Build it inside Bellhome in Bellhart to display completion in the inventory and save slot. Collecting it alone is insufficient. Construction adds no percentage.
town-above|摇篮上方 · 无名小镇|Above the Cradle · Nameless Town|第三幕带灵丝升腾回摇篮，先在高处丝之母手臂旁学苍白之钉。再从顶端右侧平台瞄准天花板窄缝升上去，沿通道找无名小镇。蘑菇先生不在时先核对之前六次会面。|Return with Silk Soar in Act 3. Bind at Grand Mother Silk’s arm for Pale Nails. From the top right platform aim up through the narrow ceiling gap and follow the passage toward Nameless Town. If the Herald is missing, check the first six meetings.
`);

module.exports = function extend(content, tr, escape, renderEntries, jump) {
  const wishes = content['quests/wishes'];
  const get = (rows, id) => {
    const row = rows.find(r => r[0] === id);
    if (!row) throw Error(id);
    return row;
  };
  const groups = (rows, ids) => ids.split(' ').map(id => get(rows,id));
  const questRows = [...errands,...wishes];
  const regular = groups(questRows,'berry-picking repairs pollip flint courier brother pinmasters-oil tyrant pins guts great-taste alchemy bugs bells fly feast shawls merchant lost-shop audience cloaks mother');
  const required = groups(wishes,'flexile-spines bridge crawbugs songclave trail-end balm');
  const check = (key,label,value=1) => '<label><input type="checkbox" data-save="' + escape(key) + '" value="' + value + '"><span>' + escape(label) + '</span></label>';
  const boxes = (key,rows,weight=1) => rows.map(([id,cn,en]) => check(key+'-'+id,tr(cn,en),weight)).join('');
  const grid = html => '<div class="silk-ticks">'+html+'</div>';
  const report = (id, title, body) => '<section class="silk-choice" data-counter="'+id+'"><h2>'+title+'</h2><p><output aria-live="polite"></output></p>'+body+'<p data-storage hidden></p></section>';
  const accounting = report('quest',tr('丝与魂 · 积分自查','Silk and Soul · Quest points'),
    '<p>'+tr('仅勾选已完成的项目。雕像捐赠对应「希望的象征」。六项必要祈愿及其他条件见下方，均不计入这 17 点。','Tick completed jobs only. The statue donation is An Icon of Hope. The six required wishes and other prerequisites below are separate from these 17 points.')+'</p>'+
    '<h3 id="one-point">'+tr('普通祈愿 · 每项 1 点','Regular wishes · 1 each')+'</h3>'+grid(boxes('wish',regular.map(r=>r[0]==='repairs'?['repairs','希望的象征','An Icon of Hope']:r)))+
    '<h3 id="deliveries">'+tr('首次配送 · 每项 0.5 点','First deliveries · 0.5 each')+'</h3>'+grid(boxes('delivery',deliveries,0.5)));
  const quests = [
    ['quest-start','开启第三幕','Unlock Act 3',renderEntries(wishes.slice(0,2),'h3')+accounting+renderEntries(required,'h3')],
    ['jobs','各地祈愿','Regional jobs',renderEntries([...groups(wishes,'berry-picking pinmasters-oil great-taste'),...errands],'h3')],
    ['shipping','配送路线','Deliveries','<p>'+tr('完成失踪的兄弟后回钟心镇接货。先开捷径再出发，途中避免受伤，不坐钟兽。下列报酬按第二幕列出。','Rescue Pill and collect cargo in Bellhart. Open shortcuts first, avoid damage and travel without Bellways. Fees shown are for Act 2.')+'</p>'+renderEntries(deliveries,'h3')],
    ['souls','丝与魂交付','Soul Snare',renderEntries(groups(content['walkthrough/act-3'],'three-souls soul-snare'),'h3')],
    ['caravan','车队与 30 只跳蚤','Caravan and 30 fleas',renderEntries(wishes.slice(10,15),'h3')],
    ['later','特殊与第三幕祈愿','Special and Act 3 wishes',renderEntries([...late,get(wishes,'ecstasy'),
      ['passing','时代终结','Passing of the Age','从蚤托邦向东进腐殖渠，右上角光柱下用灵丝升腾冲进凹室，读碑。依次走苔藓洞穴、骸底镇、远野、灰沼、罪石牢狱、雪灵山和无名小镇下方。站在蓝蘑菇上演奏，每次等蘑菇先生离开再走，山顶直接交谈。完成后通关可看附加过场。','East of Fleatopia, use Silk Soar under the upper-right light in Putrified Ducts. Read the tablet. Visit Moss Grotto, Bone Bottom, Far Fields, Greymoor, the Slab, Mount Fay and below Nameless Town in order. Play atop blue mushrooms and wait for the Herald to leave. Speak directly at the summit. Finish the game for the extra scene.']],'h3')]
  ];
  const items = content['items/collectibles'];
  const lines = row => row[3].split('\n').map((cn,i) => [row[0]+'-'+i,cn,row[4].split('\n')[i]]);
  const masks = [
    ['peb','骸底镇 · 佩布 300，漏买可在第三幕找格林德尔补买 320','Bone Bottom · Pebb 300 or Grindle 320 in Act 3'],
    ['door','沙噬虫道 · 钥匙门前暗墙','Wormways · Wall before the locked door'],
    ['roof','远野 · 披风飞上织姬屋顶','Far Fields · Glide above the Seamstress'],
    ['wall','壳木林 · 中央暗墙后的跳跃挑战','Shellwood · Platforming behind the central wall'],
    ...lines(items[1]).slice(0,2),...lines(items[2]),...lines(items[3])
  ];
  const spools = [
    ['moss','骸底镇上方 · 苔藓区暗墙','Above Bone Bottom · Mossy breakable wall'],
    ['forge','深坞 · 熔炉之女西南竖井向东，拉杆后折返','Deep Docks · Shaft southwest of Forge Daughter, east to lever then back'],
    ['inn','灰沼 · 气球上方，沙克拉长椅附近','Greymoor · Above balloons by Shakra’s bench'],
    ['frey','钟心镇 · 救蒂普后芙蕾处 270','Bellhart · Frey 270 after rescuing Tipp'],
    ...items.slice(6,9).flatMap(lines)
  ];
  const expansion = 'trextant saltpillo linecaster salt-satchel deep-pearl';
  const tools = content['equipment/tools'];
  const base = tools.filter(([id])=>![...expansion.split(' '),'needle-phial','snare-setter','shell-satchel'].includes(id))
    .map(r=>r[0]==='dead-bugs-purse'?[r[0],'亡虫囊／钢魂壳囊','Dead Bug’s Purse / Steel Soul Shell Satchel']:r);
  const abilities = [...groups(content['equipment/abilities'],'swift-step cling-grip needolin clawline silk-soar'),
    ['strike','蓄力斩 · 风蚀长阶飞艇训练','Needle Strike · Train in the Blasted Steps airship'],
    ['song','伊娃之歌 · 纹章累计开放 32 槽后回访伊娃','Sylphsong · Return to Eva with 32 open Crest slots']];
  const named = (cn,en) => cn.split('|').map((s,i)=>[String(i),s,en.split('|')[i]]);
  // https://hollowknight.wiki/w/Completion_(Silksong)
  const sets = [
    ['tools','工具','Tools',base,51],
    ['skills','丝技能','Silk Skills',skills.slice(1),6],
    ['crest','新增纹章','Additional Crests',content['equipment/crests'].filter(r=>r[0]!=='hunter'),6],
    ['ability','能力','Abilities',abilities,7],
    ['heart','丝心','Silk Hearts',named('钟兽|失缚怨魂|摇篮的蕾丝','Bell Beast|The Unravelled|Lace at the Cradle'),3],
    ['kit','制作套件','Crafting Kits',named('熔炉之女 180|清除鸦虫|第十二席建筑师 450|格林德尔 700','Forge Daughter 180|Crawbug Clearing|Twelfth Architect 450|Grindle 700'),4],
    ['pouch','工具袋','Tool Pouches',named('莫特 220|洛迪命中 15 次|努的日志 100 种|车队迁往蚤托邦','Mort 220|Loddie 15 hits|Nuu 100 species|Caravan in Fleatopia'),4],
    ['needle','织针强化','Needle upgrades',named('首次免费|苍白油 × 1|苍白油 × 1 ＋ 450|苍白油 × 1 ＋ 680','First free upgrade|Pale Oil × 1|Pale Oil × 1 + 450|Pale Oil × 1 + 680'),4],
    ['flower','赤红忆境','Red Memory',named('永绽花','Everbloom'),1],
    ['masks','面具碎片','Mask Shards',masks,5,4],
    ['spools','灵丝轴碎片','Spool Fragments',spools,9,2],
    ['sea','悲恸之海','Sea of Sorrow',[...groups(tools,expansion),['sail','航海者纹章','Seafarer Crest'],['evolve','航海者纹章进化','Evolved Seafarer Crest']],7],
    ['fleas','跳蚤 · 不直接计分','Fleas · No direct percentage',wishes.slice(11,15).flatMap(lines),0]
  ];
  const list = sets.map(([id,cn,en,rows,max,unit=1])=>{
    if(rows.length !== (max ? max*unit : 30) || rows.some(r=>!r[2])) throw Error('Invalid checklist '+id+' '+rows.length);
    return '<section data-unit="'+unit+'" id="'+id+'"><h3>'+tr(cn,en)+' <output></output></h3>'+grid(boxes(id,rows))+'</section>';
  }).join('');
  return {
    'equipment/skills':jump(skills.slice(1))+renderEntries(skills),
    'quests/wishes':jump(quests)+quests.map(([id,cn,en,body])=>'<section id="'+id+'"><h2>'+tr(cn,en)+'</h2>'+body+'</section>').join(''),
    'quests/shops':jump(shops.slice(1))+renderEntries(shops),
    'items/secrets':jump(secrets)+renderEntries(secrets),
    'items/completion':report('completion',tr('本篇 100% 与扩展 7%','Base 100% and expansion 7%'),
      '<p>'+tr('按当前存档手动勾选，记录保存在本浏览器，中英文共用。每 4 片面具或 2 片灵丝轴计 1%。变体只算一件，交出弧爪后要取回曲镰才恢复这 1%。储液针管和陷阱设置器不计。','Tick what your save currently holds. Both languages share this browser’s record. Four mask shards or two spool fragments give 1%. Variants count once. Untick Curveclaw while it is being upgraded. Needle Phial and Snare Setter do not count.')+'</p>'+
      '<p>'+tr('先对照工具和长椅上的纹章，再查碎片。缺最后几点时检查伊娃、针姬和赤红忆境。游戏内显示需要在深渊取得远见装置，再回钟屋建造。','Compare tools and Crests at a bench first, then fragments. Check Eva, Pinstress and Red Memory for missing points. To see the in-game percentage, find Farsight in the Abyss and build it at Bellhome.')+'</p>'+jump(sets)+list)
  };
};

