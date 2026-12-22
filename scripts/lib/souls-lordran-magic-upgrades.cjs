module.exports=({t,url})=>{
 const a=(page,id,z,e)=>'<a href="'+url(page)+'#'+id+'">'+t(z,e)+'</a>'
 const p=(z,e)=>'<p>'+t(z,e)+'</p>'
 const card=(id,z,e,text,links)=>'<section class="gear-entry" id="'+id+'"><h2>'+t(z,e)+'</h2><div class="soul-card">'+text+links.join(' · ')+'</div></section>'
 const magic=p('想让武器一直带魔力伤害，走魔法或魔力分支。想在首领战前临时附魔，保留可附魔的普通武器。法杖本身不能用楔形石强化。','For persistent magic damage, use Magic or Enchanted. For a temporary boost before a boss, keep a buffable standard weapon. Catalysts cannot be reinforced with titanite.')+
 card('start','普通 +0 → 魔法 +5','Standard +0 → Magic +5',
 p('以长剑为例，先用 9 块楔形石碎片升到普通 +5。从传火祭祀场坐电梯下到小隆德，过木桥前沿崖边楼梯找到铁窗后的李凯尔特。','For a Longsword, spend nine Titanite Shards to reach standard +5. Take the lift from Firelink to New Londo and descend the cliff steps before the wooden bridges to Rickert’s barred window.')+
 p('选「变更装备」，用 1 块绿色楔形石大碎片转成魔法 +0，再用 9 块升到魔法 +5。这一步不需要余烬。','Choose Modify Equipment. Spend one Green Titanite Shard to convert to Magic +0 and nine more to reach Magic +5. No ember is needed yet.'),
 [a('weapons','longsword','长剑','Longsword'),a('embers','rickert-of-vinheim','李凯尔特','Rickert'),a('materials','stone-2','绿色大碎片','Green shards')])+
 card('magic','魔法 +5 → 魔法 +10','Magic +5 → Magic +10',
 p('击败白龙希斯后回公爵书库初战房间开箱。把大块魔法余烬交给李凯尔特，从 +5 升至 +9 共用 7 块蓝楔形石块，最后交 1 块蓝原盘升到 +10。','After defeating Seath, loot the chest in his first encounter room in the Archives. Give Rickert the Large Magic Ember. Spend seven Blue Titanite Chunks to reach +9 from +5, then a Blue Titanite Slab for +10.'),
 [a('embers','ember-5','大块魔法余烬','Large Magic Ember'),a('upgrades','goal-21','魔法武器成就','Magic Weapon achievement'),a('slabs','pickup-3','蓝原盘路线','Blue slabs')])+
 card('enchanted','魔法 +5 → 魔力 +5','Magic +5 → Enchanted +5',
 p('在黑森林庭院大蘑菇人守卫的水池开箱，交魔力余烬。魔法 +5 转魔力 +0 需 1 块蓝楔形石块，再用 7 块升到 +4，最后用 1 块蓝原盘升到 +5。要保留两把成品，提前准备两把魔法 +5。','Collect the Enchanted Ember in the mushroom pool in Darkroot Garden. Convert Magic +5 to Enchanted +0 with one Blue Titanite Chunk, spend seven more to reach +4 and one Blue Titanite Slab to finish. Prepare two Magic +5 weapons to keep both results.'),
 [a('embers','ember-6','魔力余烬','Enchanted Ember'),a('upgrades','goal-22','魔力武器成就','Enchanted Weapon achievement'),a('materials','stone-4','蓝楔形石块','Blue chunks')])+
 card('buffs','临时附魔与法杖选择','Temporary buffs and catalysts',
 p('左手持杖，右手装备可附魔的近战武器。以下法术各占 1 格，基础持续 60 秒。已转魔法或魔力的武器不能再用这三种法术附魔。','Hold a catalyst in the left hand and a buffable melee weapon in the right. Each spell takes one slot and lasts 60 seconds by default. Magic and Enchanted weapons cannot receive these buffs.')+
 '<table class="armor-parts"><thead><tr>'+t(['法术','智力','次数'],['Spell','INT','Casts']).map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+
 [['magic-weapon','魔法武器','Magic Weapon',10,5],['great-magic-weapon','强力魔法武器','Great Magic Weapon',15,3],['crystal-magic-weapon','结晶魔法武器','Crystal Magic Weapon',25,3]].map(([k,z,e,int,count])=>'<tr><td>'+a('spells',k,z,e)+'</td><td>'+int+'</td><td>'+count+'</td></tr>').join('')+'</tbody></table>'+
 p('在同一角色上比较法杖的魔法威力修正。低智力可看固定修正的乌拉席露白枝，高智力再比较罗根的杖。','Compare Magic Adjustment on the same character. Check the fixed adjustment of the Oolacile Ivory Catalyst at low Intelligence and compare Logan’s Catalyst at high Intelligence.'),
 [a('casting-tools','oolacile-ivory-catalyst','乌拉席露白枝','Oolacile Ivory Catalyst'),a('casting-tools','logans-catalyst','罗根的杖','Logan’s Catalyst')])
 let sum=0
 const costs=[53500,96000,25000,27000,30000,33000,36000,40000].map((cost,i)=>{
  sum+=cost
  const stage=i<2?['+0 → +10','+10 → +15'][i]:t('进阶','Ascended ')+'+'+(i-2)
  return '<tr><th scope="row">'+stage+'</th><td>'+cost.toLocaleString('en-US')+'</td><td>'+sum.toLocaleString('en-US')+'</td></tr>'
 }).join('')
 const pyro=p('提升咒术伤害要强化施法用的咒术之火。只消耗魂，不用余烬或楔形石。普通 +0 到进阶 +5 共需 340,500 魂，不含购买咒术的费用。','Reinforce the Pyromancy Flame to increase spell damage. No embers or titanite are required. Standard +0 to ascended +5 costs 340,500 souls, excluding spell purchases.')+
 card('teachers','取得火焰并升至 +10','Get the flame and reach +10',
 p('咒术师出身自带火焰。其他出身可在底层屠夫附近翻滚撞碎木桶救出劳伦迪斯，回祭祀场找他领取并强化。若他已离开，可到克拉格住处下层幻墙后找恩吉，先和白蜘蛛交谈。','Pyromancers start with a flame. Otherwise roll into the barrel near the Depths butcher to free Laurentius, then visit him at Firelink for the flame and upgrades. If he leaves, speak to the Fair Lady behind the hidden wall below Quelaag’s Domain and visit Eingyi.'),
 [a('merchants','laurentius','劳伦迪斯','Laurentius'),a('merchants','eingyi','恩吉','Eingyi'),a('casting-tools','pyromancy-flame','普通火焰','Standard flame')])+
 card('ascend','普通 +15 → 进阶 +0 → 进阶 +5','Standard +15 → Ascended +0 → Ascended +5',
 p('火焰到 +10 后，在击败混沌温床前前往病村沼泽，在水车与克拉格巢穴之间的石柱旁找到克拉娜。普通火焰先升满 +15，再交 25,000 魂进阶。之后只有克拉娜能继续强化。','At +10, find Quelana by the pillar between the Blighttown waterwheel and Quelaag’s nest before defeating the Bed of Chaos. Reach standard +15, then pay 25,000 souls to ascend. Only Quelana can upgrade the ascended flame.')+
 p('想用鸟巢换红原盘，必须停在进阶 +0。交换会消耗火焰，主力火焰建议继续强化。','Stop at ascended +0 for the red slab trade. It consumes the flame, so use a spare if you rely on pyromancy.'),
 [a('merchants','quelaana-of-izalith','克拉娜','Quelana'),a('casting-tools','ascended-pyromancy-flame','进阶火焰','Ascended flame'),a('slabs','pickup-8','红原盘交换','Red slab trade')])+
 '<h2 id="costs">'+t('强化费用（魂）','Upgrade costs in souls')+'</h2><table class="armor-parts"><thead><tr>'+t(['阶段','本段费用','累计'],['Stage','Cost','Total']).map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+costs+'</tbody></table>'
 return {'magic-upgrades':magic,'pyromancy-upgrades':pyro}
}
