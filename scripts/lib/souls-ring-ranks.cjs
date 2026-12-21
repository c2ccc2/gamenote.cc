module.exports=(items,t)=>{
 const families=[
  ['Ring of Favor','兼顾生命、精力和负重','All-round build'],
  ["Havel's Ring",'穿重甲时保持翻滚速度','Roll in heavier armor'],
  ['Chloranthy Ring','连续攻击后快速回精','Recover between combos'],
  ['Ring of Steel Protection','抵挡物理连击','Survive physical combos'],
  ['Covetous Silver Serpent Ring','刷魂升级','Farm souls'],
  ['Covetous Gold Serpent Ring','刷装备和誓约物','Farm gear and covenant drops'],
  ['Ring of the Evil Eye','清群时回血','Heal while clearing crowds'],
  ['Wolf Ring','重武器出招时抗打断','Trade hits with heavy weapons'],
  ['Life Ring','提高生命上限','Increase maximum HP']
 ]
 const rows=families.map(([name,zh,en])=>{
  const cells=['','+1','+2','+3'].map(rank=>{
   const entry=items.get(name+rank)
   if(!entry)throw Error('Missing ring: '+name+rank)
   return '<td><a href="'+entry.href+'">'+entry.effect+'</a></td>'
  })
  return '<tr><th scope="row">'+items.get(name).label+'<small>'+t(zh,en)+'</small></th>'+cells.join('')+'</tr>'
 })
 return '<section id="ring-ranks"><h2>'+t('九组 +3 戒指怎么选','Choosing among the nine +3 rings')+'</h2>'+
 '<p>'+t('一周目进入《环印城》后，先在聚集地拿钢铁庇佑和贪婪银蛇，再到堆土塔残骸拿宠爱。进入环印城后可收集哈维尔、绿花、贪婪金蛇、邪眼和狼戒指。八枚都能直接取得，不需要低阶戒指。','In the first journey through The Ringed City DLC, collect Steel Protection and Silver Serpent in the Dreg Heap, then Favor at Earthen Peak Ruins. In the city, look for Havel’s, Chloranthy, Gold Serpent, Evil Eye and Wolf. None requires a lower rank.')+'</p>'+
 '<p>'+t('生命戒指来自本篇，+1 和 +2 都能在二周目拿到，+3 要等到三周目。其余八组的 +1 从二周目出现，+2 从三周目出现。点击表内数值查看路线。','The base game offers Life +1 and +2 in NG+, then Life +3 in NG++. For the other eight families, +1 appears in NG+ and +2 in NG++. Select an effect for directions.')+'</p>'+
 '<div class="rank-scroll" tabindex="0"><table><thead><tr>'+[t('戒指与用途','Ring and use'),t('基础版','Base'),'+1','+2','+3'].map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.join('')+'</tbody></table></div></section>'
}
