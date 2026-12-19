const items = require('../../content/games/astlibra-revision/items.json').records;
const names = {
 '一品红':'Poinsettia','魔导壶':'Magic pot','电线':'Wire','魔力卡':'Magic card','大马士革钢锭':'Damascus ingot','金锭':'Gold ingot','秘银':'Mithril','山铜':'Orichalcum','原味饼干':'Plain cookie','荷包蛋吐司':'Egg toast','冰激凌':'Ice cream','妖树枝':'Demon tree branch','巧克力派':'Chocolate pie','巧克力冰淇淋':'Chocolate ice cream','草莓欧蕾':'Strawberry milk','神父的日记':'Priest’s diary','铜宝箱的钥匙':'Copper chest key',
 '起司蛋糕':'Cheesecake','提灯':'Lantern','石镐':'Stone pickaxe','甘露':'Ambrosia','鸡蛋':'Egg','露宿道具':'Camping gear','蝙蝠翅膀':'Bat wing','石头':'Stone','蜘蛛网':'Spider web','瑙玛':'Agate','木箭':'Wooden arrow','日记的一页':'Diary page','肮脏的牙齿':'Dirty tooth','铜矿石':'Copper ore','漂亮的骨头':'Beautiful bone','木制回旋镖':'Wooden boomerang','魔像的碎片':'Golem fragment','空空如也的中瓶':'Empty medium bottle','玉黄':'Topaz','投掷小刀':'Throwing knife','金矿石':'Gold ore','鮟鱇鱼肝':'Anglerfish liver','祖母绿':'Emerald','高碳钢矿石':'High-carbon steel ore','玛门的脚':'Mammon foot','蓝宝石':'Sapphire','嘉隆之书第三十六卷':'KARON Book, Vol. 36','无瑕冰':'Flawless ice','魔法银矿石':'Magic silver ore','雪人的毛发':'Yeti fur','力斯帕达尔盾':'Rispadal shield','虫腿':'Insect leg','肌肉紧实的脚肉':'Muscular leg meat','双属性核心':'Dual-element core','蜘蛛屁股':'Spider abdomen','红宝石':'Ruby','精金刚石':'Adamantite','绯绯色金':'Hihiirokane','螺栓':'Bolt','齿轮':'Gear','心脏':'Heart','原子炉':'Reactor','钻石':'Diamond','毛毛果':'Hairy fruit','魔神镐':'Demon pickaxe','攻击卡':'Attack card','防御卡':'Defense card','幸运卡':'Luck card','原初的碎片':'Primordial fragment','火药弹':'Powder bomb','火药':'Gunpowder','棉花糖':'Cotton candy','世界树滴露':'World tree droplet','铁镐':'Iron pickaxe','阿努莉斯的丝带':'Anulis ribbon','一捆箭':'Bundle of arrows','神酒':'Divine wine','泡芙':'Cream puff','封印奥义徽章':'Sealed technique badge','巧克力泡芙':'Chocolate cream puff','草莓可丽饼':'Strawberry crepe','精金锭':'Adamantite ingot','王城的苹果':'Royal castle apple','果酱曲奇':'Jam cookie','可可曲奇':'Cocoa cookie','抹茶欧蕾':'Matcha latte','体力卡':'HP card','环境卡':'Environment card','金宝箱的钥匙':'Gold chest key','银宝箱的钥匙':'Silver chest key','枸杞':'Goji berry','空空如也的小瓶':'Empty small bottle','熔岩石块':'Lava rock','木炭':'Charcoal','恶魔之角':'Demon horn','史莱姆果冻':'Slime jelly','神圣之翼':'Holy wing','金刚':'Vajra','铜锭':'Copper ingot','铁矿石':'Iron ore'
};
const effects = {'最大体力':'Max HP','最大精力':'Max ST','攻击力':'Attack','防御力':'Defense','魔导力':'Magic','格挡耐久力':'Guard','格挡耐久':'Guard','体力回复量':'Healing','重量减轻':'Weight reduction','减重':'Weight reduction','精力提升量':'ST gain','缓慢回复':'Regeneration','使用速度':'Item speed','效果时间':'Duration','经验获取':'EXP','金钱获取':'Gold','适应力':'Adaptability','猛毒抗性':'Poison resist','麻痹抗性':'Paralysis resist','石化抗性':'Petrify resist','失明抗性':'Blind resist','出血抗性':'Bleed resist'};
const acquisition = {
 '初期持有':'Starting inventory',
 '随机宝箱道具商店合成配方':'Random chest, item shop or crafting',
 '三章剧情获得':'Chapter 3 story',
 '随机宝箱炼金术合成':'Random chest or alchemy',
 '佩可奇拉村和布里帝恩湿地采掘':'Mine in the starting village or wetlands',
 '随机宝箱三章后道具商店炼金术合成':'Random chest, item shop after Chapter 3 or alchemy',
 '艾里泽斯周边和阿克拉希诺采掘':'Mine near the fishing village or Demon King’s Castle',
 '合成配方（面包+鸡蛋）':'Combine bread and an egg',
 '四章剧情获得':'Chapter 4 story',
 '随机宝箱道具商店':'Random chest or item shop',
 '随机宝箱':'Random chest',
 '阿克拉希诺和伊利西昂采掘':'Mine in the Chapter 5 castle region or Elysium',
 '合成配方':'Crafting',
 '乌尔古德大雪山和贝尔克多矿石镇周边采掘':'Mine in the snowy mountains or near the mining town',
 '合成配方（派皮+草莓）':'Combine pie crust and a strawberry',
 '东京周边采掘':'Mine around Tokyo',
 '七章后随机掉落七章后道具商店':'Random drop or item shop after Chapter 7',
 '高级合成素材':'Advanced crafting',
 '新章商店等各种方法':'Postscript shops and other sources',
 '阿涅斯塔周边和东京周边采掘':'Mine near the hometown or Tokyo',
 '贝尔克多火山和艾里泽斯周边采掘':'Mine at the volcano or near the fishing village'
};
const drops = {
 '天平洞窟':'Scale Cave','布里帝恩湿地':'Wetlands','哥布林巢穴':'Goblin cave',
 '艾里泽斯周边一海蛇洞窟':'Coast and Sea Serpent Cave','阿克拉希诺周边一魔王城':'Castle grounds and Demon King’s Castle',
 '乌尔古德大雪山':'Snowy mountains','伊利西昂':'Elysium','阿涅斯塔周边':'Hometown area',
 '贝尔克多矿石镇周边':'Mining town outskirts','东京一研究所':'Tokyo and laboratory','研究所':'Laboratory'
};
for(const [area,label] of Object.entries(drops)) acquisition[area+'怪物掉落']=label+' enemy drop';
const category = 'systems/libra-builds';
const base = '/games/astlibra-revision/';
const chapters = [
 ['chapter-1','第一章 · 天平洞窟','Chapter 1',[
  ['露宿道具','蝙蝠翅膀']]],
 ['chapter-2','第二章 · 湿地','Chapter 2',[
  ['蝙蝠翅膀','露宿道具'],
  ['一品红','肮脏的牙齿 铜宝箱的钥匙']]],
 ['chapter-3','第三章 · 火山','Chapter 3',[
  ['木制回旋镖','肮脏的牙齿'],
  ['一品红 露宿道具','肮脏的牙齿 蝙蝠翅膀'],
  ['一捆箭 木制回旋镖','肮脏的牙齿 瑙玛']]],
 ['chapter-4','第四章 · 海岸','Chapter 4',[
  ['投掷小刀 蜘蛛网','金矿石 荷包蛋吐司'],
  ['神父的日记','提灯'],
  ['金刚 蝙蝠翅膀','肮脏的牙齿 鮟鱇鱼肝']]],
 ['chapter-5','第五章 · 魔王城','Chapter 5',[
  ['投掷小刀','高碳钢矿石'],
  ['神父的日记 木制回旋镖','高碳钢矿石 玛门的脚 铜宝箱的钥匙'],
  ['大马士革钢锭 投掷小刀','神父的日记 玛门的脚']]],
 ['chapter-6','第六章 · 雪山','Chapter 6',[
  ['雪人的毛发 投掷小刀','魔法银矿石 无瑕冰'],
  ['魔导壶 木制回旋镖','史莱姆果冻 高碳钢矿石 铜宝箱的钥匙'],
  ['大马士革钢锭 蝙蝠翅膀','草莓可丽饼']]],
 ['chapter-7','第七章 · 返乡与矿镇','Chapter 7',[
  ['投掷小刀','虫腿'],
  ['魔导壶 木制回旋镖','双属性核心 蜘蛛屁股 鮟鱇鱼肝'],
  ['大马士革钢锭 投掷小刀','魔法银矿石 双属性核心']]],
 ['chapter-8','第八章 · 东京与研究所','Chapter 8',[
  ['绯绯色金 螺栓','毛毛果 心脏'],
  ['电线 魔导壶','双属性核心 蜘蛛屁股 草莓可丽饼'],
  ['精金锭 大马士革钢锭 螺栓','绯绯色金 毛毛果 草莓可丽饼']]],
 ['final-chapter','最终章 · 铁娘子','Final Chapter',[
  ['绯绯色金 投掷小刀','毛毛果 齿轮'],
  ['电线 魔导壶 双属性核心','心脏 史莱姆果冻 蜘蛛屁股'],
  ['精金锭 大马士革钢锭 投掷小刀','绯绯色金 双属性核心 提灯 蜘蛛网']]],
 ['postscript','新章 · 强化挂盘','Postscript',[
  ['攻击卡 防御卡','毛毛果 荷包蛋吐司'],
  ['魔力卡 露宿道具','双属性核心 肮脏的牙齿'],
  ['攻击卡 山铜','毛毛果 精金刚石 铁矿石 蜘蛛网']]]
];
const rules = '<h2>Balance and cancellation</h2><p>Each point of weight difference costs ten percentage points of effectiveness. Identical bonuses of the same tier cancel across sides and count only once on one side.</p><h2>Postscript upgrades</h2><p>After recovering Libra, spend 50,000 coins per pan to turn normal effects into star effects. Good and Epic effects retain their tiers.</p>';
function overview(en=false) {
 const root=(en?'/en':'')+base;
 const entries=chapters.map(([id,zh,label])=>'<li id="'+id+'"><a href="'+root+category+'/'+id+'/">'+(en?label:zh)+'</a></li>');
 return '<p><a href="'+root+'systems/libra/">'+(en?'Balance, cancellation and upgrades':'天平搭配：平衡、抵消与强化')+'</a></p><ol>'+entries.join('')+'</ol>';
}
function render(id,en=false) {
 const chapter=chapters.find(row=>row[0]===id);
 const root=(en?'/en':'')+base;
 const labels=en?['Melee','Magic','All-out attack']:['近战','魔法','全攻击'];
 const sections=chapter[3].map(([left,right],index)=>{
  const used=new Set();
  const bonuses=[];
  function side(list,upgrade) {
   let weight=0;
   const rows=list.split(' ').map(name=>{
    const item=items.find(r=>r.name===name && r.stats.天平重量);
    const value=parseInt(item.stats.天平重量);
    weight+=value;
    const stats=item.stats.天平效果.split('；').map(effect=>{
     const tier=effect.match(/[强极]$/)?.[0] || (upgrade?'★':'');
     const stat=effect.replace(/[强极]$/,'').replace('格挡耐久力','格挡耐久');
     if(used.has(stat+tier)) throw Error(id+' '+name+' '+stat+tier);
     used.add(stat+tier);
     const label=en?effects[stat]+({'强':' (Good)','极':' (Epic)','★':' ★','':''}[tier]):stat+tier;
     if(['攻击力','魔导力','防御力','格挡耐久','最大精力','最大体力'].includes(stat)) bonuses.push(label);
     return label;
    });
    return '<li><a href="'+base+'equipment/'+item.category+'/#'+item.id+'">'+(en?names[name]:name)+'</a> ('+value+') · '+stats.join(' / ')+'<br><small>'+(en?acquisition[item.source]:item.source)+'</small></li>';
   });
   return {weight,html:'<ul>'+rows.join('')+'</ul>'};
  }
  const a=side(left,id==='postscript'), b=side(right,false);
  const balance=100-10*Math.abs(a.weight-b.weight);
  const row=(title,pan)=>'<tr><th scope="row">'+title+' · '+pan.weight+'</th><td>'+pan.html+'</td></tr>';
  return '<section><h2 class="classic-heading">'+labels[index]+' · '+balance+'%</h2><p>'+bonuses.join(' · ')+'</p><div class="classic-table-wrap"><table class="classic-table"><tbody>'+row(en?'Left':'左盘',a)+row(en?'Right':'右盘',b)+'</tbody></table></div></section>';
 });
 const upgrade=id==='postscript'?(en?'Upgrade both left pans for 100,000 coins. Keep the right pans normal.':'重获天平后，花 10 万金币强化左侧两盘，右侧用普通盘。下表已标出强化后的星级效果。'):'';
 return '<p>'+upgrade+(en?' Percentages show balance. Item links open the Chinese database.':'标题中的百分比为平衡率。挂盘不够时，先按本章宝箱地图补齐。')+'</p>'+sections.join('')+'<p><a href="'+root+'walkthrough/'+id+'/">'+(en?'Walkthrough':'本章流程')+'</a> · <a href="'+base+'collectibles/'+id+'/">'+(en?'Chest map (Chinese)':'本章宝箱地图')+'</a> · <a href="'+root+'systems/libra/">'+(en?'Scale rules':'天平规则')+'</a></p>';
}
module.exports={category,chapters,render,overview,rules};




