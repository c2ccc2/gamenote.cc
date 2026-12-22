// Totals include the material paid when changing paths. See darksouls.wikidot.com/upgrade.
const paths={
 Strongest:['普通 +10 → 普通 +15','Standard +10 → Standard +15','安德烈','Andre','特大块余烬','Very Large Ember','newlondo','小隆德排水后，从吸魂鬼大厅沿楼梯上楼开箱。','Drain New Londo and climb the stairs above the Darkwraith hall to the chest.',0,7],
 Crystal:['普通 +10 → 结晶 +5','Standard +10 → Crystal +5','巨人铁匠','Giant Blacksmith','结晶余烬','Crystal Ember','archives','公爵书库通往庭院的梯子附近，在书柜后的房间开箱。结晶武器无法常规修理，建议用备用武器。','Open the chest in the room behind the bookcase near the ladder to the Archives garden. Use a spare weapon as normal repairs are unavailable.',0,8],
 Lightning:['普通 +10 → 雷电 +5','Standard +10 → Lightning +5','巨人铁匠','Giant Blacksmith','转雷电无需余烬','No ember for Lightning','sens_u','塞恩古城滚石坡底的宝箱怪掉落雷电枪。从这把枪起步只需 7 块楔形石块和 1 块原盘。','The mimic below the boulder ramp in Sen’s Fortress drops a Lightning Spear. Starting there costs only 7 chunks and 1 slab.',0,8],
 Raw:['普通 +5 → 粗制 +5','Standard +5 → Raw +5','安德烈','Andre','大块余烬','Large Ember','depths','底层第一名屠夫旁边开箱。普通 +5 时就要选粗制，别先升到普通 +6。','Open the chest by the first butcher in the Depths. Choose Raw at standard +5 before advancing to standard +6.',-1,0],
 Magic:['普通 +5 → 魔法 +5 → 魔法 +10','Standard +5 → Magic +5 → Magic +10','李凯尔特','Rickert','大块魔法余烬','Large Magic Ember','archives','击败白龙希斯后，回公爵书库第一次遭遇希斯的房间开箱。','After beating Seath, return to the room of your first encounter in the Archives and open the chest.',1,7],
 Enchanted:['普通 +5 → 魔法 +5 → 魔力 +5','Standard +5 → Magic +5 → Enchanted +5','李凯尔特','Rickert','魔力余烬','Enchanted Ember','garden','穿过黑森林庭院的徽章门，在大蘑菇人守卫的水池里开箱。','Beyond the crest door in Darkroot Garden, open the chest in the pool guarded by mushroom parents.',1,8],
 Divine:['普通 +5 → 神圣 +5 → 神圣 +10','Standard +5 → Divine +5 → Divine +10','安德烈','Andre','神圣余烬、大块神圣余烬','Divine and Large Divine Embers','tomb','击败月光蝶后到桥对面塔顶拿第一块。第二块在巨人墓地的石棺坑里，先从上方引开巨型骷髅。','Collect the first atop the tower beyond Moonlight Butterfly. The second lies in the giant skeleton pit in the Tomb of the Giants. Lure the guards away from above.',2,7],
 Occult:['普通 +5 → 神圣 +5 → 邪教 +5','Standard +5 → Divine +5 → Occult +5','安德烈','Andre','神圣余烬、黑暗余烬','Divine and Dark Embers','painted','月光蝶桥对面塔顶拿神圣余烬。绘画世界地下拿别馆钥匙，开别馆门后直行到石化铁匠处拿黑暗余烬。','Collect the Divine Ember beyond Moonlight Butterfly. Retrieve the Annex Key underground in the Painted World. Enter the annex and go straight to the petrified smith for the Dark Ember.',2,8],
 Fire:['普通 +5 → 火焰 +5 → 火焰 +10','Standard +5 → Fire +5 → Fire +10','巴摩斯','Vamos','大块火焰余烬','Large Flame Ember','demons','恶魔遗迹前往恶魔火焰司祭雾门的路上向左走，穿过钻地虫伏击的通道，在尽头开箱。','Turn left on the approach to the Demon Firesage fog in Demon Ruins. Pass the burrowing worms and open the chest at the end.',3,7],
 Chaos:['普通 +5 → 火焰 +5 → 混沌 +5','Standard +5 → Fire +5 → Chaos +5','巴摩斯','Vamos','混沌火焰余烬','Chaos Flame Ember','demons','击败持续溃烂的生物使岩浆退去。到牛头恶魔群后方的岩浆中搜尸，戴焦黑橘色戒指再去更稳妥。','Defeat Ceaseless Discharge to lower the lava. Loot the body in lava behind the Taurus Demons. The Orange Charred Ring makes the crossing safer.',3,8]
}
const slabs=[
 ['asylum','楔形石','Titanite'],
 ['crystal','蓝楔形石','Blue Titanite'],
 ['tomb','白楔形石','White Titanite'],
 ['izalith','红楔形石','Red Titanite']
]
module.exports=({library,t,url,maps,name})=>{
 const map=id=>'<a target="_blank" rel="noopener" href="'+url('map-'+id)+'">'+name(maps.find(m=>m.id===id))+' ↗</a>'
 const routes=library.achievements.split('\n').flatMap((row,i)=>{
  const [k,z,e]=row.split('|')
  if(k!=='upgrades')return []
  const key=e.split(' ')[0]
  const [a,b,c,d,f,g,region,h,j,color,count]=paths[key]
  const type=color>=0?slabs[color]:null
  const budget=t('碎片 ×9','Shards ×9')+' · '+(color>0?t('绿色大碎片 ×10','Green Shards ×10'):t('大碎片','Large Shards')+' ×'+(color<0?10:9))+
   (type?' · '+t(type[1]+'块',type[2]+' Chunks')+' ×'+count+' · '+t(type[1]+'原盘',type[2]+' Slab')+' ×1':'')
  const goal='goal-'+(i+1)
  return [{goal,title:t(z,e),body:'<section class="gear-entry" id="'+goal+'"><h2>'+t(z,e)+'</h2><div class="soul-card"><strong>'+t(a,b)+'</strong><p>'+t(c,d)+' · '+t(f,g)+'</p><p>'+t(h,j)+'</p><p>'+budget+'</p>'+map(region)+(type?' · <a href="'+url('slabs')+'#pickup-'+[0,3,5,7][color]+'">'+t('原盘位置','Slab locations')+'</a>':'')+' · <a href="'+url('achievements')+'#'+goal+'">'+t('全成就攻略','Achievements')+'</a></div></section>'}]
 })
 return '<h2>'+t('十项武器强化成就','Ten weapon upgrade achievements')+'</h2><p>'+t('每条预算从一把普通 +0 武器起算，含变更装备时的材料。普通 +10 路线都要先把底层的大块余烬交给安德烈。神圣、魔法和火焰各准备两把 +5 分支武器，分别走向两个终点。','Each budget starts at standard +0 and includes ascension costs. For standard +10, give Andre the Large Ember from the Depths first. Prepare two weapons each at Divine, Magic and Fire +5 so you can finish both branches.')+'</p><div class="sgrid">'+routes.map(r=>'<a href="#'+r.goal+'">'+r.title+'</a>').join('')+'</div>'+
 '<div data-goal-list>'+routes.map(r=>r.body).join('')+'</div>'+
 '<h2>'+t('原盘路线','Slab routes')+'</h2><div class="sgrid">'+slabs.map(([,z,e],i)=>'<a id="slab-'+i+'" href="'+url('slabs')+'#pickup-'+[0,3,5,7][i]+'">'+t(z+'原盘',e+' Slab')+' ×'+(i?2:3)+'</a>').join('')+'</div><h2>'+t('分阶段强化与回退','Reinforcement stages and reversions')+'</h2>'
}
