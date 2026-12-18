const pages = [
  ['introduction','介绍与开启条件','Starting the expansion','苍白湖暗墙与首次出海','Pale Lake and your first voyage'],
  ['walkthrough','主线流程','Walkthrough','从找船虫到船队决战','From Boatbug to the fleet'],
  ['areas','区域探索','Island routes','按航线安排登陆和回访','Plan landings and return trips'],
  ['maps','地图获取','Maps','海图价格、地图板与望远镜','Chart prices, boards and telescopes'],
  ['wishes','支线与祈愿','Wishes','采蛋、钓具和狩猎委托','Eggs, jigs and hunting'],
  ['seafarer-crest','航海者纹章','Seafarer Crest','四钟、缚丝与强化追击','Bells, binding and charged attacks'],
  ['equipment','新增工具与物品','Tools and items','五件工具、钥匙与纪念盒','Five tools, keys and lockets'],
  ['fishing','钓鱼与渔获','Fishing','按水域查 60 种渔获和诱饵','60 catches by water and lure'],
  ['secrets','隐藏区域与秘密','Secrets','隐藏巢穴、庄园和深海暗池','Hidden nests, manor and pool'],
  ['completion','全收集与完成度','Completion','逐项核对扩展的七个百分点','Track the seven expansion points']
];
// Fishing references: Nintendo Life, Destructoid and KeenGamer. Lure 3 marks conflicting reports.
const fish = [
  ["Slig","纺络湾码头","Pharloom Bay docks",0],
  ["Squibble","纺络湾码头","Pharloom Bay docks",0],
  ["Sea Criggle","纺络湾码头","Pharloom Bay docks",0],
  ["Flinnlin","盐沫庄园东侧凉亭","Saltbreak Manor east gazebo",0],
  ["Cuegong","盐沫庄园东侧凉亭","Saltbreak Manor east gazebo",0],
  ["Spindlefin","双子岛码头","Twin Isles pier",0],
  ["Salt Urchin","咸壳酒馆岸边","Salty Shell shore",0],
  ["Red Grendis","大石柱群潜艇旁","The Pillars landing",0],
  ["Shell Hermit","尖滩礁西岸","Sharpshoal Reef landing",0],
  ["Pod Hermit","尖滩礁中央","Central Sharpshoal Reef",0],
  ["Cone Hermit","尖滩礁中央","Central Sharpshoal Reef",0],
  ["Plasmified Squibble","加莫加风暴海域","Storm Cursed Gamorga",2],
  ["Watertokk","加莫加风暴海域","Storm Cursed Gamorga",2],
  ["Plasmella","加莫加风暴海域","Storm Cursed Gamorga",2],
  ["Sorsha","溺亡海渊上层静水","Upper Drowned Depths",0],
  ["Lydra","溺亡海渊上层静水","Upper Drowned Depths",0],
  ["Laoma","溺亡海渊上层静水","Upper Drowned Depths",0],
  ["Sea Gel","溺亡海渊上层静水","Upper Drowned Depths",3],
  ["Plasmified Gel","溺亡海渊上层静水","Upper Drowned Depths",2],
  ["Plasmamor","溺亡海渊上层静水","Upper Drowned Depths",2],
  ["Grand Sea Gel","溺亡海渊底部暗池","Drowned Depths underground pool",0],
  ["Lady’s Veil","溺亡海渊底部暗池","Drowned Depths underground pool",0],
  ["Mosspuggle","苔藓洞穴左下水池","Southwest Moss Grotto",0],
  ["Pendralin","苔藓洞穴左下水池","Southwest Moss Grotto",0],
  ["Chask","髓骨洞窟南部熔岩","Southern Marrow lava",3],
  ["Marrowmunda","髓骨洞窟南部熔岩","Southern Marrow lava",1],
  ["Borne","髓骨洞窟南部熔岩","Southern Marrow lava",1],
  ["Chuttle","髓骨洞窟南部熔岩","Southern Marrow lava",1],
  ["Gem Chuttle","深坞熔炉之女下方","Deep Docks below Forge Daughter",1],
  ["Lavaslig","深坞熔炉之女下方","Deep Docks below Forge Daughter",1],
  ["Skurklin","远野第四圣咏团战场","Fourth Chorus arena",1],
  ["Salornia","远野竞速大师洞穴（第三幕）","Swift’s cave in Act 3",0],
  ["Greyleaf","灰沼中途酒馆旁","Beside Halfway Home",0],
  ["Raggle","灰沼中途酒馆旁","Beside Halfway Home",0],
  ["Squarb","灰沼鸦湖","Craw Lake",0],
  ["Ooglig","火灵竹丛水池","Wisp Thicket",0],
  ["Pondpollo","钟心镇西侧壳木林","Shellwood west of Bellhart",0],
  ["Splinterswim","钟心镇西侧壳木林","Shellwood west of Bellhart",0],
  ["Mandara","钟心镇西侧壳木林","Shellwood west of Bellhart",0],
  ["Servitor Lis","阿特拉织巢长椅旁","Weavenest Atla bench",0],
  ["Gildspindle","高庭北部水池","Northern High Halls",0],
  ["Engel","高庭北部水池","Northern High Halls",0],
  ["Smelg","圣堡工厂东部熔炉","Eastern Underworks cauldron",1],
  ["Shardfin","圣堡工厂东部熔炉","Eastern Underworks cauldron",1],
  ["Crust Urchin","罪石牢狱底层","Bottom of the Slab",0],
  ["Okara-kara","雪灵山水池","Mount Fay",0],
  ["Mneminite","雪灵山水池","Mount Fay",0],
  ["Mnemonodite","冰晶脉窟湖泊","Brightvein lake",0],
  ["Scutter","罪途下层","Lower Sinner’s Road",0],
  ["Mucklip","罪途下层","Lower Sinner’s Road",0],
  ["Squittle","腐汁泽中央竖井下","Central Bilewater shaft",0],
  ["Morg","腐汁泽中央竖井下","Central Bilewater shaft",0],
  ["Scradlug","腐汁泽隐藏长椅前长池","Bilewater hidden bench approach",0],
  ["Golsac","腐汁泽上层","Upper Bilewater",0],
  ["Spit Squittle","腐殖渠钟道站下方","Below Putrified Ducts Bellway",0],
  ["Gorrag","腐殖渠钟道站下方","Below Putrified Ducts Bellway",0],
  ["Whitewing","蚤托邦苍白湖","Pale Lake at Fleatopia",0],
  ["Fleur","蚤托邦苍白湖","Pale Lake at Fleatopia",0],
  ["Floonid","蚤托邦苍白湖","Pale Lake at Fleatopia",0],
  ["Greenleaf","忆廊翠庭展区","Memorium Verdania exhibit",0]
];

function render({tr,table,renderEntries,seaRoute,seaMaps,content,lockets,hdMapUrl}) {
  const tools = content['equipment/tools'].filter(r=>r[2].includes('Sea of Sorrow'));
  const route = ids => renderEntries(ids.split(' ').map(id=>seaRoute.find(r=>r[0]===id)));
  const paragraph = (cn,en) => '<p>'+tr(cn,en)+'</p>';
  const chart = '<p><a target="_blank" rel="noopener" href="'+hdMapUrl+(hdMapUrl.includes('?')?'&amp;':'?')+'sea=1">'+tr('打开航线示意图','Open route diagram')+'</a></p>';
  const lures = tr(['普通','熔岩','生质','待核实'],['Standard','Lava','Lifeblood','Unconfirmed']);
  const fishTable = table(tr('渔获','Reelbugs'),tr(['水域','渔获原名','诱饵'],['Water','Catch','Lure']),fish.map(([name,cn,en,l])=>[tr(cn,en),name,lures[l]]));
  const checks = [...tools,...[['sail','航海者纹章','Seafarer Crest'],['evolve','纹章强化','Evolved Crest']]];
  if(new Set(fish.map(r=>r[0])).size!==60 || checks.length!==7) throw Error('Check expansion inventory');
  const tracker = '<section data-counter="completion"><p><output aria-live="polite"></output></p><div id="sea" data-unit="1"><h2>'+tr('扩展进度','Expansion progress')+' <output></output></h2><div class="silk-ticks">'+checks.map(([id,cn,en])=>'<label><input type="checkbox" data-save="sea-'+id+'">'+tr(cn,en)+'</label>').join('')+'</div></div><p data-storage hidden></p></section>';
  const contentById = {
    introduction: paragraph('第二幕中段先去苍白湖。只想试试新区域，可以在纺络湾坐长椅、买图，再决定先去哪个岛。想拿航海者纹章走双子岛线，想推进剧情先找船虫。','Start at Pale Lake midway through Act 2. Rest and buy charts in Pharloom Bay. Take the Twin Isles route for the Crest or find Boatbug to advance the story.')+route('access first-visit bugs-adrift'),
    walkthrough: route('access first-visit bugs-adrift submarine plasmalax-fight bay-defense bay-wishes bells seafarer fleet dreadclaw-fight fleet-escape captain-rematch'),
    areas: chart+route('first-visit bugs-adrift submarine bells seafarer manor fleet fleet-escape'),
    maps: paragraph('两张图共需 200 念珠。海图用于确认方位，新航点还要亲自调查望远镜。岛上遇到地图板时先读板，再往深处探索。','Budget 200 Rosaries for both charts. Inspect telescopes to chart new destinations. Read island boards before exploring inland.')+table(tr('海图','Charts'),tr(['地图','念珠','获取方式'],['Map','Rosaries','Source']),seaMaps.map(([cn,en,n,a,b])=>[tr(cn,en),n,tr(a,b)]))+chart+route('bugs-adrift bells manor'),
    wishes:route('eggs jigs bay-wishes optional hunt-reward manor lure'),
    'seafarer-crest':route('bells seafarer fleet-escape captain-rematch charged-rend'),
    equipment:renderEntries(tools)+renderEntries(content['items/collectibles'].filter(r=>r[0]==='bay-key'))+'<h2>'+tr('三枚纪念盒','Three Memory Lockets')+'</h2><ol>'+lockets.map(pair=>'<li>'+tr(...pair)+'</li>').join('')+'</ol>',
    fishing:route('manor')+renderEntries(tools.filter(r=>r[0]==='linecaster'))+paragraph('先用普通诱饵在庄园、码头和本篇淡水区轮流钓，交给 Scratch 的不同种类达到 22 种可领熔岩诱饵。再跑髓骨洞窟、深坞和圣堡工厂的熔岩池。交到 36 种再回庄园拿卧室钥匙。下表保留英文名，Chask 和 Sea Gel 的诱饵资料有分歧，暂未确认。','Start with regular water at the manor, docks and mainland ponds. Deliver 22 species to Scratch for Lava Lure. Visit the Marrow, Deep Docks and Underworks lava pools. Return at 36 species for the bedroom key. Sources disagree on the lures for Chask and Sea Gel.')+fishTable+route('lure deep-pearl'),
    secrets:route('access eggs jigs hunt-reward manor lure deep-pearl'),
    completion:paragraph('勾选记录与本篇全收集页共用。每件工具和每个纹章阶段各占 1%。','Checks sync with the full checklist in this browser. Each tool and each Crest stage adds one point.')+tracker+route('sea-check seafarer charged-rend')+renderEntries(tools)
  };
  return Object.fromEntries(Object.entries(contentById).map(([id,html])=>['sea-of-sorrow/'+id,html]));
}
module.exports={pages,render};
