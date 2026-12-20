const books=[
 ['ashes','Ashes of Glory','第一章杰森家，卧室床头桌。错过后在拉佩尔泰龙公寓以北的住宅厨房桌查看。','Chapter 1, bedside table at Jason’s home. An alternate copy is on a kitchen table in a house north of Tyrone’s apartment in La Perle.'],
 ['lethal','Lethal By Design','第一章杰森家，起居区靠梯子的玻璃桌。后续可在大洋海滩公园以北公寓三楼东北卧室寻找。','Glass table near the ladder at Jason’s house. A later copy is in the northeast bedroom of a third-floor apartment north of the Ocean Beach park.'],
 ['orca','Orca: A Whole Different Animal','第一章杰森家，厨房旁东窗下桌面。错过后可到南风区的 Chicky’s Tiki Bar 桌面查找。','On the table beneath the east-facing window near Jason’s kitchen. An alternate is at Chicky’s Tiki Bar in Southwind.'],
 ['hook','Off the Hook','第一章屋下工具棚工作台，阅读可解锁钓鱼位置。后续在伦托岛247便利店书架也可阅读。','Workbench in the shed beneath Jason’s house; reading reveals fishing locations. Another copy is on the magazine rack of Key Lento’s 247 store.'],
 ['body','Body Copy','第一章后露台健身器材旁的伞下桌面。哈姆雷特247便利店杂志架也有副本。','On the table under the umbrella by the exercise area of Jason’s back deck. Another copy is on the magazine rack in Hamlet’s 247 store.'],
 ['help','Help Me, Help You, Help Me','第二章新秀汽车旅馆接待处，入口旁电脑附近桌面。后续可到贝尔维尔皮威餐厅北面、安迪邻居住宅客厅寻找。','At Starlet Motel reception near the computer and entrance. A later copy is in the living room of the house beside Andy’s, north of Peewees in Belville.'],
 ['wizard','Children of Wizard Wang','第二章旅馆食堂窗边柜台、收音机旁。后续可去牲畜市场区的 Dr Froogal 服装店最深处桌面检查。','Cafeteria counter beside the radio at Starlet Motel. Another copy can be found on a table at the rear of Dr Froogal in Stockyard.'],
 ['passion','Passion B.C.','第三章傍湾区公寓浴室浴缸旁。小古巴快钱当铺正东边汽车旅馆的二楼卧室也有副本。','Beside the bathtub in the Bayside apartment. Another copy is in a second-floor motel bedroom east of the Fast Cash pawn shop in Little Cuba.'],
 ['pricks','Two Pricks in the Bush','第三章傍湾区公寓电视机前方桌面，搬离公寓前阅读。其他副本位置待核。','On the table in front of the TV in the Bayside apartment. Read it before moving out; alternate locations remain unverified.']
];
const cards=[
 ['vicki','Vicki','第二章新秀汽车旅馆办公室内卫生间，马桶旁地面。后续北南区平屋顶有替代位置。','Floor by the toilet in the office bathroom at Starlet Motel. An alternate is on a flat roof in northern Southside.'],
 ['victor','Victor Maravilla','新秀汽车旅馆厨房冰箱上。另一张可在安布罗西亚小型棒球场休息区找到。','On the Starlet Motel kitchen fridge. Another is at the small baseball field’s dugout in Ambrosia.'],
 ['bryson','Bryson Powers','停车区进入洗衣房，检查洗衣机上方；建议退房前收集。退房后可去华盛顿海滩，进入靠近海岸线的救生亭，翻看亭内杂志找普通版卡片。','Enter the motel laundry room from the parking area and check the top of the washing machine before Checking Out. After moving out, look inside the magazine in the lifeguard booth by the shoreline at Washington Beach for the standard card.']
];
books[8][2]=books[8][2].replace("其他副本位置待核。","错过后去卡普里西北道路旁住宅，二层右侧卧室床上。");
books[8][3]=books[8][3].replace("alternate locations remain unverified.","an alternate is on a bed in the upstairs right bedroom of a house off the northwest road in Capri.");
for (const [id,zh,en] of [
 ['pricks','安迪第一趟配送时，也可在衰沙镇马梅环路的后院读书会桌上阅读。','Another copy is on the backyard book club table on Mamey Circle during Andy’s first delivery.'],
 ['help','安迪第三趟配送前，也可在她家车库的包裹旁阅读。','Another copy is beside the parcel in Andy’s garage before the third delivery.']
]) {
 const book=books.find(row=>row[0]===id);
 book[2]+=zh;
 book[3]+=' '+en;
}
books.push(...require("./publications-more.cjs"));
module.exports=[['books','书刊与漫画','Magazines, books and comics',books],['cards','章节收藏卡','Chapter collectible cards',cards]];
