const relics=['relics','七件圣物','All Seven Relics',[
 ['恒沙血','Blood Perpetuated in Sand',
 '看得见红色微粒却踩不到平台时装备。先在慈悲梦境的商店花 400 赎罪之泪买长兄房间的钥匙，再回无言悲痛兄弟会打开锁门，进屋拾取。回圣途试跳，之后可借红色平台去兄弟会上层礼拜堂。','Equip this to turn floating red specks into platforms. Buy the Key to the Chamber of the Eldest Brother for 400 Tears of Atonement in Mercy Dreams. Unlock the chamber back in the Brotherhood and collect the relic. Try it on the Holy Line, then use it to reach the upper chapel.','brotherhood-check-2','trials#step-1','ending-c#step-2'],
 ['幻罪布巾','Shroud of Dreamt Sins',
 '让部分尸体说出遗言。给阿尔贝罗救济所的蒂尔索送第一份药材，拿亚麻布到村里的喷泉接受赐福。装备后靠近能交谈的遗体并互动，听取当地的谜题提示。','Hear the last thoughts of certain corpses. Give Tirso in Albero his first medicinal ingredient, then take the Linen Cloth to the village fountain for a blessing. Equip the shroud and interact with responsive bodies for local clues.','albero-check-4','blessings#step-1'],
 ['多佛斯的镀银肺','Silvered Lung of Dolphos',
 '穿过绿色毒雾时不会持续掉血。从洪多下到怨念之崖，在有毒雾和月光之子的竖井里沿平台上爬，打开高处的宝箱。拿到后回亵渎之池，先探索之前被毒雾封住的通道。','Prevents damage from poisonous mist. Descend from Jondo into Grievance Ascends. Climb the platforms in the misty shaft with a Child of Moonlight and open the chest above. Return to the Desecrated Cistern to explore passages previously blocked by fumes.','grievance-cherub-1','trials#step-4'],
 ['三结秘舌','Three Gnarled Tongues',
 '使墙上和悬崖边的树根生长，伸出可攀附的墙面或落脚点。在怨念之崖献上黑纱、缎带和金币，把得到的卵带到暮色群山孵化，最后去阿尔贝罗喷泉换取。看见树根旁还有红色微粒时，同时装备恒沙血。','Makes roots grow into footholds and climbable walls. Offer the veil, ribbon and coins in Grievance Ascends, hatch the egg in the Mountains of the Endless Dusk and have it blessed at the Albero fountain. Wear Blood Perpetuated in Sand too if red motes line the route.','grievance-check-4','altasgracias'],
 ['金丝布','Linen of Golden Thread',
 '允许从部分无底深坑落入下方相连的房间。救出至少 20 名月光之子后，去沉睡的画布找公牛画前的约西内罗领取。跳下前先确认下方有可探索的房间，尖刺仍会致命。','Drop through certain bottomless pits into rooms below. Free at least 20 Children of Moonlight, then talk to Jocinero at the bull painting in The Sleeping Canvases. Check for an area below before dropping. Spikes are still lethal.','canvas-cherub-1','masks#step-2'],
 ['破土圣指','Nail Uprooted from Dirt',
 '恢复在泥水里的移动速度和跳跃高度。沿朝圣路线帮助瑞登托，收齐三枚石灰岩脚趾念珠。在万母之母的朝圣者雕像前同时装备三枚，进入暗室领取。回亵渎之池测试水中起跳。','Restores movement speed and jump height in mud and water. Help Redento along his pilgrimage to collect the three limestone toe beads. Equip all three at the pilgrim statue in Mother of Mothers and enter the hidden room. Try a standing jump in the flooded cistern.','mother-check-1','redento'],
 ['慈主的不朽手','Incorrupt Hand of the Fraternal Master',
 '靠近可破坏的隐藏墙时会响铃。装备破土圣指，在亵渎之池血泉附近从水中跃上高台取得断手，回阿尔贝罗喷泉接受赐福。听到铃声后逐段敲击附近的墙面。','Rings near breakable secret walls. With the Nail equipped, jump from the water near the blood fountain in the Desecrated Cistern to reach the Severed Hand. Have it blessed at the Albero fountain. When the bell rings, strike nearby walls section by section.','cistern','blessings#step-3','redento#step-5']
]];

const blessings=['blessings','蒂尔索与喷泉赐福','Tirso and the Fountain',[
 ['把第一份药材交给蒂尔索','Deliver the first ingredient',
 '在阿尔贝罗救济所找蒂尔索。比如在橄榄树枯萎之地拾到香蒜后，就能带回村交给他。首次交药会得到亚麻布。想救助病人，找到药材就及时送回，别等打完所有首领再交。','Find Tirso in the hospice in Albero. For example, bring him the Bouquet of Rosemary from your travels or Incense Garlic from Where Olive Trees Wither. The first handover earns the Linen Cloth. Bring later ingredients back promptly to help the sick before advancing through more bosses.','albero-check-4'],
 ['带着任务物品调查喷泉','Interact with the fountain',
 '拿到亚麻布后去阿尔贝罗的喷泉，互动进入盐岸。与盐岸神佑领主对话，交出亚麻布换取幻罪布巾。打开圣物栏装备它，再去调查沿路躺着的遗体。','Interact with the Albero fountain while carrying the cloth to enter the Salty Shores. Speak to the Blessed Lord and exchange it for the Shroud of Dreamt Sins. Equip it in a relic slot before examining bodies along the road.','albero','relics#step-2'],
 ['另外两次赐福','Two more blessings',
 '喷泉还接受孵化后的卵和断手。前者换三结秘舌，后者换慈主的不朽手。断手在亵渎之池血泉附近，水里跳不高就先完成瑞登托支线。刚从三姐妹处拿到的卵要先去暮色群山孵化。','The Hatched Egg of Deformity yields Three Gnarled Tongues. The Severed Hand yields the Incorrupt Hand of the Fraternal Master. If the water near the cistern blood fountain stops you reaching the hand, finish Redento’s quest. Hatch the egg in the mountains before offering it.','cistern','altasgracias#step-5','redento','relics#step-7']
]];

const altasgracias=['altasgracias','三件祭品与孵化','Altasgracias and the Egg',[
 ['黑色丧纱','Black Grieving Veil',
 '从阿尔贝罗下到亵渎之池，往地图左上方搜索，取走黑纱。三件祭品可按任意顺序收集，拿齐后再去怨念之崖可以少跑一趟。','Descend from Albero into the Desecrated Cistern. Search the upper left for the veil. The offerings can be collected in any order. Bring all three to Grievance Ascends in one visit.','cistern'],
 ['破损的婚礼缎带','Torn Bridal Ribbon',
 '在群峰墓地找商人，花 800 赎罪之泪买下缎带。若只找到卖长兄房间钥匙的商店，说明还在慈悲梦境，需要从荒野往雪山走。','Buy the ribbon for 800 Tears of Atonement in the Graveyard of the Peaks. If the shop sells the key to the Eldest Brother’s chamber, you are still in Mercy Dreams. Return to the wasteland and climb toward the snow.','graveyard'],
 ['熔化的金币','Melted Golden Coins',
 '去怨念之崖右上方，穿过长房间，在尽头捡起金币。这是任务物品，身上的赎罪之泪无法替代。','Cross the long room in the upper right of Grievance Ascends and collect the coins at the far end. These are a quest item. Tears of Atonement cannot replace them.','grievance'],
 ['献祭换卵','Trade the offerings for the egg',
 '到怨念之崖底部找到巨大的毛发团，把三件祭品分别放到盘中。等毛发散开，与阿尔塔斯格拉西亚斯交谈，检查任务栏中是否出现畸形之卵。','Find the mass of hair at the bottom of Grievance Ascends. Place an offering on each plate. Once the hair parts, speak to Altasgracias and check your inventory for the Egg of Deformity.','grievance-check-4'],
 ['在雷击树上孵化','Hatch the egg in the tree',
 '回暮色群山曾遭遇佩佩图阿的大树，把卵放入树中。离开房间再回来，取走孵化后的卵。回阿尔贝罗调查喷泉，把它交给盐岸神佑领主，取得三结秘舌。','Return to the tree where Perpetva appeared in the Mountains of the Endless Dusk. Place the egg inside. Leave the room, return and retrieve the hatched egg. Take it to the Blessed Lord through Albero’s fountain to receive Three Gnarled Tongues.','mountains-check-1','blessings#step-2','relics#step-4']
]];

const redento=['redento','瑞登托的朝圣之路','Redento’s Pilgrimage',[
 ['暮色群山 · 启动平台','Mountains · start the platforms',
 '在洪多上方的缺口与瑞登托交谈。下到洪多，绕到缺口另一侧，启动让平台往返的机关。回去与他交谈，拿到石灰岩第四趾。想拿「灵魂交际」，到静步庭院时要暂缓对话。','Speak to Redento at the gap above Jondo. Descend into Jondo and loop around to the opposite side. Activate the moving platforms, then speak to him again for the Fourth Toe Made of Limestone. For Crossing Souls, delay speaking to him once he reaches the Patio.','mountains-check-2'],
 ['兄弟会 · 绕开石墙','Brotherhood · clear the wall',
 '从暮色群山一侧回到兄弟会下层，找到被墙拦住的瑞登托。从旁边的门绕过尖刺房，到墙的另一面将它打破，再回来对话。','Enter the lower Brotherhood from the mountains. Redento is blocked by a wall. Take the nearby doorway through the spike room, break the wall from the far side and speak to him.','brotherhood'],
 ['荒野 · 铺出通路','Wasteland · bridge the gaps',
 '在通往大桥的路上找瑞登托。砍倒坑边的枯木，让树干横跨缺口。把这段路上的缺口都铺好，再找他领取石灰岩小趾。','Look for Redento on the approach to the bridge. Strike the dead trees beside the pits so their trunks span the gaps. Clear the whole route and speak to him for the Little Toe Made of Limestone.','wasteland-check-1'],
 ['静步庭院 · 清除守卫','Patio · defeat the guard',
 '过桥后沿静步庭院走向万母之母，在入口附近击败拦路的巨敌。想拿「灵魂交际」，等克莱奥法斯坠落再与瑞登托交谈。其他路线可直接领取石灰岩大趾。','After the bridge, follow the Patio of the Silent Steps toward Mother of Mothers. Defeat the large enemy guarding the entrance. For Crossing Souls, wait until Cleofás falls before speaking to Redento. Otherwise collect the Big Toe immediately.','patio-check-2','crossing-souls'],
 ['万母之母 · 移动雕像','Mother of Mothers · move the statue',
 '到朝圣者雕像前，把第四趾、小趾和大趾同时装进念珠栏。若槽位不足，先找兄弟会的修女用念珠绳结扩充。雕像移开后进入暗室拿破土圣指，出门再进一次完成支线。','At the pilgrim statue, equip the Fourth, Little and Big Toe beads together. If you lack slots, bring a Knot of Rosary Rope to the sister in the Brotherhood. Enter the revealed room for the Nail Uprooted from Dirt. Leave and re-enter to finish the quest.','mother-check-1','relics#step-6','blessings#step-3']
]];
module.exports={relics,quests:[blessings,altasgracias,redento]};
