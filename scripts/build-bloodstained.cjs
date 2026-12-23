const fs=require('fs'), cheerio=require('cheerio')
const {breadcrumb,schema,escape}=require('../assets/routes.js')
const language=require('./lib/classic-language.cjs')
const write=require('./lib/write-file.cjs')
const slug='bloodstained-ritual-of-the-night', origin='https://gamenote.cc'
const read=f=>fs.readFileSync(f,'utf8')
const pages=[
['','攻略首页','Guide home',[]],
['walkthrough','主线流程与真结局','Walkthrough and true ending',[
['船难至大教堂','Galleon to Cathedral','击败海魔后穿过村庄进入城堡。记住入口的血池，先绕行寂静花园。在马车前的石柱处改走上方，经斩月进入狄恩斯赫特大教堂，击败巨手首领。','Defeat Vepar, pass through Arvantville and mark the blood pool at the Entrance. At the blocked coach in the Garden of Silence, take the upper route past Zangetsu to Dian Cécht Cathedral. Defeat Craftwork.'],
['马车与双龙之塔','Coach and Twin Dragons','用巨手碎片搬走石柱，坐上马车过断桥。从双龙之塔转进里弗人工意识，击败安德雷斐斯学二段跳，再回塔攀上外墙。打倒双龙后取塔底宝箱里的溴化银。','Move the pillar with Craftwork and sit in the coach. Detour from the Towers of Twin Dragons into Livre Ex Machina. Beat Andrealphus for Double Jump, climb the towers and defeat Valac. Open the chest below for Silver Bromide.'],
['火车闸机不放行','Locked station gate','带溴化银回村找多米尼克拍照。拿照片去图书馆找借书的 O.D. 换通行证，再回魔导研究栋方向的车站。与斩月上车，赶在倒计时前击败列车首领。','Have Dominique take your photograph with Silver Bromide. Show it to O.D. in the library for the Passplate. Return to the Bridge of Evil, board with Zangetsu and defeat Glutton Train before time runs out.'],
['血池与水下宝箱','Blood pool and submerged chests','在地下巫术实验室击败巴钦，借反射器射线登上大教堂上层。击败浴血贵妇后回入口血池施放吸血。下到禁忌地下水道刷 063 号，用水流推进到隐藏沙漠。击败阿尔弗雷德后乘电梯到中层取深潜者。','Beat Bathin in the Underground Sorcery Lab. Use Reflector Ray to reach Bloodless in the upper Cathedral. Cast Blood Steal at the Entrance fountain. Farm demon 063 below and jet through the waterway to Hidden Desert. After Alfred, ride the lift to the middle floor for Deep Sinker.'],
['尖刺竖井','Spike shaft','回水道沉底穿过水下通路，经秘密巫术实验室的分身战到地狱炎窟。击败欧若博司后先去双龙塔取防刺甲。穿上后回城堡入口第一间高厅，颠倒向上，搬开铁处女，进入东方巫术实验室。','Sink through the waterway and pass Doppelganger in the Secret Sorcery Lab. Beat Orobas in Inferno Cave. Collect the Aegis Plate at the towers, equip it and invert in the first tall Entrance hall. Move the iron maidens with Craftwork to reach the Oriental Sorcery Lab.'],
['结局剧透 · 两轮红月','Ending spoilers · Two red moons','再次击败斩月取得斩月刀。到终焉之间前先存档。削减吉贝尔的生命，月亮变红就停手，装备斩月刀跳起斩月。再去寂静花园马车上方的露天长廊斩第二轮红月。穿过传送门，在巨兽之巢击败华利弗，进入冰墓东南部击败格莫瑞，用次元转移穿过窄墙，挑战多米尼克和巴尔。','Win the second Zangetsu fight for Zangetsuto. Save before Gebel in the Hall of Termination. Stop damaging him when the moon turns red. Jump and cut the moon with Zangetsuto. Cut the second red moon in the open corridor above the Garden coach. Enter the portal, defeat Valefar in Den of Behemoths and beat Gremory in southeastern Glacial Tomb. Use Dimension Shift through the barrier to face Dominique and Bael in Glacial Tomb.']
]],
['secrets','回访路线与隐藏首领','Return routes and secret bosses',[
['双龙塔 · 神盾胸甲','Towers · Aegis Plate','从花园进塔，在右塔外侧底部紧靠右墙使用颠倒，沿墙升至上方平台，在尖刺旁开箱。穿上可免疫地形陷阱伤害，经过尖刺后再换回常用防具。','Enter from the Garden. Stand against the far right wall outside the right tower at ground level and invert. Ride the wall up to the chest near the spikes. Keep the armor on for trap immunity until clear of the spikes.'],
['终焉之间 · 塞莱斯特的钥匙','Hall of Termination · Celeste’s Key','在通往吉贝尔的大楼梯前找同时连接存档点与传送点的竖房。升到顶端打碎天花板，开最左边的绿色宝箱。回里弗人工意识开启音乐盒房间。','Before the staircase to Gebel, find the shaft connecting the save and warp rooms. Break through its ceiling and open the leftmost green chest. Return to Livre Ex Machina to unlock the music box room.'],
['隐藏关 · 8 位噩梦','Bonus stage · 8-bit Nightmare','拿钥匙后留在宝箱房，继续攻击左墙。进入第二间密室并调查书架即可进入隐藏关。只想补地图时也要走进墙后确认地图格点亮。','Stay in the treasure room and break its left wall. Enter the second secret chamber and inspect the bookcase to start the bonus stage. Step inside the chamber to register it on your map.']
]],
['shards','碎片与怪物掉落','Shards and demon drops',[
['村庄与城堡入口 · 早期掉落','Early drops in Arvantville and the Entrance','在村庄找巨鼠，其他四种都可在城堡入口遇到。表中列出常用掉落的基础概率。若只差一瓶以太，先打幽灵，有机会省下两份材料。','Look for Giant Rat in Arvantville and the other four demons in the Entrance. These are base rates for selected drops. If you only need one Ether, try Ghost first to save the ingredients.',[
 ['004 Aello','004 Aello','怪鸟之泪 8%、番茄 8%、柠檬 4%','Monster Bird Tear 8%, Tomato 8%, Lemon 4%','疾风 4%','Gale Crawler 4%'],
 ['005 幽灵','005 Ghost','以太 6%、溶解剂 12%、灵质 10%','Ether 6%, Alkahest 12%, Ectoplasm 10%','召唤幽灵 2%','Summon Ghost 2%'],
 ['007 巨鼠','007 Giant Rat','鼠尾 10%、奶酪 12%、鼠牙 4%','Rat Tail 10%, Cheese 12%, Rat Teeth 4%','召唤巨鼠 4%','Summon Rat 4%'],
 ['008 骨怪','008 Bone Morte','融化的骨头 15%、石面具 4%','Melting Bone 15%, Stone Mask 4%','投骨 4%','Bone Toss 4%'],
 ['009 蝙蝠','009 Bat','小蹼 15%、蝙蝠牙 5%','Small Webbing 15%, Bat Fang 5%','召唤蝙蝠 3%','Summon Bat 3%']
]],
['巨手 · Craftwork','Craftwork','大教堂同名首领掉落。装备后持续发动，抓住可移动障碍，移动到空地后松开。马车石柱与尖刺区铁处女都能搬。','Defeat Craftwork in the Cathedral. Hold the shard control to grab a movable object, walk it to clear ground and release. Works on the coach pillar and iron maidens.'],
['反射器射线','Reflector Ray','地下巫术实验室的巴钦掉落。瞄准镜面，等预览线穿过窄道再发动，角色会移动到光路终点。','Bathin drops this in the Underground Sorcery Lab. Aim at a reflector until the projected path clears the gap, then release to travel to its endpoint.'],
['水流 · 063 Deeseama','Aqua Stream · 063 Deeseama','禁忌地下水道的水母随机掉落，基础概率 10%。同怪还掉水生肉片和水生血液（各 8%）、黏滑皮革（4%）。朝上喷水才能下潜，想开水底宝箱需另取深潜者。','Farm jellyfish in Forbidden Underground Waterway for a 10% shard drop. Other drops include Aquatic Filet and Aquatic Blood (8% each) and Slimy Leather (4%). Aim up to dive. Get Deep Sinker to open underwater chests.'],
['深潜者与颠倒','Deep Sinker and Invert','深潜者在隐藏沙漠击败阿尔弗雷德后从电梯中层房间取得，启用后能在水底行走。颠倒由地狱炎窟首领掉落，依次输入下、上、跳跃切换重力。','Collect Deep Sinker on the middle lift stop after Alfred in Hidden Desert. Enable it to walk underwater. Orobas in Inferno Cave grants Invert. Press down, up, then jump to reverse gravity.']
]],
['cooking','料理图鉴与首次加成','Food archive and first-time bonuses',[
['村庄食材','Village staples','把稻种交给村里的农夫，收获大米。岩盐、鸡蛋和糖可向多米尼克购买。找约翰内斯做料理后记得亲自吃一份，同一道菜的永久加成只能领取一次。','Give Rice Seed to the village farmer and return for rice. Buy Halite, Eggs and Sugar from Dominique. Prepare meals with Johannes and eat one of each. Repeating a dish does not stack its permanent bonus.',[
 ['饭团','Rice Ball','大米 ×1、岩盐 ×1','Rice ×1 + Halite ×1','首次 HP 上限 +10、CON +2','First meal: Max HP +10, CON +2'],
 ['厚蛋烧','Rolled Omelette','鸡蛋 ×2、糖 ×1','Egg ×2 + Sugar ×1','首次 MND +2','First meal: MND +2']
]],
['煎蛋与油','Cooking with oil','击败 Moco Weed 可得油。只有两枚鸡蛋时，先检查手头有没有油和岩盐，再决定做煎蛋或厚蛋烧。','Moco Weed drops Moco Oil. If you only have two eggs, check for oil and salt before spending both eggs on a Rolled Omelette.',[
 ['煎蛋','Fried Egg','鸡蛋 ×1、莫可油 ×1、岩盐 ×1','Egg ×1 + Moco Oil ×1 + Halite ×1','首次 MND +1','First meal: MND +1']
]],
['东方巫术实验室的酱油','Soy sauce in the Oriental Sorcery Lab','在东方巫术实验室开蓝色宝箱找酱油。海胆可从帆船上的 006 号敌人 Dullahammer 取得，基础掉率 8%。两碗饭各做一次共需四份大米和两份酱油。','Search blue chests in the Oriental Sorcery Lab for Soy Sauce. Dullahammer (006) on the galleon drops Sea Urchin at 8%. Set aside four Rice and two Soy Sauce to prepare both dishes.',[
 ['鸡蛋拌饭','Egg on Rice','鸡蛋 ×1、大米 ×1、酱油 ×1','Egg ×1 + Rice ×1 + Soy Sauce ×1','首次 HP 上限 +20、MND +1','First meal: Max HP +20, MND +1'],
 ['海胆饭','Uni Rice Bowl','大米 ×3、海胆 ×2、酱油 ×1','Rice ×3 + Sea Urchin ×2 + Soy Sauce ×1','首次 HP 上限 +30、INT +2','First meal: Max HP +30, INT +2']
]]
]],
['alchemy','炼金与回复药配方','Alchemy and recovery recipes',[
['基础回复药','Basic recovery','回村找约翰内斯选择炼成。两种基础药初始即可制作。城堡入口的蝙蝠（009）掉小蹼（15%），骨怪 Bone Morte（008）掉融化的骨头（15%）。村里的巨鼠（007）掉鼠尾（10%），入口的 Aello（004）掉怪鸟之泪（8%）。缺以太也可直接打入口的幽灵（005），成品掉率 6%。','Choose Craft with Johannes in Arvantville. Both basic recipes are available immediately. In the Entrance, hunt Bat (009) for Small Webbing (15%), Bone Morte (008) for Melting Bone (15%) and Aello (004) for Monster Bird Tear (8%). Giant Rat (007) in Arvantville drops Rat Tail (10%). Ghost (005) in the Entrance can drop Ether directly (6%).',[['生命药水','Potion','小蹼 ×1、融化的骨头 ×1','Small Webbing ×1 + Melting Bone ×1','回复 50 HP','Restore 50 HP'],['以太','Ether','鼠尾 ×1、怪鸟之泪 ×1','Rat Tail ×1 + Monster Bird Tear ×1','回复 30 MP','Restore 30 MP']]],
['高级回复药','Upgraded recovery','城堡入口第一次打斩月前，在左下通传送点、左上通首领长廊的 2×2 房间，开右上存档点门前的宝箱取得高级回复药配方书。从零制作一瓶高级药，需对应基础药的两种原料各四份。','In the Entrance, locate the 2×2 room with the warp room at lower left and the first Zangetsu fight at upper left. Open the chest outside the upper-right save room for Fine Healing Item/R. Starting from raw materials, gather four of each ingredient in the corresponding basic recipe.',[['高级生命药水','High Potion','生命药水 ×4','Potion ×4','回复 250 HP','Restore 250 HP'],['高级以太','High Ether','以太 ×4','Ether ×4','回复 150 MP','Restore 150 MP']]]
,['终极回复药','Full recovery','终焉之间东南存档点正上方的 2×2 房间里有终极回复药配方书。每瓶需要四瓶高级药，相当于十六瓶基础药，另备三份万能药。分批炼成高级药再合成。','Open the chest in the 2×2 room directly above the southeastern save room in the Hall of Termination for Ultimate Healing Item/R. Make four upgraded bottles in batches from sixteen basic ones, then add three Panaceas.',[
 ['终极生命药水','Ex Potion','高级生命药水 ×4、万能药 ×3','High Potion ×4 + Panacea ×3','回满 HP','Restore all HP'],
 ['终极以太','Ex Ether','高级以太 ×4、万能药 ×3','High Ether ×4 + Panacea ×3','回满 MP','Restore all MP']
]]
]]]
require('./bloodstained-data.cjs')(pages)
require('./bloodstained-recipes.cjs')(pages)
// Link each ingredient to its earliest listed source. Keep later alternatives in the compendium.
const drops = new Map()
const demons = pages.find(page=>page[0]==='demons')[3]
const mapSource=JSON.parse(read('content/games/'+slug+'/map-upstream.json'))
const mapZh=JSON.parse(read('content/games/'+slug+'/map-translations.zh.json'))
const locations=new Map(mapSource.demons.map(demon=>[String(demon.number).padStart(3,'0'),demon]))
const bountyTargets=new Map(require('./bloodstained-quest-chains.cjs').bounties.map(([id,count])=>[id,count]))
const mapAreas=new Map(mapSource.areas.map(area=>[area.id,area.name.en]))
for(const group of demons){
 if(group[5]==='boss') continue
 for(const row of group[4]){
   const id=row[1].slice(0,3)
   for(const drop of row[3].split(', ')){
     const parts=drop.match(/^(.+?)(?: ×[0-9]+)? ([0-9.]+%)$/)
     if(!parts) continue
     const [,name,rate]=parts
     if(!drops.has(name)||drops.get(name).id>id) drops.set(name,{id,rate})
   }
 }
}
const local = require('./bloodstained-local.cjs')
local.addTerms(demons.flatMap(group=>group[4].map(row=>[row[1].slice(4),row[0].slice(4)])))
const guideMenu=require('./bloodstained-menu.cjs')
const allPages = [...pages, ...local.areas, ...local.extras, ...guideMenu.pages]
const urls=[]
for(const en of [false,true]){
 local.setLocale(en)
 const p=en?'/en':'',t=(a,b)=>en?b:a, name=t('血污：夜之仪式','Bloodstained: Ritual of the Night')
 const path=k=>'/games/'+slug+(k?'/'+k:'')+'.html'
 const cover='/assets/catalog/'+slug+'.jpg'
 const template=cheerio.load(read((p+'/games/islets.html').slice(1)).toString())
 const gtm=template('script[data-gamenote-gtm]').toString()+template('noscript').toString()
 for(const [key,a,b,rows] of allPages){
 if(['shards','interactive-map','map-markers','collectible-points'].includes(key))continue
 const route=path(key),url=p+route,title=t(a,b),full=title+' · '+name
 const crumbs=[{label:'GAME NOTE',href:p+'/'},{label:t('攻略','Guides'),href:p+'/games.html'},{label:name,href:p+path('')}]
 if(key)crumbs.push({label:title,href:url})
 const links=allPages.map(([k,x,y])=>'<a href="'+p+path(k)+'"'+(k==='interactive-map'?' target="_blank" rel="noopener noreferrer"':'')+(key===k?' aria-current="page"':'')+'>'+t(x,y)+'</a>')
 const anchor=i=>key==='shards'&&i===0?'early-drops':'step-'+(key==='shards'?i-1:i)
 const columns=['shards','demons'].includes(key)?t(['怪物','物品','碎片'],['Demon','Items','Shard']):t(['成品','材料','效果'],['Item','Ingredients','Effect'])
 const count=key==='demons'?rows.reduce((n,row)=>n+row[4].length,0):0
 const recipePage=['armor','cooking','alchemy','weapons'].includes(key)
 function ingredients(zh,english){
   const names=english.split(' + ')
   const labels=en?names:zh.split('、')
   if(names.length!==labels.length) throw Error('Ingredient mismatch: '+english)
   return labels.map((label,i)=>{
     const material=names[i].split(' ×')[0]
     const source=drops.get(material)
     if(!source) return escape(label)
     return '<a href="'+p+path('demons')+'#demon-'+source.id+'">'+escape(label)+' <small>(#'+source.id+' · '+source.rate+')</small></a>'
   }).join('<br>')
 }
 function entry(a,b,c,d,e,f){
   const demon=key==='demons'?locations.get(b.slice(0,3)):null
   const count=bountyTargets.get(demon?.number)
   const bounty=count?'<br><a href="'+p+path('quest-lindsay')+'#bounty-'+b.slice(0,3)+'">'+t('讨伐任务','Bounty')+' ×'+count+'</a>':''
   const areaNames=(demon?.areas||[]).map(id=>mapAreas.get(id)).filter(Boolean)
   const areaText=areaNames.map(name=>en?name:(mapZh.areas[name]||name)).join(en?', ':'、')
   const mapCell=demon?'<td>'+escape(areaText||t('未记录','Unrecorded'))+'<br><a target="_blank" rel="noopener noreferrer" href="'+p+path('interactive-map')+'?entry=demon-'+demon.number+'">'+t('地图标记','Map markers')+' ('+(demon.rooms||[]).length+')</a></td>':''
   const attrs=key==='demons'?' id="demon-'+b.slice(0,3)+'" data-alias="'+escape([a,b,c,d,e,f,areaText,...areaNames].join(' '))+'"':''
   return '<tr'+attrs+'><td>'+t(a,b)+bounty+'</td>'+mapCell+'<td>'+(recipePage?ingredients(c,d):t(c,d))+'</td><td>'+t(e,f)+'</td></tr>'
 }
 const hint=recipePage?'<p>'+t('材料旁的编号和百分比表示一种获取来源及其基础掉率。点击材料可查看怪物所在区域。','Each linked ingredient shows one demon ID and its base drop rate. Follow the link to see where to farm it.')+'</p>':''
 const areaIndex=local.areas.findIndex(page=>page[0]===key)
 const areaLinks=links.slice(pages.length,pages.length+local.areas.length)
 const directory='<nav class="area-links">'+areaLinks.join('')+'</nav>'
 const navigation=guideMenu.navigation(allPages,links,en)
 const records=key==='items'?local.itemArchive(en,mapSource,mapZh,slug=>p+path(slug)):key==='shard-archive'?local.shardArchive(en,demons,pages.find(page=>page[0]==='shards')[3],slug=>p+path(slug),mapSource,mapZh):key==='weapons'?local.weaponArchive(en,rows,ingredients):key==='armor'?local.armorArchive(en,rows,ingredients):guideMenu.render(key,en,slug=>p+path(slug))||local.extra(key,en)
 const additional=local.supplement(records,en)
 const jump=!['weapons','armor','shards'].includes(key)&&additional&&rows.length?'<a href="#records">'+(en?'View full archive':'跳至'+({weapons:'武器图鉴',armor:'防具与饰品',cooking:'料理图鉴',shards:'碎片图鉴',alchemy:'炼金材料清单'})[key])+'</a>':''
 const baseBody=key?hint+(key==='demons'?'':'<nav>'+rows.map(([x,y],i)=>'<a href="#'+anchor(i)+'">'+t(x,y)+'</a>').join(' · ')+'</nav>')+rows.map(([x,y,z,w,items,kind],i)=>'<h2 id="'+anchor(i)+'">'+t(x,y)+'</h2><article>'+t(z,w)+(items?'<div style="overflow:auto"><table><tr><th>'+columns[0]+'</th>'+(key==='demons'?'<th>'+t('出现区域与地图','Areas and map')+'</th>':'')+'<th>'+(kind==='boss'?t('遭遇地点','Location'):columns[1])+'</th><th>'+columns[2]+'</th></tr>'+items.map(row=>entry(...row)).join('')+'</table></div>':'')+'</article>').join(''):
 '<img width="460" src="'+cover+'" alt="'+name+'"><p>'+t('米莉娅姆普通剧情路线。卡在火车站或血池可按区域查主线，想开水底宝箱先查碎片。主线最后一节含结局剧透。','Miriam’s standard story route. Check the walkthrough for the station and blood pool, or look up shards for submerged chests. The last walkthrough section spoils the ending.')+'</p>'+navigation.home+'<footer><a href="'+p+'/catalog/'+slug+'.html">'+t('游戏图鉴','Game profile')+'</a> · '+t('资料参考','References')+' <a href="https://www.youtube.com/watch?v=eKowkh_id88">100% walkthrough</a> · <a href="https://steamsolo.com/guide/demon-compendium-bloodstained-ritual-of-the-night/">Demon Compendium</a> · <a href="https://bloodstained.fandom.com/wiki/Alchemy_Notes">Alchemy Notes</a> · <a href="https://bloodstained.fandom.com/wiki/Celeste%27s_Key">Celeste’s Key</a> · <a href="https://bloodstained.fandom.com/wiki/Glacial_Tomb">Glacial Tomb</a> · <a href="https://bloodstained.fandom.com/wiki/Recipe_Books">Recipe Books</a> · <a href="https://bloodstained.fandom.com/wiki/Food_Materials">Food Materials</a> · <a href="https://bloodstained.fandom.com/wiki/Supplies">Supplies</a> · <a href="https://www.neoseeker.com/bloodstained-ritual-of-the-night/walkthrough/Entrance">Entrance</a> · <a href="https://www.shacknews.com/article/112698/key-locations-in-bloodstained-ritual-of-the-night">Keys</a> · <a href="https://gamefaqs.gamespot.com/pc/158361-bloodstained-ritual-of-the-night/faqs/77586/body-armor">Body Armor</a> · <a href="https://www.neoseeker.com/bloodstained-ritual-of-the-night/walkthrough/Garden_of_Silence">Garden</a> · <a href="https://www.neoseeker.com/bloodstained-ritual-of-the-night/walkthrough/Dian_Cecht_Cathedral">Cathedral</a> · <a href="https://www.neoseeker.com/bloodstained-ritual-of-the-night/walkthrough/Towers_of_Twin_Dragons">Towers</a> · <a href="https://www.neoseeker.com/bloodstained-ritual-of-the-night/walkthrough/Livre_Ex_Machina">Library</a> · <a href="https://bloodstained.fandom.com/wiki/Kunekune">Kunekune</a> · <a href="https://www.neoseeker.com/bloodstained-ritual-of-the-night/walkthrough/Forbidden_Underground_Waterway">Waterway</a> · <a href="https://bloodstained.fandom.com/wiki/Skill_Shard">Skill Shards</a> · <a href="https://bloodstained.fandom.com/wiki/List_of_enemies_in_Ritual_of_the_Night">Demon list</a> · <a href="https://bloodstained.fandom.com/wiki/Bovine_Plume">Bovine Plume</a> · <a href="https://bloodstained.fandom.com/wiki/Accelerator">Accelerator</a> · <a href="https://www.neoseeker.com/bloodstained-ritual-of-the-night/walkthrough/Den_of_Behemoths">Den of Behemoths</a> · <a href="https://gamefaqs.gamespot.com/pc/158361-bloodstained-ritual-of-the-night/faqs/77586/head-armor">Head Armor</a> · <a href="https://bloodstained.fandom.com/wiki/Drink/R">Drink/R</a> · <a href="https://bloodstained.fandom.com/wiki/Supreme_Dish/R">Supreme Dish/R</a> · <a href="https://bloodstained.fandom.com/wiki/Ultimate_Dish/R">Ultimate Dish/R</a> · <a href="https://bloodstained.fandom.com/wiki/Steel_Equipment/R">Steel Equipment/R</a> · <a href="https://bloodstained.fandom.com/wiki/Weapons">Weapons</a> · <a href="https://bloodstained.fandom.com/wiki/Damascus_Equipment/R">Damascus Equipment/R</a><p>'+t('攻略由 GameNote 编写，游戏及封面版权归原权利人所有。','Guide by GameNote. Game and cover art belong to their respective owners.')+'</p></footer>'
 let body=baseBody
 if(!key){
   const routeLinks=local.areas.map(([id,zh,english],i)=>`<a href="${p+path(id)}"><span>${String(i+1).padStart(2,'0')}</span>${escape(t(zh,english))}</a>`).join('')
   const library=navigation.menu.filter(([id])=>id!=='story'&&id!=='sources').map(([,label,items])=>`<section><h3>${escape(label)}</h3>${items.join('')}</section>`).join('')
   const references=baseBody.slice(baseBody.indexOf('<footer>'))
   body=`<div class="bs-guide-home"><header class="bs-home-hero"><div><h1>${name}</h1><p>${t('扮演米莉娅姆探索恶魔城堡，收集碎片、解锁能力并寻找真结局。攻略涵盖主线推进、装备炼金、支线任务及地图收集。','Explore the demon-infested castle as Miriam, collect shards, unlock abilities and discover the true ending. Find walkthroughs, crafting, side quests and map collectibles.')}</p><a class="bs-home-start" href="${p+path(local.areas[0][0])}">${t('从密涅瓦号帆船开始','Start on Galleon Minerva')} →</a></div><img width="460" height="215" src="${cover}" alt="${name}"></header>
   <section class="bs-home-status"><strong>${t('攻略已完成','Guide complete')}</strong><time datetime="2026-12-18">2026-12-18</time><span>${t('完善地图收集、反馈及图鉴页面。','Map collectibles, feedback and archive pages improved.')}</span><a href="#guide-update">${t('更新详情','Update details')} →</a></section>
   <h2>${t('主线流程','Walkthrough')}</h2><p><a href="${p+path('start')}">${t('新手入门','Getting started')}</a> · <a href="${p+path('walkthrough')}">${t('流程总览与真结局','Route overview and true ending')}</a> · <a href="${p+path('faq')}">${t('卡关排查','Troubleshooting')}</a></p><nav class="bs-home-routes">${routeLinks}</nav>
   <h2>${t('攻略手册','Field guide')}</h2><div class="guide-index bs-home-library">${library}</div>
   <h2>${t('游戏资料','Game information')}</h2><dl class="bs-home-facts"><div><dt>${t('开发商','Developer')}</dt><dd>ArtPlay</dd></div><div><dt>${t('发行年份','Release year')}</dt><dd>2019</dd></div><div><dt>${t('类型','Genre')}</dt><dd>${t('恶魔城类型','Metroidvania')}</dd></div><div><dt>${t('游戏平台（本站收录）','Platform (site catalog)')}</dt><dd>PC</dd></div></dl><p><a href="${p}/catalog/${slug}.html">${t('游戏图鉴与平台资料','Game profile and platform information')}</a> · <a href="https://store.steampowered.com/app/692850/">Steam</a> · <a href="${p+path('sources')}">${t('资料来源','Sources')}</a></p>
   <section id="guide-update"><h2>${t('最近更新','Latest update')}</h2><p>${t('补充隐藏与收集点页面的完整目录与地图定位，接入中英文反馈，并修正碎片系统参数显示。','Added navigation and map links to the collectibles reference, bilingual guide feedback, and corrected shard system parameter labels.')}</p></section>${references}</div>`
 }
 if(areaIndex>=0) body=local.renderArea(local.areas[areaIndex],en)
 else if(['weapons','armor'].includes(key)) body=hint
 else if(key&&!rows.length) body=''
 if(!en && ['walkthrough','shards','demons','quests'].includes(key)){
   const fragment=cheerio.load(body,{},false)
   fragment.root().find('*').contents().each((_,node)=>{if(node.type==='text'&&node.data.trim())node.data=local.localize(node.data,false)})
   body=fragment.html()
 }
 if(!en && areaIndex<0){
   body=body.replaceAll('米涅瓦号','密涅瓦号帆船').replaceAll('寂静花园','幽静花园').replaceAll('恶之桥','邪恶之桥').replaceAll('邪邪恶之桥','邪恶之桥')
 }
 const related=key==='demons'?links[5]:['armor','alchemy','cooking','shards','weapons'].includes(key)?links[4]:''
 const tips=key==='shards'?'<p><a href="'+p+path('demons')+'#demon-063">'+t('水流','Aqua Stream')+'</a> · <a href="'+p+path('demons')+'#demon-084">'+t('牛羽毛','Bovine Plume')+'</a> · <a href="'+p+path('demons')+'#demon-097">'+t('加速','Accelerator')+'</a></p>':key==='secrets'?'<p><a href="'+p+path('demons')+'#demon-066">'+t('侦探之眼','Detective’s Eye')+'</a> · <a href="'+p+path('demons')+'#demon-107">'+t('钥匙房掉落','Locked room drops')+'</a> · <a href="'+p+path('demons')+'#demon-127">'+t('隐藏首领 O.D.','Secret boss O.D.')+'</a></p>':''
 const filter=key==='demons'?'<p>'+t('收录全部 128 个编号（含追加内容首领），按区域列出出现地点、地图标记及常用物品和碎片的基础掉率。末尾首领表含剧情剧透。可用中英文名称或三位编号筛选。中文名称为参考译名，请用图鉴编号核对。','All 128 numbered demons, including the DLC boss, with areas, map markers and selected drop rates. The final boss tables contain spoilers.')+'</p><label>'+t('筛选编号、怪物、物品或碎片','Filter by number, demon, item or shard')+' <input type="search" id="lookup" data-total="'+count+'" placeholder="'+t('如 063、水流、水母','e.g. 063, Aqua Stream')+'"></label> <output for="lookup">' +count+' / '+count+'</output>':''
 const directoryLabel=t("攻略目录","Guide directory")
 const groups=navigation.menu
 const sidebar=`<aside class="classic-sidebar" data-pagefind-ignore="all">
   <a class="classic-brand" href="${p}/">GAME NOTE CLASSIC</a>
   <details open><summary>${directoryLabel}</summary><nav class="classic-nav" aria-label="${directoryLabel}">
   ${links[0]}
   ${groups.map(([id,label,items])=>items.length===1?`<section class="classic-nav-group"><h2>${items[0]}</h2></section>`:`<section class="classic-nav-group"><div class="classic-nav-group-heading"><h2>${label}</h2><button class="classic-group-toggle" type="button" aria-expanded="true" aria-controls="bloodstained-menu-${id}" aria-label="${t("收起","Collapse ")+label}">−</button></div><div class="classic-nav-group-items" id="bloodstained-menu-${id}">${items.join("")}</div></section>`).join("")}
   </nav></details></aside>`
 const dir=url.slice(1,-5)
 fs.mkdirSync(dir,{recursive:true})
 write(dir+'/index.html',`<!doctype html><html lang="${t('zh-CN','en')}" data-theme="classic"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${full} | GAME NOTE</title>
<link rel="canonical" href="${origin+url}"><link rel="alternate" hreflang="zh-CN" href="${origin+route}"><link rel="alternate" hreflang="en" href="${origin+'/en'+route}">
<meta data-pagefind-meta="game[content]" content="${name}"><meta data-pagefind-meta="title[content]" content="${full}">
<script type="application/ld+json" data-breadcrumb-schema>${schema(crumbs)}</script>
<link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/assets/classic.css"><link rel="stylesheet" href="/assets/classic-menu.css"><link rel="stylesheet" href="/assets/classic-language.css"><link rel="stylesheet" href="/assets/khazan.css"><link rel="stylesheet" href="/assets/bloodstained-menu.css"><script src="/assets/classic.js" defer></script><script type="module" src="/assets/guide-feedback.js"></script>
<style>body{margin:0;background:#f4f5fa;color:#182344;font:16px/1.8 system-ui,sans-serif}a{color:#66428d}main img{max-width:100%;height:auto;border-radius:12px}h1{line-height:1.25}h2{font-size:20px;margin:24px 0 8px}main article{padding:18px;background:white;border-left:4px solid #8860ac;margin-bottom:12px;border-radius:6px}main article a{font-weight:bold}footer{margin-top:36px;font-size:14px}table{width:100%;text-align:left;margin-top:16px;border-collapse:collapse}th,td{padding:8px;border-bottom:1px solid #ddd;white-space:nowrap}.bloodstained-shell .guide-tools{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.bloodstained-shell .classic-main{min-width:0;overflow-wrap:anywhere}main input{font:inherit;max-width:100%;padding:4px 8px;border-radius:6px;border:1px solid #80689a;box-sizing:border-box}main nav{margin-top:16px}main td a{font-weight:500;text-underline-offset:3px}main td small{white-space:nowrap}tr:target{background:#f2e8ff}main nav a{display:inline-block;max-width:100%}main tr[hidden],main [hidden]{display:none}main td{white-space:normal;min-width:8em}main td:first-child{font-weight:600}
.route-map-preview{max-width:720px;margin:20px 0;border:1px solid #d5dee8;padding:10px;border-radius:6px;background:#fff}.route-map-preview img{display:block;width:100%;height:auto}.route-map-preview figcaption{padding:8px 0 0;font-size:14px;color:#53667c}.guide-index{display:grid;gap:14px;margin:18px 0}.guide-index>section,.guide-index>a{padding:12px;background:white;border-left:3px solid #8860ac}.guide-index h2{margin:0 0 6px}.guide-index>a{font-weight:700}.area-links{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:6px;margin:18px 0}
.area-links a{padding:8px 12px;background:#e4edf6;border-radius:4px}
.guide-records{padding-top:14px}.guide-records [hidden]{display:none}.local-entry{margin:18px 0;overflow-wrap:anywhere}
.local-entry h3{font-size:18px;margin:0 0 7px;color:#254e79;line-height:1.5}
.record-card{background:#fff;border:1px solid #d5dee8;border-left:3px solid #8860ac;border-radius:6px;padding:13px 17px;overflow-wrap:anywhere}
.record-card>p{margin:0 0 8px}
.record-card>p:last-child{margin-bottom:0}
.record-field{display:grid;grid-template-columns:minmax(88px,128px) minmax(0,1fr);gap:12px;margin:0;padding:9px 0;border-bottom:1px solid #e4eaf1}
.record-field:last-child{border-bottom:0}
.record-field dt{color:#53667c;font-size:14px;font-weight:700}
.record-field dd{min-width:0;margin:0;color:#182344}
.record-field p{margin:0}
.record-card ul{padding-left:1.25em;margin:0}
.local-entry>a{display:inline-block;margin:6px 0 0}
.guide-records>h2{border-bottom:2px solid #d5dee8;padding-bottom:8px;margin-top:32px}
.guide-records input[type="search"]{width:min(270px,100%);max-width:100%}
@media(max-width:600px){.record-field{grid-template-columns:minmax(0,1fr);gap:3px}.record-card{padding:10px 13px}.guide-records label{display:block}}
</style></head>
<body data-theme="classic">${gtm}<a class="classic-skip" href="#main">${t("跳到正文","Skip to content")}</a><div class="classic-shell khazan-classic-shell bloodstained-shell">${sidebar}
<div class="classic-main"><div class="guide-tools" data-pagefind-ignore>${breadcrumb(crumbs,'classic')+language(route,en)}</div><main id="main" data-pagefind-body>${key?`<h1>${title}</h1>`:""}${key==='walkthrough'?directory:''}${jump}${tips}${filter}${body}<div id="records">${additional}</div>${areaIndex>=0?'<nav class="area-links">'+[areaLinks[areaIndex-1],links[1],areaLinks[areaIndex+1]].filter(Boolean).join('')+'</nav>':''}${related?'<p>→ '+related+'</p>':''}</main></div></div>
<script>
const recordSearch=document.querySelector('.record-search')
if(recordSearch){
  const container=recordSearch.closest('.guide-records')
  const entries=[...container.querySelectorAll('.local-entry')]
  const titles=[...container.querySelectorAll('h2')]
  function filterEntries(){
    const query=recordSearch.value.toLowerCase().trim()
    let matches=0
    for(const entry of entries){
      entry.hidden=!(entry.textContent+' '+(entry.dataset.search||'')).toLowerCase().includes(query)
      if(!entry.hidden)matches++
    }
    for(const title of titles){
      let next=title.nextElementSibling
      while(next?.hidden && next.matches('.local-entry')) next=next.nextElementSibling
      title.hidden=!next?.matches('.local-entry')
    }
    container.querySelector('output').textContent=matches+' / '+entries.length
  }
  recordSearch.addEventListener('input',filterEntries)
  filterEntries()
}
const lookup=document.getElementById('lookup')
if(lookup)lookup.oninput=()=>{
 const query=lookup.value.trim().toLowerCase()
 let count=0
 document.querySelectorAll('main article').forEach(article=>{
   const heading=article.previousElementSibling
   const before=count
   article.querySelectorAll('tr:has(td)').forEach(row=>{
     row.hidden=/^[0-9]{3}$/.test(query)?row.id!=="demon-"+query:!row.dataset.alias.toLowerCase().replaceAll('’',"'").includes(query.replaceAll('’',"'"))
     if(!row.hidden)count++
   })
   heading.hidden=article.hidden=before===count
 })
 document.querySelector('output').textContent=count+' / '+lookup.dataset.total
}
document.querySelectorAll('a[hreflang]').forEach(a=>a.onclick=()=>a.hash=location.hash)
</script></body></html>`)
 urls.push(origin+url)
 }
 for(const file of [en?'en/index.html':'index.html',p.slice(1)+(en?'/':'')+'games/index.html']){
 const html=read(file)
 const href=p+path('')
 const tags=t(['主线流程','地图','怪物图鉴','碎片','配方','支线'],['Walkthrough','Maps','Demons','Shards','Recipes','Quests'])
 const linkAttrs=`href="${href}" target="_blank" rel="noopener noreferrer"`
 const description=t('探索恶魔城堡，收集碎片解锁新路线，寻找隐藏房间与真结局。','Explore the castle, collect shards to open new routes and uncover hidden rooms and the true ending.')
 const card=`<article class="game-card"><a class="game-cover-link" ${linkAttrs}><img src="${cover}" alt="${name}" loading="lazy"></a><div class="game-copy"><div class="card-topline"><span class="status status--complete">${t("已完成","Complete")}</span></div><h3><a ${linkAttrs}>${name}</a></h3><p>${description}</p><div class="section-tags">${tags.map(tag=>`<span>${tag}</span>`).join("")}</div><a class="text-link" ${linkAttrs}>${t("打开攻略档案","Open guide")} <b>→</b></a></div></article>`
 const marker='<article class="game-card">'
 const current=html.match(/<article class="game-card">[\s\S]*?<\/article>/g)?.find(entry=>entry.includes(href))
 write(file,current?html.replace(current,card):html.replace(marker,card+marker))
 }
}
for(const prefix of ['', 'en/']){
 const old=prefix+'games/'+slug+'/shards'
 const target='/'+prefix+'games/'+slug+'/shard-archive.html'
 const redirect='<html lang="'+(prefix?'en':'zh-CN')+'"><head><meta charset="utf-8"><title>'+(prefix?'Shard archive | Bloodstained: Ritual of the Night':'碎片图鉴 | 血污：夜之仪式')+' | GAME NOTE</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url='+target+'"><link rel="canonical" href="'+origin+target+'"></head><body><main><a href="'+target+'">'+(prefix?'Shard archive':'碎片图鉴')+'</a></main></body></html>'
 write(old+'.html',redirect)
 write(old+'/index.html',redirect)
}
const xml=read('sitemap.xml').replace(/<url><loc>https:\/\/gamenote\.cc\/(?:en\/)?games\/bloodstained-ritual-of-the-night\/shards\.html<\/loc><\/url>\s*/g,'')
write('sitemap.xml',xml.replace('</urlset>',urls.filter(u=>!xml.includes('<loc>'+u+'</loc>')).map(u=>'<url><loc>'+u+'</loc></url>\n').join('')+'</urlset>'))
