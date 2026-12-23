// https://darksouls.wikidot.com/rare-weapons
const groups=[
 ["souls","首领灵魂合成","Boss soul crafts",["moonlight-butterfly-horn","crystal-ring-shield","quelaags-furysword","chaos-blade","cursed-greatsword-of-artorias","greatsword-of-artorias","greatshield-of-artorias","golem-axe","dragon-bone-fist","lifehunt-scythe","dragonslayer-spear","smoughs-hammer","darkmoon-bow","tin-darkmoon-catalyst","great-lord-greatsword"]],
 ["tails","断尾","Tail cuts",["drake-sword","dragon-king-greataxe","priscillas-dagger","moonlight-greatsword","dragon-greatsword"]],
 ["covenants","誓约与替代掉落","Covenants and alternate drops",["gravelord-sword","dark-hand"]],
 ["drops","敌人掉落与商店","Drops and merchants",["black-knight-sword","black-knight-greatsword","black-knight-greataxe","black-knight-halberd","black-knight-shield","channelers-trident","crescent-axe","crest-shield","giants-halberd","silver-knight-straight-sword","silver-knight-spear","silver-knight-shield","stone-greatsword","stone-greatshield","grant","sanctus"]],
 ["loot","尸体与宝箱","Corpses and chests",["dragon-crest-shield","havels-greatshield","dragon-tooth","dragonslayer-greatbow","velkas-rapier","astoras-straight-sword","bloodshield","black-iron-greatshield","effigy-shield"]]
]
const required=new Set(groups.flatMap(g=>g[3]))
function render(items,t,url){
 const route=[
  t('一周目先做断尾。击杀尼特前加入墓王手下，并在人形状态下击败巨人墓地入侵的里罗伊，捡起武器和盾。保留首领灵魂。','First cycle: cut tails before killing bosses. Before Nito, join the Gravelord Servant covenant and defeat invading Leeroy in human form in the Tomb of the Giants. Loot both drops and save boss souls.'),
  t('二周目交换翁斯坦与斯摩的击杀顺序，最后倒下的一方才会留下灵魂。用上周目的葛温灵魂合成大王大剑。','Second cycle: reverse the kill order for Ornstein and Smough. Only the last one killed yields a soul. Use the previous cycle’s Gwyn soul for the Great Lord Greatsword.'),
  t('三周目取得第三个希夫灵魂，到王城巨人铁匠处补最后一件。普通版大剑用已折断的直剑或直剑的柄 +10，咒版用长剑 +10，大盾用普通盾牌 +10。','Third cycle: take the third Sif soul to the Giant Blacksmith in Anor Londo. Use a +10 Broken Straight Sword or Straight Sword Hilt for the regular sword, a +10 Longsword for the cursed sword and a +10 standard shield for the greatshield.')
 ]
 const nav=groups.map(([id,z,e,ids])=>'<a href="#group-'+id+'">'+t(z,e)+' · '+ids.length+'</a>').join('')
 const sections=groups.map(([group,z,e,ids])=>{
  const rows=ids.map(id=>{
   const {name,href,routes,back}=items.get(id)
   return '<section class="gear-entry" id="'+id+'"><h2>'+name+'</h2><div class="soul-card"><ul>'+routes.map(r=>'<li>'+r+'</li>').join('')+'</ul><a href="'+href+'">'+t('查看装备属性','Equipment stats')+'</a>'+back+'</div></section>'
  }).join('')
  return '<section id="group-'+group+'"><h2>'+t(z,e)+' · '+ids.length+'</h2>'+(group==='drops'?'<p><a href="'+url('farming')+'">'+t('查看掉率与刷取路线','Drop rates and farming routes')+'</a></p>':'')+rows+'</section>'
 }).join('')
 const extras=[['weapons','gargoyle-tail-axe','石像鬼尾斧','Gargoyle Tail Axe'],['casting-tools','demons-catalyst','恶魔杖','Demon’s Catalyst'],['casting-tools','izalith-catalyst','伊扎里斯杖','Izalith Catalyst']]
 return '<p>'+t('建议用同一角色保留全部装备。按单人自收集规划，三周目到王城即可完成，无需打完第三次结局。','Keep all items on one character. Solo collectors can finish in Anor Londo on the third cycle without reaching a third ending.')+'</p><ol>'+route.map(r=>'<li>'+r+'</li>').join('')+'</ol><div class="sgrid">'+nav+'</div>'+
 '<div class="gear-search" hidden data-goals="ds1-honor"><label><input type="checkbox"> '+t('只看未收集','Only missing')+'</label> <output aria-live="polite"></output></div><script defer src="/assets/souls-goals.js"></script>'+sections+
 '<h2>'+t('补查项','Additional checks')+'</h2><p>'+t('主清单采用 Dark Souls Wiki 的 47 件口径。部分攻略另列下方三件，未计入进度。若未解锁，先核对两版大剑，再排查这三件。','The 47 tracked items follow Dark Souls Wiki. Some guides also list these three. If the achievement has not unlocked, check both Artorias swords first, then these extras.')+'</p><div class="sgrid">'+extras.map(([k,id,z,e])=>'<a href="'+url(k)+'#'+id+'">'+t(z,e)+'</a>').join('')+'</div>'
}
module.exports={required,render}
