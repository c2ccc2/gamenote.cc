const {missions} = require('./guide.cjs');
module.exports = [
  ['主线流程','Story',[
    ['missions','第一章流程','Chapter 1 walkthrough',missions]
  ]],
  ['地图','Maps',[
    ['regions','区域与地标','Areas and landmarks',[
      ['keys','Key Lento','找修车厂时搜索 Coastal Auto Care。收租则去艺术村的鲸鱼雕像，旁边是 Moonstone Boutique。','Look for Coastal Auto Care for repairs. For the rent job, head to the whale statue in the artists’ village and check next door for Moonstone Boutique.','lab'],
      ['hamlet','Hamlet','地图上找警盾标记，Penny Bun St 的扣车场就在警局对面。过桥遇到桥面升起时等它落下。','Find the police shield on the map. The impound lot on Penny Bun St faces the station. Wait for the drawbridge to lower on the approach.','attention'],
      ['port','Port Gellhorn','以汽车旅馆作为章节衔接点。要找 FR36，往城南的 Gellhorn Raceway 走，先看直线加速赛道，再查观众席后方。','The motel marks the chapter transition. For the FR36, go south to Gellhorn Raceway and check both the drag strip and the parking behind the stands.','discharge']
    ]]
  ]],
  ['介绍','Basics',[
    ['beginner','操作与出行','Controls and travel',[
      ['focus','专注模式 / Focus','同时按下左右摇杆（L3 + R3）突出物品和敌人。追船时用来找漂浮包裹，靠近后仍要减速。','Click both sticks together to highlight items and enemies. Use this to spot packages on the water, then slow down so Cal can retrieve them.','gone-fishing'],
      ['cash','领取报酬 / Payments','Gear Up 开始时去 Jason 屋外取信。手头紧时先做免费修车，把钱留给后续采购。','Visit the mailbox outside Jason’s home at the start of Gear Up. Take the free repair while cash is tight.','scratch'],
      ['ride','快速旅行 / RydeMe','完成开户后按方向键上打开手机，在 RydeMe 中选 New Destination，再从地图指定目的地并等车。应用未出现时先完成 Buck Me。','After opening the account, press Up on the D-pad and open RydeMe. Pick New Destination, select a map point and wait for pickup. If the app is missing, finish Buck Me.','bank'],
      ['heat','消除识别 / Recognition','任务中车辆与服装的识别状态分开处理。给车喷漆后若衣服图标还在，去 Big Shots 选择 Buy & Wear，确认衣服图标消失。','Vehicle and clothing recognition are separate. If the outfit icon remains after a respray, select Buy & Wear at Big Shots and check that the icon disappears.','attention']
    ]]
  ]],
  ['资料图鉴','Database',[
    ['weapons','武器与工具','Weapons and tools',[
      ['mangrove-350','红树林先生的莱尔德 350 / Mister Mangrove Laird 350','特殊麻醉步枪。完成三处树雕调查，收到柯克短信后夜间前往棉口蛇湖。登上直升机时自动取得，无需等到最后选择。','Unique tranquilizer rifle. After inspecting all three tree effigies, wait for Kirk’s text and meet him at Cottonmouth Lake at night. You receive it on boarding the helicopter, before the final decision.'],
      ['furry-dw9','兽装版 DW-9 / Furry DW-9','《禁爪条款》专属武器。晚上九点左右去傍湾区滨水路留意随机事件。把切斯送到藏身处，在奖励对话中选枪。','Exclusive to No Paws Clause. Check the Bayside waterfront around 9 p.m. for the encounter. Drive Chase to the hideout and select the gun in the reward dialogue.'],
      ['monty-1922','蒙蒂的 1922 / Monty’s 1922','《缺失的一环》中，离开前回到与安德莉娅一起击倒蒙蒂的房间，查看地面。若任务结尾把蒙蒂降入泳池并导致他死亡，可回原址沿池边寻找，留意短吻鳄。其他分支的补收方式尚未确认。','In The Missing Link, check the floor in the room where you and Andrea knocked Monty out. If Monty died after being lowered into the pool, revisit the pool edge and watch for the alligator. A fallback for other outcomes is unconfirmed.'],
      ['gil-kalinga','吉尔的卡林加 .50 / Gil’s Kalinga .50','《芝麻开门》交付保险柜后，成功完成开锁练习获得。若当时拒绝，可在第三章结束前返回策划室补做。','Complete the safecracking practice after delivering the safe in Safe Word. If you declined, revisit the planning room before Chapter 3 ends.'],
      ['pete-kz59','皮特的 KZ-59 / Pete’s KZ-59','突击步枪变体。在《最后一程：传递火炬》中到日落私人机场取飞机时，先走到机库最深处，检查后方房间的桌面。拿到武器再上飞机。','Assault rifle variant. During The Last Mile: Passing the Torch, go to the back of the hangar at Sundown Private Airfield. Check the table in the rear room before boarding Pete’s plane.'],
      ['club-k17','后台特制手枪 K17 / DWNPLY’s K17','手枪变体。《头版头条》结束时选择留下，沿原路回到后台发生冲突的房间。取枪后再离开俱乐部。','Pistol variant. Choose to stay at the end of Headliners. Retrace your steps to the back room where DWNPLY was knocked out and collect the pistol before leaving the club.'],
      ['francisco-lmg6','弗朗西斯科的 LMG-6 / Francisco’s LMG-6','轻机枪变体。《罪恶城国际机场行动》接近尾声时，等杰森追上厢型车，进入保护安德莉娅的阶段。检查交火位置附近的地面，拾取后再撤离。','Light machine gun variant. Near the end of VCIA Takedown, finish the van chase as Jason. During the objective to defend Andrea, search the ground near the firefight and pick up the weapon before leaving.'],
      ['moreland','Moreland 850','泵动式霰弹枪，12号口径，标准弹匣5发，售价700美元。Gear Up 时在 Ammu-Nation 选购；适合近距离战斗。','Pump-action 12-gauge shotgun, 5-round standard capacity, $700. Available at Ammu-Nation in Gear Up; useful at close range.','gear-up'],
      ['sm69','Shrewsbury SM-69','大型猎物适用狙击步枪，7.62×51毫米，标准弹匣5发，售价1,850美元。武装国度狩猎武器门店购买。','Big-game sniper rifle, 7.62×51 mm, standard 5-round capacity, $1,850. Buy from Ammu-Nation hunting inventory.'],
      ['bret-rifle','Killtelligence SM-69','SM-69独特狩猎变体，第二章老兵猎手教学中获得，遗失可查看武装国度武器储物柜。','Unique SM-69 hunting variant granted in Veteran Hunted in Chapter 2. Check the Ammu-Nation weapon locker if lost.'],
      ['w22','Wortham W-22','小型猎物半自动步枪，.22 LR，标准弹匣15发。武装国度狩猎门店购买，或完成布雷特首组委托获得。','Semi-automatic small-game rifle, .22 LR, 15-round standard capacity. Available at hunting-inventory Ammu-Nation stores or as Bret’s first deck reward.'],
      ['revolver','左轮手枪 / Revolver','手枪类，任务限定拾取机会。Don Gone 搜查拖车时优先拾取，处理 Blista 前检查武器栏。','A sidearm with a limited pickup window. Search the trailer during Don Gone and check your loadout before disposing of the Blista.','don'],
      ['cutter','切割工具 / Cut-Off Tool','第三章 Meet the Heders 期间随码头任务获得，免费且两位角色均可使用。用专注模式找发亮的黄色 SCOOP 货柜，靠近箱门按提示切开。','Free permanent tool shared by both characters after the Chapter 3 dock job Meet the Heders. Highlight yellow SCOOP containers with Focus and follow the cutting prompt at the doors.']
    ]],
    ['vehicles','载具与获取','Vehicle locations',[
      ['ganado','Ganado','Jason 的任务用车。在 Just a Scratch 驾驶，发动机修复与喷漆均为 0 美元。','Jason’s vehicle in Just a Scratch. The mission covers both engine restoration and a respray.','scratch'],
      ['bison','Bravado Bison 900','Cal 的 1995 年款皮卡。钓点会合后可驾驶它去 Hamlet，途中会遇到活动桥。','Cal’s 1995 pickup. Meet him at the fishing spot to drive it towards the Hamlet drawbridge.','attention'],
      ['phoenix','Phoenix','扣车场任务目标车。在 Hamlet 警局对面取车，喷漆后需要交给 Brian。','Recover this impounded car across from Hamlet police station. Respray it before handing it over to Brian.','attention'],
      ['fr36','Fathom FR36','高速跑车，登记费 3,650 美元。中午后去 Port Gellhorn 南侧赛车场，在直线赛道和看台后停车区找。没有出现就睡到次日中午再试。','Fast sports car with a $3,650 registration fee. Search the drag strip and the parking behind the stands south of Port Gellhorn after noon. Sleep until the next midday to retry.'],
      ['thrax','Truffade Thrax','双座超级跑车。普通版登记需100,000美元，安德鲁·诺德的蓝色特殊版登记需70,000美元。可在 Hamlet 的 Boone Speedway 南侧停车区寻找运车卡车，重点检查黄色货柜旁车辆。未出现可存档重读。Randy 最后一项汽车委托另有任务专属刷新。','Two-seat supercar. Registration costs $100,000 for the standard car and $70,000 for Andrew Node’s blue variant. Search the transporter lot south of Boone Speedway in Hamlet, especially near the yellow container. Save and reload if absent. Randy’s final request has a separate mission-only spawn.'],
      ['gauntlet','Bravado Gauntlet Hellfire','双座肌肉车，标准车型登记费28,400美元。安布罗西亚喷漆店西北的 Hog Stars Garage 据点内有独特改装款 Devil’s Rope Gauntlet，也可用于兰迪的车辆委托。','Two-seat muscle car, $28,400 standard registration. A customised Devil’s Rope variant is found inside Hog Stars Garage northwest of Ambrosia’s respray shop and can satisfy Randy’s request.'],
      ['growler','Pfister Growler','第三章傍湾区公寓笔记本密码 MuffinsQueen15，获得车库密码92665后去拉佩尔领取粉色车。另可在罪恶城南区北部加油站对面二手车商前寻找普通款。','In Chapter 3, use MuffinsQueen15 on the Bayside laptop, then 92665 at the La Perle garage for the pink car. Ordinary versions also appear at the used dealership opposite the northern Southside gas station.'],
      ['jugular','Ocelot Bloodless Jugular','独特改装轿车，四座，登记费28,550美元。到贝尔维尔北部住宅区检查房屋旁的车库，兰迪委托也会指向这里。','Unique four-seat sedan, $28,550 to register. Check the garage beside a house in northern Belville; Randy’s request points here as well.'],
      ['cheetah','1010 Cheetah','第三章提前查看联名帖子并拍摄五处1010壁画。完成后到萨尔顿南部仓库输入1010开门，取得特殊跑车。登记后才可长期保留。','Activate the collaboration post early in Chapter 3 and photograph all five murals. Enter 1010 at the southern Salton garage to claim the unique car, then register it to keep it.']
    ]]
  ]],
  ['探索与收集','Exploration',[
    ['collectibles','地标扫描','Landmark scans',[
      ['tower','Pelican Valley Observation Tower','Hamlet 观景塔。走到停车场北缘，打开 WAiNK 对准塔身扫描。','In Hamlet, walk to the northern edge of the car park and aim WAiNK at the observation tower.'],
      ['fair','Gellhorn Fun Fair','Port Gellhorn 游乐场。站在围墙外向上取景，扫描游乐场地标。','Stay outside the perimeter wall in Port Gellhorn and angle the scanner upwards towards the fair.'],
      ['udder','Howe Dairy Farm’s Big Udder','Frogswater 奶牛场。绕到谷仓旁的空地，避开建筑遮挡再扫描。','In Frogswater, move into the field alongside the barn for a clear scan of the dairy landmark.'],
      ['arena','Sahara Arena','Panos Plaza。沿场馆走到西面，扫描外墙底部的小字。','Walk around to the west side in Panos Plaza. Frame the small lettering near the base of the facade.'],
      ['water','Tucker’s Citrus Farms Water Tower','Emerald Springs。进入农场院内，距离水塔约 40 米处取景。','Enter the farmyard in Emerald Springs and frame the water tower from roughly 40 metres away.']
    ]]
  ]]
];
