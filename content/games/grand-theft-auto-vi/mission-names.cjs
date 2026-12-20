const names = {
 'Join a Street Race':'参加街头赛车','Brother to Brother':'兄弟情深',
 'Check Out McKittrick Farm':'查看麦基特里克农场','Collect Chemicals for Kyle':'为凯尔收集化学品','Buddy?':'伙计？',
 'Deposit Cash Into BuckMe':'把现金存进元交','Save for the Future':'为将来存钱','Send Money to Lorena':'给洛瑞娜转钱','Send More Money to Lorena':'继续给洛瑞娜转钱','South Leonida Real Estate':'南雷奥奈达地产','Blood Sweat and Gear':'血汗与装备',
 'New Look':'新造型','Behind on Payments':'欠缴房费','Slam Dunk':'稳操“邓”券','Here, Kitty Kitty':'过来，小猫咪','Car Service':'车辆服务','First Impressions':'第一印象','Sinfrontera National Bank':'无疆国家银行','Security Expert':'安保专家','Heist Planning':'抢劫计划','Honest Abe':'诚实的亚伯',
 'Play Nurse':'客串护士','Overnight Charges':'过夜费用','Just Moved In':'初来乍到','How Do I Look?':'我这身怎么样？','Painkiller Supplier':'有药吗？止痛药供货商','Prepare for Vice City':'为迁居罪恶城做准备','Heavy Lifting':'负重在肩','Amateur Hour':'素人表演','Fresh Evidence':'证据“弗”现','Child’s Play':'过个家家','Close Surveillance':'贴脸监视','Delivery Method':'配送方式','Team Building':'团队建设','Fully Catered':'全包餐','Starting From Zero':'从零开始',
 'Tyrone':'泰龙','Top Billing':'聚光灯下','Boobie Time':'波比时间','Caught Slipping':'逮个正着','Crosstown Traffic':'穿城而过','Credit Check':'能力评估','Clonin’ Keys, Makin’ Gs':'克隆钥匙，赚点票子','Ride or Die':'不飙车毋宁死','Company Property':'公司财产','Cooties':'脏病传播','Hidden Charges':'暗中悄炸','Bricked Up':'砖家楼','Making Gainz':'健美增肌','Too Much Baggage':'全是行李','Watch It':'“表”面功夫','Cash Injections':'注射资金','Dirty Work':'脏活累活','Adventures in Babysitting':'带小孩大冒险',
 'Daily Driver':'代步座驾',
 ...require('./chinese-glossary.cjs'),
 'Dealer’s Choice':'毒贩之选','Mami Knows Best':'老妈最懂','Another Life':'恍若隔世','Company Cars':'公务车','Taking Liberties':'“自”意妄为','Doggie Bag':'打包带狗','VC Baby':'罪恶城宝贝','Operation Savage Glory':'野性荣耀行动','Protective Custody':'保护性拘留','Pool Day':'泳池时光',
 'Prologue':'序幕','Gone Fishing':'垂钓','Gear Up':'整装待发','Just a Scratch':'小剐蹭而已','Lab Fees':'作坊费用','Unwanted Attention':'避人耳目','Pipework':'管道活','Hey Arnold!':'嘿阿诺德','Island Dreams':'岛屿之梦','Feng Shui':'风水','Coming Home':'回家','Buck Me':'元交','Clean Up After Donnie':'给唐尼擦屁股','Down to Earth':'如梦方醒','Clear Skies':'朗朗晴空','Day Release':'自在一日','Swamped':'沼泽困境','Don Gone':'消失的老唐','Recalibration':'渔过天晴','Tourist Trap':'游客陷阱','Home Sweet Home':'甜蜜的家','Discharge Time':'出院时间',
 'What’s In The Bag?':'包中何物','Ambulance Chaser':'追击救护车','Girl’s Trip':'姐妹出游','Moses':'摩西','Breakfast Run':'早餐行动','Coffee Break':'咖啡小憩','Afternoon Delight':'偷欢快感','Thrillbillies':'嗨土','Twist Wrist, Smash, Grab':'拧油门打砸抢','Checking Out':'退房','Welcome to Vice City':'罪恶城欢迎您','Meet The Heders':'再会赫德','Ocean Beach':'大洋海滩','Bird in the Hand':'有“机”可乘','The End of the Road':'路的尽头',
 'Get Shirley’s Rum':'雪莉的朗姆酒','Steal the Scooter':'偷走代步车','Ring the Bell!':'铃铛敲起来！','Race Against Yago':'与亚戈竞速','Veteran Hunted':'老兵猎手','Bad Driver!':'烂司机！','Collect Felipe’s Gift':'领取菲利佩的礼物','This Is a Free Call From…':'这是一通免费来电……','Dubious Provenance':'来路不明','Search for the Skunk Ape':'寻找臭猿','Search for Tree Effigies':'搜寻树雕','Gellhorn’s Missing Tourists':'盖尔霍恩失踪游客','Missing Person':'失踪人口','Return to the Trophy Room':'返回战利品室',
 'Clock Out':'下班','Meditate with Lucia':'与露西亚冥想','The Missing Link':'缺失的一环','Safe Word':'芝麻开门','The Cartel Heist':'抢劫贩毒集团','Sunset':'撞南墙','Unfinished Business':'未竟之事','Party Hard':'龙虎派对','Power Play':'秀下肌肉','Lawyer Up':'请个律师','Headliners':'头版头条','VCIA Takedown':'罪恶城国际机场行动','The Last Mile: Passing the Torch':'最后一程：传递火炬','Bumper to Bumper':'保险杠碰保险杠','Maritime Disputes':'海事纠纷','Building a Life':'组建新生活'
};
const escapeRegex = value => value.replace(/[.*+?^$${}()|[\]\\]/g,'\\$&');
const pattern = new RegExp('(?<![A-Za-z])(?:'+Object.keys(names).sort((a,b)=>b.length-a.length).map(escapeRegex).join('|')+')(?![A-Za-z])','gi');
const byLower = Object.fromEntries(Object.entries(names).map(([en,zh])=>[en.toLowerCase(),zh]));
function localize(text) {
  return text.replace(pattern, match=>byLower[match.toLowerCase()]);
}
module.exports={names,localize};
