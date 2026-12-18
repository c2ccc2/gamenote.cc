// Append groups so existing chapter anchors keep their meaning.
module.exports = pages => {
  const rows = key => pages.find(page => page[0] === key)[3]
  const armor = rows('armor')
  armor[0][2] = armor[0][2].replace('以下防具均','本组服装均')
  armor[0][3] = armor[0][3].replace('all armor on this page','these cotton garments')
  armor.push(
    ['破布与棉花','Rags and cotton','在寂静花园同时刷 013 的棉花和 016 的破布。功夫背心与茶会裙防御相同，前者加力量，后者加智力和精神。三件均可直接炼成。','Farm Cotton from 013 and Dreadful Rag from 016 in the Garden of Silence. Kung Fu Vest and Tea Dress share the same DEF. Choose STR for physical damage or INT and MND for magic. No recipe book needed.',[
      ['围裙','Apron','棉花 ×3','Cotton ×3','DEF +8、LCK +1、火抗 +5','DEF +8, LCK +1, Fire +5'],
      ['功夫背心','Kung Fu Vest','怪物毛皮 ×2、破布 ×2','Monster Fur ×2 + Dreadful Rag ×2','DEF +9、STR +2','DEF +9, STR +2'],
      ['茶会裙','Tea Dress','棉花 ×2、破布 ×3','Cotton ×2 + Dreadful Rag ×3','DEF +9、INT +2、MND +5','DEF +9, INT +2, MND +5']
    ]],
    ['狮皮与金属','Leonine Pelt and metals','大教堂的 025 同时掉狮皮和可可。三件狮皮装备各做一次共需六张狮皮。想留材料做衣服，可用银和钢做札甲。这四件均无需配方书。','Hunt 025 in the Cathedral for both Leonine Pelt and Cocoa. Set aside six pelts to make the first three pieces once each. Lamellar Armor saves pelts by using metals instead. No recipe book needed.',[
      ['锁子甲','Chainmail','狮皮 ×1、钢 ×1','Leonine Pelt ×1 + Steel ×1','DEF +14、斩击与打击抗性各 +3','DEF +14, Slash +3, Strike +3'],
      ['猎犬背心','Hound Vest','狮皮 ×3','Leonine Pelt ×3','DEF +13、STR +3、MND +2','DEF +13, STR +3, MND +2'],
      ['宽身长裙','Mantua','狮皮 ×2、破布 ×2','Leonine Pelt ×2 + Dreadful Rag ×2','DEF +11、INT +3、MND +6','DEF +11, INT +3, MND +6'],
      ['札甲','Lamellar Armor','银 ×1、钢 ×1','Silver ×1 + Steel ×1','DEF +15、斩击与打击抗性各 +5','DEF +15, Slash +5, Strike +5']
    ]],
    ['钢胸甲与钢制装备配方书','Steel Breastplate and Steel Equipment/R','从禁忌地下水道的大瀑布往西找到存档点，在它东北侧的 2×1 洞穴开绿色宝箱。也可以跳过炼成，直接刷 039 的成品（4%）。','Travel west from the large waterfall in the Forbidden Underground Waterway. Open the green chest in the 2×1 cave northeast of the save room for Steel Equipment/R. Alternatively, 039 drops the finished armor at 4%.',[
      ['钢胸甲','Steel Breastplate','耐用皮革 ×1、钢 ×2','Durable Leather ×1 + Steel ×2','DEF +18','DEF +18']
    ]],
    ['头部防具','Headgear','这三件头饰可直接炼成。海盗帽所需的蠕动肢体来自米涅瓦号上的 002。需要提升幸运时，海盗帽和围裙可以同时装备。','These three pieces require no book. Get Writhing Limb from 002 on the galleon. Equip Pirate Hat and Apron together for a combined +3 LCK.',[
      ['发带','Hairband','棉花 ×1','Cotton ×1','DEF +2、INT +1','DEF +2, INT +1'],
      ['海盗帽','Pirate Hat','棉花 ×1、蠕动肢体 ×1','Cotton ×1 + Writhing Limb ×1','DEF +3、STR +1、LCK +2、打击抗性 +1、冰抗 +5','DEF +3, STR +1, LCK +2, Strike +1, Ice +5'],
      ['野兽贝雷帽','Beast Beret','狮皮 ×1、犬皮 ×1','Leonine Pelt ×1 + Houndskin ×1','DEF +5、STR +1、CON +1、斩击抗性 +5','DEF +5, STR +1, CON +1, Slash +5']
    ]],
    ['火、冰、雷头环','Elemental circlets','在村庄商店花 400 G 买一个普通头环，再交给约翰内斯和宝石一起炼成。三种均无需配方书。若要交付阿比盖尔的火焰头环又想自留一件，准备两个头环和两颗红宝石。','Buy a Circlet for 400 G in Arvantville and combine it with a gem at Johannes’s workshop. No book needed. To give Abigail a Flame Circlet and keep one, bring two Circlets and two Rubies.',[
      ['火焰头环','Flame Circlet','头环 ×1、红宝石 ×1','Circlet ×1 + Ruby ×1','DEF +5、INT +3、MND +1、火抗 +10','DEF +5, INT +3, MND +1, Fire +10'],
      ['冰霜头环','Ice Circlet','头环 ×1、蓝宝石 ×1','Circlet ×1 + Sapphire ×1','DEF +5、INT +3、MND +1、冰抗 +10','DEF +5, INT +3, MND +1, Ice +10'],
      ['雷电头环','Thunder Circlet','头环 ×1、绿宝石 ×1','Circlet ×1 + Emerald ×1','DEF +5、INT +3、MND +1、雷抗 +10','DEF +5, INT +3, MND +1, Thunder +10']
    ]]
  )
  pages.push(['weapons','武器图鉴','Weapon archive',[
    ['初期直剑','Early swords','交给村庄的约翰内斯炼成，无需配方书。米涅瓦号的 006 同时掉铁和青铜。到城堡入口后，012 还会直接掉长剑（8%）。','Craft these with Johannes in Arvantville without a recipe book. Hunt 006 aboard the galleon for both Iron and Bronze. At the Entrance, 012 can drop a finished Long Sword (8%).',[
      ['短剑','Short Sword','青铜 ×2','Bronze ×2','ATK 12','ATK 12'],
      ['长剑','Long Sword','铁 ×3、青铜 ×2','Iron ×3 + Bronze ×2','ATK 18','ATK 18']
    ]],
    ['黑曜石与钢制武器','Obsidian and steel upgrades','从寂静花园马车夫旁跳到底层，向左找桥下的绿箱取黑曜石装备配方书。赫帕用钢制装备配方书，在地下水道大瀑布以西的存档点东北侧 2×1 洞穴取得。','Drop from the ledge by the coachman in the Garden of Silence. Go left beneath the bridge for Obsidian Equipment/R. For Harpé, find Steel Equipment/R in the 2×1 cave northeast of the save room west of the large waterway waterfall.',[
      ['乌尔夫伯特剑','Ulfberht Sword','长剑 ×1、黑曜石 ×2、犬皮 ×2','Long Sword ×1 + Obsidian ×2 + Houndskin ×2','ATK 22','ATK 22'],
      ['赫帕','Harpé','乌尔夫伯特剑 ×1、钢 ×2','Ulfberht Sword ×1 + Steel ×2','ATK 29','ATK 29']
    ]],
    ['中后期配方','Mid- and late-game recipes','隐形剑无需配方书。击败巴钦后，用反射器射线进入地下巫术实验室由 075 马卡龙看守的房间，开绿箱取大马士革装备配方书。布鲁特冈需要终焉之间的高级装备配方书，水晶可在隐藏沙漠收集。','Invisible Blade requires no book. After Bathin, use Reflector Ray to reach the room guarded by 075 Macaron in the Underground Sorcery Lab. Its green chest holds Damascus Equipment/R. Blutgang needs Fine Equipment/R from the Hall of Termination. Collect Crystal in Hidden Desert.',[
      ['隐形剑','Invisible Blade','灵质 ×9、钢 ×3、银 ×1、水银 ×5','Ectoplasm ×9 + Steel ×3 + Silver ×1 + Mercury ×5','ATK 27','ATK 27'],
      ['穆尔格雷斯','Murgleis','石像鬼石 ×1、大马士革钢 ×2、秘银 ×1','Gargoyle Stone ×1 + Damascus ×2 + Mithril ×1','ATK 25，可石化','ATK 25, can petrify'],
      ['布鲁特冈','Blutgang','怪异甲壳 ×1、白金 ×2、水晶 ×1','Grotesque Shell ×1 + Platinum ×2 + Crystal ×1','ATK 33','ATK 33']
    ]]
  ]])
  rows('cooking').push(
    ['饼干与幸运加成','Cookies and luck','在里弗人工意识下层找到 2×2 书架房，左侧 1×3 竖房的宝箱里有饼干食谱。牛奶和岩盐各一份可做黄油。商店可买鸡蛋、糖、面粉、肉桂和小苏打。先做三份原味饼干，吃一份，另两份分别做成两种口味。三种各吃一次共加 3 点幸运，交苏茜任务还要多留一份原味。','In lower Livre Ex Machina, open the chest in the 1×3 shaft left of the 2×2 bookcase room for Cookies/R. Combine one Milk and one Halite for Butter. Buy Eggs, Sugar, Flour, Cinnamon and Baking Soda. Make three plain servings, eat one and use the other two for the flavored cookies. Eating all three varieties grants +3 LCK. Save a fourth plain serving for Susie.',[
      ['饼干','Cookies','黄油 ×1、糖 ×1、鸡蛋 ×1、面粉 ×1','Butter ×1 + Sugar ×1 + Egg ×1 + Flour ×1','回复 100 HP，首次 LCK +1','100 HP, first meal LCK +1'],
      ['巧克力饼干','Chocolate Cookies','饼干 ×1、可可 ×1、小苏打 ×1','Cookies ×1 + Cocoa ×1 + Baking Soda ×1','回复 150 HP，首次 LCK +1','150 HP, first meal LCK +1'],
      ['肉桂饼干','Cinnamon Cookies','饼干 ×1、肉桂 ×1、小苏打 ×1','Cookies ×1 + Cinnamon ×1 + Baking Soda ×1','回复 125 HP，首次 LCK +1','125 HP, first meal LCK +1']
    ]],
    ['饮料食谱与回魔','Drink/R and MP recovery','从里弗人工意识最高处的存档点往西南，找到有移动书架和巨手机关的 2×2 房间，开绿色宝箱。苏打水用柠檬和小苏打各一份制作，所以从零做柠檬水要两颗柠檬。兽奶要打 019，普通牛奶不能替代。表中加成为首次饮用后永久获得。','Southwest of the highest save room in Livre Ex Machina, open the green chest in the 2×2 room with moving bookcases and a Craftwork puzzle. Soda Water takes one Lemon and one Baking Soda, so Lemonade takes two Lemons from scratch. Farm 019 for Beast Milk. Regular Milk cannot replace it. Bonuses below are permanent on the first drink.',[
      ['柠檬水','Lemonade','柠檬 ×1、苏打水 ×1、糖 ×1','Lemon ×1 + Soda Water ×1 + Sugar ×1','快速回魔 +1/秒','MP Quickcharge +1/sec'],
      ['苹果汁','Apple Juice','苹果 ×2','Apple ×2','快速回魔 +1/秒','MP Quickcharge +1/sec'],
      ['草莓牛奶','Strawberry Au Lait','草莓 ×1、兽奶 ×1','Strawberry ×1 + Beast Milk ×1','快速回魔 +1/秒','MP Quickcharge +1/sec'],
      ['冰沙','Smoothie','草莓 ×1、苹果 ×1、兽奶 ×1、糖 ×1','Strawberry ×1 + Apple ×1 + Beast Milk ×1 + Sugar ×1','MND +1、快速回魔 +1/秒','MND +1, MP Quickcharge +1/sec']
    ]],
    ['地下水道的两本食谱','Two waterway recipe books','在禁忌地下水道中南部传送点西北的 1×4 竖洞打破隐藏墙，取得解锁混合果汁的 Supreme Dish/R。南部传送点上方的 2×1 洞穴里另有绿色宝箱，里面的 Ultimate Dish/R 解锁甘露。神馔来自隐藏沙漠的 070，黄油用牛奶和岩盐各一份调制。','Break the hidden wall in the 1×4 shaft northwest of the south-central waterway warp room for Supreme Dish/R and Fruit Juice. For Nectar, find Ultimate Dish/R in a green chest in the 2×1 cave above the southern warp room. Farm 070 in Hidden Desert for Ambrosia. Make Butter from one Milk and one Halite.',[
      ['混合果汁','Fruit Juice','苹果 ×1、草莓 ×1、柠檬 ×1、糖 ×1','Apple ×1 + Strawberry ×1 + Lemon ×1 + Sugar ×1','首次 MND +1、快速回魔 +1/秒','First drink MND +1, MP Quickcharge +1/sec'],
      ['甘露','Nectar','神馔 ×1、兽奶 ×1、黄油 ×1、面粉 ×1','Ambrosia ×1 + Beast Milk ×1 + Butter ×1 + Flour ×1','首次 MP 上限 +30、INT +1、MND +1、快速回魔 +2/秒','First drink Max MP +30, INT +1, MND +1, MP Quickcharge +2/sec']
    ]]
  )
}
