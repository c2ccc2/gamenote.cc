const rows=`没有献祭等级。圣职与骑士出身默认加入，离开后仍可向佩特鲁斯购买奇迹。|No offering ranks. Clerics and Knights start here. Petrus continues selling miracles after you leave.|merchants#petrus-of-thorolund
加入得太阳公主戒指，无献祭等级。成员可使用阳光疗愈和阳光滋润，需另在书库监牢底部击败两名特殊蛇女取得。|Join for the Ring of the Sun Princess. No ranks. Membership enables Soothing Sunlight and Bountiful Sunlight. Loot both from the two special Pisacas at the Archives prison bottom.|rings#ring-of-the-sun-princess
加入得蓝眼眸宝珠和暗月誓约戒指。献 10 枚复仇之证得暗月光之剑与暗月护符，30、80 枚继续加强附魔。可在绘画世界刷鸦人，领完再挑战葛温德林。|Join for the Blue Eye Orb and covenant ring. Offer 10 Souvenirs of Reprisal for Darkmoon Blade and the Darkmoon Talisman. At 30 and 80 the buff grows stronger. Farm Painted World crow demons before challenging Gwyndolin.|spells#darkmoon-blade
加入得雷枪。献 10 枚太阳徽章得巨雷枪，之后另献葛温灵魂得阳光之枪。30、80 枚无新道具。可刷废都捷径的混沌虫。大王大剑另需一枚葛温灵魂。|Join for Lightning Spear. Offer 10 Sunlight Medals for Great Lightning Spear, then Gwyn’s soul for Sunlight Spear. No new items at 30 or 80. Farm Chaos Bugs in the Izalith shortcut. Reserve another Gwyn soul for the Great Lord Greatsword.|spells#sunlight-spear
戴白猫誓约戒指响应召唤。成功击退入侵者 1 次找白猫领女神的祝福，3 次领雾戒指。10、30、80 次升级，无新增固定道具。想找芝购物先别攻击护卫。|Equip the Cat Covenant Ring. Return to Alvina after one successful defense for Divine Blessing and three for the Ring of Fog. Ranks at 10, 30 and 80 add no fixed items. Shop with Shiva before attacking his guard.|npc-shiva#shop
加入得黑暗之手。献 10 人性得红眼眸宝珠，30 得黑暗剑与黑暗套装，80 时黑暗之手每次最多吸取 10 人性。先戴亚尔特留斯契约戒指击败四王，再跟随卡斯安放王器。|Join for Dark Hand. Offer 10 Humanity for the Red Eye Orb, 30 for the Dark Sword and Dark Set. At 80 Dark Hand drains up to 10 Humanity. Wear the Covenant of Artorias against the Four Kings and place the Lordvessel with Kaathe.|armor#dark-set
加入得古龙之眼和龙头石。献 10 片龙鳞加强吐息，30 片得龙体石并增强吐息，80 片增强吐息与龙吼增益。可刷飞龙谷蓝色飞龙，记得预留强化龙系武器的龙鳞。|Join for the Dragon Eye and Dragon Head Stone. Offer 10 scales for stronger breath, 30 for the Dragon Torso Stone and another breath boost, 80 for stronger breath and roar buffs. Farm blue drakes and save scales for weapon upgrades.|materials#stone-9
加入得墓王剑和墓王剑舞。献 10 枚死者眼眸得墓王大剑舞，30、80 枚继续增强剑舞。可从棺材旁的楔形石恶魔身后拾取眼眸，缺口刷底层咒蛙。击杀尼特前领齐。|Join for the Gravelord Sword and Sword Dance. Offer 10 Eyes of Death for Greatsword Dance. Damage rises at 30 and 80. Loot eyes behind the Titanite Demon or farm Depths basilisks before killing Nito.|spells#gravelord-greatsword-dance
加入得混沌大火球。献 10 人性无新道具，30 得混沌风暴并可开启废都捷径，80 无新道具。保持誓约从恶魔火焰司祭雾门旁沿根下行开门，救索拉尔还要杀红眼虫。|Join for Great Chaos Fireball. No new item at 10 Humanity. At 30 receive Chaos Storm and access to the shortcut. No further item at 80. Stay in the covenant and descend the roots beside the Firesage fog to open the gate. Kill the red-eyed bug to save Solaire.|npc-solaire#bug`.split('\n')
module.exports=({library,local,nearby,url,t})=>{
 const entries=library.achievements.split('\n').slice(7,16).map((line,i)=>{
  const [area,z,e,d]=line.split('|')
  const [a,b,ref]=rows[i].split('|')
  const [key,id]=ref.split('#')
  const label=t(['佩特鲁斯商店','太阳公主戒指','暗月光之剑','阳光之枪','芝的商店','黑暗套装','龙鳞','墓王大剑舞','索拉尔救援'],['Petrus','Ring of the Sun Princess','Darkmoon Blade','Sunlight Spear','Shiva','Dark Set','Dragon Scales','Gravelord Greatsword Dance','Save Solaire'])[i]
  const goal='goal-'+(i+8)
  return {nav:'<a href="#'+goal+'">'+t(z,e)+'</a>',body:'<section class="gear-entry" id="'+goal+'"><h2>'+t(z,e)+'</h2><div class="soul-card"><p>'+local(d)+'</p><p>'+t(a,b)+'</p>'+nearby(area.slice(4))+' · <a href="'+url(key)+'#'+id+'">'+label+'</a> · <a href="'+url('achievements')+'#'+goal+'">'+t('成就进度','Achievement progress')+'</a></div></section>'}
 })
 return '<p>'+t('献祭数量按同一誓约累计计算。从 10 到 30 只需再交 20。先见卡斯再安放王器，先领完奖励再击败尼特和葛温德林。','Thresholds are cumulative within each covenant. From 10 to 30, offer 20 more. Meet Kaathe before placing the Lordvessel and claim rewards before killing Nito or Gwyndolin.')+'</p><div class="sgrid">'+entries.map(x=>x.nav).join('')+'</div>'+entries.map(x=>x.body).join('')
}
