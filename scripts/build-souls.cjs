const fs=require('node:fs'),{load}=require('cheerio')
const routes={
1:`asylum burg parish parish_int|敲响上钟|The upper bell|第一次遇见不死院魔人，走左门拿装备，再从高台落下攻击。到祭祀场后沿崖边石阶上行，别先闯墓地。击败牛头恶魔后，从飞龙桥中段下楼踢落梯子。沿桥下进入教区，先开教堂电梯，再找安德烈把普通武器强化到 +5。屋顶第二只石像鬼落地时集中打掉第一只，爬塔拉杆。|Escape left past the Asylum Demon, collect your gear and plunge from above. Climb the cliff stairs at Firelink. After Taurus, descend halfway across the drake bridge and kick down the ladder. Take the underside to the Parish, start the church lift and upgrade a regular weapon to +5 at Andre. Finish the wounded Gargoyle first, then climb the tower and pull the lever.
lowerburg depths blight_u blight_s quelaag|下层钥匙与第二口钟|The lower bell|在教区铁闸附近捡下层钥匙，回飞龙桥靠太阳骑士的一端开门。羊头恶魔房内冲上左侧楼梯，先清狗。用胜利取得的钥匙进入底层，在屠夫旁开箱拿大块余烬。打倒贪食魔龙后从商人旁的大门进病村，沿火把找梯子。沼泽石洞休整后去白色蛛巢，避开熔岩打克拉格，穿过战场敲钟。|Loot the Basement Key near the Parish portcullis. Unlock the bridge door by Solaire. Run up the left stairs in Capra’s arena and kill the dogs. Use his key to enter the Depths and take the Large Ember by the butcher. Defeat the Gaping Dragon, open the gate near the merchant and follow torches down ladders. Rest in the swamp tunnel, cross to the white nest and fight Quelaag on dry ground. Ring the bell beyond her.
sens_u sens_r anor anor_c|古城机关与王器|Sen’s Fortress and the Lordvessel|从安德烈上方篝火出发，穿过塞恩古城前往王城。双首领的击杀顺序和王器安放时机都会影响收集。|Start above Andre and cross Sen’s Fortress to Anor Londo. Check the duo’s kill order and Lordvessel placement before committing.
garden newlondo the_abyss|小隆德排水与四王|Draining New Londo and the Four Kings|取得王器即可向英果德领取封印钥匙。若想加入吸魂鬼，先别安放王器。排水会永久改变本周目的地形，战败后不必重复开闸。|Obtain the Lordvessel to claim the Key to the Seal. Leave the vessel unplaced to meet Kaathe. The floodgates stay open after death for the rest of this cycle.
archives crystal catacombs tomb|白龙与墓王|Seath and Nito|安放王器后，两条路线可任选先后。白龙路线从王城出发，墓王路线从传火祭祀场出发。|After placing the Lordvessel, tackle these routes in either order. Start from Anor Londo for Seath or Firelink for Nito.
demons izalith kiln|混沌温床与最终选择|Bed of Chaos and the finale|建议顺序为恶魔遗迹、废都、传火祭坛、初始之火的火炉。想救索拉尔，先处理红眼虫。交齐王魂后仍能自由探索，击败葛温后只能选择结局。|Follow Demon Ruins, Lost Izalith, Firelink Altar and the Kiln. Deal with the red-eyed bug early to save Solaire. You can explore after offering the souls, but defeating Gwyn commits you to an ending.
basin sanctuary_garden oolacile_sanctuary royal_wood oolacile_township chasm_of_the_abyss|乌拉席露 DLC 全流程|Oolacile DLC walkthrough|请在击败葛温前完成。主线依次挑战灵庙圣兽、亚尔特留斯与马努斯。黑龙为可选首领，取得纹章钥匙后可折返挑战。|Finish before killing Gwyn. The main path leads through the Sanctuary Guardian, Artorias and Manus. Return for optional Kalameet after obtaining the Crest Key.`,
3:`FS HWL US RS|高墙与不死聚落|High Wall to the Settlement|拔剑挑战古达，变身时用火焰壶。把螺旋剑插入祭祀场中央，传送高墙。教堂向艾玛拿小环旗，打冷冽谷的玻尔多时贴后腿，连续冲锋结束再喝药。崖边举旗到聚落。在巨人塔启动升降机后跳开，等另一层平台下来，乘下行平台经冰骑士抵达活祭品之路。|Pull the sword from Gundyr and save firebombs for the transformation. Plant the sword at Firelink and warp to the High Wall. Take Emma’s banner in the chapel. Stay behind Vordt and heal after the charge sequence. Raise the banner outside. At the giant’s tower swap lift platforms by stepping on and off, then ride down past the Outrider Knight to the Road.
RS CD FK|小人偶与三座烽火|Small Doll and three flames|从磔罚森林分两路。先沿废墟打结晶老者，追踪发射紫色法术的本体。经墓地到幽邃教堂，打开净身小教会两侧捷径。主教群先打红光附身者，第二阶段集中攻击大主教，拿到小人偶。回森林从两名流放者身后下梯，循高塔找三处石台熄火。大门开启后打深渊监视者，红眼个体出现时先让他们互斗。|Split at Crucifixion Woods. Follow the ruins to the Crystal Sage and track the purple spells to the real caster. Cross the graveyard and open both Cleansing Chapel shortcuts. Target the red aura among the Deacons, then focus the Archdeacon for the Small Doll. Return to the woods and descend behind the two Exiles. Find the three raised altars under towers and extinguish each flame. Beyond the gate let the red-eyed Watcher distract the others.
CC IBV AL|地下墓地到吞噬神明者|Catacombs to Aldrich|监视者战场后下楼，过吊桥后触碰杯子。沃尼尔战优先打他单独佩戴一只手镯的手，再破另两只，别追进黑雾。带小人偶过桥到冷冽谷，从离街废屋附近的水域进下水道，经厨房回城。开教宗门前电梯捷径，分身出现时观察它预演的招式。战后穿过巨人庭院、屋顶和旋梯到亚诺尔隆德。艾尔德利奇二阶段放箭时持续绕场跑。|Descend behind the Watchers and touch the goblet past the bridge. Break Wolnir’s lone bracelet first, then the pair. Stay out of the fog. Cross into Irithyll with the doll. Enter the sewer near Distant Manor and pass the kitchen. Unlock the shortcut before Pontiff and watch his phantom preview attacks. Cross the giant courtyard and rooftops to the rotating stairs. At Aldrich keep running through the second phase arrow rain.
ID PC|地下监牢与巨人尤姆|Dungeon and Yhorm|回离街废屋沿楼梯下行。用墙角切断狱卒视线，等生命上限恢复再补血。过巨人脚边通道，经狱卒大厅外的石桥进入罪业之都。爬下篝火塔楼，顺桥进王座厅。冲到王座旁捡风暴管束者，双持按住战技键蓄满，再接重攻击释放，趁尤姆跪倒继续蓄力。|Descend from Distant Manor. Break the jailers’ line of sight and wait for maximum HP to recover before healing. Pass the giant and cross the bridge beyond the jailer hall. Descend the bonfire tower and follow the bridge into the throne room. Grab Storm Ruler by the throne. Two-hand it, hold the skill until charged, then use a heavy attack. Charge again while Yhorm kneels.
LC GA FS|舞娘、双王子与初火|Dancer, Princes and the Flame|三位薪王倒下后回高墙教堂，取得水盆放到雕像前。舞娘拔第二把剑时退到柱后等连转结束。上梯直行进城，过双龙桥击败猎龙铠甲，在大书库门口拿钥匙。浸蜡穿过书架手臂，过屋顶开电梯。双王子二阶段绕后同时砍到背上的弟弟，复活时先打弟弟再躲光爆。回祭祀场归还柴薪，与防火女交谈并在篝火休息，前往初始火炉击败薪王们的化身。|After three Lords return to the High Wall chapel and place the basin. Wait behind a pillar through the Dancer’s spinning combo. Climb straight into the castle, pass the dragons and defeat Dragonslayer Armour. Take the Archives key outside. Dip in wax to pass cursed hands and unlock the lift beyond the roofs. Hit both Princes from behind. Punish Lothric during revival and dodge the blast. Return the cinders to their thrones, speak to the Fire Keeper and rest to reach the Kiln and Soul of Cinder.
CKG UG AP ID|隐藏区域与灭火结局|Hidden zones and the End of Fire|舞娘梯顶左转进妖王庭院，击败妖王后拾取踏上古龙道路动作。击打尽头宝箱后墙进入无主墓地。打败英雄古达，在黑暗祭祀场伊莉娜原位置的幻墙后取防火女眼眸。交给防火女并同意灭火，最终战后用篝火旁召唤符等待结束。另可在监牢面朝群山的龙人雕像旁使用动作，保持姿势进入古龙顶端。|Turn left above the Dancer. Defeat Oceiros and collect Path of the Dragon. Strike the wall behind the chest for Untended Graves. Pass Champion Gundyr and reveal the wall at Irina’s usual spot in dark Firelink. Give the Eyes to the Fire Keeper and accept her proposal. After the final battle use her sign by the fire and wait. For Archdragon Peak hold the gesture beside the seated dragon figure overlooking the mountains in the dungeon.
CD PWA DH RC|绘画世界与环印城 DLC|Painted World and Ringed City|净身小教会与盖尔交谈触摸画布。过吊桥开礼拜堂篝火，从鸦村绕上雪山，进苍蝇地下室转动机关，回礼拜堂挑战芙莉德。第二阶段集中打神父，留药应对第三阶段。胜利后从新篝火或从初始火炉旁传送到聚集地。恶魔王子战先盯燃烧的近战目标，击败后在崖边举小环旗进入环印城，利用墓碑躲箭，穿过沼泽和共用墓地，经教堂之枪抵达费莲诺尔寝室，触碰蛋壳前往盖尔战。|Touch the scrap with Gael at Cleansing Chapel. Cross the bridge, light the chapel fire and loop through Corvian Settlement and Snowy Mountain Pass. Turn the wheel in the fly basement. Return to Friede, focus Father Ariandel in phase two and save healing for phase three. Warp to the Dreg Heap after Friede or from the Kiln. Watch the burning melee demon first. After Demon Prince raise the banner at the cliff. Shelter behind graves, cross the swamp and Shared Grave, defeat the Spear and touch the shell in Filianore’s chamber to reach Gael.`
}
global.window={GAMENOTE_ROUTES:require('../assets/routes.js')}
require('../assets/content.js')
const urls=[]
for(const n of [1,3]){
 require('../assets/soul'+n+'/maps-data.js')
 const {maps,categories,game,gameZh}=window.MAPS_DATA
 if(n===1){
  const points=require('./lib/souls-lordran-points.cjs')
  const remaining=new Set(Object.keys(points))
  for(const m of maps)for(const o of m.markers){
   if(!remaining.has(o.id))continue
   const [x,y]=points[o.id]
   if(x<0||x>=m.width||y<0||y>=m.height)throw Error('Outside map: '+o.id)
   Object.assign(o,{x,y})
   remaining.delete(o.id)
  }
  if(remaining.size)throw Error('Unmatched locations: '+[...remaining])
 }
 require('./lib/souls-map-zh.cjs')(n,maps,categories)
 for(const en of [false,true]){
 const t=(a,b)=>en?b:a, name=o=>t(o.nameZh,o.name),title=t(gameZh,game)
 const prefix=t('','/en'),slug='dark-souls-'+n,root=prefix+'/games/'+slug
 const url=k=>root+(k?'/'+k:'')+'.html'
 const link=(k,l)=>`<a href="${url(k)}"${k==='world-map'?' target="_blank" rel="noopener"':''}>${l}</a>`
 const atlas=maps.map(m=>['map-'+m.id,name(m)])
 const routeDetails={}
 const steps=routes[n].split('\n').map((line,i)=>{
 const [ids,z,e,zh,eng]=line.split('|')
 return ['route-'+(i+1),t(z,e),t(zh,eng),ids.split(' ').map(id=>atlas.find(a=>a[0]==='map-'+id))]
 })
 const list=rows=>rows.map(([k,l])=>link(k,l)).join('')
 const world=t('全域交互地图','World atlas')
 const archive=t('交互地图','Interactive maps'),guide=t('主线与支线','Walkthrough'),home=t('攻略首页','Guide home')
 const equipment=t('装备图鉴','Equipment')
 const gear=[['weapons',t('武器','Weapons'),t('基础物理攻击 · 力量/敏捷 · 重量','Base physical attack · STR/DEX · Weight')],
 ['shields',t('盾牌','Shields'),t('物理减伤 · 力量 · 重量','Physical block · STR · Weight')],
 ['armor',t('防具套装','Armor sets'),t(n===1?'整套物防 · 强韧 · 重量':'整套物理减伤 · 强韧 · 重量',n===1?'Set defense · Poise · Weight':'Set absorption · Poise · Weight')],
 ['rings',t('戒指','Rings'),t('佩戴效果','Effect')]]
 if(n===3)gear.push(['boss-spells',t('首领法术','Boss spells'),t('智力 · 信仰 · 记忆空格','INT · FTH · Slots')])
 const gearLinks=new Map()
 const library=require('./lib/souls-library.cjs')[n]
 gear.push(['headgear',t('头部散件','Headgear'),t(n===1?'物防 · 强韧 · 重量':'物理减伤 · 强韧 · 重量',n===1?'Defense · Poise · Weight':'Absorption · Poise · Weight')],
 ['spells',n===1?t('全法术图鉴','All spells'):t('常用法术','Core spells'),t('智力 · 信仰 · 空格 · '+(n===1?'使用次数':'专注值'),'INT · FTH · Slots · '+(n===1?'Casts':'FP'))])
 const ringRanks=new Map()
 const local=s=>s.split('/')[+en]
 const normalize=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'')
 const manual=[['boss-souls',n===1?t('首领武器获取说明','Boss weapon crafting'):t('首领灵魂兑换','Boss soul exchange')],['upgrades',n===1?t('强化与余烬规则','Upgrade and ember rules'):t('强化与质变规则','Upgrade and infusion rules')]]
 const honor=require('./lib/souls-lordran-honor.cjs')
 const honorItems=new Map()
 const itemPages=new Map()
 manual.push(['achievements',t('全成就攻略','Achievements')])
 const recipes=require('./lib/souls-exchange.cjs')[n].split('\n').map(row=>{
 const [area,z,e,...fields]=row.split('|')
 const options=[]
 const width=n===1?2:3
 if(fields.length%width)throw Error(row)
 for(let i=0;i<fields.length;i+=width){
 options.push({zh:fields[i],en:fields[i+1],key:normalize(fields[i+1].split(' (')[0]),text:t(fields[i],fields[i+1]),cost:Number(fields[i+2])})
 }
 return {area,z,e,label:t(z,e),options,id:'soul-'+normalize(e)}
 })
 const groups=[...require('./lib/souls-gear.cjs')[n]]
 if(n===3)groups.push('')
 groups[0]+='\n'+library.gear[0]
 groups[1]+='\n'+library.gear[1]
 groups.push(library.gear[2],library.spells)
 for(const row of require('./lib/souls-boss-items.cjs')[n].split('\n')){
  const [category,english,stats,zhUse,enUse]=row.split('|')
  const key=normalize(english)
  const recipe=recipes.find(r=>r.options.some(o=>o.key===key))
  if(!recipe||!enUse)throw Error(row)
  const option=recipe.options.find(o=>o.key===key)
  const zh=option.zh.split('（')[0]
  const base=option.zh.slice(zh.length)
  const source=n===1
   ?`带${recipe.z}${recipe.area==='sens_r'?'':'的灵魂'}和${base.slice(1,-1)}${english.endsWith('Catalyst')?'':' +10'}到王城巨人铁匠处，支付 5000 魂。/At the Giant Blacksmith spend 5,000 souls and use ${recipe.area==='sens_r'?recipe.e:'the soul of '+recipe.e} with ${english.endsWith('Catalyst')?'':'a +10 '}${option.en.slice(english.length+2,-1)}.`
   :`在传火祭祀场找鲁道斯炼成。灵魂来源为${recipe.z}，${option.cost?'另付 '+option.cost+' 魂':'无需额外支付'}。/Transpose at Ludleth in Firelink. Soul source: ${recipe.e}. ${option.cost?'Additional cost: '+option.cost+' souls.':'No extra souls required.'}`
  groups[category]+=(groups[category]?'\n':'')+[recipe.area,zh,english,stats,zhUse+'/'+enUse,source].join('|')
 }
 if(n===3)groups[0]+="\nGA|双王子大剑|Twin Princes' Greatsword|126 · 22/14 · 9.5|另有火伤 83。架势轻击发出光束，重击释放火焰。/Adds 83 fire. Use the stance light attack for a beam or the heavy attack for flames.|带洛里安大剑和洛斯里克圣剑到鲁道斯处合成，两把剑都会消耗，无需再付魂。/Give Ludleth both Lorian’s Greatsword and Lothric’s Holy Sword. Both are consumed with no extra fee."
 const lordran=require('./lib/souls-lordran-spells.cjs')
 if(n===1)groups[groups.length-1]+='\n'+lordran.rows.join('\n')
 const spellGroup=s=>lordran.schools.has(s)?lordran.schools.get(s):['Soul Arrow','Great Soul Arrow','Heavy Soul Arrow','Great Heavy Soul Arrow','Magic Weapon','Aural Decoy','Cast Light','Hidden Body','Fall Control','Spook'].includes(s)?0:['Heal','Homeward','Heal Aid','Tears of Denial','Lightning Spear','Great Lightning Spear','Great Heal','Force'].includes(s)?1:2
 groups[groups.length-1]=groups.at(-1).split('\n').sort((a,b)=>spellGroup(a.split('|')[2])-spellGroup(b.split('|')[2])).join('\n')
 const shields=require('./lib/souls-lordran-shields.cjs')
 const shieldItems=[]
 if(n===1)groups[1]+='\n'+shields.additions.join('\n')
 const swords=require('./lib/souls-lordran-swords.cjs')
 const swordItems=[]
 if(n===1)groups[0]+='\n'+swords.rows
 const books=groups.map((raw,i)=>raw.split('\n').map(row=>{
 let [area,zh,english,value,use,location,...alternatives]=row.split('|')
 if(gear[i][0]==='spells'){
  const [z,e]=[['魔法','Sorcery'],['奇迹','Miracle'],['咒术','Pyromancy']][spellGroup(english)]
  const [a,b]=use.split('/')
  const pack=n===1&&lordran.dlc.has(english)?'DLC · ':''
  use=pack+z+' · '+a+'/'+pack+e+' · '+b
 }
 const m=maps.find(m=>m.id===area)
 if(!m||!location||[use,location,...alternatives,...(i===3?[value]:[])].some(s=>s.split('/').length!==2)) throw Error(row)
 const mapName=english==="Gough's Greatbow"?'Hawkeye Gough':english
 const matches=maps.filter(a=>a===m || (english==='Covetous Gold Serpent Ring' && a.id==='PC'))
 .flatMap(a=>a.markers).filter(o=>o.title.split(' (')[0].split(/\+(?!\d)/).some(part=>normalize(part)===normalize(mapName)))
 const marker=matches.find(o=>m.markers.includes(o))
 const anchor=english.toLowerCase().replaceAll("'",'').replace(/[^a-z0-9]+/g,'-')
 const href=url(gear[i][0])+'#'+anchor
 let shieldInfo=''
 if(n===1&&i===1){
  const [family,...values]=shields.stats[english]
  shieldItems.push({family,values,href,name:t(zh,english)})
  value=shields.base(english)
  const [,magic,fire,lightning,stability]=values
  shieldInfo='<p>'+t('魔力 '+magic+'% · 火焰 '+fire+'% · 雷电 '+lightning+'% · 抵挡力 '+stability,'Magic '+magic+'% · Fire '+fire+'% · Lightning '+lightning+'% · Stability '+stability)+'</p>'
 }
 if(n===3&&i===3)ringRanks.set(english,{href,label:t(zh,english),effect:local(value)})
 if(itemPages.has(normalize(english)))throw Error(english)
 itemPages.set(normalize(english),href)
 const recipe=recipes.find(r=>r.options.some(o=>o.key===normalize(english))) || (english==="Twin Princes' Greatsword"&&recipes.find(r=>r.e==="Twin Princes"))
 const tracked=n===1&&honor.required.has(anchor)
 const back=recipe?' · <a href="'+url('boss-souls')+'#'+recipe.id+'">'+manual[0][1]+'</a>':''
 if(tracked)honorItems.set(anchor,{name:t(zh,english),href,routes:[location,...alternatives].map(local),back})
 for(const point of matches){
 if(!gearLinks.has(point))gearLinks.set(point,[])
 gearLinks.get(point).push({href,info:[location,...alternatives].map(local).join(" "),label:t(zh,english)})
 }
 const target=url('map-'+area)+(marker?'#'+marker.id:'')
 const farm=n===1&&require('./lib/souls-lordran-farming.cjs').targets[anchor]
 const trade=n===1&&({pursuers:"manus",sack:"sack","demons-great-hammer":"sack","old-witchs-ring":"maggot","sunlight-maggot":"maggot","ring-of-fog":"lantern","ring-of-favor-and-protection":"crown","xanthous-set":"crown","ring-of-sacrifice":"humanity","rare-ring-of-sacrifice":"twins","ring-of-the-sun-princess":"princess"})[anchor]
 const quest=n===1&&({'resist-curse':'ingward#shop','jagged-ghost-blade':'ingward#bridge','gold-tracer':'ciaran#choice','dark-silver-tracer':'ciaran#choice','lords-blade-ciarans-set':'ciaran#choice','goughs-greatbow':'gough#bow','hawkeye-goughs-set':'gough#bow','obsidian-greatsword':'gough#dragon','chesters-set':'chester#return','bellowing-dragoncrest-ring':'griggs#shop','lingering-dragoncrest-ring':'griggs#shop','slumbering-dragoncrest-ring':'griggs#hollow',hush:'griggs#hollow','black-sorcerer-set':'griggs#hollow','crescent-axe':'patches#shop','cleric-set':'patches#shop','crown-of-dusk':'dusk#crown','antiquated-set':'dusk#crown','stone-greatsword':'shiva#shop','dark-wood-grain-ring':'shiva#shop','east-wood-grain-ring':'shiva#shop','dingy-set':'lautrec#orb','set-of-favor':'lautrec#armor','ring-of-favor-and-protection':'lautrec#invade','iron-flesh':'pyromancers#shop','flash-sweat':'pyromancers#shop','fire-tempest':'pyromancers#tempest',replenishment:'reah#pit','great-heal':'reah#miracles','wrath-of-the-gods':'reah#miracles','magic-barrier':'reah#miracles','emit-force':'siegmeyer#force','pierce-shield':'siegmeyer#moss','tiny-beings-ring':'siegmeyer#knights','speckled-stoneplate-ring':'siegmeyer#pit','white-dragon-breath':'logan#breath','big-hats-set':'logan#chest','sunlight-maggot':'solaire#bug','iron-and-sun-set':'solaire#reunion'})[anchor]
 const sword=n===1&&i===0?swords.family.get(english):null
 if(sword)swordItems.push({key:sword,href,name:t(zh,english)})
 const ranged=/Greatbow$/i.test(english)?'greatbow':/(Crossbow|Arbalest|Avelyn)$/i.test(english)?'crossbow':/bow$|^Black Bow of Pharis$/i.test(english)?'bow':''
 return `<section class="gear-entry"${sword?' data-sword="'+sword+'"':''}${n===1&&gear[i][0]==='spells'?' data-school="'+spellGroup(english)+'" data-pack="'+(lordran.dlc.has(english)?'dlc':'base')+'"':''}${i===0&&ranged?' data-ranged="'+ranged+'"':''} data-keywords="${zh} ${english} ${m.nameZh} ${m.name}" id="${anchor}"><h2><a href="${href}">${t(zh,english)}</a></h2><div class="soul-card"><div class="gear-stat">${gear[i][2]}<br><strong>${i===3?local(value):value}</strong></div>${shieldInfo}${n===1&&gear[i][0]==='armor'?require('./lib/souls-lordran-armor.cjs')(english,value,t):''}<p>${local(use)}</p><p><b>${t('获取方式','Acquisition')}</b> ${alternatives.length?'':'· '+local(location)}</p>${alternatives.length?'<ul>'+[location,...alternatives].map(s=>'<li>'+local(s)+'</li>').join('')+'</ul>':''}<a href="${target}" target="_blank" rel="noopener">${marker&&mapName!==english?t('查看角色清单','View NPC entry'):marker?t('定位到地图','Locate on map'):t('查看区域','Area map')} · ${name(m)} →</a>${back}${farm?' · <a href="'+url('farming')+'#'+farm+'">'+t('获取路线','Farming guide')+'</a>':''}${trade?' · <a href="'+url('snuggly')+'#'+trade+'">'+t('鸟巢交换','Snuggly trade')+'</a>':''}${quest?' · <a href="'+url("npc-"+quest.split("#")[0])+"#"+quest.split("#")[1]+'">'+t("人物支线","NPC quest")+"</a>":""}${tracked?' · <a href="'+url('knights-honor')+'#'+anchor+'">'+t('骑士的名誉','Knight’s Honor')+'</a>':''}${n===1&&['Crown of Dusk','Crown of the Dark Sun',"Pharis's Hat"].includes(english)?' · <a href="'+url('armor')+'#'+(english==="Pharis's Hat"?'hunter-set':english==='Crown of Dusk'?'antiquated-set':'moonlight-set')+'">'+t('整套属性','Full set stats')+'</a>':''}${n===1&&english.endsWith('Catalyst')?' · <a href="'+url('casting-tools')+'#'+anchor+'">'+t('施法属性','Casting stats')+'</a>':''}</div></section>`
 }))
 if(n===1)manual.push(['casting-tools',t('施法工具','Casting tools')])
 if(n===1)manual.push(['knights-honor',t('骑士的名誉收集清单','Knight’s Honor checklist')])
 const forgeLabel=t('强化与质变','Upgrades and infusions')
 const forgePages=n===3?[manual[1],['embers',t('铁匠与余烬','Blacksmith and coals')],['materials',t('强化石获取方式','Upgrade material sources')],['gems',t('质变宝石获取方式','Infusion gem sources')],['slabs',t('十五块原盘收集路线','Fifteen slab routes')],manual[0]]:[manual[1],['embers',t('铁匠与余烬','Blacksmiths and embers')],['materials',t('强化石获取方式','Upgrade material sources')],['slabs',t('九块原盘收集路线','Nine slab routes')],manual[0],['magic-upgrades',t('魔法武器强化','Magic weapon upgrades')],['pyromancy-upgrades',t('咒术强化','Pyromancy upgrades')]]
 const forgeIndex='<div class="sgrid">'+list(forgePages)+'</div>'
 const merchantPage=['merchants',t('商人','Merchants')]
 const manualOrder=n===1?[manual[3],merchantPage,manual[2],manual[4]]:[manual[2]]
 const gearIndex='<div class="sgrid">'+gear.map(([k,l],i)=>link(k,l+' · '+books[i].length)).join('')+list(manualOrder)+'</div>'
 const ordered=[...new Set([...steps.flatMap(s=>s[3]),...atlas])]
 const quests=n===1?require('./lib/souls-lordran-quests.cjs')({t,url,name,maps}):[]
 const questLabel=t('人物支线','NPC quests')
 const questGrid=areas=>{
  const matches=areas?quests.filter(q=>areas.some(([k])=>q[3].has(k))):quests
  return matches.length?'<h2>'+questLabel+'</h2><div class="sgrid">'+list(matches)+'</div>':''
 }
 const collections=n===1?[['start',t('开荒路线与双钟','First steps and both bells')],['builds',t('职业加点与流派搭配','Classes and builds')],['discovery',t('道具发现率','Item Discovery')],['farming',t('敌人掉落与刷取路线','Enemy drops and farming')],['hidden-areas',t('隐藏区域与密室','Hidden areas and rooms')],['hidden-bonfires',t('隐藏篝火','Hidden bonfires')],['keys',t('重要钥匙与开门路线','Key locations and locked doors')],['estus',t('防火女灵魂与原素瓶','Fire Keeper Souls and Estus')],['snuggly',t('鸟巢交换清单','Snuggly trades')]]:[]
 const plan=['achievement-route',t('全成就周目路线','Achievement roadmap')]
 const cv=['covenants',t('誓约与献祭奖励','Covenants and rewards')]
 const bosses=n===1?require('./lib/souls-lordran-bosses.cjs')({t,url,nearby}):[]
 const bossLabel=t('首领攻略','Boss guides')
 const bossGrid=areas=>{
  const matched=areas?bosses.filter(b=>areas.some(a=>a[0]===b[3])):bosses
  return matched.length?'<h2>'+bossLabel+'</h2><div class="sgrid">'+list(matched)+'</div>':''
 }
 const nav=[[guide,n===1?[...steps,cv,plan,...collections]:steps],...(bosses.length?[[bossLabel,bosses]]:[]),...(quests.length?[[questLabel,quests]]:[]),[t('地图','Maps'),[['interactive-map',t('区域地图','Regional maps')],...ordered,['world-map',t('交互地图 ↗','Interactive map ↗')]]],[forgeLabel,forgePages],[equipment,[...gear,...manualOrder]]].map(([label,rows],i)=>`<section class="classic-nav-group"><div class="classic-nav-group-heading"><h2>${label}</h2><button class="classic-group-toggle" aria-expanded="true" aria-controls="group${i}" aria-label="${label}">−</button></div><div class="classic-nav-group-items" id="group${i}">${list(rows)}</div></section>`).join('')
 const grid='<div class="sgrid">'+list(ordered)+'</div>'
 const card=window.GAMENOTE_CONTENT.games.find(g=>g.id===slug)
 const intro=t(card.description,card.cardSummaryEn)
 function page(k,h,body,tool=false){
 const path=root.slice(1)+(k?'/'+k:'')
 const other=url(k).replace(prefix+'/games',t('/en','')+'/games')
 const full='https://gamenote.cc'+url(k)
 const route=url(k).replace(/^\/en\//,'/')
 const origin='https://gamenote.cc'
 const meta=['zh-CN','en'].map(lang=>`<link rel="alternate" hreflang="${lang}" href="${origin}${lang==='en'?'/en':''}${route}">`).join('')+
 '<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[[t('攻略','Guides'),origin+prefix+'/games.html'],[title,origin+url('')],...(k?[[h,full]]:[])].map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))})+'</script>'
 urls.push(full)
 fs.mkdirSync(path,{recursive:true})
 if(k==='world-map'){
  fs.writeFileSync(path+'/index.html',require('./lib/souls-world.cjs')({meta,n,t,title,maps,categories,name,gearLinks,url,other,full,steps}))
  return
 }
 fs.writeFileSync(path+'/index.html',`<!doctype html><html data-theme="classic" lang="${t('zh-CN','en')}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${k?h+' | '+title:h} | GAME NOTE</title>${meta}<link rel="stylesheet" href="/assets/classic-language.css"><script defer src="/assets/souls-language.js"></script><link rel="canonical" href="${full}"><link rel="stylesheet" href="/assets/classic.css"><link rel="stylesheet" href="/assets/classic-menu.css"><link rel="stylesheet" href="/assets/soul3/leaflet/leaflet.css"><link rel="stylesheet" href="/assets/souls.css"><script defer src="/assets/classic.js"></script>${tool?'<script defer src="/assets/soul3/leaflet/leaflet.js"></script><script defer src="/assets/souls.js"></script>':''}</head><body class="classic"><div class="classic-shell"><aside class="classic-sidebar"><a class="classic-brand" href="${prefix}/">GAME NOTE CLASSIC</a><details open><summary>${title}</summary><nav class="classic-nav"><div class="classic-nav-home">${k?link('',home):link('',home).replace('<a ','<a aria-current="page" ')}<button class="classic-collapse-all" aria-expanded="true">${t('全部收起','Collapse all')}</button></div>${nav.replace('href="'+url(k)+'"','aria-current="page" href="'+url(k)+'"')}</nav></details></aside><main class="classic-main" id="main" data-pagefind-body><nav class="classic-crumb"><a href="${prefix}/games.html">Game Note</a> › ${link('',title)}</nav>${require('./lib/classic-language.cjs')(route,en)}<article class="souls">${k?'<h1>'+h+'</h1>':''}${body}</article></main></div></body></html>`)
 }
 const exchangeIntro=n===1?t('前往亚诺尔隆德双人战大厅侧门下方的巨人铁匠处，选择变更装备。每次消耗一枚对应灵魂、下列普通 +10 胚子和 5000 魂。法杖无需强化。先确认成品预览，回退无法取回灵魂。','Visit the Giant Blacksmith downstairs beside the Anor Londo boss hall and choose Modify Equipment. Each recipe consumes one matching soul, the listed standard +10 base and 5,000 souls. Catalysts need no upgrades. Check the preview because reversal will not refund the soul.'):t('在不死聚落击败咒蚀大树，把冶炼炉交给传火祭祀场王座上的鲁道斯。每次消耗一枚对应灵魂，数字为额外支付的魂量，0 表示不加收。无需武器胚子。','Defeat the Curse-rotted Greatwood in the Settlement. Give the Transposing Kiln to Ludleth on his throne in Firelink. Each choice consumes the listed soul. Numbers are additional soul costs. Zero means no surcharge. No base weapon is required.')
 const warning=n===1?t('王城双人战只给最后击败者的灵魂。希夫的三种成品各用一枚灵魂，单人自行收集需三个周目。葛温战后直接进入下一周目，需再次抵达王城。','The Anor Londo duo drops only the soul of the last opponent defeated. Crafting all three Sif items solo takes three cycles. Defeating Gwyn starts the next cycle, so revisit Anor Londo to use his soul.'):t('狼血灵魂只能换一把剑。双王子大剑另需同时交出洛里安大剑与洛斯里克圣剑，不另收费，两把原武器都会消失。自行收集需两个周目。罗莎莉亚的灵魂也可用于复活她。','One Blood of the Wolf buys one sword. Combining Lorian’s Greatsword and Lothric’s Holy Sword consumes both to make the Twin Princes’ Greatsword at no extra cost. Collecting both solo takes two cycles. Rosaria’s soul can instead revive her.')
 function nearby(area){
 const a=atlas.find(([key])=>key==='map-'+area)
 const step=steps.find(s=>s[3].includes(a))
 return link(...a)+(step?' · '+link(...step):'')
 }
 const exchangeRows=recipes.map(({area,label,options,id})=>{
 const items=options.map(({key,text,cost})=>{
 const href=itemPages.get(key)
 if(!href)throw Error("Missing exchange item "+key)
 return '<li><a href="'+href+'">'+text+'</a>'+(n===3?' · '+cost.toLocaleString('en-US')+t(' 魂',' souls'):'')+'</li>'
 })
 if(id==='soul-twinprinces')items.push(`<li><a href="${itemPages.get('twinprincesgreatsword')}">${t('双王子大剑','Twin Princes’ Greatsword')}</a> · ${t('另行合成，消耗以上两把剑','Separate combination using both swords above')}</li>`)
 return `<section class="gear-entry" id="${id}"><h2>${label}</h2><ul>${items.join('')}</ul>${nearby(area)}</section>`
 })
 const forge=n===1?require('./lib/souls-lordran-forge.cjs')({t,url,maps,name,recipes,itemPages}):null
 if(forge){
  for(const [k,l] of forgePages)if(k in forge)page(k,l,forge[k])
  page(...merchantPage,require('./lib/souls-lordran-merchants.cjs')({t,url,map:forge.map,smiths:forge.smiths}))
 }
 page(...manual[0],'<p>'+exchangeIntro+'</p><p>'+warning+'</p>'+(forge?forge.boss:gearIndex)+exchangeRows.join(''))
 const upgrades=require('./lib/souls-upgrades.cjs')[n].split('\n').map(row=>{
 const [area,zh,eng,body,english]=row.split('|')
 return `<section class="gear-entry"><h2>${t(zh,eng)}</h2><p>${t(body,english)}</p>${nearby(area)}</section>`
 })
 if(n===3){
  const lothric=require('./lib/souls-lothric-forge.cjs')({t,url,maps,name})
  for(const [k,l] of forgePages.slice(1,-1))page(k,l,lothric[k])
  page(...manual[1],lothric.rules+forgeIndex)
 }else page(...manual[1],(forge?forge.limits+forge.rules+forgeIndex:gearIndex)+(n===1?require('./lib/souls-lordran-upgrade-goals.cjs')({library,t,url,maps,name}):'')+upgrades.join(''))
 if(n===1){
  const collect=require('./lib/souls-lordran-collect.cjs')({url,t,maps,name})
  Object.assign(routeDetails,{'route-3':collect.vessel,'route-4':collect.abyss,'route-5':collect.lords,'route-6':collect.finale,'route-7':collect.oolacile})
  for(const [k,l] of collections)page(k,l,collect[k])
 }
 if(n===1)page(...plan,require('./lib/souls-lordran-roadmap.cjs')({t,url}))
 if(n===1)page(...cv,require('./lib/souls-lordran-covenants.cjs')({library,local,nearby,url,t}))
 const objectives=library.achievements.split('\n').map((row,i)=>{
  const [k,z,e,desc]=row.split('|')
  const dest=n===3&&e==='Master of Infusion'?link('embers',t('铁匠与余烬','Blacksmith and coals')):n===1&&k==='upgrades'?'<a href="'+url(k)+'#goal-'+(i+1)+'">'+t('强化路线与材料','Upgrade path and materials')+'</a>':n===1&&k==='spells'?'<a href="'+url(k)+'#'+['soul-arrow','fireball','heal'][i-4]+'">'+t('查看对应法术','View spell list')+'</a>':k.startsWith('map-')?nearby(k.slice(4)):k==='achievements'?'':link(k,[...gear,...manual].find(a=>a[0]===k)[1])
  return `<section class="gear-entry" id="goal-${i+1}"><h2>${i+1}. ${t(z,e)}</h2><p>${local(desc)}</p>${dest}${n===1&&i>=7&&i<16?' · <a href="'+url('covenants')+'#goal-'+(i+1)+'">'+t('誓约奖励','Covenant rewards')+'</a>':''}${n===1&&e==="Knight's Honor"?' · '+link(...manual[4]):''}</section>`
 })
 page(...manual[2],(n===1?link(...plan):'')+gearIndex+'<p>'+t('共 '+objectives.length+' 项。下文包含结局与隐藏首领剧透，收集类请使用同一角色。',objectives.length+' objectives. Ending and hidden boss spoilers follow. Keep collections on one character.')+'</p>'+
 `<div class="gear-search" hidden data-goals="ds${n}"><label><input type="checkbox"> ${t('只看未完成','Only unfinished')}</label> <output aria-live="polite"></output></div><script defer src="/assets/souls-goals.js"></script>`+objectives.join(''))
 if(n===1)page(...manual[4],honor.render(honorItems,t,url))
 if(n===1)page(...manual[3],require('./lib/souls-lordran-tools.cjs')({t,url,local,maps,name}))
 gear.forEach(([k,l],i)=>{
 const note=k==='headgear'?(n===1?t('收录 11 件独立头饰，另列法里斯帽与两顶施法头冠。','Includes 11 standalone headpieces, Pharis’s Hat and two spellcasting crowns.')+' · '+link('armor',t('防具套装','Armor sets')):t('仅列单件属性，套装数据见防具套装。','Individual headpieces. See Armor sets for complete outfits.')):k==='spells'?t('在篝火记忆法术。魔法用法杖，奇迹用护符'+(n===3?'或圣铃':'')+'，咒术用咒术之火。横线表示无需求。','Attune at a bonfire. Use a staff for sorcery, a talisman for miracles and a flame for pyromancy. A dash means no requirement.'):[
 t('未强化、无质变的基础值，不含属性补正。力敏按面板需求列出。弓需双手持握，普通弓用箭，大弓用大箭，弩用弩箭。远程武器的攻击值不含弹药。','Unupgraded base stats before scaling or infusion. STR and DEX follow the equipment screen. Use bows two-handed. Match arrows to bows, greatarrows to greatbows and bolts to crossbows. Attack values exclude ammunition.'),
 t('按未强化盾牌列出。物理减伤 100% 仍会消耗精力，元素攻击另算。','Base shields. Blocking 100% physical damage still costs stamina. Elemental damage is separate.'),
 n===1?t('按未强化数值合计。猎人套装不含头饰，三套活尸防具不含手甲。','Unupgraded totals exclude headgear for the Hunter and gloves for the three Hollow sets.'):t('按整套穿戴时的减伤率比较，不能直接相加。防具无法强化。','Compare full-set absorption, which is not additive. Armor cannot be reinforced.'),
 t(n===1?'可装备两枚戒指，挑战四王时预留一个位置。':'可装备四枚戒指，同名不同等级不能同时佩戴。',n===1?'Two ring slots. Reserve one for the Four Kings.':'Four ring slots. Different ranks of the same ring cannot stack.'),
 t('在篝火记忆法术。魔法用法杖，奇迹用护符或圣铃，咒术用咒术之火。横线表示该项没有最低要求。','Attune at a bonfire. Use a staff for sorceries, a talisman or chime for miracles and a flame for pyromancies. A dash means no minimum.')
 ][i]
 const upgrade=i<2?(n===1?t('普通路线从 +0 到 +5 共需 9 块楔形石碎片。交给安德烈大块余烬后可进阶到 +6，特种强化另计。','Standard +0 to +5 costs nine Titanite Shards. Give Andre the Large Ember to ascend to +6. Special upgrades differ.'):t('普通路线强化至 +10 共需碎片、大碎片、石块各 12 块及原盘 1 块。特殊装备使用其他材料。','Standard +10 requires 12 each of Titanite Shards, Large Shards and Chunks plus one Slab. Special equipment uses other materials.')):''
 const weaponFilter=i===0?`<select aria-label="${t('武器类别','Weapon category')}"><option value="">${t('全部武器','All weapons')}</option>${n===1?swords.types.map(([key,z,e])=>'<option value="'+key+'">'+t(z,e)+'</option>').join(''):''}<option value="all">${t('全部弓弩','All bows and crossbows')}</option><option value="bow">${t('普通弓','Bows')}</option><option value="greatbow">${t('大弓','Greatbows')}</option><option value="crossbow">${t('弩','Crossbows')}</option></select>`:''
 const search=`<div hidden class="gear-search"><label>${t('查找装备','Find gear')} <input type="search" placeholder="${t('名称、区域、效果','Name, area, effect')}"></label> ${weaponFilter} <output aria-live="polite"></output></div><script defer src="/assets/souls-gear.js"></script>`
 const mode=i===3?t(' 数值以对战普通敌人为准，玩家对战时可能不同。',' Values refer to PvE and may differ in PvP.'):''
 const checklist=n===1&&k==='spells'?`<p>${t('本篇成就需要同一角色收集 24 个魔法、23 个奇迹和 19 个咒术。标有 DLC 的 5 项不计入成就。使用次数按每份法术计算，风暴和剑舞等会一次消耗多次计数。','Collect 24 sorceries, 23 miracles and 19 pyromancies on one character for the base achievements. The five DLC spells are optional. Charges are per copy. Storms and sword dances use multiple charges per cast.')}</p><div class="gear-search" hidden id="spell-progress"><label><input type="checkbox"> ${t('仅看未收集','Missing only')}</label> <output aria-live="polite"></output></div><script defer src="/assets/souls-spells.js"></script>`:''
 const spellNav=k==='spells'?'<div class="sgrid">'+[['soul-arrow',t('魔法','Sorceries')],['heal',t('奇迹','Miracles')],['fireball',t('咒术','Pyromancies')]].map(([id,label])=>'<a href="#'+id+'">'+label+'</a>').join('')+'</div>':''
 const ranks=n===1&&i===0?swords.index(swordItems,t):n===1&&i===1?shields.comparison(shieldItems,t):n===3&&i===3?require('./lib/souls-ring-ranks.cjs')(ringRanks,t):''
 page(k,l,'<p>'+note+mode+' '+upgrade+'</p>'+gearIndex+ranks+'<p>'+(n===1&&k==='spells'?t('法术总数','Total spells'):n===1&&i===1?t('盾牌总数','Total shields'):t('精选条目','Selected entries'))+' · '+books[i].length+'</p>'+spellNav+search+checklist+books[i].join(''))
 })
 const hero=`<header class="soul-hero"><div><h1>${title}</h1><p>${intro}</p>${link(steps[0][0],t('开始攻略','Start walkthrough')+' →')}</div><img src="${card.cover}" alt=""></header>
 <p class="soul-update">${t('已完成','Complete')} · <time>${card.lastUpdated}</time> · ${n===1?t(bosses.length+' 场首领战攻略 · '+quests.length+' 篇人物支线',bosses.length+' boss guides · '+quests.length+' NPC guides'):t('强化、余烬与十五块原盘路线','Upgrades, coals and fifteen slab routes')} · <a href="#changes">${t('更新详情','Update details')}</a></p><h2>${t('游戏资料','Game details')}</h2>`
 page('',title+t('攻略',' Guide'),hero+`<p>FromSoftware · ${t('动作角色扮演','Action RPG')} · PC / PS4 / Xbox One${n===1?' / Switch · 2018-05-24':' · 2016-04-12'} · <a href="https://store.steampowered.com/app/${n===1?570940:374320}/">Steam</a> · <a href="https://www.darksouls.jp/">Dark Souls</a></p><h2>${link('world-map',world+' ↗')} · ${link('interactive-map',t('区域索引','Area index'))} · ${maps.length}</h2><h2>${guide}</h2><ol>${steps.map(([k,l,,a])=>'<li>'+link(k,l)+'<br><small>'+a.map(x=>x[1]).join(' → ')+'</small></li>').join('')}</ol>${n===1?'<div class="sgrid">'+list([cv,plan,...collections])+'</div>':""}${bossGrid()}${questGrid()} <h2>${forgeLabel}</h2>${forgeIndex}<h2>${equipment}</h2>${gearIndex}<h2 id="changes">${t('更新详情','Update details')}</h2><p>${card.lastUpdated} · ${link('spells',n===1?t('全法术图鉴','All spells'):t('常用法术','Core spells'))} · ${n===1?link('shields',''+t('盾牌','Shields'))+' · ':''}${n===1?t('补充强化石逐级用量，单列转换消耗。新增魔法武器与咒术强化页，按铁匠整理武器分支与余烬。拆分七项强化指南，新增九块原盘逐步路线和 23 位商人的商品与库存。整理九条人物支线与分步进度。补充十项强化成就的材料用量与九块原盘路线。新增骑士的名誉三周目路线与 47 件收集清单。新增 17 套防具与 10 件头饰，现有 56 套防具、220 个部位条目。整理 11 根法杖、7 枚护符和咒术之火的两个阶段。新增 19 件近战武器，补充断尾和入侵条件。新增 21 件斧锤，标注铁匠掉落和断尾条件。新增 18 件匕首、刺剑、曲剑、曲刃大剑和刀，八类刀剑合计 56 件。新增 22 面盾牌，可对比四类减伤、抵挡力和装备需求。补齐 71 个法术，区分本篇成就和 DLC，支持记录收集进度。','Listed per-level costs separately from branch conversions. Added magic weapon and pyromancy upgrades. Grouped weapon paths and embers by blacksmith. Added seven upgrade guides, nine slab routes and inventories for 23 merchants. Added nine NPC quests with progress tracking. Added material budgets for ten upgrade achievements and locations for nine slabs. Added a three-cycle Knight’s Honor route and 47-item checklist. Added 17 sets and 10 headpieces. The guide covers 56 sets with 220 slot entries. Added 11 catalysts, 7 talismans and both flame stages. Added 19 melee weapons with tail cuts and invasion conditions. Added 21 axes and hammers with blacksmith and tail-cut notes. Added 18 weapons across five categories, bringing the blade index to 56. Added 22 shields and a defensive stat comparison. All 71 spells now include routes and collection tracking, with DLC separated from achievement requirements.'):t('新增引诱、光明照耀、隐形身躯和'+(n===1?'控制坠落':'密探')+'，另补雷枪、巨雷枪、大引燃等七项法术的获取路线。装备、法术图鉴仍在补充。','Added Aural Decoy, Cast Light, Hidden Body and '+(n===1?'Fall Control':'Spook')+', plus routes for seven more spells including Lightning Spear and Great Combustion. Equipment and spell coverage is partial.')}</p><hr><p><a href="https://darksouls${n===3?'3':''}.wikidot.com/${n===3?'soul-transposition':'boss-soul-items'}">${manual[0][1]}</a> · <a href="https://darksouls${n===3?'3':''}.wikidot.com/${n===3?'infusion':'upgrade'}">${manual[1][1]}</a> · <a href="https://darksouls${n===3?'3':''}.wikidot.com/rings">Dark Souls Wiki · ${t('装备资料','Equipment reference')}</a></p><p>${t('地图来源','Map credits')} · ${n===1?'Dark Souls Wiki / kouryakubo.com':'Br00ty / DS3_AP_Maptracker · PSN Tracker'} · © BANDAI NAMCO Entertainment / FromSoftware</p>`)
 quests.forEach(([k,l,body])=>page(k,l,body))
 bosses.forEach(([k,l,body])=>page(k,l,body))
 steps.forEach(([k,l,p,a],i)=>page(k,l,(routeDetails[k]?'<p>'+p+'</p>'+routeDetails[k]:'<ol>'+p.split(en?/(?<=\.) /:/。/).filter(Boolean).map(s=>'<li>'+s+t('。','')+'</li>').join('')+'</ol>')+'<h2>'+archive+'</h2><div class="sgrid">'+list(a)+'</div>'+bossGrid(a)+questGrid(a)+'<hr>'+list([steps[i-1],steps[i+1]].filter(Boolean)).replace('</a><a','</a> · <a')))
 const note=n===1?t('点击带有坐标的条目可在图上定位。其余条目仅标明所在区域。','Select a mapped entry to locate it. Other entries identify the area only.'):t('点击清单定位。每个标记独立显示。','Select an entry to locate its individual marker.')
 page('world-map',world,'')
 page('interactive-map',archive,'<h2>'+link('world-map',world+' ↗')+'</h2><p>'+note+'</p>'+grid)
 maps.forEach((m,i)=>{
 const src='/assets/soul'+n+'/'+m.image.slice(7)
 const points=m.markers.map(o=>{
 const c=categories[o.categoryId],item=gearLinks.get(o)
 return `<li id="${o.id}" data-x="${o.x??''}" data-y="${o.y??''}" data-color="${c.color}" data-type="${name(c)}"><span>${name(c)} · ${item&&!o.title.includes('Divine Tome')?item.map(x=>x.label).join(' + '):(en?o.title:o.titleZh||o.title)}</span>${item?item.map(x=>`<a href="${x.href}" data-info="${x.info}">${t('装备详情','Gear details')} · ${x.label}</a>`).join(''):''}</li>`
 }).join('')
 page(...atlas[i],`<p><a href="${url('world-map')}?map=${m.id}" target="_blank" rel="noopener">${world} ↗</a> · ${link('interactive-map',archive)} · <a href="${src}">${t('查看原图','Full image')}</a> · ${list(steps.filter(s=>s[3].includes(atlas[i]))).replaceAll('</a><a','</a> / <a')}</p><p>${note}</p><div class="workspace"><div id="atlas" data-w="${m.width}" data-h="${m.height}"><img src="${src}" alt="${name(m)}">${en?"":m.zhLayer}</div><section><h2>${t('区域清单','Area checklist')} (${m.markers.length})</h2><div hidden id="filters">${en?"":'<label><input type="checkbox" checked id="translate">中文标注</label>'}<input type="search" placeholder="${t('搜索','Search')}"><select aria-label="${t('类别','Category')}"><option value="">${t('全部','All')}</option></select><button id="fit">${t('复位','Reset view')}</button></div><ul id="spots">${points||t('仅底图','Map only')}</ul></section></div>`,true)
 })
 for(const file of [en?'en/index.html':'index.html',en?'en/games/index.html':'games/index.html']){
 const $=load(fs.readFileSync(file,'utf8'))
 $('.game-card a[href="'+url('')+'"]').closest('.game-card').remove()
 const item=`<article class="game-card"><a class="game-cover-link" href="${url('')}"><img loading="lazy" src="${card.cover}" alt="${title}"></a><div class="game-copy"><div class="card-topline"><span class="status status--complete">${t('已完成','Complete')}</span></div><h3>${link('',title)}</h3><p>${intro}</p><a class="text-link" href="${url('')}">${t('打开攻略档案','Open guide')} →</a></div></article>`
 const first=$('.game-card').first()
 if(n===3&&first.find('a[href$="/dark-souls-1.html"]').length)first.after(item)
 else first.before(item)
 fs.writeFileSync(file,$.html())
 }
 }
}
const xml=fs.readFileSync('sitemap.xml','utf8')
fs.writeFileSync('sitemap.xml',xml.replace('</urlset>',urls.filter(u=>!xml.includes('>'+u+'<')).map(u=>'<url><loc>'+u+'</loc></url>\n').join('')+'</urlset>'))
