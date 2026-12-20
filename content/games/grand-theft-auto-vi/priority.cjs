const checklists = [
 ['chapter-1','第一章 · Tourist Trap / Chapter 1 · Tourist Trap','离开 Key Lento 前，先完成 Shirley 的送酒和偷踏板车委托，Swamped 前去 Rusty Anchor 找 Cal。Coming Home 前完成接 Lucia 的准备事项。Don Gone 中检查 Donnie 汽车后备箱的 H&L .38。将余钱优先分配到 Family Savings（上限 $5,000）和可保留装备，再另存进度。','Finish Shirley’s two errands, visit Cal at Rusty Anchor before Swamped, and complete homecoming preparations before Coming Home. Check Donnie’s car trunk for the H&L .38. Transfer up to $5,000 to Family Savings, buy lasting equipment and make a separate save before Tourist Trap.'],
 ['chapter-2','第二章 · Checking Out / Chapter 2 · Checking Out','退房前收齐办公室浴室、厨房冰箱和洗衣房的三张卡片，以及食堂、前台的两本杂志。筹齐 $15,000 后另存再触发任务；Coffee Break 后也可先解锁 Bret 狩猎。','Before checking out, collect all three cards from the office bathroom, kitchen fridge and laundry room, plus magazines from the cafeteria and reception. Keep a separate save once the $15,000 move fund is ready. You can unlock Bret after Coffee Break.'],
 ['chapter-3','第三章 · The Cartel Heist / Chapter 3 · The Cartel Heist','收到 Yago 带沙漏的竞速邀请就优先完成；在 Bayside 公寓用 MuffinsQueen15 登录笔记本，获得 La Perle 车库密码 92665，尽早取得粉色 Growler。Safe Word 结尾检查保险柜的特殊手枪。','Prioritise Yago’s timed race. Use MuffinsQueen15 on the Bayside laptop and 92665 at the La Perle garage to claim the pink Growler early. Check the safe at the end of Safe Word for the unique pistol.'],
 ['chapter-4','第四章 · Sunset / Chapter 4 · Sunset','若 Bad Driver! 已触发，在 Power Play 前完成。Lucia 在 Hamlet 收到 Shayna 求助时及时赴约。Headliners 演出结束选择留下，再回后台取 K17。VCIA Takedown 追车后保护安德莉娅时取 LMG-6。到 Y Hotel 前台领取 Sunset 任务前存档。','Complete Bad Driver! before Power Play if available. Respond promptly to Shayna’s message near Hamlet as Lucia. Stay after Headliners for the backstage K17. Look for the LMG-6 while defending Andrea after the van chase in VCIA Takedown. Save before starting Sunset at the hotel.'],
 ['chapter-5','第五章 · Unfinished Business / Chapter 5 · Unfinished Business','《保护性拘留》开始后，最后两项任务会连续进行。进亚伯的事务所前另存一档，想继续探索就在确认时选“推迟”。','Protective Custody starts the final two missions back to back. Save separately before entering Abe’s office. Choose Postpone at the prompt to keep exploring.']
];
const side = [
 ['shirley','Get Shirley’s Rum','解锁《管道活》后用杰森去伦托岛找雪莉。送酒可提升专注力，还会开启后续代步车委托。两项都要在开始《游客陷阱》前完成，错过不影响百分之百完成度。','Visit Shirley in Key Lento as Jason after unlocking Pipework. Delivering the rum boosts Focus and opens the scooter errand. Both expire when Tourist Trap starts, but neither is required for 100% completion.'],
 ['ring','Ring the Bell!','《自在一日》后，杰森去码头见布莱恩的路上会收到卡尔短信。先去生锈船锚酒吧，再继续《沼泽困境》。','After Day Release, look for Cal’s text while driving to the marina as Jason. Visit the Rusty Anchor before meeting Brian for Swamped.'],
 ['yago','Race Against Yago','保险杠碰保险杠后等亚戈短信，带沙漏时立即去萨尔顿。与桑地亚哥对话选第二场高速公路赛事，自选租车完赛，第一名参考奖励3,800美元。','After Bumper to Bumper, respond promptly to the timed Salton invitation. Speak to Santiago, select the second race and rent a car. First place pays a reported $3,800.'],
 ['bret','Veteran Hunted','第二章 Coffee Break 后单独操控 Jason，查看 Bret 短信，前往 Lummox County 北部、Mount Kalaga National Park 附近。完成教学即可开始向 Bret 提交猎物。','After Coffee Break, play as Jason alone and check Bret’s text. Meet him in northern Lummox County near Mount Kalaga National Park to unlock hunting deliveries.']
];
side.push(
 ['felipe','Bad Driver! / Collect Felipe’s Gift','第四章 Party Hard 后若 Andrea 来电，去 Millport 酒吧找 Felipe，追到林地。Power Play 前完成。选择击杀获得 $20,000，放过则可在 Lost Heaven 墓地附近教堂领取 Impaler。','After Party Hard, if Andrea calls, find Felipe at the Millport bar and follow him into the woods. Finish before Power Play. Killing pays $20,000; sparing unlocks an Impaler pickup near Lost Heaven cemetery.'],
 ['shayna','This Is a Free Call From…','第三章《南雷奥奈达地产》后，用露西亚开车经过哈姆雷特附近。收到雪娜的限时来电就先去监狱接她。屋内财物和后续分成合计最高约值6,500美元，需要出售才会变成现金。','After South Leonida Real Estate in Chapter 3, drive near Hamlet as Lucia. When Shayna calls, head straight to the prison. Household loot and your share of the bag can be worth about $6,500 combined if sold.'],
 ['halifax','Halifax · Dubious Provenance','第三章雕像鉴定时接受 Halifax 的提议，若拒绝，须在第三章结束前回电并交出雕像。想拿齐奖励，旅馆见面时选择信任，追逐结束后选择放过他。后续可解锁 ’32 Hustler。','Accept Halifax’s statue appraisal in Chapter 3 or call back and hand over the statue before the chapter ends. Trust him at the motel and spare him after the chase for the full rewards, including the ’32 Hustler follow-up.']
);
side.push(
 ['scooter','Steal the Scooter','送酒约一个游戏日后回雪莉家附近留意邻居对话。等雪莉再次招呼杰森再接任务，务必在开始《游客陷阱》前交车。','Revisit Shirley’s neighbourhood about one in-game day after delivering the rum. Watch for her conversation with Peggy, then wait for Shirley to call you over again. Deliver the scooter before starting Tourist Trap.'],
 ['kirk-ape','Search for the Skunk Ape','先读传单，再从手机联系人中拨打柯克的电话。杰森或露西亚都可以接，夜间到咽喉沼泽北面的任务标记找他。','Read a flyer and call Kirk from your contacts. Either Jason or Lucia can meet him at night at the marker north of Gullet Marsh.'],
 ['kirk-trees','Search for Tree Effigies','完成《寻找臭猿》后等待柯克短信。等沼泽出现搜索圈再出发，三处树雕可以任意顺序调查。以下方位以地图朝北为准。','Wait for Kirk’s text after Search for the Skunk Ape. Once the swamp search area appears, inspect the three carvings in any order. Directions assume north is up.'],
 ['kirk-finale','帮柯克寻找红树林先生 / Help Kirk Find Mr. Mangrove','查完三处树雕后，等柯克再次发来短信。夜间去棉口蛇湖赴约，建议先用完成前两段的角色查看标记。上直升机就能拿到特殊麻醉步枪。','After inspecting all three carvings, wait for Kirk’s next text. Visit Cottonmouth Lake at night. Check for the marker with the character who handled the earlier searches. Boarding the helicopter grants the special tranquilizer rifle.']
);
side.push(
 ['kyle-farm','Check Out McKittrick Farm','从新秀汽车旅馆前台外墙的传单开始。帮凯尔完成一次农田喷洒，报酬400美元。降落后还要下机交谈，才能把他加入通讯录。','Start with the flyer outside reception at Starlet Motel. The flight pays $400. After landing, leave the plane and speak with Kyle to add him to your contacts.'],
 ['kyle-chemicals','Collect Chemicals for Kyle','送货报酬为1,000美元，仓库要价却是5,000美元。付钱可避免抢车引发的追逐，但单算这趟会净支出4,000美元。','The delivery pays $1,000, while the sellers ask for $5,000. Paying avoids the pursuit triggered by stealing the van but leaves you $4,000 down on this job.'],
 ['kyle-buddy','Buddy?','等凯尔发来异常短信再回农场。想拿5,000美元就主动接触警方；想让凯尔离开就先在外围等待。两条路线都能完成系列任务。','Return to the farm after Kyle’s unusual text. Approach the police for a chance at $5,000 or wait outside to let Kyle leave. Either outcome completes the questline.']
);
side.push(
 ['yago-start','Join a Street Race','第三章毒贩之选后用杰森等待曼努埃尔群聊消息，去萨尔顿参加街头赛车。租车约600至900美元，第一名参考奖励3,000美元。起跑时认识亚戈，赛后与他交谈。','After Dealer’s Choice, wait for Manuel’s group message as Jason and join the Salton street race. Rentals cost about $600–900; first place pays a reported $3,000. Meet Yago at the start and speak to him after finishing.'],
 ['yago-mentor','Bumper to Bumper','首次街头赛事后等亚戈短信，用杰森去小古巴的餐厅找他。前往改装店完成指定套件和氮气加速改装，参加比赛并摆脱通缉后会合。参考奖励500美元。','Wait for Yago’s message and visit his Little Cuba restaurant as Jason. Fit the requested professional build and nitrous, complete the race and regroup after clearing the pursuit. Reported reward $500.'],
 ['yago-brother','Brother to Brother','等亚戈发来后续短信，用杰森到小古巴餐厅后门触发。依次抵达交接地点、跟随队友、取包及撤离。想留车，任务结束后要亲自开回车库。','After Yago’s earlier jobs, wait for his message as Jason and use the restaurant’s rear entrance in Little Cuba. Follow the meeting and collection objectives and regroup. Drive Yago’s car to your garage after the mission if you want to keep it.']
);
side.push(...require('./pete.cjs').map(([id,name,,,,,zh,en])=>[id,name,zh,en]));
side.push(
 ['final-flush','终极冲水 / The Final Flush','任选一位主角单独行动。想提升谁的体力上限，就用谁扫描公共卫生间附近的海报。此任务不要求先收集路面涂鸦。','Play solo as the character whose stamina you want to improve. Scan a poster near a public restroom. No street tags are required.'],
 ['node-thrax','安德鲁·诺德的特拉克斯 / Andrew Node’s Thrax','从罪恶海滩的路面涂鸦开始。扫描10处可获得藏身处线索。取车前留出一个车位和70,000美元登记费。','Start with the street markings in Vice Beach. Scan ten to get the hideout lead. Reserve a garage space and $70,000 to register this variant.']
);
side.push(
 ['andy-deliveries','塞勒丽链晋升路 / Climbing the Cellerichain','第三章完成《老妈最懂》和《车辆服务》后，切到露西亚等安迪来电。收到新住址短信后去贝尔维尔。三次配送之间要回安迪家，第一趟和第三趟可顺路补书。','After Mami Knows Best and Car Service in Chapter 3, play as Lucia and wait for Andy’s call. Follow her address text to Belville. Return to her house between deliveries. Look for books on the first and third runs.'],
 ['andy-fee','缴纳赛莱瑞卡入会费 / Pay the Cellerica Fee','送完三件包裹后，等安迪打给露西亚。提前留出5,000美元，这一步没有固定地点。','After the third delivery, wait for Andy to call Lucia. Set aside $5,000. This step has no physical destination.'],
 ['andy-peach','蜜桃！ / Peach!','付费后继续用露西亚做其他任务。安迪发来短信后，去贝尔维尔标记处与长椅互动。','After paying, keep playing as Lucia. When Andy texts, interact with the marked bench in Belville.'],
 ['andy-van','读清标签 / Read the Label','入会后等塞西莉亚联系露西亚。到罪恶城北部取回厢式车，再开到贝尔维尔仓库。','Wait for Cecilia to contact Lucia after the initiation. Retrieve the van in northern Vice City and return it to the Belville warehouse.'],
 ['andy-finale','吞云吐雾 / Puff Puff Pass','送回车后继续用露西亚活动，等塞西莉亚再次联络再回仓库。完成后解锁安迪系列成就。','Keep playing as Lucia after returning the van. Wait for Cecilia to contact you again before revisiting the warehouse. Completing the finale unlocks Road to Rehabilitation.']
);
side.push(['no-paws','禁爪条款 / No Paws Clause','夜间随机事件，没有固定任务图标。杰森和露西亚都能接。靠近切斯出现对话选项后，立即提出载他离开，迟疑过久可能永久错过兽装版 DW-9。','This nighttime encounter has no permanent map marker. Either character can start it. Once the dialogue prompt appears, offer Chase a ride immediately. Waiting too long can permanently cost you the Furry DW-9.']);
const hunting = [
 ['unlock','狩猎解锁 / Hunting unlock','第二章 Coffee Break 后接 Veteran Hunted，独自用 Jason 赴约。完成后可向 Bret 交猎物。双摇杆专注模式追踪足迹，用望远镜或瞄具研究动物，根据游戏图鉴选择武器。','After Coffee Break, complete Veteran Hunted alone as Jason. Use both sticks for Focus to track animals, study them through optics and select the recommended weapon from the animal guide.'],
 ['deer','白尾鹿 / Whitetail Deer','首组委托可就近选废弃混凝土厂、卡拉加河或卡拉加山公园。用专注模式沿草地和林缘找足迹，确认雌雄各一只。盖尔霍恩港郊外和格洛里亚纳岛也有目击记录。','For Deck 1, try the Abandoned Concrete Plant, Kalaga River or Mount Kalaga Park. Track with Focus along grassy woodland edges and identify one doe and one buck. Other sightings include rural Port Gellhorn and Gloriana Key.'],
 ['alligator','美洲短吻鳄 / American Alligator','Grassrivers、Buckskin Swamp、Lake Leonida 的浅水岸线。观察水边再接近，采用游戏推荐的大型猎物步枪。','Search shallow banks in Grassrivers, Buckskin Swamp and Lake Leonida. Observe the shoreline before approaching and use the recommended big-game rifle.'],
 ['boar','野猪 / Wild Boar','Lake Leonida 岸边以及 Hamlet 至 Turtle Head Power Station 之间的乡野。','Check Lake Leonida’s banks and rural terrain between Hamlet and Turtle Head Power Station.'],
 ['golf','高尔夫球场鳄鱼 / Golf Course Alligator','Bret 特殊委托。Vice City 东北的 Leaf Links 四号果岭旁池塘，清晨前往，完成后向 Bret 发送照片。','Bret’s unique request. Check the pond at Leaf Links’ fourth green northeast of Vice City early in the morning and send Bret a photo.'],
 ['unique-boar','特殊野猪 / Unique Wild Boar','Wild Hog Point 旧雷达站周边，检查灌木及岛北海滩。收到 Bret 提示后搜索，完成委托可拍照提交。','Search bushes around the old radar station on Wild Hog Point and the northern beach after Bret’s message. Submit a photo to complete the request.'],
 ['swamp','特殊沼泽鳄 / Unique Swamp Alligator','Buckskin Swamp 中部泥岸，使用 Focus 查找；保持距离并留意水面。','Use Focus along muddy banks in central Buckskin Swamp. Keep your distance and watch the water.']
];
const {deckTargets,extraAnimals}=require('./hunting-decks.cjs');
hunting.push(...require('./hunting-locations.cjs'),...extraAnimals);
const decks=deckTargets.map(([n,zh,en,ids])=>['deck-'+n,'委托 '+n+' / Deck '+n,zh+'。按手机委托顺序完成，点击下方猎物位置。',en+'. Complete contracts in the order received; see the individual hunting locations below.',null,ids]);
side.push(
 ['missing-tourists','Gellhorn’s Missing Tourists','第二章起可用杰森或露西亚调查。退房后仍能接任务。每处现场都要先调查、再上报，三处全部上报后才会出现返回战利品室的目标。','Start as either Jason or Lucia from Chapter 2, even after checking out. Inspect each scene and interact again to report it. All three reports unlock Return to the Trophy Room.'],
 ['missing-person','Missing Person / Return to the Trophy Room','先决定是否要体验矿井救援。两人同行会阻止绑架，任务直接结束。想走完整救援路线，请独自返回仓库。','Decide before entering the warehouse. Arriving together prevents the kidnapping and ends the mission immediately. Go alone to play the mine rescue.']);
module.exports = [['missables','章节结束前必做','Before each chapter ends',checklists],['side-missions','支线任务','Side missions',side],['hunting','捕猎位置','Hunting locations',hunting],['hunting-decks','Bret 狩猎委托','Bret hunting decks',decks]];
