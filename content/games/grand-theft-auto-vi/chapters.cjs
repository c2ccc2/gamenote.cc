const chapters = [
  ['chapter-2','第二章流程','Chapter 2 walkthrough',[
    ['bag','What’s In The Bag?','在旅馆检查包里的雕像和底部便条，硬盘暂时无法读取。Jason 休养期间先推进 Lucia 的任务。','Inspect the statue and its underside in the motel. Keep the drive for later and advance Lucia’s jobs while Jason recovers.'],
    ['ambulance','Ambulance Chaser','从谷仓下到地面骑四轮摩托，追上救护车并打轮胎。即使追逐以撞树结束，也要销毁救护车。','Mount the quad in the barn. Disable the ambulance tyres during the chase. Destroy the vehicle even if it crashes into a tree.'],
    ['girls','Girl’s Trip','与 Vicki 去 Delights 等她领薪，随后找 Dunk。依次查询拖车、船厂和洗车场，打开卷帘门后准备应战。追车时保留 Dunk 的车辆。','Visit Delights with Vicki, then search the trailer, boatyard and car wash for Dunk. Expect a fight at the shutter and keep his car intact during the chase.'],
    ['moses','Moses','跟 Moses 返回车库登记车辆，解锁 Scooter Bros 应用。之后靠近道路时可通过手机呼叫已登记车辆。','Return to Moses’s garage to register the car and unlock Scooter Bros. Use the phone app near a road to request a registered vehicle.'],
    ['daily-driver','Daily Driver','完成摩西任务后等待他的短信，去盖尔霍恩大道旧贸易商工会院内寻找白色爬行者。用手机扫描确认目标，按提示取车并交给摩西，解锁后续车辆交付。','After Moses, wait for his message and look for the white Crawler at the old Trader’s Union yard on Gellhorn Avenue. Scan the target and return it to Moses to unlock further deliveries.'],
    ['breakfast','Breakfast Run','注意每间商店的倒计时，处理柜台与客人后及时回车。几个地点之间连续切换，最后摆脱两星通缉。','Watch the time limit at each shop. Collect the cash and return to the car before moving on. Finish by clearing the two-star pursuit.'],
    ['coffee','Coffee Break','在会合后选择筹钱任务。四项工作可任选顺序，搬家目标为 15,000 美元。这一任务之后恢复两位主角的自由切换。','Choose fundraising jobs after the meeting. The four jobs can be tackled in any order toward the $15,000 move. Free protagonist switching returns after this mission.'],
    ['afternoon','Afternoon Delight','Lucia 从 Delights 正门进，找 Vicki 获取办公室保险柜线索。Jason 从侧面或后方翻围栏进入，避免引发冲突。','Enter Delights as Lucia and talk to Vicki about the office safe. As Jason, approach from the side or rear and climb the fence without starting a fight.'],
    ['thrill','Thrillbillies','先为两位角色购买符合要求的服装，然后到租赁点选择越野摩托。Sanchez 费用较高但适合竞速。','Buy appropriate outfits for both protagonists and rent a dirt bike. The Sanchez costs more but is a strong choice for the race.'],
    ['twist','Twist Wrist, Smash, Grab','骑越野摩托紧跟 Billy 到埋伏位置。追击装甲车直到停下，再去车尾按交互提示继续任务。','Follow Billy to the ambush on a dirt bike. Pursue the armoured van until it stops, then dismount and approach its rear doors.'],
    ['checkout','Checking Out','任务开始前手动存档，Starlet Motel 将失去安全屋功能。出房前拿床上的霰弹枪，用停车场掩体推进并沿路补充弹药。','Make a manual save before leaving Starlet Motel permanently. Take the shotgun from the bed, clear the car park from cover and replenish ammo as you advance.']
  ]],
  ['chapter-3','第三章流程','Chapter 3 walkthrough',[
    ['welcome','Welcome to Vice City','沿导航到 Jack of Hearts。正门无法进入时绕到后门，与 Dre’Quan 会合后跟他上楼。','Follow GPS to the Jack of Hearts. Walk round to the back entrance and accompany Dre’Quan upstairs.'],
    ['heders','Meet The Heders','在公寓卧室与衣物包互动开启晚餐，去 Vice City 东边餐厅顶层。点 Surf N Turf 可改善关系。后续码头任务会给切割工具，可永久开启黄色 SCOOP 箱。','Interact with the clothing bag in the apartment before visiting the rooftop restaurant. Order Surf N Turf for a relationship bonus. The subsequent dock job grants a permanent cutter for yellow SCOOP containers.']
  ]],
  ['chapter-4','第四章流程','Chapter 4 walkthrough',[
    ['pool-day','Pool Day','完成《恍若隔世》后，在酒店房间的阳台找露西亚，答应一起去泳池。若刚才拒绝了，回阳台再交谈即可。','After Another Life, join Lucia on the hotel balcony and agree to visit the pool. If you declined earlier, speak to her again on the balcony.'],
    ['ocean','Ocean Beach','完成 The Cartel Heist 后返回 Bayside 公寓打包。按导航前往 Vice Beach 的 Y Hotel，停车后从正门进入，新的安全屋在此。','After The Cartel Heist, pack up at the Bayside apartment and drive to the beachfront Y Hotel. Leave the car with the valet and enter the new safehouse.']
  ]],
  ['chapter-5','第五章流程','Chapter 5 walkthrough',[
    ['bird','Bird in the Hand','完成简报后乘直升机侦察海岸警卫队设施。依次查看敞开车库旁守卫、码头货物、带狗的人员、吊桥与船只，确保目标全部确认。','After the briefing, survey the Coast Guard base by helicopter. Inspect the garage guards, dock cargo, dog handler, drawbridge and boat before leaving.'],
    ['road','The End of the Road','离开机库前挑选武器并带上爆炸物。先由 Lucia 用直升机机枪压制建筑阳台，再由 Jason 进入高层清理守卫，前往 Giorgio 办公室。','Stock up on weapons and explosives at the hangar. Suppress the high-rise balconies from Lucia’s helicopter, then clear the penthouse as Jason and reach Giorgio’s office.']
  ]]
];

const additions=require('./later-chapters.cjs');
for(const page of chapters){
 const rows=page[3];
 if(page[0]==='chapter-3'){rows.splice(1,0,additions[page[0]][0]);rows.push(...additions[page[0]].slice(1));}
 if(page[0]==='chapter-4')rows.push(...additions[page[0]]);
 if(page[0]==='chapter-5')rows.splice(1,0,...additions[page[0]]);
}
const more=require('./more-main.cjs');
for(const page of chapters)if(more[page[0]])page[3].push(...more[page[0]]);
const followups=require('./main-followups.cjs');
const chapterOrder={
 'chapter-2':['bag','nurse','overnight','moved','girls','moses','look','supplier','ambulance','daily-driver','breakfast','coffee','thrill','twist','prepare','afternoon','checkout'],
 'chapter-4':['ocean','another','pool-day','company','lawyer','party','heavy','gainz','baggage','watch','amateur','cash','dirty','babysitting','fresh','child','power','surveillance','delivery','building','catered','headliners','vcia','sunset','zero']
};
for(const page of chapters){
 if(!followups[page[0]])continue;
 const rows=new Map([...page[3],...followups[page[0]]].map(row=>[row[0],row]));
 const ordered=chapterOrder[page[0]].filter(id=>rows.has(id));
 page[3]=[...ordered.map(id=>rows.get(id)),...[...rows].filter(([id])=>!ordered.includes(id)).map(([,row])=>row)];
}
const finishing=require('./main-finalization.cjs');
const finishingOrder={
 'chapter-2':['bag','nurse','overnight','moved','girls','moses','new-look','look','supplier','ambulance','behind','slam','daily-driver','breakfast','coffee','thrill','twist','prepare','afternoon','checkout'],
 'chapter-3':['welcome','dealer','heders','provenance','mami','tyrone','kitty','car-service','billing','boobie','impressions','caught','cross','credit','zorrusso','bank-scope','security','planning','ride','property','missing-link','safe-word','cooties','hidden','bricked','cartel'],
 'chapter-5':['bird','taking','doggie','baby','savage','honest','unfinished','custody','road']
};
for(const page of chapters){
 if(!finishing[page[0]])continue;
 const rows=new Map([...page[3],...finishing[page[0]]].map(row=>[row[0],row]));
 const ids=finishingOrder[page[0]];
 page[3]=[...ids.filter(id=>rows.has(id)).map(id=>rows.get(id)),...[...rows].filter(([id])=>!ids.includes(id)).map(([,row])=>row)];
}
const remaining={
 'chapter-3':[
 ['lorena','Send Money to Lorena','接到洛瑞娜的汇款任务后，打开手机元交转账界面，选择她的账户汇5,000美元。任务记录会自动更新。','When Lorena’s request appears, use the phone’s BuckMe transfer screen to send her $5,000. The mission updates when the transfer registers.'],
 ['lorena-more','Send More Money to Lorena','首次转账几天后查看洛瑞娜发来的照片与新任务，再汇5,000美元。之后留意她关于银行的电话。','A few days after the first transfer, check Lorena’s message and send another $5,000. Watch for her subsequent call.'],
 ['estate','South Leonida Real Estate','老妈最懂完成若干游戏日后，以露西亚去哈姆雷特办公室查看门上字条。前往房屋寻找米娅，跟车时保持警觉条为白色。到后巷从南侧门进入，随后跟随看房与保护米娅的剧情目标。','After Mami Knows Best and several in-game days, inspect the note at Mia’s Hamlet office as Lucia. Find her at the house, follow the car without filling the alert indicator, enter via the alley’s south door and complete the property tour and protection objectives.']
 ],
 'chapter-4':[
 ['blood-sweat','Blood Sweat and Gear','健美增肌后用露西亚回华盛顿海滩的埃阿斯健身房。进入训练层，在更衣柜换装，找内特并完成团体锻炼和休息提示，离开健身房。','After Making Gainz, return to Ajax Gym as Lucia. Enter the training floor, change clothes, speak to Nate and complete the group workout and rest prompts before leaving.']
 ]
};
for(const page of chapters){
 if(page[0]==='chapter-3'){
 const rows=page[3];
 rows.splice(rows.findIndex(row=>row[0]==='kitty')+1,0,remaining[page[0]][0]);
 rows.splice(rows.findIndex(row=>row[0]==='car-service')+1,0,remaining[page[0]][1]);
 rows.splice(rows.findIndex(row=>row[0]==='hidden'),0,remaining[page[0]][2]);
 }
 if(page[0]==='chapter-4')page[3].splice(page[3].findIndex(row=>row[0]==='gainz')+1,0,...remaining[page[0]]);
}
module.exports=chapters;
