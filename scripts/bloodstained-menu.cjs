const {escape} = require('../assets/routes.js')
const local = require('./bloodstained-local.cjs')

// The first item in each group is the landing page used on the guide home.
const groups = [
  ['story','主线流程','Walkthrough',['start','walkthrough','faq',...local.areas.map(area=>area[0])]],
  ['maps','地图与收集','Maps and collectibles',['abilities','bosses','map-markers','travel','warps','secrets','chests','hidden-rooms','collectible-points','interactive-map']],
  ['quests','支线任务','Side quests',['quests','quest-susie','quest-lindsay','quest-abigail','quest-benjamin','quest-farmer']],
  ['shards','碎片图鉴','Shard archive',['shard-system','shard-archive','rank-nine','demons']],
  ['gear','武器装备','Weapons and armor',['weapons','armor','techniques']],
  ['craft','道具炼金料理','Items and crafting',['items','crafting','alchemy','cooking','recipe-books']],
  ['achievements','成就与周目','Achievements and modes',['achievements','achievement-route','difficulty','dlc']],
  ['sources','资料来源','Sources',['sources']]
]
const pages = [
  ['start','新手入门','Getting started'],
  ['abilities','关键能力','Key abilities'],
  ['chests','区域宝箱','Chests by area'],
  ['hidden-rooms','隐藏房间与破墙','Secret rooms and walls'],
  ['interactive-map','交互式地图','Interactive map'],
  ['map-markers','地图标记总览','Map marker overview'],
  ['collectible-points','隐藏与收集点','Secrets and collectible points'],
  ['warps','传送点清单','Warp rooms'],
  ['bosses','Boss 索引','Boss index'],
  ['shard-archive','碎片图鉴','Shard archive'],
  ['rank-nine','Rank 9 转换与叠加','Rank 9 and stacking'],
  ['items','道具图鉴','Item archive'],
  ['recipe-books','食谱书','Recipe books'],
  ['achievement-route','全成就路线','Achievement route'],
  ['shard-system','碎片系统','Shard system'],
  ['crafting','炼金与烹饪','Alchemy and cooking'],
  ['techniques','武器招式与强化','Weapon techniques'],
  ['travel','地图与传送机制','Map and travel mechanics'],
  ['difficulty','难度与周目','Difficulty and New Game+'],
  ['dlc','DLC 与模式','DLC and modes'],
  ['faq','FAQ 卡点','FAQ'],
  ['sources','资料来源','Sources']
].map(row=>[...row,[]])

function navigation(allPages,links,en){
  const byKey=new Map(allPages.map(([key],i)=>[key,links[i]]))
  const render=key=>{
    if(!byKey.has(key)) throw Error('Missing guide route '+key)
    return byKey.get(key)
  }
  const menu=groups.map(([id,zh,english,keys])=>[id,en?english:zh,keys.map(render)])
  for(const [,label,items] of menu){
    if(items.length===1) items[0]=items[0].replace(/>[^<]*<\/a>/,'>'+label+'</a>')
  }
  const home=menu.map(([,title,items])=>items.length===1?items[0]:
    '<section><h2>'+title+'</h2>'+items.join(' · ')+'</section>').join('')
  return {menu,home:'<nav class="guide-index">'+home+'</nav>'}
}

function render(key,en,path){
  const {card,field,data,areas,read}=local
  const t=(zh,english)=>en?english:zh
  const link=(slug,label)=>'<a href="'+path(slug)+'">'+escape(label)+'</a>'
  const regionName=id=>areas.find(area=>area[0]===id)?.[en?2:1]
  const areaLink=id=>regionName(id)?link(id,regionName(id)):''
  const bookRegions={'东方巫术实验室':'Oriental Sorcery Lab','禁忌地下水道':'Forbidden Underground Waterway','双龙塔':'Towers of Twin Dragons','城堡入口':'Entrance','里弗人工意识':'Livre Ex Machina','狄恩斯赫特大教堂':'Dian Cécht Cathedral','地狱炎窟/禁忌地下水道衔接区':'Inferno Cave / Forbidden Underground Waterway'}
  const list=(table,fields)=>data(table).map(x=>card(t(x.name_zh,x.name_en),fields(x))).join('')
  if(key==='start')return [
    card(t('船舱教学','First cabin'),[t('开右侧绿箱，装备小刀或功夫鞋。击败第一只海魔后装备蔚蓝飞溅，用右摇杆瞄准门上发光的机关。','Open the green chest on the right. Equip the Knife or Kung Fu Shoes. Defeat Seama, equip Cerulean Splash and aim at the glowing door mechanism.')]),
    card(t('开捷径再存档','Open the shortcut'),[t('用火焰加农炮点燃船炮，轰开捷径。进入船尾前先在红房存档，战斗中先清掉威沛召唤的小怪。','Use Flame Cannon to fire the ship’s cannon. Save in the red room before Vepar. Clear the summoned Seamas first.')]),
    card(t('抵达阿文特村','Arvantville'),[t('找约翰内斯炼药，去多米尼克的商店取得村庄钥匙。出门上一层向左，激活绿色传送房。','Craft supplies with Johannes, get the Village Key at Dominique’s shop and activate the warp room upstairs to the left.')]),
    areaLink(areas[0][0])+' · '+areaLink(areas[1][0])
  ].join('')
  if(key==='bosses')return data('bosses').map(x=>{
    const title=t(x.name_zh,x.name_en)+' · '+regionName(x.region)
    const lines=en?[regionName(x.region),areas.find(a=>a[0]===x.region)?.[4]]:[field('位置',x.location),field('前置条件',x.prerequisites),field('弱点',x.weaknesses),field('打法',x.phases.map(phase=>phase.strategy)),field('掉落',x.drops),field('奖励',x.rewards)]
    return card(title,lines).replace('</section>',areaLink(x.region)+'</section>')
  }).join('')
  if(['chests','hidden-rooms'].includes(key)){
    const entries=data(key.replace('-','_'))
    return areas.map(([id])=>{
      const rows=entries.filter(x=>x.region_id===id)
      if(!rows.length)return ''
      return '<h2>'+areaLink(id)+'</h2>'+rows.map((x,i)=>card(t(x.name_zh,(x.name_en&&!/[\u4e00-\u9fff]/.test(x.name_en)?x.name_en:regionName(id)+' · '+(key==='chests'?'Chest':'Secret room')+' '+(i+1))),en?[regionName(id)]:[field('位置',x.location),field('入口',x.entrance),field('所需能力',x.required_ability),field('所需道具',x.required_item),field('奖励',x.contents||x.rewards)])).join('')
    }).join('')
  }
  if(key==='recipe-books'){
    const details=[
      ['Green chest in an isolated corner or red portal room in the Oriental Sorcery Lab.','Soy, salt, tonkotsu and miso ramen.'],
      ['Upper-left of the large waterfall. Invert to reach the hidden upper platform.','Curry rice, beef, pork, chicken and seafood curry; curry sauce.'],
      ['Green chest on the outer left tower platform. Invert, High Jump or Double Jump may be needed.','Macaroni gratin, classic spaghetti, carbonara, clam and sea urchin pasta.'],
      ['Second tall room; Invert to reach the upper-left hidden room and chest.','Steak, hot pots and meat dishes.'],
      ['Below the platform in a large room to the right. Invert to reach the ceiling chest.','Fried fish, fish and chips, simmered Forneus and fish hot pot.'],
      ['Upper left tower; follow the golden platforms to the green chest at the end of the left path.','Sweets such as cookies, cakes, pies and crepes.'],
      ['Green chest beyond the sliding passage near the lower library bookcases; Reflector Ray may be needed.','Cookies, chocolate cookies and cinnamon cookies.'],
      ['Drop the large bell to break the rubble and open the route; green chest in the room to the right.','Sponge, chiffon, cheese, chocolate and strawberry cakes.'],
      ['Upper library; use Reflector Ray to reach the high area near O.D. and look for the green chest.','Apple juice, strawberry milk, lemonade and smoothie.'],
      ['Green chest in the Forbidden Underground Waterway. Check the lower central passages; exact location requires confirmation.','Advanced dishes; exact unlocks require confirmation.'],
      ['Break a hidden wall near the passage from Inferno Cave to the Waterway. Exact location requires confirmation.','Advanced dishes; exact unlocks require confirmation.']
    ]
    return data('recipe_books').map((book,i)=>card(t(book.name_zh,book.name_en),[
      field(t('区域','Region'),t(book.region,bookRegions[book.region]||book.name_en)),
      field(t('位置','Location'),t(book.location.replaceAll('exterior','外侧').replaceAll('Key Items','关键道具'),details[i][0])),
      field(t('解锁条件','Access'),t(book.access_requirement,'Progress through the story; later books may require movement abilities.')),
      field(t('料理','Unlocked dishes'),t(book.related_dishes,details[i][1]))
    ])).join('')
  }
  if(key==='warps')return card(t('阿文特村','Arvantville'),[t('出据点上一层向左，寻找吹笛人图案的彩绘玻璃。','Leave the base, climb one floor and head left to the stained glass depicting a piper.')])+card(t('城堡入口','Entrance'),[t('见到马车夫后原路返回城堡入口上层，进入绿色房间激活传送。','After meeting the coachman, return to the upper Entrance and enter the green room to activate it.')])
  if(key==='sources')return data('sources').map(x=>{
    if(!/^https?:\/\//.test(x.url))return ''
    const url=new URL(x.url)
    return '<section class="local-entry"><h3><a href="'+escape(url.href)+'">'+escape(x.id+' · '+t(x.name,url.hostname))+'</a></h3><p>'+escape([x.language,x.accessed_at,x.status,t(x.purpose,'')].filter(Boolean).join(' · '))+'</p></section>'
  }).join('')
  if(key==='dlc')return '<h2>Classic II · Dominique’s Curse</h2>'+data('achievements').filter(x=>x.group==='DLC Classic II').map(x=>card(t(x.name_zh,x.name_en),en?[x.official_description_en]:[x.condition,x.method])).join('')+link('difficulty',t('难度与周目','Difficulty and New Game+'))
  if(key==='achievement-route')return [
    card(t('初次通关','First playthrough'),[t('推进到终焉之间，在吉贝尔战前另存一档。分别完成直接击败吉贝尔和持有斩月刀后击败吉贝尔的结局，再读档斩红月。','Keep a save before Gebel. Defeat him before and after obtaining Zangetsuto on separate attempts. Reload and cut the red moon to continue.')]),
    card(t('终局回访','Endgame cleanup'),[t('用反转和次元转移补地图，回收钥匙房、8 位噩梦和列车隐藏敌人。探索率达到 99% 后借征服之书挑战 O.D.。','Revisit locked rooms, the train and 8-bit Nightmare with Invert and Dimension Shift. At 99% map completion borrow the Tome of Conquest for O.D.')]),
    link('achievements',t('查看全部条件','All requirements'))
  ].join('')
  const system={
    'shard-system':[0,'Collect duplicate shards to raise Grade. Use materials at Johannes’s workshop for Rank. At Rank 9 a passive also grants a toggleable skill.'],
    crafting:[1,'Craft at the village workshop. Prepare a dish and eat it once for its permanent bonus. Check the shop before spending more ingredients.'],
    techniques:[3,'Use a compatible weapon and land the technique to gain proficiency. At mastery, most techniques work with other weapons of the same class.'],
    travel:[4,'Red rooms save and restore HP and MP. Green rooms link activated warp points. Use a Waystone to return to the village.'],
    difficulty:[5,'Choose Normal for the first run. Use a separate slot for New Game+ to keep the cleared save available for exploration.']
  }[key]
  if(system){
    const systems=data('mechanics').systems
    const rules=key==='crafting'?[systems[1],systems[2]]:[systems[system[0]]]
    if(key==='shard-system'){
      const shard=rules[0]
      const limits=shard.limits
      return card(t(shard.name_zh,shard.name_en),[
        ...(en?[system[1]]:[shard.summary,shard.key_rules]),
        field(t('强化等级上限','Maximum rank'),limits.rank_max),
        field(t('品级上限','Maximum grade'),limits.grade_max),
        field(t('同名碎片持有上限','Maximum copies of the same shard'),limits.max_copies),
        field(t('每类普通碎片装备上限','Equipped shards per regular type'),limits.equipped_slots_per_type),
        field(t('白色技能碎片占用装备槽','Skill shards occupy an equipment slot'),limits.skill_shards_occupy_slot?t('是','Yes'):t('否','No'))
      ])
    }
    let html=en?card(rules[0].name_en,[system[1]]):rules.map(x=>card(x.name_zh,[x.summary,x.key_rules,x.limits])).join('')
    if(key==='techniques'){
      const lines=read('武器招式与强化.md').split(/\r?\n/).filter(l=>l.startsWith('|')&&!/^\|---|^\| 秘技/.test(l))
      html+=lines.map(line=>{
        const [name,input,mp,weapons]=line.split('|').slice(1).map(s=>s.trim())
        const englishName=name.replace(/^[^A-Za-z]+/,'').split('（')[0]||'Eleventh Hour'
        const chineseName=name.split(/[A-Za-z]/)[0].trim()
        const special=name.includes('专属')?t('武器专属','Weapon exclusive'):name.includes('隐藏')?t('隐藏招式','Hidden technique'):''
        const direction=en?input.replaceAll('可连按三次','up to three times').replaceAll('连按三次','press three times').replaceAll('可长按','hold').replaceAll('连按','repeat').replaceAll('（',' (').replaceAll('）',')'):input
        return card(t(chineseName,englishName),[
          field(t('输入指令','Command'),direction),
          field(t('魔力消耗','MP cost'),mp.replace('/秒',en?'/sec':'/秒')),
          field(t('适用武器','Compatible weapons'),en?'':weapons.split('、')),
          field(t('备注','Notes'),special)
        ])
      }).join('')
    }
    return html
  }
  if(en){
    if(key==='abilities'){
      const hints=['Defeat Seama aboard the galleon.','Visit Dominique in Arvantville.','Buy at the village shop for a quick return to town.','Defeat Craftwork and move the pillar by the coach.','Defeat Andrealphus in the library.','Open the chest below Valac.','Bring Silver Bromide to Dominique.','Show your photograph to O.D.','Defeat Bathin in the underground lab.','Defeat Bloodless and drain the Entrance fountain.','Farm Deeseama in the waterway.','Visit the middle lift stop after Alfred.','Defeat Orobas in Inferno Cave.','Invert at the right tower and open the chest near the spikes.','Win the second Zangetsu battle.','Beat Harrier in the race.','Defeat Gremory in Glacial Tomb.','Defeat O.D. in Glacial Tomb.','Invert in the tall Cathedral hall west of the Hall of Termination.','Farm Poltergeist in the Cathedral.','Defeat Glutton Train.','Defeat Doppelganger in the Secret Sorcery Lab.','Borrow from O.D. at 99% map completion.']
      return data('abilities').map((x,i)=>card(x.name_en.split('（')[0],[hints[i]])).join('')
    }
    if(key==='faq')return areas.map(area=>card('How do I progress in '+area[2]+'?',[area[4]])+areaLink(area[0])).join('')
    if(key==='rank-nine')return data('shard_rank_transformations').map(x=>card(x.shard_name_en,['Rank 9 · Unlock the matching toggleable skill.',x.drop_rate])).join('')
    if(key==='items')return list('items',x=>[x.price_buy?'Buy · '+x.price_buy:'',x.price_sell?'Sell · '+x.price_sell:'',x.stack_size?'Stack · '+x.stack_size:''])

  }
  return ''
}
module.exports={groups,pages,navigation,render}
