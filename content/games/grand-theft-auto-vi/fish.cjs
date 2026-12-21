// Stable species keys keep saved progress independent of display order.
const lures = {
 sf:['小型淡水拟饵','small freshwater lure'], mf:['中型淡水拟饵','medium freshwater lure'],
 ss:['小型海水拟饵','small saltwater lure'], ms:['中型海水拟饵','medium saltwater lure'],
 ls:['大型海水拟饵','large saltwater lure'], candy:['拐杖糖拟饵','Candy Cane Lure']
};
const species = [
 ['美洲鳗','American Eel','mf','玛丽安娜郡棉口蛇湖','Cottonmouth Lake in Mariana County'],
 ['大西洋铲鱼','Atlantic Spadefish','ms','玛丽安娜郡以南的莱奥尼达海峡','the Leonida Straits south of Mariana County'],
 ['大西洋马鲛','Atlantic Spanish Mackerel','ss','伦托岛正南的海峡','the straits south of Key Lento'],
 ['大海鲢','Atlantic Tarpon','ls','德雷珀岛桥下或盖尔霍恩港西北水域','Draper Island Bridge or the waters northwest of Port Gellhorn'],
 ['大西洋线鲱','Atlantic Thread Herring','ls','罪恶海滩东北外海','open water northeast of Vice Beach'],
 ['黑鼓鱼','Black Drum','ls','拉莫克斯郡西北部的奥奇洛哈湾','Okchiloha Bay in northwest Lummox County'],
 ['黑石斑鱼','Black Grouper','ms','零英里航空站北面的莱奥尼达湾','Leonida Bay north of Mile Zero Air Station'],
 ['蓝鳃太阳鱼','Bluegill','sf','玛丽安娜郡北部的内尔林河','the Nehrling River in northern Mariana County'],
 ['蓝纹石鲈','Bluestriped Grunt','ss','阿比斯莫岛周边海域','the waters around Abismo Key'],
 ['糖果鱼','Candy Fish','candy','安布罗西亚东北的莱奥尼达湖','Lake Leonida northeast of Ambrosia'],
 ['斑点叉尾鮰','Channel Catfish','mf','凯利郡南部的鹿皮沼泽','Buckskin Swamp in southern Kelly County'],
 ['军曹鱼','Cobia','ls','罪恶海滩东侧外海','open water east of Vice Beach'],
 ['尖吻鲈','Common Snook','ms','瓦克斯曼岛和海星岛北侧水域','the water north of Waxman Island and Starfish Island'],
 ['大梭鱼','Great Barracuda','ls','伦托岛东侧的莱奥尼达海峡','the Leonida Straits east of Key Lento'],
 ['高体鰤','Greater Amberjack','ss','道尔顿岛东南外海','open water southeast of Dalton Island'],
 ['绿海鳝','Green Moray Eel','ls','拉莫克斯郡东侧米尔波特盆地','Millport Basin off eastern Lummox County'],
 ['猪齿鱼','Hogfish','ms','伦托岛东北的海峡','the straits northeast of Key Lento'],
 ['湖吸口鱼','Lake Chubsucker','sf','拉莫克斯郡东部塔拉洛科湖','Lake Tallaloko in eastern Lummox County'],
 ['大口黑鲈','Largemouth Bass','sf','沃森湾附近的咽喉沼泽','Gullet Marsh near Watson Bay'],
 ['莱奥尼达雀鳝','Leonida Gar','mf','哈姆雷特以西的草河湿地','the Grassrivers west of Hamlet'],
 ['小头鲷','Littlehead Porgy','ss','原油群岛以南的海湾','the Gulf south of the Crude Islands'],
 ['鲯鳅','Mahi-Mahi','ls','鹅岛西南侧外礁','the reefs southwest of Goose Key'],
 ['北方红笛鲷','Northern Red Snapper','ms','草河湿地西南的莱奥尼达湾','Leonida Bay southwest of the Grassrivers'],
 ['长鳍鲳鲹','Permit','ls','罪恶戴尔郡以南的海峡','the straits south of Vice-Dale County'],
 ['红狮子鱼','Red Lionfish','ms','山猫岛西侧海湾','the Gulf west of Bobcat Key'],
 ['红胸太阳鱼','Redbreast Sunfish','sf','凯利郡翡翠河北段','the northern Emerald River in Kelly County'],
 ['红鳍狗鱼','Redfin Pickerel','sf','凯利郡西南部鹿皮沼泽边缘','the edge of Buckskin Swamp in southwest Kelly County'],
 ['岩海鲈','Rock Sea Bass','ss','沃森湾以西海域','the waters west of Watson Bay'],
 ['盐鱼','Salt Fish','mf','莱奥尼达湖，注意使用淡水饵','Lake Leonida despite the species name'],
 ['斑点海鳝','Spotted Moray Eel','ms','伦纳德郡东侧外海','open water east of Leonard County'],
 ['红绿灯鹦嘴鱼','Stoplight Parrotfish','ss','赤足群岛东南海域，参加挑战时以卡尔标记的范围为准','the water southeast of the Shoeless Keys, staying inside Cal’s marked zone during his challenge'],
 ['条纹鲈','Striped Bass','ms','拉莫克斯郡北部鹧鸪湾','Partridge Bay in northern Lummox County'],
 ['虎斑石斑鱼','Tiger Grouper','ms','凯利郡德雷珀湾西部','West Draper Bay in Kelly County'],
 ['黄鳍金枪鱼','Yellowfin Tuna','ls','托拉湾以西深海或贝尔波因特岛南侧深水区','deep water west of Tola Bay or south of Belpoint'],
 ['黄尾笛鲷','Yellowtail Snapper','ss','零英里至阿比斯莫岛之间的海峡','the straits between Mile Zero and Abismo Key']
];
module.exports=['fish','鱼类图鉴','Fish guide',species.map(([zh,en,bait,cn,spot],i)=>{
 const n=String(i+1).padStart(2,'0');
 const [cnBait,enBait]=lures[bait];
 return [en.toLowerCase().replaceAll(' ','-'),n+' '+zh+' / '+n+' '+en,cn+'。推荐'+cnBait+'。','Try '+spot+' with the '+enBait+'.'];
})];
