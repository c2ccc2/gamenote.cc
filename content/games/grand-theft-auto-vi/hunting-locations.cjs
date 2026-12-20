const animals = [
  ['caiman','眼镜凯门鳄','Spectacled Caiman','Buckskin Swamp','SM-69'],
  ['albino-caiman','白化眼镜凯门鳄','Albino Spectacled Caiman','Hamlet 西侧 Route 82 桥下 / Route 82 bridge west of Hamlet','SM-69','rare'],
  ['crocodile','美洲鳄','American Crocodile','Grassrivers 沿海小岛 / coastal islands','SM-69'],
  ['bear','美洲黑熊','American Black Bear','The Chomp Stop 附近林地 / woods around The Chomp Stop','SM-69'],
  ['panther','美洲豹','Leonida Panther','Pelican Valley 北部和西部岛屿 / islands north and west of Pelican Valley','SM-69'],
  ['black-panther','黑色美洲豹','Leonida Black Panther','Sunrise RV Park 西北沼泽岛 / swamp island northwest of Sunrise RV Park','SM-69','rare'],
  ['red-fox','赤狐','American Red Fox','Millport 西侧山林 / woodland west of Millport','Mediator'],
  ['gray-fox','灰狐','Gray Fox','Bobcat Key 主岛 / main island of Bobcat Key','Mediator'],
  ['black-fox','黑狐','Black Fox','Port Gellhorn 警局东侧山顶 / hill east of Port Gellhorn police station','Mediator','rare'],
  ['golden-fox','金狐','Golden Fox','Hog House Bar 东北乡野 / countryside northeast of Hog House Bar','W-22','rare'],
  ['bobcat','短尾猫','Leonida Bobcat','Bobcat Key 林地 / Bobcat Key woodland','Mediator','night'],
  ['black-bobcat','黑色短尾猫','Leonida Black Bobcat','Bobcat Key 环岛公路北部 / north of Bobcat Key loop road','Mediator','rare'],
  ['coyote','郊狼','Northern Coyote','Lummox 乡野 / rural Lummox','Mediator'],
  ['silver-coyote','银色郊狼','Northern Silver Coyote','Watson Bay 与 Hamlet 间湿地 / marsh between Watson Bay and Hamlet','Mediator','rare'],
  ['turtle','箱龟','Box Turtle','Millport 西侧湖泊 / lake west of Millport','W-22'],
  ['gulf-turtle','海湾箱龟','Gulf Coast Box Turtle','Bobcat Key 机场附近 / near Bobcat Key airport','W-22','rare'],
  ['snapping-turtle','鳄龟','Snapping Turtle','Hamlet 西北 Snappy’s Meat Shack / Snappy’s Meat Shack northwest of Hamlet','W-22'],
  ['duck','斑鸭','Mottled Duck','Lake Leonida 水域 / Lake Leonida waters','W-22'],
  ['toad','甘蔗蟾蜍','Cane Toad','Grassrivers 湿地 / Grassrivers wetlands','W-22'],
  ['iguana','绿鬣蜥','Green Iguana','Mariana County / Mariana County','W-22'],
  ['monitor','尼罗河巨蜥','Nile Monitor','Waxman Island / Waxman Island','W-22'],
  ['rabbit','棉尾兔','Eastern Cottontail Rabbit','Kelly County 林地 / Kelly County woodland','W-22'],
  ['skunk','东部斑臭鼬','Eastern Spotted Skunk','Belpoint Island / Belpoint Island','W-22','night'],
  ['opossum','负鼠','Gloriana Opossum','Belpoint Island / Belpoint Island','W-22','night'],
  ['armadillo','九带犰狳','Nine-Banded Armadillo','Goliath 附近 Breakwater Quarry / Breakwater Quarry near Goliath','W-22'],
  ['otter','北美水獭','North American River Otter','Pelican Valley 湿地 / Pelican Valley wetland','W-22'],
  ['raccoon','浣熊','Northern Raccoon','乡野及居民区边缘 / countryside and settlement edges','W-22','night'],
  ['nutria','海狸鼠','Nutria','Sunrise RV Park 东部 / east of Sunrise RV Park','W-22'],
  ['turkey','野火鸡','Leonida Wild Turkey','LTF Airfield 东部乡野 / rural land near LTF Airfield','W-22'],
];
const commonRows=animals.map(([id,zh,en,place,weapon,condition])=>{
  const [cn,english=cn]=place.split(' / ');
  const hints={rare:['稀有变种，反复查找普通同类。','Rare variant; search among common animals.'],night:['优先黄昏至清晨搜索。','Prioritise dusk through dawn.']};
  const [hintZh,hintEn]=hints[condition]||['使用专注模式沿栖息地搜索。','Track through the habitat using Focus.'];
  return [id,zh+' / '+en,cn+'。推荐 '+weapon+'。'+hintZh,english+'. Recommended '+weapon+'. '+hintEn];
});
const unique=[
 ['unique-buck','特殊雄鹿 / Snapmatic Buck','Grayson 东北海岸','northeast coast of Grayson'],
 ['unique-croc','特殊美洲鳄 / Snapmatic Crocodile','Wetman Bay 东南、Cottonmouth Lake 西侧岛屿','island between Wetman Bay and Cottonmouth Lake'],
 ['unique-bear','特殊黑熊 / Snapmatic Black Bear','Hamlet 南缘','southern edge of Hamlet'],
 ['unique-coyote','特殊郊狼 / Snapmatic Coyote','Belville 北部大宅区以北的农田东侧排水沟','ditch east of the fields beyond the large houses north of Belville'],
 ['unique-fox','特殊白狐 / Snapmatic White Fox','高速公路和翡翠泉游乐园之间的小池塘','ponds between the highway and Emerald Springs amusement park'],
 ['unique-panther','特殊美洲豹 / Snapmatic Panther','卡普里西侧贝尔波因特岛中央主路','central road on Belpoint Island west of Capri']
].map(([id,name,zh,en])=>[id,name,zh+'。收到 Bret 的线索后出发，研究猎物确认名称。',en+'. Wait for Bret’s clue, then study the target to confirm its name.']);
module.exports = [...commonRows,...unique];
