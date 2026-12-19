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
      ['moreland','Moreland 850','长枪。Gear Up 领钱后可在 Ammu-Nation 找 Andrew 选购，用于出店后的遭遇战。任务也接受其他长枪。','Long gun available from Andrew at Ammu-Nation after collecting payment in Gear Up. Useful for the encounter outside. Other long guns also qualify.','gear-up'],
      ['revolver','左轮手枪 / Revolver','手枪类，任务限定拾取机会。Don Gone 搜查拖车时优先拾取，处理 Blista 前检查武器栏。','A sidearm with a limited pickup window. Search the trailer during Don Gone and check your loadout before disposing of the Blista.','don'],
      ['cutter','切割工具 / Cut-Off Tool','第三章 Meet the Heders 期间随码头任务获得，免费且两位角色均可使用。用专注模式找发亮的黄色 SCOOP 货柜，靠近箱门按提示切开。','Free permanent tool shared by both characters after the Chapter 3 dock job Meet the Heders. Highlight yellow SCOOP containers with Focus and follow the cutting prompt at the doors.']
    ]],
    ['vehicles','载具与获取','Vehicle locations',[
      ['ganado','Ganado','Jason 的任务用车。在 Just a Scratch 驾驶，发动机修复与喷漆均为 0 美元。','Jason’s vehicle in Just a Scratch. The mission covers both engine restoration and a respray.','scratch'],
      ['bison','Bravado Bison 900','Cal 的 1995 年款皮卡。钓点会合后可驾驶它去 Hamlet，途中会遇到活动桥。','Cal’s 1995 pickup. Meet him at the fishing spot to drive it towards the Hamlet drawbridge.','attention'],
      ['phoenix','Phoenix','扣车场任务目标车。在 Hamlet 警局对面取车，喷漆后需要交给 Brian。','Recover this impounded car across from Hamlet police station. Respray it before handing it over to Brian.','attention'],
      ['fr36','Fathom FR36','高速跑车，登记费 3,650 美元。中午后去 Port Gellhorn 南侧赛车场，在直线赛道和看台后停车区找。没有出现就睡到次日中午再试。','Fast sports car with a $3,650 registration fee. Search the drag strip and the parking behind the stands south of Port Gellhorn after noon. Sleep until the next midday to retry.']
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
