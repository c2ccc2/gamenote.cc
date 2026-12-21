// Quest objectives and rewards corroborated against StrategyWiki and GameFAQs.
const fs=require('node:fs')
const map=require('../content/games/bloodstained-ritual-of-the-night/map-upstream.json')
const zh=require('../content/games/bloodstained-ritual-of-the-night/map-translations.zh.json')
const bounties=[
 [1,5,'Ring',3],[6,3,'Uni Rice Bowl',3],[10,4,'Hemp',5],[12,2,'Brigandine',1],
 [16,4,'Obsidian',5],[24,4,'Steel',5],[30,3,'Hair Apparent III',1],[39,5,'Silver',3],
 [42,4,"Cutpurse's Ring",1],[50,6,'Heavy Cream',5],[60,5,'Damascus',3],[63,8,'Speed Belt',1],
 [67,6,'Platinum',2],[71,4,'Crystal',2],[74,6,'Diamond',1],[82,13,'Crimsonite',1],
 [102,6,'Bixbite',1],[109,1,'Gold Power Ring',1],[108,1,'Bandit Blade',1]
]
const memorials=[
 ['Catharine','凯瑟琳','Tunic','Rice',5],['Caleb','凯莱布','Ring','Safe Ring',1],
 ['Noel','诺埃尔','Brigandine','Pizza',3],['Morris','莫里斯','Bat Wings','Chocolate Cake',3],
 ['Talia','塔莉娅','Rhava Bural','Toy Shoes',1],['Norah','诺拉','Flame Ring','Eye of Horus',1],
 ['Edith','伊迪丝','Tea Dress','Hair Apparent IX',1],['Alba','阿尔芭','Hound Vest','Cowboy Hat',1],
 ['Dennis','丹尼斯','Flame Circlet',"Warlock's Necklace",1],['Lily','莉莉','Silver Tiara','Chicken Casserole',3],
 ['Wanda','旺达','Silk Dress',"Maid's Hairband",1],['Rachel','瑞秋','Ribbon','Silver Power Ring',1],
 ['Nadia','娜迪娅','Diamond','Majestic Plate',1],['Enos','伊诺斯','Orichalcum','Forneus Meuniere',3],
 ['George','乔治','Ancient Tiara',"Solomon's Ring",1]
]
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'')
const itemNames=new Map(map.items.map(x=>[norm(x.name.en),x.name.en]))
const fallback={'hairapparentiii':'发型书 III','hairapparentix':'发型书 IX','forneusmeuniere':'黄油煎弗内乌斯鱼','ring':'戒指','damascus':'大马士革钢','banditblade':'强盗之刃'}
function render(key,en,card,field,escape,path){
 const t=(a,b)=>en?b:a
 const name=n=>en?n:zh.items[itemNames.get(norm(n))]||fallback[norm(n)]||n
 const itemLink=n=>{
   const canonical=itemNames.get(norm(n))
   return canonical?path('items')+'#item-'+canonical.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,''):null
 }
 const link=(url,label)=>url?'<a href="'+escape(url)+'">'+escape(label)+'</a>':escape(label)
 let cards=''
 if(key==='quest-lindsay'){
   cards=bounties.map(([id,count,reward,quantity],i)=>{
     const demon=map.demons.find(x=>x.number===id),idText=String(id).padStart(3,'0')
     const title=t('讨伐 '+(i+1)+' · '+zh.demons[demon.name.en],'Bounty '+(i+1)+' · '+demon.name.en)
     const regions=demon.areas.map(id=>map.areas.find(x=>x.id===id)?.name.en).filter(Boolean).map(n=>t(zh.areas[n]||n,n))
     const content=card(title,[field(t('目标','Target'),t(zh.demons[demon.name.en],demon.name.en)+' ×'+count),field(t('出现区域','Regions'),regions),field(t('奖励','Reward'),name(reward)+' ×'+quantity)])
     const mapLink=demon.rooms?.length?' · <a target="_blank" rel="noopener noreferrer" href="'+path('interactive-map')+'?entry=demon-'+id+'">'+t('定位讨伐目标','Locate target')+'</a>':''
     return content.replace('<section class="local-entry">','<section class="local-entry" id="bounty-'+idText+'">')
       .replace('</div></section>','<p>'+link(path('demons')+'#demon-'+idText,t('怪物图鉴','Demon archive'))+mapLink+' · '+link(itemLink(reward),t('奖励资料','Reward details'))+'</p></div></section>')
   }).join('')
 }else{
   cards=memorials.map(([person,cn,item,reward,quantity],i)=>{
     const content=card(t('纪念 '+(i+1)+' · '+cn,'Memorial '+(i+1)+' · '+person),[field(t('交付物品','Deliver'),name(item)+' ×1'),field(t('奖励','Reward'),name(reward)+' ×'+quantity)])
     return content.replace('</div></section>','<p>'+link(itemLink(item),t('查看获取方式','Find required item'))+' · '+link(itemLink(reward),t('奖励资料','Reward details'))+'</p></div></section>')
   }).join('')
 }
 return '<p>'+t('在阿文特村接取任务，按任务开放条件推进并返回交付。','Accept quests in Arvantville and return after meeting each objective.')+'</p>'+cards+'<p>'+t('资料参考','References')+' <a href="https://strategywiki.org/wiki/Bloodstained:_Ritual_of_the_Night/Quests">StrategyWiki</a> · <a href="https://www.neoseeker.com/bloodstained-ritual-of-the-night/Lists/Sidequests">Neoseeker</a></p>'
}
module.exports={render,bounties,memorials}
