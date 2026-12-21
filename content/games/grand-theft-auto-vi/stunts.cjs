const missions=[
 ['stunt-intro','无名特技人 / The Unknown Stuntman','第三章可在傍湾区公寓大堂看海报，也可直接到大洋海滩南端公园找白衣特技人。记住这次用的是哪位主角。','Check the poster in the Bayside apartment lobby in Chapter 3 or go directly to the performer in white at the south end of Ocean Beach. Remember which character you use.',[
 ['检查跳台','Check the ramp','交谈后走到跑道尽头，与跳台侧面的气罐互动，再回起点。','After the conversation, interact with the tank beside the ramp at the far end of the track. Return to the start.'],
 ['留下联系方式','Give your details','按提示与摩托车前端互动。表演结束后找附近的工程师，选择提供联系方式再离开。','Use the prompt at the front of the bike. After the jump, speak to the engineer and choose Give Details before leaving.']]],
 ['stunt-trial','轮胎试炼 / Trial by Tire','等几个游戏日，切回完成《无名特技人》的角色，到拉佩尔见工程师。若看不到后续，先检查是否换了主角。','Wait a few in-game days and meet the engineer in La Perle as the character who completed The Unknown Stuntman. Check your character first if the marker is missing.',[
 ['下层绕桩','Lower deck','骑上越野摩托，按箭头穿过停车楼下层，避开粉色箱堆。到终点后先靠近工程师，再沿坡道上楼。','Ride the dirt bike along the lower parking deck arrows and avoid the pink boxes. Stop by the engineer before riding upstairs.'],
 ['屋顶倍率超过50倍','Beat 50× on the roof','限时只有一分钟多一点。优先走中央大跳台，开局每次可加10倍。先保证连续落地，超过50倍再回工程师身边。','You have just over a minute. Use the large central jumps for 10× each at first. Prioritize clean landings over flips, then return to the engineer after exceeding 50×.']]],
 ['stunt-stadium','辞掉工作，卖掉房子 / Quit Your Job, Sell Your House','收到大胆爸爸的联络后，让杰森和露西亚一起到场。完成后可保留或出售特殊涂装的沙丘霸王皮卡。','Bring Jason and Lucia together after Papa Audacity contacts you. You can keep or sell the custom AudaCity Sandking after the job.',[
 ['跟到体育场','Reach the stadium','从大堂乘电梯上楼，跟到停机坪。等同伴登机再起飞，飞到指定高度后跳伞，听口令开伞并跟到体育场。','Take the lobby elevator and follow the group to the helipad. Wait for everyone to board. Reach the altitude marker, jump and open the chute on cue. Follow Papa to the stadium.'],
 ['站到遮阳篷下方','Get below the awning','跟他穿过看台到外面。等他站上紫色遮阳篷，跳到下方取景。摔落后按提示把他抱到停车场皮卡的副驾驶座。','Follow him through the stands. When he reaches the purple awning, drop below it for the camera angle. After the fall, carry him to the passenger seat of his truck.'],
 ['送到医疗中心','Drive to the medical center','按标记送医，抵达后再决定是否留车。想收集特殊涂装就不要卖掉这辆车。','Follow the route to the medical center. Keep the truck after drop-off if you want its special paint job.']]],
 ['stunt-sites','大胆城特技 / AudaCity Stunts','先完成前五处指定越野摩托飞跃，随后才会标出市中心跳伞和机场连跳。使用各点提供的车辆，确认游戏登记后再勾选。','Finish the first five marked dirt bike jumps to reveal the Downtown parachute course and airport jumps. Use the supplied vehicles and check each box after the game confirms success.',[]],
 ['stunt-flight','钓条大鲸鱼 / Catching a Whale','七项特技完成后，去衰沙镇的日落机场。按任务标记飞行，海滩低空段结束后还要重新爬升。','After all seven stunts, visit Sundown Airfield in Waning Sands. Follow the flight markers and regain altitude after the beach pass.',[
 ['按顺序飞过地标','Follow the landmarks','先绕绿叶高尔夫球场，再去港口和特科斯塔小岛。随后靠近市中心法院，飞向港口邮轮。每段等目标更新再转向。','Circle Leaf Links, then fly to the harbour and loop around Tequesta Retreat. Pass the downtown courthouse and head to the docked cruise ship. Wait for each objective to update.'],
 ['沿海滩向北平飞','Fly north along the beach','从大洋海滩南端开始向北平飞。等机翼表演结束再爬升，交出驾驶权后按提示跳伞，滑向游艇触发过场。','Fly level north from southern Ocean Beach. Climb after the wing stunt. Once Papa takes over, jump and glide toward the yacht until the scene starts.']]],
 ['stunt-party','胆大包天 / The Audacity','完成飞行约一个游戏日后留意派对邀请。前往特科斯塔的新帕洛玛公寓，想兑现游戏内大城币要在最后飞跃前操作。','Watch for an invitation about one in-game day after the flight. Go to Neo Paloma Apartments in Tequesta. Sell your in-game DacityCoin before the final jump if you want the payout.',[
 ['上楼参加发布会','Join the launch','在大堂后方电梯旁找工程师，跟他上楼。开场表演后绕到舞台后方会合。','Meet the engineer by the elevators at the rear of the lobby. Ride up together and go backstage after the opening show.'],
 ['起跳前核对收益','Check the payout before jumping','派对开始后就能在游戏手机上卖出大城币。若想等到高点，乘直升机后跟到跳台顶端，起跳前卖出，参考收益约25,000美元。','You can sell through the in-game phone at the party. For the higher payout, wait until the top of the ramp after the helicopter ride and sell before jumping. The reported payout is about $25,000.'],
 ['落进泳池后离场','Leave through the hotel','骑车加速落进酒店屋顶泳池。穿过泳池对面的建筑乘电梯下楼，离开搜捕区域后打开通讯录，尝试给大胆爸爸打电话完成任务。','Boost the bike into the hotel rooftop pool. Enter the building across the pool and take the elevator down. Lose the pursuit and call Papa Audacity from your contacts to finish.']]]
];
const sites=[
 ['statue','道尔顿岛雕像','Dalton Island Statue','搭渡轮上岛，骑车沿金色雕像背部起跳，落地避开障碍。','Take the ferry to the island. Jump from the back of the gold statue and land clear of obstacles.'],
 ['power','莱奥尼达电厂','Leonida Power and Light','向北对准土坡飞越河道。失败后用任务重试，重新调整直线助跑。','Approach the dirt ramp heading north to clear the river. Reset for a straight run-up if needed.'],
 ['parking','大洋海滩停车楼','Ocean Beach Parking','入口内乘电梯上楼，走南侧跳台。落点对准巷子正中，擦墙可能判失败。','Take the entrance elevator and launch from the south ramp. Stay centred in the alley to avoid clipping either wall.'],
 ['medical','圣维图斯医疗中心','St. Vitus Medical Center','坐路边电梯上停车楼顶，沿屋顶车道绕到东北角，车头朝北起跳。','Use the roadside elevator. Follow the rooftop lane to the northeast ramp and launch facing north.'],
 ['sand','砂石场','Mastadon Sand Mill','沿工地东北角土坡起跳，穿过标牌缺口，落在高速公路上。','Jump from the northeast dirt ramp through the gap in the sign and land on the highway.'],
 ['downtown','市中心跳伞','Downtown','乘电梯上楼，听完说明先拿降落伞。起跳后开伞穿过标记，向街面人群旁的圆圈降落。','Ride up, listen to the engineer and collect the parachute. Glide through the markers and land near the street circle by the crowd.'],
 ['airport','罪恶城国际机场连跳','VCIA','到机场西侧找工程师，骑车到起点。沿船只连续跳跃，最后越过罪恶城招牌。','Meet the engineer west of the airport and ride to the start. Jump across the boats and clear the Vice City sign.']
];
module.exports={missions,sites};
