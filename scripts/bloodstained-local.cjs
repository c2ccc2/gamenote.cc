const fs = require('node:fs')
const {escape} = require('../assets/routes.js')
const root = 'content/games/bloodstained-ritual-of-the-night/source/'
const read = file => fs.readFileSync(root+file,'utf8')
const data = key => {
  const records=JSON.parse(read(key+'.json'))
  if(key==='chests'){
    const hair=records.find(item=>item.id==='chest-oriental-007')
    if(hair){
      hair.name_zh='大挑战房东北侧绿箱：发型书 VIII'
      hair.location='东方实验室传送房附近的大挑战房东北侧小房，使用反射器射线或次元转移进入。'
      hair.contents=['发型书 VIII']
    }
  }
  if(key==='faq'){
    const bael=records.find(item=>item.id==='faq-053')
    if(bael)bael.answer='巴尔的三个头围绕场地旋转，多米尼克会轮流附在不同头上。优先攻击她当前所在的头，其他头的攻击会造成干扰。留意猫头激光和熔岩上升，可用二段跳或反转躲避。不同攻略对三头血量的计算有差异，暂不列固定生命值。'
  }
  return records
}
const files = Object.keys(data('manifest'))
const regions = data('regions')
const chests = data('chests')
const rooms = data('hidden_rooms')
const bosses = data('bosses')
const foods = data('foods')
const history = data('history-deltas')
const steps = data('walkthrough_steps')
const oldRoutes = Object.values(history['walkthrough_steps.json']).flat()
// Only carry over practical tips from superseded chapter IDs.
const legacyTips = [...new Set(oldRoutes.filter(x=>!steps.some(step=>step.id===x.id)).flatMap(x=>x.diff.tips||[]))]

const previous = (key,id) => Object.values(history[key+'.json']).flat().find(item=>item.id===id)?.diff
const routes = [
  [0,'Equip the Knife or Kung Fu Shoes from the first chest. Use Flame Cannon on the ship’s cannon to open the passage. Save before Vepar and clear the smaller Seamas she summons.'],
  [1,'Meet Johannes and Dominique. Pick up the Village Key, visit the shop and unlock the warp room before crossing into the castle.'],
  [2,'Mark the blood fountain for a later visit. Take the upper path from the garden and save before the first Zangetsu fight.'],
  [3,'Drop below the coach for the Obsidian Equipment recipe. Return with Craftwork to move the obstruction and board the coach. Revisit the upper corridor after freeing Gebel.'],
  [4,'Beat Craftwork and return to the coach. Later, use Reflector Ray to reach the upper cathedral and defeat Bloodless. Cast Blood Steal at the Entrance fountain.'],
  [5,'Detour through the library for Double Jump. Climb the exterior, defeat Valac and collect Silver Bromide below. Return with Invert for the Aegis Plate.'],
  [6,'Climb the moving shelves to reach Andrealphus. With Double Jump, return to the towers. Bring the photograph to O.D. for your train pass.'],
  [8,'Present the Passplate, then follow Zangetsu across the train before time expires. On a later trip sit at the window to encounter Kunekune.'],
  [9,'Defeat Bathin for Reflector Ray. Aim through the mirrors before releasing the shard. Return to the Cathedral to reach Bloodless.'],
  [7,'After draining the fountain, hunt Deeseama for Aqua Stream. Aim up to dive and cross the spikes to the desert. Revisit with Deep Sinker to reach submerged chests.'],
  [10,'Activate the lift and defeat Alfred. Revisit the middle stop to claim Deep Sinker and return to the underwater passages.'],
  [11,'Walk along the submerged floor to enter. Save before Doppelganger and continue into Inferno Cave after the fight.'],
  [12,'Defeat Orobas for Invert. Press down, up and jump to reverse gravity. Return to the right tower for trap protection before tackling the Entrance shaft.'],
  [16,'Equip Aegis Plate in the Entrance shaft. Move the iron maidens with Craftwork. Defeat Zangetsu again and take Zangetsuto to the Hall.'],
  [13,'Save before Gebel. Stop attacking him when the moon turns red and cut it with Zangetsuto. Repeat in the upper Garden corridor to open the portal.'],
  [14,'Explore the ceiling with Invert for the Millionaire’s Key. Race Harrier for Accelerator. Defeat Valefar and descend into Glacial Tomb.'],
  [15,'Defeat Gremory in the southeast. Use Dimension Shift to pass through the barrier, save and prepare for Dominique and Bael.'],
  [null,'Reload the cleared save. At 99% map completion borrow the Tome of Conquest from O.D. and return to Glacial Tomb for Standstill. Revisit the train and the bookcase in the Hall for optional encounters.']
]
const areas = routes.map(([index,guide],i)=>{
  const region = regions[index]
  const file = files.find(name=>name.startsWith(String(i+3).padStart(2,'0')+'-'))
  return [region?.id||'postgame',file.slice(3,-3),region?.name_en||'Postgame and O.D.',[],guide,file]
})
function clean(value){
  if(Array.isArray(value)) return value.map(clean).filter(Boolean).join('、')
  if(value && typeof value==='object') return Object.values(value).map(clean).filter(Boolean).join(' · ')
  return String(value??'').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/\*\*|`/g,'')
     .replace(/（v[\d.]+[^）]*）|；[^；。]*待补[^；。]*|（[^（）]*待补[^（）]*）|^待补.*|^ATK 待核$/g,'')
    .replace(/chests\.json/g,'宝箱清单').replace(/，?SRC-\d+(?:[、/]SRC-\d+)*/g,'').replace(/（）/g,'')
    .replace(/SRC-\d+(?:[、, ]+SRC-\d+)*/g,'资料记录').replace(/^(待填|待核验?|待补|未知|无)[。.]?$/,'').trim()
}
// Keep all guide text in static HTML. Field labels distinguish stats, sources and rewards.
let localeEnglish=false
function setLocale(en){localeEnglish=en}
function addTerms(entries){for(const [en,zh] of entries)if(en&&zh&&/[\u4e00-\u9fff]/.test(zh))glossary.set(en,zh);glossaryEntries.splice(0,glossaryEntries.length,...[...glossary].sort((a,b)=>b[0].length-a[0].length))}
const glossary=new Map()
for(const key of ['regions','abilities','bosses','shards','weapons','equipment','foods','items','recipe_books','achievements']){
  for(const row of data(key)){
    const zh=(row.name_zh||row.dish_name||'').split(/[（(]/)[0].trim()
    const english=(row.name_en||'').split(/[（]/)[0].trim()
    if(zh&&english&&!/[\u4e00-\u9fff]/.test(english))glossary.set(english,zh)
  }
}
for(const [english,zh] of Object.entries({'HP':'生命值','MP':'魔力值','ATK':'攻击力','DEF':'防御力','STR':'力量','CON':'体质','INT':'智力','MND':'精神','LCK':'幸运','Rank':'强化等级','Grade':'品级','Boss':'首领','New Game+':'新周目','Normal':'普通','Hard':'困难','Nightmare':'噩梦','Johannes':'约翰内斯','Dominique':'多米尼克','Lindsay':'林赛','Abigail':'阿比盖尔','Susie':'苏西','Benjamin':'本杰明','Seama':'海魔','O.D.':'O.D.','DLC':'追加内容'}))glossary.set(english,zh)
for(const [english,zh] of Object.entries({"tripwire":"绊线","Soy Sauce":"酱油","Miso":"味噌","Hair Apparent":"发型书","stained glass":"彩绘玻璃","HP Max Up":"生命上限提升","MP Max Up":"魔力上限提升","Bullet Capacity Up":"弹药容量提升","Capacity Up":"容量提升","Galleon Hold":"船舱","Galleon Map":"帆船地图","Identification Photo":"身份证照片","Identification":"身份证明","Medal":"奖章","Skill Shard":"技能碎片","Silver Knight Familiar":"银骑士使魔","Silver Knight":"银骑士","Warhorse’s Key":"战马钥匙","Millionaire’s Key":"富翁钥匙","Celeste’s Key":"塞莱斯特钥匙","Celeste's Key":"塞莱斯特钥匙","Millionaire's Key":"富翁钥匙","Carpenter's Key":"木匠钥匙","stained":"彩绘","glass":"玻璃","Fine Equipment":"高级装备","Obsidian Equipment":"黑曜石装备","Crimsonite Equipment":"绯红矿装备","Legendary Equipment":"传说装备","Cashmere Equipment":"羊绒装备","Potent Ammunition":"强力弹药","Ultimate Ammunition":"终极弹药","Special Ammunition":"特殊弹药","SP Rounds":"特殊弹","Bullet":"弹药","EXP":"经验值","Thrust":"突刺","Strike":"打击","Slash":"斩击","Fire":"火","Ice":"冰","Lightning":"雷","Light":"光","Dark":"暗","Curse":"诅咒","Stone Immune":"石化免疫","Crystal":"水晶","Silk":"丝绸","Bixbite":"红绿柱石","Alexandrite":"变石","Mahogany":"桃花心木","Diamond":"钻石","Emerald":"绿宝石","Sapphire":"蓝宝石","Curry Powder":"咖喱粉","Orichalcum":"山铜","Ofuda Talisman":"护符","Gambler’s Ring":"赌徒戒指","Gambler's":"赌徒","Hair Apparent VIII":"发型书 VIII","Hair Apparent II":"发型书 II","Hair Apparent XI":"发型书 XI","Hair Apparent IV":"发型书 IV","Crow Mask":"乌鸦面具","Gauge Glasses":"计量眼镜","Hyperventilator":"过度呼吸器","Speed Belt":"速度腰带","Braid":"发辫","Craft":"炼成","Prepare":"料理","Enhance Shard":"强化碎片","Dismantle":"分解","Alkahest":"溶解剂","Avenge The Death Of My Husband":"为丈夫复仇","Farmer":"农夫","Todd":"托德","Ludo":"卢多","backdash":"后撤步","pedestal":"台座","technique":"秘技","Blood Tornado":"血之龙卷","Blood Rain":"血雨","Flame Breathe":"火焰吐息","Flame Bombs":"火焰炸弹","Flame Towers":"火柱","Ice Spikes":"冰刺","Fireball Wall":"火球墙","Stone Snag":"石化机关","Holy Hail":"神圣冰雹","Drop Kick":"下踢","Slice":"斩击","Jinrai":"迅雷","Streak":"突进","Helm Splitter":"头盔一斩","Crescent Moon":"新月斩","Leap":"跳跃","Disco Inferno":"地狱迪斯科","Light Show":"光束表演","Direct Shield":"定向护盾","Petrify":"石化","The End":"终局","bit Nightmare":"8 位噩梦","8-bit Nightmare":"8 位噩梦","BIT":"位","Rush":"连战","Luck":"幸运","Item":"道具","NPC":"非玩家角色","Giant Mortes":"巨型莫特","Tracers":"追踪者","Seekers":"搜寻者","R":"配方书","Lv":"等级","draft":"资料待核","GameFAQs":"攻略资料","IGN":"攻略资料","Nintendo Life":"攻略资料","SuperSoluce":"攻略资料","GameRevolution":"攻略资料","GameWith":"攻略资料","Seesaa Wiki":"攻略资料","PlayStationTrophies":"奖杯资料","Steam":"Steam","GameFAQs Vita":"攻略资料"}))glossary.set(english,zh)
for(const [en,zh] of Object.entries({'Rul’sha':'鲁尔莎',"Rul'sha":'鲁尔莎',"Crusader's Armor":'十字军铠甲','Assassinate':'暗杀','Critical Swing':'致命一击','Flying Edge':'飞剑','Course':'课程','Split':'分裂','Reflector':'反射器','Fine':'高级','Faerie':'妖精','SP':'特殊弹药','Liber Logaeth':'洛加斯之书','Balance Update':'平衡更新','Rapid Fire':'连射','Power Slash':'力量斩','Flashing Air Kick':'旋空脚','Surprise Gift':'惊喜礼物','Force Blast':'强制爆炸','Penetrate':'穿透','Helmsplitter':'头盔一斩','Crimson Storm':'红吹雪','Crescent Stroke':'复写银月','Eleventh Hour':'第十一小时','Hatchet Heel':'空击斧','Egg Soufflé':'舒芙蕾蛋','Ramen':'拉面','Manju':'馒头','Cookies':'饼干','Hellgate':'地狱之门','Faerie':'妖精','Classic II':'经典模式 II','New Game':'新周目','Wiki':'资料库','OD':'O.D.'}))glossary.set(en,zh)
for(const [en,zh] of Object.entries({"Detective’s Eye":"侦探之眼","Elf Ears":"精灵耳","Sunglasses":"太阳眼镜","Kung Fu Shoes":"功夫鞋","Aello":"怪鸟","Moon Belt":"月之腰带","Dance Mask":"舞会面具","Time Stop":"时间停止","Lethal Boots":"致命长靴","Orlok Dracule":"奥洛克·德古拉","Fairy Scarf":"妖精围巾","Bovine Plume":"牛羽毛","Flying Beef":"飞牛牛肉","Celeste's Keykey":"塞莱斯特钥匙","Rhava Velar":"拉瓦维拉"}))glossary.set(en,zh)
for(const [en,zh] of Object.entries({'Coat':'外套','Rings':'戒指','G-Bone':'骨肉','Convex Glasses':'凸面眼镜','Apron':'围裙','Feather Robe':'羽毛长袍','Fangshi Scarf':'方士围巾','Dainsleif':'戴因斯莱夫','Recycle Hat':'回收帽子','StrategyWiki':'攻略资料','Maco Root':'莫可草','Vul Sha':'乌尔莎','Pluma Parma':'飞猪','Sequin Land':'亮片大陆','Killer Braber':'杀人理发师','Various':'多种敌人','Conjure':'触发','Passive':'被动','Directional':'定向','Manipulative':'操控','Familiar':'使魔','Skill':'技能'}))glossary.set(en,zh)
glossary.set('Bandit Blade','强盗之刃')
const glossaryEntries=[...glossary].sort((a,b)=>b[0].length-a[0].length)
function localize(value,en=localeEnglish){
  let text=clean(value)
  if(!text)return ''
  if(!en){
    text=text.replace(/大挑战房东北侧小房有 Hair Apparent VIII[^。]*。/g,'大挑战房东北侧小房有发型书 VIII，可用反射器射线或次元转移进入。')
      .replace(/关于伤害目标存在冲突[^。]*。/g,'优先攻击多米尼克当前所在的头，避开其余头部的攻击。')
    text=text.replace(/\bquest-[a-z0-9-]+/gi,'料理委托').replace(/\bability-[a-z0-9-]+/gi,id=>{
      const ability=data('abilities').find(row=>row.id===id)
      return ability?ability.name_zh.split('（')[0]:''
    }).replace(/\b(?:chest|hidden|boss|region)-[a-z0-9-]+/gi,'')
    .replace(/\b[A-Z]+\s*\/\s*[A-Z]+\s*\/\s*\d+\b/g,'书架文献')
    for(const [english,zh] of glossaryEntries){
      const escaped=english.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')
      text=text.replace(new RegExp('(?<![A-Za-z])'+escaped+'(?![A-Za-z])','gi'),zh)
    }
    return text.replace(/\s*·\s*([^·]+)$/, (all,part)=>text.startsWith(part)?'':all).replace(/([\u4e00-\u9fff]+)\s*[/（(]\s*\1[）)]?/g,'$1')
      .replace(/(?<=\d)\s*\/s\b/g,'/秒')
      .replace(/\b[xX]\s*(?=\d)/g,'×').replace(/(?<=[\u4e00-\u9fff，。；、：！？（]) +(?=[\u4e00-\u9fff，。；、：！？）])/g,'')
  }
  return text.replace(/（[^）]*[\u4e00-\u9fff][^）]*）/g,'').replace(/\([^()]*[\u4e00-\u9fff][^()]*\)/g,'').replace(/[\u4e00-\u9fff]+/g,'').replace(/\s{2,}/g,' ').trim()
}
function field(label,value){return {label,value}}
function card(title,lines){
  const parts=lines.flatMap(line=>{
    if(line&&typeof line==='object'&&!Array.isArray(line)&&'label' in line){
      const values=(Array.isArray(line.value)?line.value:[line.value]).map(v=>localize(v)).filter(Boolean)
      if(!values.length)return []
      return [{label:localize(line.label),values}]
    }
    const values=(Array.isArray(line)?line:[line]).map(v=>localize(v)).filter(Boolean)
    if(!values.length)return []
    return [{values}]
  })
  if(!parts.length)return ''
  const renderValues=values=>values.length===1?'<p>'+escape(values[0])+'</p>':'<ul>'+values.map(value=>'<li>'+escape(value)+'</li>').join('')+'</ul>'
  return '<section class="local-entry"><h3>'+escape(localize(title))+'</h3><div class="record-card">'+parts.map(part=>part.label?'<dl class="record-field"><dt>'+escape(part.label)+'</dt><dd>'+renderValues(part.values)+'</dd></dl>':renderValues(part.values)).join('')+'</div></section>'
}
function section(title,html){
  return html?'<h2>'+escape(title)+'</h2>'+html:''
}
function detail(file){
  const md=read(file).split(/^## 三、.*$/m)[1].split(/^## 四、/m)[0]
  return md.split(/^### /m).slice(1).map(block=>{
    const [title,...lines]=block.trim().split(/\r?\n/)
    const content=lines.filter(line=>!/(来源|核验状态|关键收集|关联数据|页面状态|待建|SRC-|\.json|\.md|chest-|hidden-|^---)/.test(line))
      .map(line=>line.replace(/^\s*- /,'').trim()).filter(line=>line&&!/^\*\*[^*]+\*\*：$/.test(line))
    const fields=content.flatMap(line=>{
      if(!line.startsWith('|'))return [line]
      if(/^\|\s*(数据 ID|---)/.test(line))return []
      const [,id,name,location,reward]=line.split('|').map(value=>value.trim())
      return [field(name,[location,reward])]
    })
    return card(title,fields)
  }).join('')
}
const mapPreviews={
  'region-forbidden-underground-waterway':['aqua-stream','demon-63','水流碎片的怪物位置','Aqua Stream demon location'],
  'region-towers-of-twin-dragons':['aegis-plate','item-aegis-plate','神盾胸甲宝箱位置','Aegis Plate chest location'],
  'region-oriental-sorcery-lab':['benjamin-third','misc-benjamin-judd-part-iii','本杰明第三次救援位置','Benjamin’s third rescue location'],
  postgame:['od','demon-127','隐藏首领 O.D. 位置','O.D. secret boss location']
}
function mapPreview(id,en){
  const preview=mapPreviews[id]
  if(!preview)return ''
  const [name,entry,zh,english]=preview
  const title=en?english:zh
  const src='/assets/bloodstained-map/guide-previews/'+name+'-'+(en?'en':'zh')+'.png'
  const href=(en?'/en':'')+'/games/bloodstained-ritual-of-the-night/interactive-map.html?entry='+entry
  return '<figure class="route-map-preview"><a href="'+href+'" target="_blank" rel="noopener noreferrer"><img src="'+src+'" width="957" height="800" loading="lazy" alt="'+escape(title)+'"></a><figcaption>'+escape(title)+' · '+(en?'Interactive map preview':'交互地图定位预览')+'</figcaption></figure>'
}
function renderArea(page,en){
  const [id, , , ,guide,file]=page
  const list=[...chests,...rooms].filter(x=>x.region_id===id)
  if(en){
    const names=list.map(x=>x.name_en).filter(x=>x&& !/[\u4e00-\u9fff]/.test(x))
    const walkthrough=require('./bloodstained-walkthrough-en.cjs')[id]||[guide]
    const steps=walkthrough.map((step,i)=>card('Step '+(i+1),[step])).join('')
    return '<article>'+escape(guide)+'</article>'+section('Route steps',steps)+mapPreview(id,en)+section('Collectibles and landmarks',names.length?'<ul>'+names.map(n=>'<li>'+escape(n)+'</li>').join('')+'</ul>':'')
  }
  const md=read(file)
  const checks=md.split(/^## 六、.*$/m)[1]?.split(/^## /m)[0].split(/\r?\n/).filter(l=>l.includes('[ ]')&&!/SRC-|\.md|待补/.test(l))||[]
  const linkedSteps=steps.filter(step=>id==='postgame'?step.id.endsWith('postgame-od'):step.region_ids.includes(id)&&!step.id.endsWith('postgame-od'))
  const checkpoints=linkedSteps.map(step=>card(step.stage_name,['存档或传送点 · '+step.checkpoint,...step.tips.filter(tip=>!/发布|摘要|补页|页面|后续版本/.test(tip))])).join('')
  const fights=bosses.filter(x=>x.region===id).map(x=>card(x.name_zh,[field('遭遇地点',x.location),field('前置条件',x.prerequisites),field('打法',x.phases.map(p=>p.strategy)),field('奖励',x.rewards)])).join('')
  const loot=list.map(x=>card(x.name_zh,[field('位置',x.location),field('入口',x.entrance),field('所需能力',x.required_ability),field('所需道具',x.required_item),field('奖励',x.contents||x.rewards)])).join('')
  const carryOver={
    'region-glacial-tomb':'终局连续战前',
    'region-hall-of-termination':'不要直接击杀吉贝尔',
    'region-oriental-sorcery-lab':'Aegis Plate 是尖刺路段',
    'postgame':'通关后仍可自由探索'
  }
  const tip=carryOver[id] && legacyTips.find(line=>line.startsWith(carryOver[id]))
  const reminder=tip&&!md.includes(tip)?card('路线提醒',[tip]):''
  return reminder+detail(file)+mapPreview(id,false)+section('存档与路线提示',checkpoints)+section('首领与关键敌人',fights)+section('宝箱、隐藏房与回访',loot)+
    section('离开前检查',checks.length?'<ul>'+checks.map(l=>'<li>'+escape(localize(l.split('[ ]')[1],false))+'</li>').join('')+'</ul>':'')
}
const extras=[
  ['quests','支线任务总览','Side quest overview',[]],
  ['quest-susie','苏西料理委托','Susie’s cooking orders',[]],
  ['quest-lindsay','讨伐任务','Demon bounties',[]],
  ['quest-abigail','阿比盖尔纪念任务','Abigail’s memorial quests',[]],
  ['quest-benjamin','本杰明救援任务','Benjamin’s rescue quests',[]],
  ['quest-farmer','农夫与种植','Farmer and crops',[]],
  ['achievements','成就与奖杯','Achievements and trophies',[]]
]
function side(key,en){
  const quests=data('quests')
  const t=(zh,english)=>en?english:zh
  const prefix=en?'/en':''
  const groups={
    'quest-susie':['苏西料理委托','Susie’s cooking orders','按顺序制作并交付 21 道料理。','Prepare and deliver 21 dishes in order.'],
    'quest-lindsay':['讨伐任务','Demon bounties','在村庄接取讨伐任务，按目标怪物和奖励安排刷取。','Accept village bounties and look up their enemy targets and rewards.'],
    'quest-abigail':['阿比盖尔纪念任务','Abigail’s memorial quests','收集指定装备并交付。','Collect the requested equipment and deliver it.'],
    'quest-benjamin':['本杰明救援任务','Benjamin’s rescue quests','在探索时找到被困男子，并准备回城石。','Find the trapped man during exploration and carry a Waystone.'],
    'quest-farmer':['农夫与种植','Farmer and crops','交付种子，稍后回村收获作物。','Give seeds to the farmer and return to harvest crops.']
  }
  if(key==='quests')return Object.entries(groups).map(([slug,[zh,english,desc,translated]])=>
    '<section class="local-entry"><h3><a href="'+prefix+'/games/bloodstained-ritual-of-the-night/'+slug+'.html">'+escape(t(zh,english))+'</a></h3><div class="record-card"><p>'+escape(t(desc,translated))+'</p></div></section>').join('')
  if(key==='quest-susie'){
    const tasks=quests.filter(x=>/^quest-susie-\d/.test(x.id)).map(x=>{
      const item=x.delivery_items[0]
      const dish=foods.find(f=>f.recipe_id===item.source.split(':')[1])
      const reward=x.rewards.join(', ')
      return en?card(x.id.slice(-2)+' · '+(dish?.name_en||x.name_en.split('/').pop()),[
        field('Deliver',(dish?.name_en||x.name_en.split('/').pop())+' ×'+item.quantity),
        field('Reward',reward.replace(/^[^A-Za-z0-9]+/,''))
      ]):card(x.name_zh.split(/\s+\/\s+/)[0],[field('交付',item.name_zh+' ×'+item.quantity),field('材料',dish?.ingredients),field('奖励',reward)])
    }).join('')
    return '<p>'+t('到达阿文特村并解锁约翰内斯的料理功能后，按顺序完成委托。','Unlock Johannes’s cooking service in Arvantville, then finish the orders in sequence.')+'</p>'+tasks
  }
  if(key==='quest-benjamin'){
    const rescues=[
      {
        title:['第一次救援 · 城堡入口','First rescue · Entrance'],part:'i',
        requirements:['击败第一次斩月，准备一颗回城石。','Defeat the first Zangetsu and bring one Waystone.'],
        location:['从斩月战后的房间向左下楼梯，再向右走到尽头的房间，附近有绿色传送房。','After the Zangetsu fight, descend the stairs to the left, then head right to the dead-end room near a green warp room.'],
        reward:'1,000 G',region:'region-entrance'
      },{
        title:['第二次救援 · 禁忌地下水道','Second rescue · Forbidden Underground Waterway'],part:'ii',
        requirements:['完成第一次救援，准备一颗回城石。建议取得反转能力后返回。','Complete the first rescue, bring another Waystone and return with Invert.'],
        location:['在大瀑布房间的中段向右进入，打破右侧隐藏墙，进入墙后的房间。可用反转接近入口。','In the waterfall chamber, approach its right side around mid-height and break the hidden wall. Use Invert to reach the opening if needed.'],
        reward:'5,000 G',region:'region-forbidden-underground-waterway'
      },{
        title:['第三次救援 · 东方实验室','Third rescue · Oriental Sorcery Lab'],part:'iii',
        requirements:['完成第二次救援，在冰墓击败格莫瑞取得次元转移，并准备一颗回城石。','Complete the second rescue. Defeat Gremory in Glacial Tomb for Dimension Shift and bring another Waystone.'],
        location:['回到东方实验室前段第一座桥所在的大房间，找到桥下岩石拱门旁的本杰明，使用次元转移穿过障碍。','Return to the first large bridge room in the Oriental Sorcery Lab. Find Benjamin beneath the stone arch and use Dimension Shift to reach him.'],
        reward:'10,000 G',region:'region-oriental-sorcery-lab'
      }
    ]
    const route=slug=>prefix+'/games/bloodstained-ritual-of-the-night/'+slug+'.html'
    const html=rescues.map(r=>{
      const body=card(t(...r.title),[
        field(t('前置条件','Requirements'),t(...r.requirements)),
        field(t('位置与路线','Location and route'),t(...r.location)),
        field(t('交付道具','Deliver'),t('回城石 ×1','Waystone ×1')),
        field(t('任务奖励','Reward'),r.reward)
      ])
      return body.replace('</div></section>','<p><a href="'+route('interactive-map')+'?entry=misc-benjamin-judd-part-'+r.part+'" target="_blank" rel="noopener noreferrer">'+t('查看地图位置','View map location')+'</a> · <a href="'+route(r.region)+'">'+t('区域攻略','Area walkthrough')+'</a></p></div></section>')
    }).join('')
    return html+'<p class="quest-completion"><strong>'+t('三次救援全部完成后','After all three rescues')+'</strong> '+t('返回阿文特村与本杰明对话，领取逆境戒指。三次任务共消耗 3 颗回城石，获得 16,000 G。','Return to Arvantville and speak to Benjamin to receive the Adversity Ring. The three rescues consume three Waystones and award 16,000 G.')+'</p><p>'+t('路线参考','Route references')+' <a href="https://video-game-guide-walkthrough.supersoluce.com/solution/bloodstained-ritual-of-the-night-guide-walkthrough/side-quests/other-quests/">Game of Guides</a> · <a href="https://holdtoreset.com/BLOODSTAINED-RITUAL-OF-THE-NIGHT-BENJAMIN-QUEST-GUIDE/">Hold to Reset</a></p>'
  }
  if(key==='quest-lindsay'||key==='quest-abigail')return require('./bloodstained-quest-chains.cjs').render(key,en,card,field,escape,slug=>prefix+'/games/bloodstained-ritual-of-the-night/'+slug+'.html')
  const ids={
    'quest-lindsay':['quest-lindsay-first-mortes','quest-deeseama-speed-belt','quest-lindsay-lamashtu-diamond'],
    'quest-abigail':['quest-abigail-coat-memory'],
    'quest-farmer':['quest-farmer-seeds']
  }[key]
  const english={
    'quest-lindsay-first-mortes':['Establish the village base and meet Dominique and Johannes.','Defeat five Mortes, then report back to Lindsay.','Three rings (exact item names unconfirmed).'],
    'quest-deeseama-speed-belt':['Reach the Forbidden Underground Waterway and accept the relevant bounty, if available.','Defeat Deeseama while farming Aqua Stream and report back to the village. The required kill count is unconfirmed.','Speed Belt (unconfirmed).'],
    'quest-lindsay-lamashtu-diamond':['Reach the Secret Sorcery Lab and unlock Lindsay’s bounty chain.','Defeat Lamashtu and report back. The required quantity is unconfirmed.','One Diamond (unconfirmed).'],
    'quest-abigail-coat-memory':['Establish the village base.','Deliver one Tunic or Coat (exact item name unconfirmed).','Five Rice (unconfirmed).'],
    'quest-farmer-seeds':['Reach Arvantville and obtain seeds.','Give seeds to the farmer; return later for the harvest.','Crops and cooking ingredients.']
  }
  if(!ids)return ''
  return ids.map(id=>{
    const q=quests.find(x=>x.id===id)
    return en?card(q.name_en,[field('Requirements',english[id][0]),field('Objective',english[id][1]),field('Reward',english[id][2])]):card(q.name_zh,[field('前置条件',q.prerequisites),field('任务目标',q.objectives),field('奖励',q.rewards),field('后续任务',q.follow_up)])
  }).join('')
}
function extra(key,en){
  if(key==='quests'||key.startsWith('quest-'))return side(key,en)
  if(key==='achievements')return data(key).map(x=>card(en?x.name_en:x.name_zh,en?[x.group==='DLC Classic II'?'Classic II':'',x.official_description_en]:[x.group,x.condition,x.method])).join('')
  const F=field
  const groups={
    faq:[['faq','卡关问答',x=>[x.question,x.answer.replace('提升 Grade/Rank','提升 Grade')]]],
    abilities:[['abilities','关键能力与解锁',x=>[x.name_zh,F('效果',x.effect),F('获取方式',x.obtain_method),F('位置',x.location)]]],
    'shard-archive':[['shards','碎片图鉴',x=>[x.name_zh,F('类别',x.category.split('（')[0]),F('效果',x.effect),F('消耗魔力',x.mana_cost),F('掉落怪物',x.source_enemy),F('获取地点',x.location),F('强化效果',/^(待核|待确认)/.test(x.rank_effect)?'待实机核对':x.rank_effect)]]],
    'rank-nine':[['shard_rank_transformations','强化等级 9 与被动叠加',x=>[x.shard_name_zh,F('强化效果',x.rank_effect_detail),F('技能效果',x.skill_effect),F('叠加规则',x.stacking)]]],
    weapons:[['weapons','武器属性与获取',x=>[x.name_zh,F('武器类别',x.category),F('攻击力',x.attack),F('伤害类型',x.attack_type),F('获取方式',x.obtain_method),F('位置',x.location),F('招式',x.special_move),F('指令',x.special_input),F('消耗',x.special_cost),F('配方',x.upgrade_recipe)]]],
    armor:[['equipment','防具与饰品图鉴',x=>[x.name_zh,F('装备部位',x.slot),F('属性',x.defense),F('抗性',x.resistances),F('效果',x.effect),F('获取方式',x.obtain_method),F('位置',x.location),F('配方',x.upgrade_recipe)]]],
    'recipe-books':[['recipe_books','食谱书位置',x=>[x.name_zh,F('位置',x.location),F('解锁条件',x.access_requirement),F('料理',x.related_dishes)]]],
    cooking:[['foods','料理材料与首次加成',x=>[x.dish_name,F('材料',x.ingredients),F('首次加成',x.first_bonus),F('购买价格',String(x.price_buy).includes('冲突')?'':x.price_buy)]]],
    items:[['items','道具用途与来源',x=>[x.name_zh,F('效果',x.effect),F('获取方式',x.obtain_method),F('位置',x.location)]]],
    alchemy:[['recipes','炼金材料清单',x=>[x.result_name,F('材料',x.materials),F('解锁条件',x.unlock_condition)]]]
  }
  if(en){
    const weaponType={'剑':'Sword','大剑':'Greatsword','刀':'Katana','短剑':'Dagger','刺剑':'Rapier','鞭':'Whip','长枪':'Spear','枪':'Firearm','鞋/踢击':'Shoes','棍':'Club','斧':'Axe'}
    const translateStats=value=>String(value??'').replaceAll('最大','Max ').replaceAll('、',', ').replaceAll('；','; ').replace(/[^\x00-\x7F]/g,'').trim()
    const ingredients={'米':'Rice','岩盐':'Halite','海胆':'Sea Urchin','酱油':'Soy Sauce','苹果':'Apple','黑胡椒':'Black Pepper','鸡蛋':'Egg','番茄':'Tomato','清汤':'Consommé','白酱':'White Sauce','G-Bone 牛排':'G-Bone Steak','奶酪':'Cheese','咖喱酱':'Curry Sauce','飞牛牛肉':'Flying Beef','羽猪肉':'Plume Pork','弗内乌斯鱼片':'Forneus Filet','莫科韭葱':'Moco Leek','意面':'Pasta','浓奶油':'Heavy Cream','龙蛋':'Dragon Egg','蛤蜊酱':'Clam Sauce','妖精叶':'Fey Leaf','草莓':'Strawberry','红豆沙':'Red Bean Paste','中式面条':'Chinese Noodles','盐汤':'Salt Broth','落叶':'Fell Leaf','酱油汤':'Soy Broth','豚骨汤':'Tonkotsu Broth','味噌汤':'Miso Broth','黄油':'Butter','玉米':'Corn','牛奶':'Milk','面包':'Bread','土豆':'Potato','兽牛肉':'Beast Beef','糖':'Sugar','大蒜':'Garlic','面粉':'Flour','莫科油':'Moco Oil','味噌':'Miso','姜':'Ginger','披萨面团':'Pizza Dough','炸鱼':'Fried Fish','炸土豆':'Fried Potatoes','水生鱼片':'Aquatic Filet','兽奶':'Beast Milk','小苏打':'Baking Soda','肉桂':'Cinnamon','派皮':'Pie Dough','柠檬':'Lemon','可丽饼皮':'Crepe Dough','可可':'Cocoa','饼干':'Cookies','海绵蛋糕':'Sponge Cake','苏打水':'Soda Water','神露':'Ambrosia','鼠尾':'Rat Tail','蛙眼':'Toad Eye','魔女之泪':'Witch’s Tears'}
    function foodMaterials(values){
      return values.map(value=>{
        const match=value.match(/^(.+?)\s*[x×]\s*(\d+)$/i)
        if(!match||!ingredients[match[1].trim()])return ''
        return ingredients[match[1].trim()]+' ×'+match[2]
      }).filter(Boolean)
    }
    const categoryMap={'head':'Head','body':'Body','accessory':'Accessory','scarf':'Scarf'}
    const englishGroups={
      weapons:['weapons','Weapon archive',x=>[x.name_en,F('Attack',translateStats(x.attack)),F('Type',weaponType[x.category]||weaponType[x.type]),F('Damage',x.attack_type?.split('/').map(v=>({'斩击':'Slash','打击':'Strike','刺击':'Thrust','暗':'Dark','火':'Fire','冰':'Ice','雷':'Lightning','光':'Light'}[v])).filter(Boolean))]],
      armor:['equipment','Equipment archive',x=>[x.name_en,F('Slot',categoryMap[x.equip_slot]||x.equip_slot),F('Stats',translateStats(x.defense))]],
      'shard-archive':['shards','Shard archive',x=>[x.name_en,F('Category',x.category.match(/\(([^)]+)\)|（([^）]+)）/)?.slice(1).find(Boolean)),F('MP cost',translateStats(x.mana_cost)),F('Enemy source',String(x.source_enemy||'').split('（')[0].replace(/[^\x00-\x7F]/g,''))]],
      cooking:['foods','Food archive',x=>[x.name_en,F('Ingredients',foodMaterials(x.ingredients)),F('First-time bonus',translateStats(x.first_bonus)),F('Buy',String(x.price_buy||'').includes('冲突')?'':translateStats(x.price_buy))]]
    }
    if(!englishGroups[key])return ''
    const [table,title,fields]=englishGroups[key]
    return section(title,data(table).map(x=>{
      const [name,...lines]=fields(x)
      return card(name,lines.some(line=>clean(line.value))?lines:[F('Entry',name)])
    }).join(''))
  }
  return (groups[key]||[]).map(([file,title,fields])=>{
    const items=data(file)
    const entries=(items.systems||items).map(x=>{
      const [name,...lines]=fields(x)
      return card(name,lines)
    }).join('')
    return section(title,entries)
  }).join('')
}
function shardArchive(en,demons,guideRows,path,map,translations){
  const t=(zh,english)=>en?english:zh
  const normalize=x=>String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'')
  const sources=new Map()
  for(const group of demons){
    for(const row of group[4]){
      const match=row[5].match(/^(.+?)\s+(\d+(?:\.\d+)?%)$/)
      if(!match)continue
      const key=normalize(match[1])
      const id=row[1].slice(0,3)
      const source={id,name:t(row[0].slice(4),row[1].slice(4)),rate:match[2]}
      if(!sources.has(key))sources.set(key,[])
      sources.get(key).push(source)
    }
  }
  const alias=name=>{
    const key=normalize(name).replace(/^familiar/,'')
    return key==='directionalshield'?'directedshield':key
  }
  const mapEntries=new Map(map.shards.map(shard=>[alias(shard.name.en),shard]))
  const monsterNames=new Map(map.demons.map(demon=>[demon.number,demon.name.en]))
  const categoryNames={CONJURE:t('红色碎片','Conjure'),DIRECTIONAL:t('紫色碎片','Directional'),PASSIVE:t('黄色碎片','Passive'),MANIPULATIVE:t('蓝色碎片','Manipulative'),FAMILIAR:t('绿色使魔碎片','Familiar'),SKILL:t('白色技能碎片','Skill')}
  const archive=data('shards')
  const known=new Set(archive.map(item=>alias(item.name_en)))
  for(const shard of map.shards){
    if(!known.has(alias(shard.name.en))) archive.push({name_en:shard.name.en,name_zh:translations.shards[shard.name.en]||shard.name.en,category:categoryNames[shard.type]})
  }
  const walkthrough=new Map([['craftwork',guideRows[1]],['reflectorray',guideRows[2]],['aquastream',guideRows[3]],['deepsinker',guideRows[4]],['invert',guideRows[4]],['highjump',guideRows[5]],['accelerator',guideRows[6]]])
  return archive.map(item=>{
    const key=normalize(item.name_en)
    const mapShard=mapEntries.get(alias(item.name_en))
    const matches=[...(sources.get(key)||sources.get(normalize(mapShard?.name.en))||[])]
    for(const drop of mapShard?.demons||[]){
      const id=String(drop.id).padStart(3,'0')
      const enemy=monsterNames.get(drop.id)
      if(!enemy)continue
      const rate=typeof drop.drop_rate==='number'?(Math.round(drop.drop_rate*10000)/100)+'%':''
      const existing=matches.find(row=>row.id===id)
      if(existing){if(rate&&existing.rate!==rate)existing.rate+=' / '+rate;continue}
      matches.push({id,name:t(translations.demons[enemy]||enemy,enemy),rate})
    }
    const guide=walkthrough.get(key)
    const fields=en?[
      field('Category',categoryNames[mapShard?.type]||item.category.match(/（([^）]+)）/)?.[1]),
      field('MP cost',String(item.mana_cost||'').replace(/[\u4e00-\u9fff]/g,'')),
      ...(!matches.length&&!guide?[field('Source',String(item.source_enemy||'').split('（')[0])]:[])
    ]:[
      field('类别',categoryNames[mapShard?.type]||item.category.split('（')[0]),field('效果',item.effect),
      field('消耗魔力',item.mana_cost),
      ...(!matches.length?[field('来源',item.source_enemy)]:[]),
      field('获取地点',item.location),
      field('强化效果',/^(待核|待确认)/.test(item.rank_effect)?'待实机核对':item.rank_effect)
    ]
    if(guide)fields.push(field(t('获取与使用','Acquisition and use'),guide[en?3:2]))
    let html=card(t(item.name_zh,item.name_en),fields)
    const mapId='shard-'+String(mapShard?.name.en||item.name_en).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')
    html=html.replace('<section class="local-entry">','<section class="local-entry" id="'+mapId+'" data-search="'+escape(item.name_zh+' '+item.name_en+' '+(mapShard?.name.en||''))+'">')
    if(mapShard?.rooms?.length){
      const mapLink='<dl class="record-field"><dt>'+t('地图位置','Map locations')+'</dt><dd><a target="_blank" rel="noopener noreferrer" href="'+path('interactive-map')+'?entry='+mapId+'">'+t('查看碎片标记','View shard markers')+' ('+mapShard.rooms.length+')</a></dd></dl>'
      html=html.replace('</div></section>',mapLink+'</div></section>')
    }
    if(matches.length){
      const areas=new Set()
      for(const source of matches){
        const demon=map.demons.find(entry=>entry.number===Number(source.id))
        for(const areaId of demon?.areas||[]){
          const region=map.areas.find(area=>area.id===areaId)?.name.en
          if(region)areas.add(t(translations.areas[region]||region,region))
        }
      }
      if(areas.size)html=html.replace('</div></section>','<dl class="record-field"><dt>'+t('掉落怪物出没区域','Demon locations')+'</dt><dd>'+escape([...areas].join(en?', ':'、'))+'</dd></dl></div></section>')
      const links=matches.map(source=>'<a href="'+path('demons')+'#demon-'+source.id+'">'+escape(source.id+' '+localize(source.name,en))+' · '+source.rate+'</a>').join('<br>')
      html=html.replace('</div></section>','<dl class="record-field"><dt>'+t('掉落来源','Demon drops')+'</dt><dd>'+links+'</dd></dl></div></section>')
    }
    return html
  }).join('')
}
function itemArchive(en,map,translations,path){
  const t=(zh,english)=>en?english:zh
  const normalize=name=>String(name).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
  const slugify=name=>normalize(name).replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')
  const categories={'Supplies':'补给','Ingredient':'食材','Material':'材料','Weapon':'武器','Bullets':'弹药','Head Armor':'头部防具','Body Armor':'身体防具','Accessory':'饰品','Scarf':'围巾','Tome':'书籍','Key Item':'关键道具','Nonexistent':'其他'}
  const types={...categories,'Food':'料理'}
  const original=data('items')
  const areas=new Map(map.areas.map(area=>[area.id,area.name.en]))
  const monsters=new Map(map.demons.map(demon=>[demon.number,demon.name.en]))
  const archive=new Map()
  const mapIds=new Map()
  for(const item of map.items){
    const name=item.name.en
    const key=normalize(name)
    const base='item-'+slugify(name)
    const count=(mapIds.get(base)||0)+1
    mapIds.set(base,count)
    const id=base+(count>1?'-'+count:'')
    const existing=archive.get(key)
    if(existing){
      existing.ids.push(id)
      existing.item={...existing.item,...item,chests:[...(existing.item.chests||[]),...(item.chests||[])],demons:[...(existing.item.demons||[]),...(item.demons||[])]}
    }else archive.set(key,{item,ids:[id]})
  }
  for(const item of original){
    const key=normalize(item.name_en)
    if(archive.has(key)) archive.get(key).original=item
    else archive.set(key,{item:{name:{en:item.name_en},type:'Nonexistent'},original:item,ids:['item-'+slugify(item.name_en)]})
  }
  const groups=new Map()
  for(const {item,original:old,ids} of archive.values()){
    const name=item.name.en
    const label=t(old?.name_zh||translations.items[name]||name,name)
    const category=item.type==='Nonexistent'&&old?'Supplies':item.type
    const chestAreas=[...new Set((item.chests||[]).map(chest=>areas.get(chest.area)).filter(Boolean))]
    const names=chestAreas.map(name=>t(translations.areas[name]||name,name))
    const fields=[
      field(t('类别','Category'),t(types[item.subtype]||categories[category]||categories.Nonexistent,item.subtype==='Food'?'Food':category)),
      ...(!en&&old?[field('效果',old.effect),field('获取方式',old.obtain_method),field('位置',old.location)]:[]),
      ...(en&&item.description?.en?[field('Description',item.description.en)]:[]),
      field(t('购买价格','Buy price'),item.shop?.price!=null?item.shop.price+' G':undefined),
      field(t('获取方法','Acquisition'),[
        item.shop?.craft?t('制作后可从商店购买','Available in shop after crafting'):item.shop?t('商店购买','Shop'):null,
        item.alchemy?t('炼金','Alchemy'):null,item.cook?t('烹饪','Cooking'):null,item.farm?t('农场种植','Farm'):null,
        item.quest?t('任务奖励','Quest reward'):null,names.length?t('宝箱：','Chests: ')+names.join(en?', ':'、'):null
      ]),
      field(t('所需配方书','Recipe book'),item.alchemy?.recipe?t(translations.items[item.alchemy.recipe]||item.alchemy.recipe,item.alchemy.recipe):undefined),
      field(t('合成材料','Ingredients'),(item.alchemy?.materials||[]).map(([name,quantity])=>t(translations.items[name]||name,name)+' ×'+quantity))
    ]
    let html=card(label,fields)
    let extra=''
    if(item.quest?.npc){
      const quest=item.quest.npc.toLowerCase()
      const npc={lindsay:'琳赛',abigail:'阿比盖尔',susie:'苏西'}[quest]
      if(npc)extra+='<p><a href="'+path('quest-'+quest)+'">'+t(npc+'的任务奖励',item.quest.npc+' quest reward')+'</a>'+(item.quest.quantity?' ×'+item.quest.quantity:'')+'</p>'
    }
    if(item.demons?.length){
      const drops=item.demons.map(drop=>{
        const enemy=monsters.get(drop.id)
        if(!enemy)return ''
        const id=String(drop.id).padStart(3,'0')
        const rate=typeof drop.drop_rate==='number'?(Math.round(drop.drop_rate*10000)/100)+'%':''
        return '<a href="'+path('demons')+'#demon-'+id+'">'+escape(id+' '+t(translations.demons[enemy]||enemy,enemy)+(rate?' · '+rate:''))+'</a>'
      }).filter(Boolean)
      if(drops.length)extra+='<dl class="record-field"><dt>'+t('怪物掉落','Demon drops')+'</dt><dd>'+drops.join('<br>')+'</dd></dl>'
    }
    if(item.chests?.length){
      extra+='<dl class="record-field"><dt>'+t('地图位置','Map locations')+'</dt><dd><a target="_blank" rel="noopener noreferrer" href="'+path('interactive-map')+'?entry='+ids[0]+'">'+t('查看宝箱标记','View chest markers')+' ('+item.chests.length+')</a></dd></dl>'
    }
    if(category==='Weapon')extra+='<p><a href="'+path('weapons')+'">'+t('查看武器图鉴','Weapon archive')+'</a></p>'
    if(['Head Armor','Body Armor','Accessory','Scarf'].includes(category))extra+='<p><a href="'+path('armor')+'">'+t('查看防具与饰品','Armor and accessories')+'</a></p>'
    html=html.replace('<section class="local-entry">','<section class="local-entry" id="'+ids[0]+'" data-search="'+escape(label+' '+name)+'">'+ids.slice(1).map(id=>'<span id="'+id+'"></span>').join(''))
      .replace('</div></section>',extra+'</div></section>')
    if(!groups.has(category)) groups.set(category,[])
    groups.get(category).push(html)
  }
  return [...groups].map(([category,items])=>section(t(categories[category]||categories.Nonexistent,category)+' · '+items.length,items.join(''))).join('')
}
function addCraftingRecipes(kind,source,normalize,equipment){
  const map=require('../content/games/bloodstained-ritual-of-the-night/map-upstream.json')
  const books=new Map(map.items.filter(i=>i.alchemy?.recipe).map(i=>[normalize(i.name.en),i.alchemy.recipe]))
  const recipes=require('./bloodstained-crafting-additions.cjs')[kind]
  const translations=require('../content/games/bloodstained-ritual-of-the-night/map-translations.zh.json').items
  const names=new Map(Object.entries(translations).map(([en,zh])=>[normalize(en),zh]))
  const zhName=en=>names.get(normalize(en))||glossary.get(en)||en
  for(const item of equipment){
    const key=normalize(item.name_en)
    if(source.has(key))continue
    const entry=Object.entries(recipes).find(([name])=>normalize(name)===key)
    if(!entry)continue
    const materials=Object.entries(entry[1])
    const book=books.get(key)
    const unlock=book
      ? ['取得《'+translations[book]+'》后，回阿文特村找约翰内斯炼成。','Obtain '+book+', then craft with Johannes in Arvantville.']
      : ['在阿文特村炼成，具体装备配方书解锁条件待核对。','Craft at Johannes’s workshop. The exact recipe-book requirement needs confirmation.']
    source.set(key,{group:[null,null,...unlock],row:[item.name_zh,item.name_en,materials.map(([name,n])=>zhName(name)+' ×'+n).join('、'),materials.map(([name,n])=>name+' ×'+n).join(' + ')]})
  }
}
function armorArchive(en,recipes,ingredients){
  const normalize=name=>name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
  const source=new Map()
  recipes.forEach((group,i)=>group[4].forEach((row,j)=>source.set(normalize(row[1]),{group,row,anchor:j===0?'step-'+i:undefined})))
  const equipment=data('equipment')
  addCraftingRecipes('armor',source,normalize,equipment)
  const names=new Set(equipment.map(item=>normalize(item.name_en)))
  for(const [key,recipe] of source){
    if(names.has(key))continue
    const [zh,name]=recipe.row
    const head=/Hat|Beret|Circlet|Hairband/.test(name)
    equipment.push({name_zh:zh,name_en:name,slot:head?'头部':'身体',equip_slot:head?'head':'body'})
    names.add(key)
  }
  const t=(zh,english)=>en?english:zh
  const types={head:'Head',body:'Body',accessory:'Accessory',scarf:'Scarf'}
  return equipment.map(item=>{
    const recipe=source.get(normalize(item.name_en))
    const stats=recipe&&recipe.row[4]?t(recipe.row[4],recipe.row[5]):en?String(item.defense||'').replace(/[\u4e00-\u9fff]/g,''):item.defense
    const fields=[
      field(t('装备部位','Equipment slot'),en?(types[item.equip_slot]||item.equip_slot):item.slot),
      field(t('属性','Stats'),stats),
      ...(!en?[field('抗性',item.resistances),field('效果',item.effect),field('获取方式',item.obtain_method),field('位置',item.location)]:[])
    ]
    if(recipe)fields.push(field(t('获取与解锁','Acquisition and unlock'),recipe.group[en?3:2]))
    else if(!en)fields.push(field('配方',item.upgrade_recipe))
    let html=card(t(item.name_zh,item.name_en),fields)
    if(recipe){
      const materials=ingredients(recipe.row[2],recipe.row[3])
      html=html.replace('</div></section>','<dl class="record-field"><dt>'+t('合成材料','Ingredients')+'</dt><dd>'+materials+'</dd></dl></div></section>')
      if(recipe.anchor)html=html.replace('<section class="local-entry">','<section class="local-entry" id="'+recipe.anchor+'">')
    }
    return html
  }).join('')
}
function weaponArchive(en,recipes,ingredients){
  const normalize=name=>name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
  const source=new Map()
  recipes.forEach((group,i)=>group[4].forEach((row,j)=>source.set(normalize(row[1]),{group,row,anchor:j===0?'step-'+i:undefined})))
  const t=(zh,english)=>en?english:zh
  const damage={'斩击':'Slash','打击':'Strike','刺击':'Thrust','暗':'Dark','火':'Fire','冰':'Ice','雷':'Lightning','光':'Light'}
  const types={'剑':'Sword','大剑':'Greatsword','刀':'Katana','短剑':'Dagger','刺剑':'Rapier','鞭':'Whip','长枪':'Spear','枪':'Firearm','鞋/踢击':'Shoes','棍':'Club','斧':'Axe'}
  const equipment=data('weapons')
  addCraftingRecipes('weapons',source,normalize,equipment)
  return equipment.map(item=>{
    const recipe=source.get(normalize(item.name_en))
    const fields=[
      field(t('攻击力','Attack'),item.attack),
      field(t('武器类别','Weapon type'),en?(types[item.category]||types[item.type]):item.category),
      field(t('伤害类型','Damage type'),en?item.attack_type?.split('/').map(x=>damage[x.trim()]).filter(Boolean):item.attack_type),
      ...(!en?[field('获取方式',item.obtain_method),field('位置',item.location),field('招式',item.special_move),field('指令',item.special_input),field('消耗',item.special_cost)]:[])
    ]
    if(recipe){
      fields.push(field(t('获取与解锁','Acquisition and unlock'),recipe.group[en?3:2]))
    }else if(!en){
      fields.push(field('配方',item.upgrade_recipe))
    }
    let html=card(t(item.name_zh,item.name_en),fields)
    if(recipe){
      const materials=ingredients(recipe.row[2],recipe.row[3])
      html=html.replace('</div></section>','<dl class="record-field"><dt>'+t('合成材料','Ingredients')+'</dt><dd>'+materials+'</dd></dl></div></section>')
      if(recipe.anchor)html=html.replace('<section class="local-entry">','<section class="local-entry" id="'+recipe.anchor+'">')
    }
    return html
  }).join('')
}
function supplement(html,en){
  if(!html) return ''
  if(html.split('class="local-entry"').length<=4) return html
  const label=en?'Filter entries':'筛选条目'
  return '<div class="guide-records"><label>'+label+' <input type="search" class="record-search"></label> <output aria-live="polite"></output>'+html+'</div>'
}
module.exports={itemArchive,armorArchive,shardArchive,weaponArchive,addTerms,setLocale,localize,field,card,data,read,areas,extras,extra,renderArea,supplement}
