// https://darksouls.wikidot.com/shields-tabview
// Family, physical, magic, fire, lightning, stability, weight, STR, DEX, FTH.
const stats={"Buckler":[0,76,32,65,53,40,1.5,7,13,0],
"Caduceus Round Shield":[0,85,65,30,65,40,1,6,0,0],
"Cracked Round Shield":[0,65,55,10,45,30,1,6,0,0],
"Effigy Shield":[0,90,40,70,90,45,3,10,0,16],
"Leather Shield":[0,85,35,60,60,45,1,6,0,0],
"Plank Shield":[0,75,40,20,55,45,1.5,7,0,0],
"Red and White Round Shield":[0,85,65,30,64,40,1,6,0,0],
"Small Leather Shield":[0,80,35,60,60,40,0.5,5,0,0],
"Target Shield":[0,78,30,65,50,45,2,8,11,0],
"Warrior's Round Shield":[0,85,65,30,65,40,1,6,0,0],
"Balder Shield":[1,100,20,60,50,63,4,12,0,0],
"Black Knight Shield":[1,100,25,95,65,62,6,16,0,0],
"Bloodshield":[1,100,30,70,50,53,3,10,0,0],
"Caduceus Kite Shield":[1,100,30,70,50,58,3,10,0,0],
"Crest Shield":[1,100,80,55,45,55,3,10,0,0],
"Dragon Crest Shield":[1,100,20,85,45,55,3,10,0,0],
"East-West Shield":[1,88,40,30,65,44,1,6,0,0],
"Gargoyle's Shield":[1,85,40,75,70,56,4,12,0,0],
"Grass Crest Shield":[1,95,42,70,50,51,3,10,0,0],
"Heater Shield":[1,100,30,70,50,55,2,8,0,0],
"Hollow Soldier Shield":[1,100,30,65,50,56,3.5,11,0,0],
"Iron Round Shield":[1,100,30,72,46,55,5,14,0,0],
"Knight Shield":[1,100,30,60,40,56,5.5,10,0,0],
"Large Leather Shield":[1,91,35,60,60,52,1.5,7,0,0],
"Sanctus":[1,95,40,70,50,51,3,10,0,18],
"Silver Knight Shield":[1,100,40,75,65,64,5,14,0,0],
"Spider Shield":[1,100,30,72,48,56,3,10,0,0],
"Sunlight Shield":[1,100,30,75,50,57,4,12,0,0],
"Tower Kite Shield":[1,100,30,70,50,58,3,10,0,0],
"Wooden Shield":[1,93,40,30,65,52,1.5,7,0,0],
"Black Iron Greatshield":[2,100,40,90,50,71,16,34,0,0],
"Bonewheel Shield":[2,90,30,30,51,66,12,30,0,0],
"Cleansing Greatshield":[2,80,80,80,70,77,14.5,31,0,0],
"Eagle Shield":[2,95,55,45,75,70,6,16,0,0],
"Giant Shield":[2,100,60,75,75,68,18,36,0,0],
"Greatshield of Artorias":[2,100,50,80,40,88,16,34,0,0],
"Havel's Greatshield":[2,100,90,80,80,84,26,50,0,0],
"Stone Greatshield":[2,100,80,75,65,80,20,38,0,0],
"Tower Shield":[2,100,40,75,50,72,13,30,0,0],
"Crystal Ring Shield":[3,70,90,70,40,40,3,10,0,0],
"Crystal Shield":[3,100,60,80,80,60,5,14,0,0],
"Spiked Shield":[3,90,28,69,40,48,3,10,12,0],
"Pierce Shield":[3,95,30,70,34,49,3.5,11,14,0]}
const additions=`firelink|双蛇圆盾|Caduceus Round Shield|很轻，能挡部分魔力和雷电，火防偏低。/Light magic and lightning protection, but weak against fire.|从传火祭祀场穿过通往墓地的遗迹，搜墓碑间的遗体，拾取后沿原路撤出。/Pass through the ruins into Firelink graveyard. Loot the bodies among the gravestones and retreat.
asylum|破裂圆盾|Cracked Round Shield|挡重击很容易耗光精力，适合练习弹反。/Practice parries rather than absorbing heavy hits with this fragile guard.|咒术师出身在不死院取初始装备时获得。其他出身可击败持盾活尸碰运气。/Pyromancers collect it with their starting gear in the Asylum. Other classes can farm shield-bearing hollows.
tomb|纹章人偶盾|Effigy Shield|另需信仰 16。雷电减伤很高，弹反后恢复较慢。/Requires 16 Faith. Excellent lightning reduction with slower parry recovery.|巨人墓地带上光源，沿悬崖逐段查看下方岩台，搜靠近骷髅敌人的遗体。/Bring a light to the Tomb of the Giants. Inspect the lower shelves along the cliff for a corpse near the skeletons.
firelink|红白圆盾|Red and White Round Shield|适合低负重配装，面对火焰攻击优先翻滚。/Fits a light load. Roll through fire attacks where possible.|从祭祀场进入墓地，击败拿红白圆盾的小骷髅，回篝火休息重复刷取。/Farm small skeletons carrying red and white shields in Firelink graveyard. Rest to respawn them.
parish|双蛇鸢形盾|Caduceus Kite Shield|物理攻击可完全挡下，和塔纹鸢形盾的基础防护相同。/Blocks physical damage fully and matches the Tower Kite Shield’s base defenses.|从教区教堂外过石桥，到篝火下一层找铁匠安德烈购买。/Cross the stone walkway outside the Parish church and buy from Andre one floor below the bonfire.
burg|双向盾|East-West Shield|只重 1，物理格挡仍会掉血。/Weighs just one unit but lets some physical damage through.|在不死镇篝火附近找到两名持矛活尸，打碎身后的木箱，下楼向男商人购买。/Break the crates behind the two spearmen near the Burg bonfire and trade with the merchant downstairs.
parish_int|石像鬼盾|Gargoyle's Shield|兼顾火焰和雷电格挡，面对纯物理攻击仍会漏伤。/Balanced fire and lightning protection with some physical chip damage.|教区屋顶钟楼石像鬼有概率掉落。错过后还可检查亚诺尔隆德旋转塔附近的石像鬼。/Check drops from the Bell Gargoyles on the church roof. The gargoyles near Anor Londo’s rotating stairs offer another chance.
burg|活尸士兵盾|Hollow Soldier Shield|前期可完全挡下纯物理攻击，连续受击时注意精力。/Full physical protection early on. Watch stamina against combos.|从不死镇篝火出发，反复击败附近持金属盾的活尸士兵。/Rest at the Burg bonfire and farm nearby Hollow Soldiers carrying metal shields.
garden|铁制圆盾|Iron Round Shield|可弹反，也能让许多近战攻击弹开，适合贴身反击。/Can parry and deflect many melee swings for close counterattacks.|加入森林狩猎者后击败芝取得。先在病村买完所需商品，攻击芝会破坏誓约关系。/Join the Forest Hunters and defeat Shiva for his shield. Finish shopping in Blighttown before making the hunters hostile.
parish|骑士盾|Knight Shield|满足力量要求较容易，但比同等物防的熨斗盾重。/Low Strength requirement but heavier than a Heater Shield for full physical defense.|从教区活尸聚集的院落出去向右转，击败单独守路的巴勒德尔骑士，在尽头搜尸。/Turn right on leaving the hollow-filled Parish yard. Pass the lone Balder Knight and loot the body at the end.
parish|大皮盾|Large Leather Shield|轻装过渡用，火雷防护均衡，格挡仍会掉血。/A light option with even fire and lightning protection. Expect chip damage.|到不死教区篝火下层向安德烈购买，绘画世界的方阵敌人也可能掉落。/Buy from Andre below the Parish bonfire. Phalanx enemies in the Painted World can also drop it.
tomb|圣者盾|Sanctus|另需信仰 18。装备时缓慢恢复生命，可用于抵消少量持续伤害。/Requires 18 Faith. Its slow regeneration offsets minor damage over time.|安放王器后、击败尼特前，保持肉身沿巨人墓地通往首领的崖道前进。击败入侵的圣骑士里罗伊，避免将他击下悬崖。/After placing the Lordvessel, approach Nito along the cliff in human form while he lives. Kill invading Paladin Leeroy away from the edge.
burg|太阳盾|Sunlight Shield|物理全防，适合想保留弹反能力的中盾配装。/A full physical guard that retains the option to parry.|由索拉尔掉落。飞龙桥前可遇到他，击杀将中断支线和后续召唤，计划救他时请留到另一周目。/Dropped by Solaire, first met before the drake bridge. Killing him ends his quest and summons. Use a separate cycle if saving him.
parish|塔纹鸢形盾|Tower Kite Shield|与双蛇鸢形盾同重，两者可按外观选择。/Matches the Caduceus Kite Shield in weight and defense. Choose by appearance.|骑士出身自带。其他出身可在教区教堂附近向安德烈购买。/Knights start with it. Other classes can buy from Andre near the Parish church.
catacombs|车轮骷髅盾|Bonewheel Shield|盾击可连续命中，攻击后精力消耗大。/Spinning attacks can hit repeatedly but consume considerable stamina.|地下墓地铁匠巴摩斯附近的坑底有成群车轮骷髅，靠墙逐个诱出击杀，检查掉落。/Farm Bonewheel Skeletons in the pit near Vamos. Use a wall to stop each charge and isolate one at a time.
chasm_of_the_abyss|净化大盾|Cleansing Greatshield|DLC。抵挡力高，但纯物理格挡也会损失生命。/DLC. High stability with physical chip damage.|在深渊洞穴跟随白猫幻影，打开隐藏通道，消灭包围幼狼希夫的人性幽灵，拾取希夫离开后留下的盾。/Follow Alvina’s apparition through the hidden passage in the Chasm. Clear the humanity phantoms around young Sif and collect the shield left behind.
anor_c|巨人盾|Giant Shield|火雷减伤相同，重装时先确认翻滚档位。/Equal fire and lightning reduction. Check your roll with heavy armor.|从王城双首领大厅侧门下楼，向巨人铁匠购买。也可刷王城巨人守卫。/Descend beside the main boss hall and buy from the Giant Blacksmith. Anor Londo Sentinels can also drop it.
garden|石制大盾|Stone Greatshield|魔力防护和抵挡力都高，重量与力量门槛也高。/Strong magic protection and stability at a high weight and Strength cost.|沿黑森林庭院通往月光蝶的森林路线走，靠近躺地石骑士将其唤醒，逐个击败刷取。/Follow the forest path to the Moonlight Butterfly. Wake the sleeping Giant Stone Knights individually and farm their drops.
sens_r|塔盾|Tower Shield|比石制大盾轻，适合刚满足大盾力量要求的角色。/Lighter than the Stone Greatshield for a build with less Strength.|古城屋顶助跑跳过断桥，向塔内的失意商人购买。也可检查重装骑士掉落。/Jump the broken rooftop bridge in Sen’s Fortress and buy from the Crestfallen Merchant. Heavy Knights may also drop it.
depths|结晶盾|Crystal Shield|可完全挡下物理攻击，但无法强化或修理。留给关键战斗。/Blocks physical attacks fully but cannot be repaired or reinforced. Save it for key fights.|底层病村大门附近找杰纳的多姆纳尔购买。敲响两口钟后到祭祀场水道桥下找他。/Buy from Domhnall near the Blighttown gates in the Depths. After both bells, look under the Firelink aqueduct.
depths|刺盾|Spiked Shield|另需敏捷 12。盾击能累积出血，无法弹反。/Requires 12 Dexterity. Bash to build bleed instead of parrying.|贪食魔龙存活时以肉身进入底层咒蛙通道，击败入侵的针刺骑士寇克。还可在恶魔遗迹和废都遇见他。/Enter the basilisk passages in human form before killing Gaping Dragon. Defeat invading Kirk. Later chances occur in Demon Ruins and Lost Izalith.
blight_s|突刺盾|Pierce Shield|另需敏捷 14。用盾尖突刺，出招前确认精力足够。/Requires 14 Dexterity. Leave stamina for defense after a thrusting bash.|推进齐格迈尔支线至病村沼泽，在通往大树洞的树根附近找到他，交出三份紫苔藓球。/Progress Siegmeyer’s quest to the swamp near the Great Hollow roots and give him three Purple Moss Clumps.`.split('\n').map(line=>{
 const [area,zh,en,use,route]=line.split('|')
 return [area,zh,en,base(en),use,route].join('|')
})
function base(en){
 const [,physical,,,,,weight,str]=stats[en]
 return physical+'% · '+str+' · '+weight
}
function comparison(items,t){
 const families=t(['小盾','中盾','大盾','特殊盾'],['Small shields','Medium shields','Greatshields','Unique shields'])
 const columns=t(['盾牌','物理','魔力','火焰','雷电','抵挡力','重量','力量','敏捷','信仰'],['Shield','Physical','Magic','Fire','Lightning','Stability','Weight','STR','DEX','FTH'])
 const nav=families.map((name,i)=>'<a href="#family-'+i+'">'+name+' · '+items.filter(x=>x.family===i).length+'</a>').join('')
 const sections=families.map((name,i)=>{
  const rows=items.filter(x=>x.family===i).map(({name,href,values})=>'<tr><th scope="row"><a href="'+href+'">'+name+'</a></th>'+values.map((v,j)=>'<td>'+(v===0?'—':v+(j<4?'%':''))+'</td>').join('')+'</tr>')
  return '<h2 id="family-'+i+'">'+name+'</h2><div class="shield-scroll" tabindex="0"><table><thead><tr>'+columns.map(c=>'<th scope="col">'+c+'</th>').join('')+'</tr></thead><tbody>'+rows.join('')+'</tbody></table></div>'
 })
 return '<p>'+t('表中为未强化数值。抵挡力越高，挡下相同攻击消耗的精力越少。点盾名查看获取路线。','Values are unupgraded. Higher stability reduces stamina spent blocking the same hit. Select a shield for its route.')+'</p><div class="sgrid">'+nav+'<a href="#shield-list">'+t('查看获取路线','Acquisition routes')+'</a></div>'+sections.join('')+
 '<h2>'+t('其他副手工具','Other off-hand tools')+'</h2><p>'+t('暗黑之手可在左手格挡，加入吸魂鬼誓约时由卡斯赠送。头盖骨提灯用于照明，在巨人墓地帕奇推人落下的坑里拾取。两件均不计入盾牌表。','The Dark Hand can guard in the left hand. Kaathe grants it when you join the Darkwraiths. For light, loot the Skull Lantern in Patches’ pit in the Tomb of the Giants. Neither counts toward the shield table.')+'</p><h2 id="shield-list">'+t('盾牌获取路线','Shield routes')+'</h2>'
}
module.exports={stats,base,additions,comparison}
