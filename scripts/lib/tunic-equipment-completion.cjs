module.exports=function(pages,related){
 const index=new Map(pages.map(page=>[page[0],page[3]]));
 const equipment=index.get('equipment');
 const add=(page,title,zh,en,ids=[])=>{
   const row=index.get(page).find(entry=>entry[1]===title);
   if(!row)throw Error('Missing equipment entry: '+title);
   row[2]+=' '+zh;row[3]+=' '+en;row[4]=ids;
 };
 add('equipment','Stick','可用起点洞穴取得的木棍替代空手攻击。若之前未取，东部森林另有补领位置。','A starting cave chest provides the stick; an East Forest fallback is available if missed.',['XHkgvlvjvA','tg3BW5Eqby']);
 add('equipment','Sword','另一个补领位置在西部花园隐藏门后，仅在未取得剑时适用。','A fallback sword location exists behind a hidden door in West Garden if the sword was skipped.',['uGcSrgIJ0p','WbotNmaFyR']);
 add('equipment','Shield','格挡消耗体力；轻按防御键可尝试弹反。','Blocking spends stamina; tap the shield button to attempt a parry.',['vEyPcmaXuA']);
 add('equipment','Lantern','取得后即可照亮黑暗墓穴中的地形和陷阱。','Illuminates terrain and traps in the Dark Tomb once obtained.',['tlSYxCQXyx']);
 add('equipment','Magic Dagger','每次消耗12点魔力，可与魔杖组合发出远程冻结弹。下面平台的桥下洞内取匕首。','Costs 12 magic points per cast. Combine with the wand for a ranged freeze; find it in a cave below a bridge.',['KSiFJoe1cI']);
 add('equipment','Magic Wand','每发消耗2点魔力，适合清理远程妖精或触发远处可攻击开关。','Costs 2 magic points per shot, useful against distant Fairies and for hitting remote switches.',['ZVTYyyUUPJ']);
 add('equipment','Magic Orb','对敌人使用消耗4点魔力；抓取固定钩点可跨越断口。抓住被冻结或大型敌人时会把角色拉向目标。','Costs 4 magic points when used on enemies. Grapple fixed anchors to cross gaps; frozen or larger enemies pull the player toward them.',['2sLabUOsQ8']);
 add('equipment','Gun','每发消耗16点魔力。霰弹适合近距离，建议留足魔力和体力进行撤离。','Costs 16 magic points per blast. Effective at close range; preserve enough resources to disengage.',['KhN2B7RJoV']);
 add('equipment','Hero’s Laurels','完成全部六组敌人挑战后，打开场地中央出现的宝箱。瞬移替代原本的翻滚，可跨短距离断口。','Open the center chest after completing all six enemy groups. Teleport dashes replace regular rolls and cross short gaps.',['uy7fG7ctGP']);
 equipment.push(['沙漏','Hourglass','用途：减缓时间流逝，包括角色和敌人的移动；持续消耗魔力，再次使用关闭效果。获取：主世界南侧桥下的隐藏通路尽头，打开宝箱取得。','Slows time for both player and enemies, draining magic while active. Activate it again to stop. Found in a chest at the end of a concealed passage beneath the southern Overworld bridge.',['zbJHMLZbtJ']]);
 const cardIds={
 'Orange Peril Ring':'qFEdDo2fOQ','Cyan Peril Ring':'Dvi0VW407H','Inverted Ash':'Sse5w5QP6j','Anklet':'I4UHKHaFL2','Perfume':'6SdrJu2Cfw','The Bone':'MIlgxog0Hb','Tincture':'6wLP17JOpA','Bracer':'7gOWuiL5m0','Lucky Cup':'oaltcP5Xva','Muffling Bell':'MyWW9zBc2g','Louder Echo':'RoBcmwoisz','Scavenger’s Mask':'rI3u4tE33q','Dagger Strap':'WJjegX85ZO','Magic Echo':'sjH35wnMk4','Fire Sword':'Pd2qFUdUd7','Aura’s Gem':'ONxbAKX7zU'};
 for(const entry of index.get('ability-cards')){
   const id=cardIds[entry[1]];
   if(!id)throw Error('Missing card location: '+entry[1]);
   entry[4]=[id];
 }
 const upgrades=index.get('upgrades');
 const limits={
   Tooth:['4枚，属性上限5。','4 offerings; cap at level 5.'],
   'Effigy Statue':['4个，属性上限5。','4 offerings; cap at level 5.'],
   Ash:['3份，属性上限4。','3 offerings; cap at level 4.'],
   Flower:['6朵，属性上限7。','6 offerings; cap at level 7.'],
   Feather:['2枚，属性上限3；首次费用的说明书与社区实测记录存在差异。','2 offerings; cap at level 3. The booklet and community records differ on the first cost.'],
   Mushroom:['3个，属性上限4；第三次费用400金币。','3 offerings; cap at level 4. The third upgrade costs 400 gems.']
 };
 for(const row of upgrades){row[2]+=' 一周目可收集'+limits[row[1]][0];row[3]+=' First playthrough: '+limits[row[1]][1];}
 const items=index.get('consumables');
 items.push(['存钱罐','Effigy','使用可换取金币，连续使用获得的金币逐渐增加。一周目共有12个，同时保存10个可达成相应成就。具体位置见存钱罐全收集。','Break to receive gems; repeated use increases the reward. Twelve are available in a playthrough. Hold ten at once for the related achievement. See the moneybank checklist.']);
 items.push(['完整治疗药水','Magic Potion','使用后恢复生命，在狐狸雕像补充使用次数。获得完整药水或集齐3个碎片增加容量，一周目最多9瓶。','Restores health and refills at fox shrines. Whole bottles or sets of three shards expand capacity, up to nine per playthrough.']);
 const potionIds=[
   [],['SkhU2IOXlw'],['SkhU2IOXlw'],['zVhPYicnZk'],['jOJxd0DEzm'],['Kpp3W70fve'],
   ['qaKs5RNEMH'],['Cpf2ZxBUc7'],['DMMu1b4zCb'],['PsBwYMp03D'],['szVxQW5201'],['UdKYL1INLh'],['zis8c5ZpGV'],['Rnnwirj62Y'],['8H3GYtw0PA'],['6CJHJqdhvs'],['gTyo33F9ep'],['O1N5OE7A9H']
 ];
 const offeringIds=[
   'dUREd5Wzhm','tCuhtk8dbc','71a2dc41fw','mluSWAMQn0',
   '4mMaejGQLR','bS1AqaMoEP','Njs1jiHx2K','E7R9gK6yOp',
   'bhC4456ary','vQ1Vdy2K3x','VoAvI20OE1',
   '84oOgEFw64','sMcS9iMJ8f','4NQ0uf9QNu','jZzZ5qPJMo','JdFTwY8L1q','wclTOl8QjJ',
   'dVhfzIwmPp','hmjQlWwFNu','ejD7UzmlCS','Zh7z038JKI','RtotwOfFx1'
 ];
 if(index.get('potions').length!==potionIds.length||index.get('offering-locations').length!==offeringIds.length)throw Error('Equipment location count mismatch');
 index.get('potions').forEach((row,i)=>{row[4]=potionIds[i];});
 index.get('offering-locations').forEach((row,i)=>{row[4]=[offeringIds[i]];});
 const shops=index.get('shop');
 shops.push(
 ['主世界商店','Overworld shop','从风车内部进入后方商店。适合购买初期药水、爆炸炸弹和推进后解锁的硬币。','Enter the shop inside the windmill for early potions, bombs and later coin stock.',['SkhU2IOXlw']],
 ['西部花园商店','West Garden shop','第一座狐狸雕像附近，井背后有小路通往商店。访问后解锁火焰炸弹及第二瓶完整药水等商品。','A path behind the well near the first garden shrine leads to the shop. Visiting unlocks fire bombs and the second potion among other items.',['nP3zT7FlXT']],
 ['东部金库商店','Eastern Vault shop','金库森林要塞及主层附近可找到商店入口；进入主层后开放诱饵和蓝色果实。','Shop entrances are marked near the fortress and main vault floor. Reaching the main floor unlocks lure and blue fruit.',['hTZmSH4gy6','iWAPMy3YKR']],
 ['废墟环礁商店','Ruined Atoll shop','沿雕像旁的右侧台阶下行，绕到右方，再沿岩壁附近隐蔽通路进入。','From the shrine descend the right-hand stairs, turn right and follow the concealed cave entrance near the wall.',['ccTgTkkQ0u']],
 ['采石场商店','Quarry shop','下层雕像右上方绳索下行，走向上侧隐蔽空间。先装备清道夫面具，避免沿途侵蚀。','Descend the rope northeast of the lower shrine and head toward the concealed upper passage. Equip the mask for the route.',[]],
 ['沼泽商店','Swamp shop','狐狸雕像东北侧的墓穴，幽灵阶段可以进入；访问后解锁第二枚金色硬币。','The crypt northeast of the shrine is accessible in ghost form. Visiting unlocks the second coin.',['3AP44X1ZBi']],
 ['大教堂商店','Cathedral shop','教堂电梯底部右侧洞穴，适合在进入六波竞技场前补充物资。','The cave right of the elevator bottom is useful for resupply before the gauntlet.',['kUlbtBChqb']]
 );
 const keys=[
 ['起始门钥匙','Opening door key','主世界中央狐狸雕像附近桥上拾取，用于打开通往东部森林的锁门。','Found by the bridge near the central Overworld shrine. Opens the locked route toward East Forest.',['Ea2yLOhhFt','ZoouZo4IaR']],
 ['旧屋钥匙','Old House key','主世界风车南侧长矛守卫附近取得，用于进入旧屋拿盾牌。','Found near the spear guard south of the windmill. Unlocks the Old House and its shield.',['jZ9q6PI9sp','HMhItt8xhb']],
 ['环礁红砖屋钥匙','Atoll brick house key','废墟环礁东北高地附近取得，可开启南侧红砖屋；进去后爬梯可找到药水碎片。','Found near the northeastern Atoll ledge. Unlocks the southern brick house, with a potion shard accessible by ladder.',['hspYtEBZwb']],
 ['金库机械部件','Vault key','击败攻城引擎拾取机械部件，在金库对应装置使用，取得红色钥匙。','Collect the component dropped by the Siege Engine and use it at the vault mechanism to obtain the red key.',['6860koCyGs','CvxtG6eLbL']],
 ['红色钥匙','Red key','东部金库击败攻城引擎并使用其掉落部件取得，用于封印神殿三钥匙机关。','Earned at the Eastern Vault after Siege Engine; used at the Sealed Temple key mechanism.',['CvxtG6eLbL']],
 ['绿色钥匙','Green key','大图书馆屋顶击败图书管理员后取得，用于封印神殿。','Awarded after defeating the Librarian on the Library roof; used at the Sealed Temple.',['g6TZPmZDLH']],
 ['蓝色钥匙','Blue key','隐秘地底击败清道夫首领后，在首领身后的区域取得；三枚钥匙归还后开启后期流程。','Found beyond Boss Scavenger in Rooted Ziggurat. Returning all three keys advances the late-game story.',['M5dctXMEw6']]
 ];
 pages.push(['key-items','钥匙与关键道具','Keys and key items',keys]);
 related['key-items']=['equipment','eastern-vault','ruined-atoll','quarry'];
 related.equipment=[...(related.equipment||[]),'key-items','magic-techniques'];
 related['ability-cards']=[...(related['ability-cards']||[]),'magic-techniques'];
};
