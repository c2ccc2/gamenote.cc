const embers=`depths|大块余烬|Large Ember|andre-of-astora|普通 +5 → 普通 +6 或粗制|Standard +5 → Standard +6 or Raw|从不死镇下层进底层，沿楼梯到厨房，清掉狗和第一名屠夫，在切肉桌旁开箱。|Enter the Depths from Lower Burg. Descend to the kitchen, clear the dogs and first butcher and open the chest beside the chopping table.
newlondo|特大块余烬|Very Large Ember|andre-of-astora|普通 +10 → +14 → +15|Standard +10 → +14 → +15|用封印钥匙开闸排水。进入下层吸魂鬼大厅，沿墙找向上楼梯，绕到高处平台开箱。交给安德烈后，用 1 块楔形石块在「变更装备」中进阶到 +11。|Use the Key to the Seal and drain New Londo. In the lower Darkwraith hall climb the stairs by the wall and circle to the upper chest. Give Andre the ember and use Modify Equipment with one Titanite Chunk for +11.
garden|神圣余烬|Divine Ember|andre-of-astora|普通 +5 → 神圣|Standard +5 → Divine|击败月光蝶后穿过战斗石桥，进对面塔楼爬到顶，在石化铁匠处拾取。|After the Moonlight Butterfly cross the arena bridge, climb the far tower and loot the petrified smith.
tomb|大块神圣余烬|Large Divine Ember|andre-of-astora|神圣 +5 → +6|Divine +5 → +6|从巨人墓地首个篝火爬梯上去，到帕奇附近的巨大石棺。沿梯下到数名巨型骷髅守卫的坑底，搜石化铁匠。|Climb from the first Tomb bonfire to the large coffin near Patches. Descend into the pit guarded by giant skeletons and loot the petrified smith.
painted|黑暗余烬|Dark Ember|andre-of-astora|神圣 +5 → 邪教|Divine +5 → Occult|绘画世界地下车轮骷髅区域找到别馆钥匙。回庭院开别馆，沿正前方路线找到石化铁匠。|Find the Annex Key in the underground wheel skeleton area. Return to the courtyard, unlock the annex and go straight to the petrified smith.
archives|大块魔法余烬|Large Magic Ember|rickert-of-vinheim|魔法 +5 → +6|Magic +5 → +6|在结晶洞穴击败白龙希斯，返回公爵书库首次遭遇战的房间开箱。|Kill Seath in Crystal Cave, then open the chest in the Archives room where you first fought him.
garden|魔力余烬|Enchanted Ember|rickert-of-vinheim|魔法 +5 → 魔力|Magic +5 → Enchanted|穿过亚尔特留斯徽章门，经过白猫桥，在林地水池引开两只大蘑菇人，开池中宝箱。|Pass the crest door and Alvina’s bridge. Lure the two mushroom parents away from the forest pool and open the chest in the water.
archives|结晶余烬|Crystal Ember|giant-blacksmith|普通 +10 → 结晶|Standard +10 → Crystal|从公爵书库阳台篝火附近打开活动书柜捷径，到通往庭院的梯子旁，在堆有宝箱的房间内开箱。|Open the bookcase shortcut near the Archives balcony bonfire. Search the chest room beside the ladder to the garden.
demons|大块火焰余烬|Large Flame Ember|vamos|火焰 +5 → +6|Fire +5 → +6|从恶魔遗迹走向恶魔火焰司祭，雾门前走左侧岔路，穿过钻地虫埋伏处到尽头开箱。|Take the left branch before the Demon Firesage fog, pass the burrowing worms and open the chest at the end.
demons|混沌火焰余烬|Chaos Flame Ember|vamos|火焰 +5 → 混沌|Fire +5 → Chaos|击败持续溃烂的生物后下到退去的岩浆湖，穿过牛头恶魔群，戴焦黑橘色戒指到残留岩浆里搜尸。|After Ceaseless Discharge descend into the drained lake. Pass the Taurus Demons and wear the Orange Charred Ring to loot the body in the remaining lava.`
const stones=`parish|楔形石碎片|Titanite Shard|教区篝火下方安德烈每块 800 魂，买齐需 7200 魂。|Andre below the Parish bonfire charges 800 each, or 7,200 for nine.|andre-of-astora
blight_s|楔形石大碎片|Large Titanite Shard|病村沼泽往大树方向刷巨型水蛭，或向巨人铁匠每块 3800 魂购买。|Farm giant leeches near the swamp tree or pay the Giant Blacksmith 3,800 each.|giant-blacksmith
blight_s|绿色楔形石大碎片|Green Titanite Shard|巨型水蛭一次可掉 5 块，巨人铁匠单价 4800 魂。|Giant leeches can drop five at once. The Giant Blacksmith charges 4,800 each.|giant-blacksmith
newlondo|楔形石块|Titanite Chunk|小隆德排水后反复击杀下层吸魂鬼。终盘可刷火炉第 1 和第 3 名黑骑士。|Farm lower New Londo Darkwraiths after draining it, or the first and third Black Knights in the Kiln.
crystal|蓝楔形石块|Blue Titanite Chunk|先取黑森林盆地草纹盾旁黑骑士掉落，再打结晶洞穴的结晶蜥蜴。火炉最后一名黑骑士可反复刷。|Kill the knight by the Grass Crest Shield and the Crystal Cave lizards. Farm the last Kiln knight.
tomb|白楔形石块|White Titanite Chunk|巨人墓地尼特雾门前刷三贴家族分身，或去火炉反复击败持大斧的第 4 名黑骑士。|Farm Pinwheel Servants near Nito or the fourth Kiln knight with the greataxe.
demons|红楔形石块|Red Titanite Chunk|恶魔遗迹刷钻地虫，废都刷混沌吞噬者。火炉第 2 名持特大剑的黑骑士稳定掉落。|Farm burrowing worms in Demon Ruins or Chaos Eaters in Izalith. The second Kiln knight drops one reliably.
crystal|光辉楔形石|Twinkling Titanite|黑骑士武器等特殊装备。打结晶蜥蜴或反复清理希斯门前的巨型贝壳。巨人铁匠每块 8000 魂。|For special gear such as Black Knight weapons. Hunt crystal lizards or farm the clams outside Seath. The Giant Blacksmith charges 8,000 each.|giant-blacksmith
izalith|恶魔楔形石|Demon Titanite|首领武器合成不消耗恶魔楔形石，成品强化才需要。王城三银骑士房间开箱可拿 2 块。废都捷径长桥上的楔形石恶魔可刷新，每次 2 块。|Boss crafting itself costs no Demon Titanite. Loot two from the three Silver Knights’ room in Anor Londo. The respawning Titanite Demon on the Izalith shortcut bridge drops two per kill.
valley|龙鳞|Dragon Scale|黑森林盆地七头蛇掉 1 块，灰烬湖七头蛇掉 2 块。缺口可从盆地乘升降机下飞龙谷反复刷蓝色飞龙。|The Basin hydra drops one and the Ash Lake hydra drops two. Ride the Basin lift and farm blue drakes in the valley.`
const slabs=`asylum|普通① · 离群恶魔|Regular 1 · Stray Demon|从祭祀场乘教区电梯，中途跳上平台，沿石拱爬到鸟巢，蜷成一团等乌鸦送回北方不死院。|Ride the Parish lift from Firelink, step onto the intermediate ledge and climb the arch to the nest. Curl up and wait for the crow to return you to the Asylum.|先绕过大厅中央回篝火补给，再走到初战不死院恶魔的场地中央，踩塌地板。落地先回血，绕到离群恶魔身后避开爆炸。|Skirt the hall to rest first. Step into the middle of the original boss arena to break the floor. Heal after landing and get behind the Stray Demon to avoid its blasts.|击败离群恶魔必得。初次开局击杀不死院恶魔不算。|The Stray Demon guarantees the slab. The opening Asylum Demon does not.
ashlake|普通② · 洋葱骑士父女|Regular 2 · Catarina quest|在病村给齐格迈尔三团紫苔藓。到书库庭院击破金色巨偶救出齐格琳德，回祭祀场对她说见过父亲。|Give Siegmeyer three Purple Moss Clumps in Blighttown. Free Sieglinde from the golden golem in the Archives garden and confirm at Firelink that you saw him.|废都毒坑先射杀四只混沌吞噬者中的三只，削弱最后一只。交谈后跟他跳下补刀，让他战后至少保留一半生命。提前清空会走戒指结局。|Shoot three of the four Chaos Eaters in the Izalith pit and weaken the last. Speak to him and follow him down. Finish with at least half his health intact. Clearing all four early ends in the ring reward.|回祭祀场听女儿谈最后的冒险。病村大树内连破两道幻墙，穿过大树洞到灰烬湖第一处篝火，和女儿交谈领取。|Hear about the final adventure at Firelink. Pass the two hidden walls in the Blighttown tree and descend the Great Hollow. Speak to Sieglinde at the first Ash Lake bonfire.|npc-siegmeyer#gate
royal_wood|普通③ · 黑龙瀑布（DLC）|Regular 3 · Kalameet’s waterfall (DLC)|从亚尔特留斯竞技场外沿下坡进入黑龙峡谷，见到黑龙后折返。取市镇宝箱怪的纹章钥匙，开塔门请戈夫射落黑龙。|Descend into the ravine outside Artorias’s arena and return after seeing Kalameet. Get the Crest Key from the Township mimic, unlock the tower and ask Gough to ground the dragon.|回峡谷下长梯进入战场。为稳妥可先击败黑龙，再循水声走到场地边缘的大瀑布。|Return down the long ladder to the arena. Defeat Kalameet first for a safer search, then follow the water to the large waterfall at the edge.|穿过水幕开宝箱。原盘在箱内，击杀或断尾都不会直接给原盘。|Walk through the falling water and open the chest. Neither the kill nor the tail cut awards this slab.
crystal|蓝① · 结晶洞穴隐形路|Blue 1 · Crystal Cave invisible path|从书库庭院进入结晶洞穴，循飘雪落点走过隐形桥。找到三只结晶蜥蜴所在的短洞，别沿主路直奔希斯。|Enter Crystal Cave from the Archives garden. Use falling snow to cross the invisible walkways. Locate the short tunnel with three crystal lizards before continuing toward Seath.|穿过短洞，从另一端找弯曲隐形支路。带七彩石或廉价箭，逐段试探前方落点，确认有路再向前，别直冲远处亮点。|Go through the tunnel to the winding invisible side path. Drop Prism Stones or shoot cheap arrows to test each section before stepping forward. The route bends.|尽头搜尸。沿标出的路线折返，或使用返回骨片离开。|Loot the corpse at the end. Retrace your marks or use a Homeward Bone.
royal_wood|蓝② · 王家御苑池塘（DLC）|Blue 2 · Royal Wood pond (DLC)|从乌拉席露灵庙篝火出发过石桥，进入御苑前半段林地。|Cross the stone bridge from Oolacile Sanctuary into the first wooded section.|留在第一片林地，沿小水池边缘绕行。先把附近的园丁与守护者分开引走，避免开箱时被打断。|Stay in the first clearing and trace the edge of the small pool. Lure nearby gardeners and guardians away separately.|检查紧贴水边的高草丛，打开被草遮住一部分的宝箱。无需进入市镇。|Open the partly concealed chest in the grass right at the water’s edge. No need to enter the Township.
tomb|白① · 尼特雾门前|White 1 · Before Nito|安放王器解除封印，从巨人墓地后段篝火沿崖进入通往尼特的洞穴，准备头灯或照明魔法。|Place the Lordvessel to clear the seal. From the later Tomb bonfire follow the cliff into Nito’s cave with a light source.|穿过三贴家族分身和小骷髅所在的区域，接近首领雾门时先停下，不要进入战场。|Pass the Pinwheel Servants and baby skeletons. Stop just before the boss fog instead of entering the arena.|从雾门前侧边向下看准小平台再落下，钻进短通道搜尸。别从雾门内的大落差跳下找原盘。|Look down beside the approach to the fog and drop onto the ledge leading into a short tunnel. Loot the corpse there, before the big drop inside the fog.
chasm_of_the_abyss|白② · 马努斯前的支洞（DLC）|White 2 · Side tunnel before Manus (DLC)|由乌拉席露市镇地牢篝火进入深渊洞穴，沿下坡路线走到接近马努斯雾门的石桥。|Descend from the Oolacile Township Dungeon bonfire toward the stone approach to Manus.|进雾前检查通往人性怪群的侧洞。用远程攻击逐只引开，别让大型人性怪贴身。|Before the fog, inspect the side tunnel guarded by Humanity Phantoms. Pull them separately at range to avoid contact damage.|沿支洞走到尽头，搜取人性怪守卫的尸体。拾取后折返主路即可。|Follow this branch to the end and loot the guarded corpse. Backtrack to the main path.
izalith|红① · 废都毒沼宝箱|Red 1 · Izalith poison pit|从废都通往混沌温床的遗迹回到可塌陷的地板，沿边缘绕到树根旁，准备紫苔藓和生锈铁环。|From the ruins on the way to the Bed of Chaos, return to the collapsing floor. Skirt it to the roots and prepare Purple Moss and the Rusted Iron Ring.|若要同时完成齐格迈尔支线，先处理跳坑战并确认他存活，别为开箱提前清光敌人。沿树根下到毒沼。|For the Catarina slab, resolve Siegmeyer’s jump first and keep him alive. Do not clear the pit prematurely. Descend the roots into the poison.|在坑底贴墙逐个检查石柱间的侧室，打开半浸在毒水里的宝箱。无需刷混沌吞噬者掉落。|Follow the perimeter through the recesses between pillars. Open the chest partly submerged in poison. No enemy drop is needed.
asylum|红② · 鸟巢交换|Red 2 · Snuggly trade|准备一只可舍弃的普通咒术之火 +15，交病村克拉娜进阶一次。确认是进阶 +0，别继续升到 +1。|Take a spare standard +15 Pyromancy Flame to Quelana in Blighttown. Ascend it once and stop at ascended +0.|回北方不死院，在返回落点附近的崖边找会说话的小鸟巢。只放下这一只火焰，别选销毁。退出到标题再读档。|Back at the Asylum, find the small talking nest near the arrival point. Drop only this flame in the nest without destroying it. Quit to the title and reload.|原地拾取红原盘，火焰会消失。想保留火焰可下周目重开毒沼宝箱，或刷废都混沌吞噬者的稀有掉落。|Pick up the red slab where you dropped the flame. The trade consumes it. To keep it, revisit the poison chest next cycle or farm rare Chaos Eater drops.|pyromancy-upgrades#ascend`
module.exports=({t,url,maps,name,recipes,itemPages})=>{
 const smiths={
  'andre-of-astora':{
   paths:[[17,'普通 +15','Standard +15'],[20,'粗制 +5','Raw +5'],[23,'神圣 +10','Divine +10'],[24,'邪教 +5','Occult +5']],
   note:t('普通武器先强化到 +5。想做雷电、结晶或多数首领武器，先交大块余烬并升到普通 +10，再去找巨人铁匠。','Start at standard +5. For Lightning, Crystal or most boss weapons, give Andre the Large Ember and reach standard +10 before visiting the Giant Blacksmith.')
  },
  'rickert-of-vinheim':{
   paths:[[21,'魔法 +10','Magic +10'],[22,'魔力 +5','Enchanted +5']],
   note:t('无需余烬就能把普通 +5 转为魔法并升到魔法 +5。此时再选继续强化魔法，或转为魔力。','Without an ember, convert standard +5 to Magic and reach Magic +5. Then choose between further Magic upgrades and the Enchanted branch.')
  },
  vamos:{
   paths:[[25,'火焰 +10','Fire +10'],[26,'混沌 +5','Chaos +5']],
   note:t('普通 +5 转火焰并升到火焰 +5 无需余烬。火焰 +5 是转混沌的起点，别先升到火焰 +6。','No ember is needed to convert standard +5 and reach Fire +5. Branch to Chaos at Fire +5 before upgrading to Fire +6.')
  },
  'giant-blacksmith':{
   paths:[[19,'雷电 +5','Lightning +5'],[18,'结晶 +5','Crystal +5']],
   note:t('普通 +10 可直接转雷电。合成首领武器也不收余烬，需对应灵魂、指定胚子和 5000 魂。法杖胚子无需强化。','Standard +10 converts directly to Lightning. Boss recipes also need no ember. Bring the matching soul, the required base and 5,000 souls. Catalyst bases need no upgrades.')
  }
 }
 const locations=require('./souls-lordran-merchants.cjs').locations
 const emberList=embers.split('\n').map((line,index)=>{
  const [area,z,e,owner,a,b,c,d]=line.split('|')
  return {index,owner,area,title:t(z,e),path:t(a,b),route:t(c,d)}
 })
 const smithGuide=()=>{
  const links=[],sections=[]
  for(const [id,{paths,note}] of Object.entries(smiths)){
   const {area,title,directions}=locations.get(id)
   const owned=emberList.filter(x=>x.owner===id)
   const giant=id==='giant-blacksmith'
   const branches=paths.map(([goal,z,e])=>'<a href="'+url('upgrades')+'#goal-'+goal+'">'+t(z,e)+'</a>')
   if(giant)branches.push('<a href="#boss-forging">'+t('首领武器','Boss weapons')+'</a>')
   links.push('<a href="#'+id+'"><strong>'+t(...title)+'</strong><br>'+paths.map(([,z,e])=>t(z,e).split(' +')[0]).concat(giant?[t('首领武器','Boss weapons')]:[]).join(' · ')+'</a>')
   sections.push('<section class="smith" id="'+id+'"><h2>'+t(...title)+'</h2><p>'+t(...directions)+' '+map(area)+' · <a href="'+url('merchants')+'#'+id+'">'+t('销售商品','Shop inventory')+'</a></p>'+
    '<h3>'+t('可打造的武器','Weapon paths')+'</h3><div class="sgrid">'+branches.join('')+'</div><p>'+note+'</p>'+
    '<h3>'+t('收取的余烬','Accepted embers')+' · '+owned.length+'</h3>'+
    owned.map(x=>'<section class="gear-entry soul-card" id="ember-'+x.index+'"><h4>'+x.title+'</h4><strong>'+x.path+'</strong><p>'+x.route+'</p>'+map(x.area)+'</section>').join('')+
    (giant?'<h3 id="boss-forging">'+t('首领灵魂与可合成武器','Boss souls and crafted weapons')+'</h3><ul>'+recipes.map(r=>'<li><a href="'+url('boss-souls')+'#'+r.id+'">'+r.label+'</a> · '+r.options.map(o=>'<a href="'+itemPages.get(o.key)+'">'+o.text+'</a>').join(' · ')+'</li>').join('')+'</ul>':'')+
    '<p><a href="#smiths">'+t('返回铁匠目录','Back to blacksmiths')+' ↑</a></p></section>')
  }
  return '<div class="sgrid" id="smiths">'+links.join('')+'</div>'+paragraph('按想做的武器选择铁匠。点击强化终点查看材料用量。余烬只需交一次，本周目内可反复使用。','Choose a smith by weapon path. Select a final upgrade level for material costs. Each ember unlocks its path for the rest of this cycle.')+sections.join('')
 }
 const map=id=>'<a href="'+url('map-'+id)+'" target="_blank" rel="noopener">'+name(maps.find(m=>m.id===id))+' ↗</a>'
 const sellers={'andre-of-astora':['教区 · 安德烈','Parish · Andre'],'rickert-of-vinheim':['小隆德 · 李凯尔特','New Londo · Rickert'],vamos:['地下墓地 · 巴摩斯','Catacombs · Vamos'],'giant-blacksmith':['王城 · 巨人铁匠','Anor Londo · Giant Blacksmith']}
 const shop=id=>'<a href="'+url('merchants')+'#'+id+'">'+t(...sellers[id])+'</a>'
 const slabTitle=t('原盘的作用','Titanite slab uses')
 const slabUses=()=>{
  const types=[
   ['楔形石原盘','Titanite Slab',[['普通','Standard',15],['雷电','Lightning',5],['结晶','Crystal',5]]],
   ['蓝楔形石原盘','Blue Titanite Slab',[['魔法','Magic',10],['魔力','Enchanted',5]]],
   ['白楔形石原盘','White Titanite Slab',[['神圣','Divine',10],['邪教','Occult',5]]],
   ['红楔形石原盘','Red Titanite Slab',[['火焰','Fire',10],['混沌','Chaos',5]]]
  ]
  return '<section id="slab-uses"><h2>'+slabTitle+'</h2>'+
   paragraph('原盘用于完成下列武器的最后一级强化。每把武器消耗 1 块对应原盘。九条路线各强化一把，共需普通原盘 3 块，蓝、白、红原盘各 2 块。粗制武器升到 +5 不消耗原盘。','Each weapon below needs one matching slab for its final upgrade. Finishing one weapon on each path takes three regular slabs and two each of blue, white and red. Raw weapons reach +5 without a slab.')+
   '<table class="armor-parts"><thead><tr><th scope="col">'+t('原盘种类','Slab type')+'</th><th scope="col">'+t('武器分支','Path')+'</th><th scope="col">'+t('最后一级','Final step')+'</th></tr></thead>'+
   types.map(([z,e,paths])=>'<tbody>'+paths.map(([cn,en,max],i)=>'<tr>'+(i?'':'<th scope="rowgroup" rowspan="'+paths.length+'">'+t(z,e)+'</th>')+'<td>'+t(cn,en)+'</td><td>+'+(max-1)+' → +'+max+'</td></tr>').join('')+'</tbody>').join('')+'</table></section>'
 }
 const materialCosts=require('./souls-lordran-material-costs.cjs')({t,url})
 const render=(data,kind)=>{
  const entries=data.split('\n').map((line,i)=>{
   const [region,z,e,...r]=line.split('|')
   const title=t(z,e)
   const id=kind+'-'+i
   let body=''

   if(kind==='stone')body=materialCosts(i)+'<h4>'+t('获取方式','Where to find it')+'</h4><p>'+t(r[0],r[1])+'</p>'+(r[2]?shop(r[2])+' · ':'')
   if(kind==='pickup'){
    body='<ol>'+[0,2,4].map(j=>'<li>'+t(r[j],r[j+1])+'</li>').join('')+'</ol>'
    if(r[6]){
     const [page,anchor]=r[6].split('#')
     body+='<a href="'+url(page)+'#'+anchor+'">'+(i===1?t('父女支线','Catarina quest'):t('火焰进阶','Flame ascension'))+'</a> · '
    }
   }
   return {id,title,html:'<section class="gear-entry" id="'+id+'"><h2>'+title+'</h2><div class="soul-card">'+body+map(region)+'</div></section>'}
  })
  return '<div class="sgrid">'+entries.map(x=>'<a href="#'+x.id+'">'+x.title+'</a>').join('')+(kind==='stone'?'<a href="#slab-uses">'+slabTitle+'</a>':'')+'</div>'+
   (kind==='pickup'?'<div class="gear-search" hidden data-goals="ds1-slabs"><label><input type="checkbox"> '+t('只看未收集','Only missing')+'</label> <output aria-live="polite"></output></div><script defer src="/assets/souls-goals.js"></script>':'')+
   entries.map(x=>x.html).join('')
 }
 const paragraph=(a,b)=>'<p>'+t(a,b)+'</p>'
 const limits=()=>{
  const standard=t('普通','Standard')
  const toSix=standard+' +5 → +6'
  const split=(zh,en)=>standard+' +5 → '+t(zh,en)+' +0'
  const ten=(zh,en)=>standard+' +10 → '+t(zh,en)+' +0'
  const rows=[
   ['普通武器','Standard',15,17,toSix,standard+' +10 → +11'],
   ['粗制武器','Raw',5,20,split('粗制','Raw')],
   ['雷电武器','Lightning',5,19,toSix,ten('雷电','Lightning')],
   ['结晶武器','Crystal',5,18,toSix,ten('结晶','Crystal')],
   ['魔法武器','Magic',10,21,split('魔法','Magic'),t('魔法','Magic')+' +5 → +6'],
   ['魔力武器','Enchanted',5,22,split('魔法','Magic'),t('魔法 +5 → 魔力 +0','Magic +5 → Enchanted +0')],
   ['神圣武器','Divine',10,23,split('神圣','Divine'),t('神圣','Divine')+' +5 → +6'],
   ['邪教武器','Occult',5,24,split('神圣','Divine'),t('神圣 +5 → 邪教 +0','Divine +5 → Occult +0')],
   ['火焰武器','Fire',10,25,split('火焰','Fire'),t('火焰','Fire')+' +5 → +6'],
   ['混沌武器','Chaos',5,26,split('火焰','Fire'),t('火焰 +5 → 混沌 +0','Fire +5 → Chaos +0')],
   ['首领武器（普通胚子）','Boss weapons (standard base)',5,0,toSix,ten('首领武器','Boss weapon')]
  ]
  return '<section id="weapon-limits"><h2>'+t('武器等级上限与进阶次数','Weapon caps and ascension counts')+'</h2>'+
   paragraph('从普通 +0 胚子算起，只有在铁匠处选「变更装备」才算一次进阶。普通强化和消耗原盘都不另算。分支后的 +0 指刚变更时的等级。','Count from a standard +0 base. Only Modify Equipment counts as an ascension. Regular reinforcement and spending a slab do not add steps. Branch +0 means the newly converted weapon.')+
   '<ul>'+rows.map(([z,e,max,goal,...steps])=>'<li><p><a href="'+(goal?'#goal-'+goal:url('boss-souls'))+'"><strong>'+t(z,e)+'</strong></a> · '+t('最高','Max')+' +'+max+' · '+t('进阶 '+steps.length+' 次',steps.length+(steps.length===1?' ascension':' ascensions'))+'<br>'+steps.map((v,i)=>(i?'② ':'① ')+v).join('<br>')+'</p></li>').join('')+'</ul>'+
   paragraph('普通武器第二次进阶后，用楔形石块升到 +14，再用 1 块原盘升到 +15。首领武器的第二次进阶就是合成，成品从 +0 强化到 +5 不需再进阶。','After the second standard ascension, use chunks through +14 and one slab for +15. Boss crafting is the second ascension. The resulting weapon needs no further ascensions from +0 to +5.')+
   paragraph('法杖配方例外。暗月锡杖和马努斯大杖用未强化法杖直接合成，变更 1 次，成品不能继续强化。','Catalyst exception: craft the Tin Darkmoon Catalyst or Manus Catalyst directly from an unreinforced catalyst in one step. Neither result can be reinforced.')+'</section>'
 }
 return {
  map,
  rules:paragraph('先选能走普通路线的武器。篝火的武器打铁箱可以强化，跨分支时要找对应铁匠选「变更装备」，再切回「强化武器」。余烬交一次即可反复使用，下周目要重新取得。','Start with a weapon that accepts standard reinforcement. A Weapon Smithbox works at bonfires. For a branch change visit the correct smith, choose Modify Equipment, then return to Reinforce Weapon. Embers unlock repeat upgrades for the current cycle.'),

  ...require('./souls-lordran-magic-upgrades.cjs')({t,url}),
  smiths,embers:smithGuide(),limits:limits(),
  materials:paragraph('表中等级指强化后的等级，累计只计算当前这段强化。转为新分支 +0 的材料单列。每条路线按一把武器计算。','Each row shows the target level. Running totals cover only that reinforcement stage for one weapon. Converting to a new branch at +0 is listed separately.')+render(stones,'stone')+slabUses()+'<h2 id="farm-chunks">'+t('刷石块','Farming titanite chunks')+'</h2>'+paragraph('初始之火的火炉从入口到葛温依次是普通、红、普通、白、蓝楔形石块。击杀五名黑骑士后返回篝火刷新，不要进雾门。','From the Kiln entrance toward Gwyn, the five knights drop regular, red, regular, white and blue chunks respectively. Return to the bonfire to reset them without crossing the fog.')+map('kiln'),
  slabs:paragraph('十项强化成就中，粗制无需原盘。普通、结晶、雷电各用一块普通原盘。魔法和魔力各用一块蓝原盘，神圣和邪教各用一块白原盘，火焰和混沌各用一块红原盘。下列路线包含 DLC 和一次消耗火焰的交换，并非九处都能直接拾取。','Raw needs no slab. Standard, Crystal and Lightning each take a regular slab. Magic and Enchanted use blue, Divine and Occult use white, Fire and Chaos use red. These nine sources include DLC, a quest reward and a trade that consumes a flame.')+render(slabs,'pickup'),
  boss:paragraph('先击败下列首领并保留灵魂。普通胚子从零到 +10 要 9 块碎片和 9 块大碎片，升 +6 时找安德烈使用大块余烬。法杖配方直接使用未强化法杖。合成后多数成品用恶魔楔形石强化，升满共 10 块。','Keep the souls from the bosses below. Standard bases need nine shards and nine large shards to reach +10. Give Andre the Large Ember for +6. Catalyst recipes use unreinforced catalysts. Most resulting weapons need ten Demon Titanite to max out.')+
   '<p>'+shop('giant-blacksmith')+' · '+map('anor_c')+' · <a href="'+url('materials')+'#stone-8">'+t('恶魔楔形石来源','Demon Titanite sources')+'</a> · <a href="'+url('knights-honor')+'">'+t('骑士的名誉清单','Knight’s Honor checklist')+'</a></p>'
 }
}
