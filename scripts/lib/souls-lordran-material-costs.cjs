// Each array starts at the first target level. A conversion to branch +0 is separate.
module.exports=({t,url})=>{
 const shards=[1,1,2,2,3], chunks=[1,1,2,3], special=[1,1,2,2,4]
 const route=(z,e,first,costs,from,smith,step)=>({weapon:t(z,e),first,costs,from,smith,step})
 const normal=t('普通','Standard')
 const branches=[
  [route('普通','Standard',1,shards)],
  [route('普通','Standard',6,shards,null,'andre-of-astora',t('大块余烬','Large Ember')),
   route('粗制','Raw',1,shards,normal+' +5','andre-of-astora',t('大块余烬','Large Ember'))],
  [route('魔法','Magic',1,shards,normal+' +5','rickert-of-vinheim'),
   route('神圣','Divine',1,shards,normal+' +5','andre-of-astora',t('神圣余烬','Divine Ember')),
   route('火焰','Fire',1,shards,normal+' +5','vamos')],
  [route('普通','Standard',11,chunks,null,'andre-of-astora',t('特大块余烬','Very Large Ember')),
   route('雷电','Lightning',1,chunks,normal+' +10','giant-blacksmith'),
   route('结晶','Crystal',1,chunks,normal+' +10','giant-blacksmith',t('结晶余烬','Crystal Ember'))],
  [route('魔法','Magic',6,chunks,null,'rickert-of-vinheim',t('大块魔法余烬','Large Magic Ember')),
   route('魔力','Enchanted',1,chunks,t('魔法','Magic')+' +5','rickert-of-vinheim',t('魔力余烬','Enchanted Ember'))],
  [route('神圣','Divine',6,chunks,null,'andre-of-astora',t('大块神圣余烬','Large Divine Ember')),
   route('邪教','Occult',1,chunks,t('神圣','Divine')+' +5','andre-of-astora',t('黑暗余烬','Dark Ember'))],
  [route('火焰','Fire',6,chunks,null,'vamos',t('大块火焰余烬','Large Flame Ember')),
   route('混沌','Chaos',1,chunks,t('火焰','Fire')+' +5','vamos',t('混沌火焰余烬','Chaos Flame Ember'))],
  [route('特殊','Special',1,special)],
  [route('首领','Boss',1,special)],
  [route('龙系','Dragon',1,special)]
 ]
 const names={'andre-of-astora':['安德烈','Andre'],'rickert-of-vinheim':['李凯尔特','Rickert'],vamos:['巴摩斯','Vamos'],'giant-blacksmith':['巨人铁匠','Giant Blacksmith']}
 return i=>branches[i].map(({weapon,first,costs,from,smith,step})=>{
  const total=costs.reduce((a,b)=>a+b,0)
  const unit=i===9?'片':'块'
  const title=t(weapon+'武器',weapon+' weapons')
  const last=first+costs.length-1
  const smithLink=smith?'<a href="'+url('embers')+'#'+smith+'">'+t(...names[smith])+'</a> · '+(step||t('无需余烬','No ember required')):''
  const change=from?'<p><b>'+t('转换','Conversion')+'</b> · '+from+' → '+weapon+' +0'+t('，单独消耗 1 '+unit+'。',' costs 1 separately.')+' '+smithLink+'</p>':
   smith?'<p><b>'+t('进阶','Ascension')+'</b> · +'+(first-1)+' → +'+first+' · '+smithLink+t('。本次用量已计入下表。','. Included in the table below.')+'</p>':''
  let sum=0
  const table='<table class="armor-parts stone-costs"><thead><tr>'+t(['目标等级','本级用量','强化累计'],['Target','This level','Running total']).map(x=>'<th scope="col">'+x+'</th>').join('')+'</tr></thead><tbody>'+
   costs.map((cost,j)=>'<tr><th scope="row">+'+(j+first)+'</th><td>'+cost+'</td><td>'+(sum+=cost)+'</td></tr>').join('')+'</tbody></table>'
  return '<section class="stone-path"><h4>'+title+'</h4>'+change+'<p><b>'+t('强化','Reinforcement')+'</b> · '+t('可将'+title+'从 +'+first+' 一直强化到 +'+last+'，共需 '+total+' '+unit+'。','Target levels +'+first+' through +'+last+' require '+total+' in total.')+
   (from?'<strong>'+t('含转换共需 '+(total+1)+' '+unit+'。','Including conversion: '+(total+1)+' total.')+'</strong>':'')+'</p>'+table+'</section>'
 }).join('')
}
