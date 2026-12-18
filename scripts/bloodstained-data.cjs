// Each drop row lists selected items and the base shard rate.
module.exports = function expand(pages) {
  const get = key => pages.find(page => page[0] === key)[3]
  const secrets = get('secrets')
  secrets[1][2] = secrets[1][2].replace('开最左边的绿色宝箱','搜查密室里的宝箱')
  secrets[1][3] = secrets[1][3].replace('open the leftmost green chest','search the chests in the hidden room')
  secrets.push(
    ['木匠钥匙 · 大教堂 → 东方巫术实验室','Carpenter’s Key · Cathedral → Oriental Sorcery Lab','从终焉之间往西回到大教堂的高厅，颠倒到天花板，移到左侧平台上方再恢复重力。开绿色宝箱拿钥匙，回东方巫术实验室开木匠房，挑战木匠大师。','Return west from the Hall of Termination into the tall Cathedral hall. Invert, line up with the left ledge and restore gravity. Take the key from the green chest to the Carpenter’s Room in the Oriental Sorcery Lab to face the Master Carpenter.'],
    ['富翁钥匙 · 巨兽之巢 → 终焉之间','Millionaire’s Key · Den of Behemoths → Hall of Termination','从花园红月传送门进入巨兽之巢，向左走过阿尔弗雷德的剧情房，再向下进入巨型房间。向右走到中段颠倒，沿天花板往左折返，在落点附近的高处开箱。回终焉之间开富翁房，挑战老虎机首领。','Head left past Alfred’s scene after entering through the Garden portal. Drop into the huge chamber and walk right to its midpoint. Invert and head left along the ceiling to the chest above the drop. Return to the Hall of Termination for Millionaire’s Bane.'],
    ['战马钥匙 · 冰墓 → 寂静花园','Warhorse’s Key · Glacial Tomb → Garden of Silence','在冰墓上层沿长廊一直向西，清掉尽头房间里的敌人后开箱。拿钥匙回寂静花园开战马房。房内是隐藏首领 Revenant，想补地图可以先在附近存档。','Follow the upper corridor of Glacial Tomb to its western end. Clear the room and open the chest. Save before returning to the Warhorse’s Room in the Garden of Silence, where Revenant awaits.']
  )
  const early = get('shards')[0][4]
  const demons = [
    ['米涅瓦号 · 001–006','Galleon Minerva · 001–006','想做防具先刷 006，一种敌人就能提供青铜和铁。001 没有碎片，可以直接跳过。','Farm 006 for both Bronze and Iron. Skip 001 if you only need shards.',[
      ['001 莫特','001 Morte','无','None','无','None'],
      ['002 海魔','002 Seama','蠕动肢体 12%、岩盐 5%','Writhing Limb 12%, Halite 5%','蔚蓝水花 3%','Cerulean Splash 3%'],
      ['003 炮台莫特','003 Cannon Morte','火炮残骸 12%、榆木 4%','Cannon Scrap 12%, Elm 4%','火焰加农炮 2%','Flame Cannon 2%'],
      ...early.slice(0,2),
      ['006 无头骑士','006 Dullahammer','青铜 12%、铁 8%、海胆 8%','Bronze 12%, Iron 8%, Sea Urchin 8%','头槌 4%','Head Flail 4%']
    ]],
    ['村庄与入口 · 007–012','Arvantville and Entrance · 007–012','007 在村庄，008 可在村庄传送房附近刷。入口的 011 既掉铁也掉鳞甲成品。','Find 007 in the village and 008 near its warp room. At the Entrance, 011 drops both Iron and finished Scale Armor.',[
      ...early.slice(2),
      ['010 魔犬','010 Gieremund','犬皮 10%、魔犬牙 5%','Houndskin 10%, Demon Dog Fang 5%','召唤魔犬 4%','Summon Gieremund 4%'],
      ['011 研磨骑士','011 Blood Grinder Knight','铁 10%、钢 5%、鳞甲 4%','Iron 10%, Steel 5%, Scale Armor 4%','异端研磨 4%','Heretical Grinder 4%'],
      ['012 萨布诺克','012 Sabnock','狮鬃 12%、钢 8%、黑曜石 5%','Lion Mane 12%, Steel 8%, Obsidian 5%','剑术精通 4%','Sword Expertise 4%']
    ]],
    ['寂静花园 · 013–016','Garden of Silence · 013–016','013 的棉花能做衣服，油留给煎蛋。','Save Cotton from 013 for clothing and its oil for Fried Egg.',[
      ['013 莫可草','013 Moco Weed','莫可油 12%、棉花 8%','Moco Oil 12%, Cotton 8%','捕蝇草 4%','Flytrap 4%'],
      ['014 蟾蜍','014 Toad','蟾蜍眼 8%、蟾蜍心 2%','Toad Eye 8%, Toad Heart 2%','释放蟾蜍 3%','Release Toad 3%'],
      ['015 飞猪','015 Plume Parma','飞猪肉 12%、炸猪排 1%','Plume Pork 12%, Pork Cutlet 1%','召唤飞猪 4%','Summon Plume Parma 4%'],
      ['016 巴巴托斯','016 Barbatos','破布 12%、麻 5%','Dreadful Rag 12%, Hemp 5%','真箭 3%','True Arrow 3%']
    ]],
    ['大教堂 · 017–026、028','Cathedral · 017–026, 028','做铁胸甲找 018，想收集使魔先看 017 和 028。','Hunt 018 for Iron Breastplate materials. For familiars, start with 017 and 028.',[
      ['017 小妖精','017 Carabosse','妖精粉 10%、妖精药 8%','Faerie Dust 10%, Faerie Medicine 8%','使魔·小妖精 4%','Familiar: Carabosse 4%'],
      ['018 猿猴','018 Simian','怪物毛皮 3%、戒指 10%','Monster Fur 3%, Ring 10%','召唤猿猴 3%','Summon Simian 3%'],
      ['019 扎甘','019 Zagan','凝乳酶 15%、兽肉 8%、兽奶 8%','Rennet 15%, Beast Beef 8%, Beast Milk 8%','炼金增产 2%','Alchemic Bounty 2%'],
      ['020 骚灵','020 Poltergeist','溶解剂 10%、橡木 10%','Alkahest 10%, Oak 10%','欢迎伙伴 4%','Welcome Company 4%'],
      ['021 奥多格','021 Ordog','咖喱粉 3%','Curry Powder 3%','酸液喷射 4%','Acid Jet 4%'],
      ['022 石像鬼','022 Gargoyle','石像鬼石 10%、黑曜石 8%','Gargoyle Stone 10%, Obsidian 8%','石化射线 4%','Petra Ray 4%'],
      ['023 杀人理发师','023 Killer Barber','锋利剃刀 10%','Sharp Razor 10%','短剑精通 4%','Dagger Expertise 4%'],
      ['024 恶魔','024 Demon','邪恶之牙 10%、邪恶之心 5%','Sinister Fang 10%, Sinister Heart 5%','智力增强 5%','Augment INT 5%'],
      ['025 布耶尔','025 Buer','狮皮 10%、可可 2%','Leonine Pelt 10%, Cocoa 2%','召唤布耶尔 4%','Summon Buer 4%'],
      ['026 猫妖','026 Nyabon','猫耳 6%','Cat Ears 6%','火焰柱 5%','Riga Storaema 5%'],
      ['028 无头骑士之首','028 Dullahammer Head','无头骑士头盔 5%','Dullahammer Helm 5%','使魔·无头骑士之首 2%','Familiar: Dullahammer Head 2%']
    ]],
    ['双龙之塔 · 027、029–030','Towers · 027, 029–030','缺怪物毛皮时，直接刷 029 拿铁胸甲。','Short on Monster Fur? Farm 029 for a finished Iron Breastplate.',[
      ['027 镰刀虫','027 Scythe Mite','解毒剂 10%、怪异甲壳 6%','Mithridate 10%, Grotesque Shell 6%','召唤昆虫 4%','Summon Insect 4%'],
      ['029 布耶尔装甲','029 Buer Armor','铁胸甲 8%、钢 8%、红宝石 5%','Iron Breastplate 8%, Steel 8%, Ruby 5%','召唤布耶尔 5%','Summon Buer 5%'],
      ['030 狼人','030 Wolfman','羊毛 12%、狼头套 6%','Wool 12%, Wolf Hood 6%','野兽守护 5%','Beast Guardian 5%']
    ]],
    ['里弗人工意识 · 031–034','Livre Ex Machina · 031–034','收集宝石找 031 和 034，收集使魔找 033。','Look for gems from 031 and 034, or a familiar from 033.',[
      ['031 雷元素','031 Thunder Elemental','绿宝石 4%','Emerald 4%','雷抗性 4%','Resist Thunder 4%'],
      ['032 马车莫特','032 Carriage Morte','铁 8%、橡木 4%','Iron 8%, Oak 4%','枪械精通 5%','Firearm Expertise 5%'],
      ['033 丹塔利欧','033 Dantalion','怪异皮革 8%、书页残片 6%','Strange Leather 8%, Tome Scrap 6%','使魔·丹塔利欧 4%','Familiar: Dantalion 4%'],
      ['034 鲁莎','034 Rul’sha','柠檬 8%、红宝石 5%','Lemon 8%, Ruby 5%','神圣暗影 4%','Sacred Shade 4%']
    ]]
  ]
  demons.push(...require('./bloodstained-waterway.cjs'))
  demons.push(...require('./bloodstained-late.cjs'))
  get('shards').push(
    ['高跳 · 东方巫术实验室','High Jump · Oriental Sorcery Lab','从 084 哈艮地取得牛羽毛（6%），带着二段跳碎片回村找约翰内斯炼成高跳。每次用掉一根牛羽毛，二段跳会保留。','Get a Bovine Plume from 084 Haagenti (6%). With Double Jump unlocked, craft High Jump at Johannes’s workshop. Crafting consumes one plume and leaves Double Jump intact.'],
    ['加速 · 巨兽之巢','Accelerator · Den of Behemoths','找到 097 竞速者并赢下比赛。装备加速后持续发动，可高速穿过长走廊并伤害碰到的敌人，适合回访旧区域。','Beat 097 Harrier in the race. Equip Accelerator and hold the shard control to sprint down long corridors and damage enemies on contact when revisiting earlier areas.']
  )
  demons.push(['追加内容首领 · 128','DLC boss · 128','安装五十岚背包追加内容后，在终焉之间挑战五十岚。','IGA is an optional boss in the Hall of Termination, available with IGA’s Back Pack DLC.',[
    ['128 五十岚（IGA）','128 IGA','—','—','贪食 100%','Insatiable 100%']
  ]])
  const ids = demons.flatMap(group => group[4].map(row => row[1].slice(0,3))).sort()
  ids.forEach((id,i) => {
    if (id !== String(i+1).padStart(3,'0')) throw Error('Check demon ID '+id)
  })
  pages.splice(4,0,['demons','怪物图鉴','Demon archive',demons],
    ['armor','防具与饰品图鉴','Armor and accessories',[
      ['棉布服装','Cotton clothing','以下防具均可在村庄找约翰内斯直接炼成，无需配方书。棉花来自寂静花园 013（8%）。只有一份棉花时，乡村连衣裙比束腰衣多 1 点防御，还能提高智力和精神。','Johannes can craft all armor on this page without recipe books. Hunt 013 in the Garden for Cotton (8%). For one Cotton, Country Dress gives one more DEF than Tunic plus INT and MND.',[
        ['束腰衣','Tunic','棉花 ×1','Cotton ×1','DEF +2','DEF +2'],
        ['乡村连衣裙','Country Dress','棉花 ×1','Cotton ×1','DEF +3、INT +1、MND +2','DEF +3, INT +1, MND +2'],
        ['衬裙','Chemise','棉花 ×2','Cotton ×2','DEF +4、INT +2、MND +3','DEF +4, INT +2, MND +3']
      ]],
      ['犬皮与青铜','Houndskin and Bronze','入口 010 掉犬皮（10%），帆船 006 掉青铜（12%）。皮胸甲也可从城堡入口宝箱取得。','Farm 010 in the Entrance for Houndskin (10%) and 006 aboard the galleon for Bronze (12%). An Entrance chest also holds a Leather Chestguard.',[
        ['皮胸甲','Leather Chestguard','犬皮 ×1','Houndskin ×1','DEF +3','DEF +3'],
        ['青铜胸甲','Bronze Chestguard','犬皮 ×1、青铜 ×2','Houndskin ×1 + Bronze ×2','DEF +5','DEF +5']
      ]],
      ['铁与怪物毛皮','Iron and Monster Fur','入口 011 掉铁（10%）和鳞甲（4%）。大教堂 018 掉怪物毛皮（3%）。到双龙之塔后可直接刷 029 拿铁胸甲（8%），把毛皮留给镶片甲。','Hunt 011 at the Entrance for Iron (10%) or Scale Armor (4%). Get Monster Fur from 018 in the Cathedral (3%). Farm 029 in the towers for Iron Breastplate (8%) to save fur for Brigandine.',[
        ['鳞甲','Scale Armor','铁 ×3、青铜 ×1','Iron ×3 + Bronze ×1','DEF +7','DEF +7'],
        ['铁胸甲','Iron Breastplate','怪物毛皮 ×1、铁 ×2','Monster Fur ×1 + Iron ×2','DEF +11','DEF +11'],
        ['镶片甲','Brigandine','怪物毛皮 ×2、青铜 ×1','Monster Fur ×2 + Bronze ×1','DEF +9、CON +2、MND +2、打击抗性 +5','DEF +9, CON +2, MND +2, Strike +5']
      ]]
    ]])
}
