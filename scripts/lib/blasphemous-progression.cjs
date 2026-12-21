// Each encounter links back to the walkthrough step where it becomes relevant.
const bosses=[];
function boss(key,zh,en,area,chapter,step,opening,response){
 bosses.push([key,zh,en,[
  ['进场准备','Before engaging',...opening,area,chapter+'#step-'+step],
  ['反击时机','When to counter',...response,area]
 ]]);
}

boss('charred-visage','焦容圣母','Our Lady of the Charred Visage','convent','trials',2,
 ['弱点在额头。站在脸侧跳斩，落地时看手掌。掌心开始放射弹幕就停手，小幅走位穿过空隙，把跳跃留给封住地面的弹道。','Jump beside the face and slash the exposed forehead. Watch the palm as you land. Walk through gaps in the spreading volleys and save your jump for shots blocking the floor.'],
 ['较大的橙色弹可以挥剑打回去。等它靠近再出刀，别对着整片小弹幕连续挥剑。第二只手出现后，先确认两边弹道再跳。','Bat the large orange orbs back with a timed slash. Do not try to swat the whole stream of smaller shots. Once both hands appear, check both firing angles before jumping.']);

boss('ten-piedad','慈悲梦境的守卫','Ten Piedad','mercy','trials',3,
 ['保持在手臂刚好够不到的距离，诱使它抬脚。踩地后荆棘会从脚边向外刺出，看到抬膝先后撤，等最后一根刺落下再靠近。','Stay just beyond arm’s reach to bait a stomp. Back away as the knee rises. Thorns spread out from the foot, so wait for the last spike to retract before moving in.'],
 ['低头挥臂时格挡，接一记反击就退。吐出的种子会在地上长成荆棘，先用普通斩击清出退路。后半段踩地范围变大，别沿用开场的撤退距离。','Parry the low sweep, counter once and back off. Cut down the brambles left by seeds before they block your retreat. Give the stomp more room in the second half.']);

boss('tres-angustias','三姐妹','Tres Angustias','grievance','trials',4,
 ['火线一直从下方逼近。每次落地先找上方下一块平台，等长矛出手再跳。三人共用血条，顺路打离平台最近的一位即可。','The fire rises throughout the fight. Pick your next ledge as you land and jump after a spear is thrown. The sisters share health, so hit whichever one is on your climbing route.'],
 ['三人合体时先看光柱落点，横移到空档再继续上跳。若刚好站在合体目标下方，向上斩几次就走。别为了追击跳回下层。','When they merge, sidestep the marked beam lanes before climbing again. If the merged figure is directly overhead, land a few upward slashes. Never drop a level to chase it.']);

boss('esdras','圣膏军的埃达斯','Esdras of the Anointed Legion','bridge','trials',5,
 ['想看结局 C，先去盐之回响的妹妹墓前取得肩衣。带着它上桥，对话会代替决斗。已击杀埃达斯的存档仍能走 A 或 B。','For Ending C, collect the Incomplete Scapular at the sister’s grave in Echoes of Salt first. The bridge encounter becomes a conversation. If Esdras is already dead, A and B remain available.'],
 ['普通路线先拉开距离，跳过横穿桥面的旋转攻击。等身后的雷柱落完，从侧面追打。妹妹加入时先看空中的俯冲方向，再决定落脚点。','On the duel route, leave space to jump over his spinning charge. Wait for the trailing lightning to pass before closing in. When his sister joins, check her dive path before committing to a landing.']);

boss('melquiades','掘墓大主教','Melquíades, the Exhumed Archbishop','mother','masks',1,
 ['先打从下方托住身体的手臂。集中砍同一只，松手后再换目标。留意背景伸来的大手，看到手掌逼近就离开原位。','Focus on one supporting arm at a time until it lets go. Watch the larger hands reaching in from the background and move off your spot when a palm approaches.'],
 ['身体落地后立即转向头部连斩。大主教重新升高就停止追头，回去打手臂。权杖引出的光柱之间有空档，先站稳再攻击。','Switch to the head as soon as the body falls. When it rises, resume cutting the arms. Step between the columns called down by the staff before starting another combo.']);

boss('exposito','弃婴','Expósito, Scion of Abjuration','canvas','masks',2,
 ['婴儿伸手前地上会出现提示圈，马上滑出圈外。不要在圈内开始喝药，抓取命中会直接结束战斗。','Slide out of the targeting circle as soon as it appears. Never start a flask inside it. The infant’s grab can end the fight immediately.'],
 ['等蛇头掠过平台时攻击露出的脸。蛇身弯回时，范围祷文可以同时覆盖头部和身体上的另一处弱点。看见新的抓取提示就中断追击。','Slash the exposed face as the serpent dips toward the platform. When it curls back, an area prayer can overlap the head and the second vulnerable spot on its body. Break off when the next grab is marked.']);

boss('quirce','浴火归来的奎尔塞','Quirce, Returned by the Flames','prison','masks',3,
 ['从监狱地板掉进战场后，先把位置让到中间。看到他翻到天花板上就横向移动，等他砸下来再折返，别提前把滑铲用掉。','After the floor drops away, move toward the middle. Walk sideways when Quirce moves to the ceiling. Save your slide for the actual plunge and turn back after impact.'],
 ['飞剑离手后还要留心回程。跳过剑后短打两下，等地面的火柱消失再穿场。要治疗就利用他落地的停顿，先确认脚下没有火焰。','Watch for the sword on its return trip. Jump the blade, land two hits and wait for the fire pillars to clear before crossing. Heal during a landing pause only if the ground is clear.']);

boss('isidora','亡者之声伊西多拉','Isidora, Voice of the Dead','albero','ending-c',3,
 ['在阿尔贝罗地下藏骨堂交付至少 30 根遗骨，进入右侧房间。歌声响起后无法暂停，进门前换好火焰抗性念珠和常用祷文。','Deliver at least 30 bones to the Ossuary beneath Albero and enter the chamber on the right. Equip fire resistance and choose a prayer beforehand. You cannot pause during her song.'],
 ['镰刀横扫可以格挡，连续突进时先挡完再还手。火球聚过来时绕场把它们引向一侧，折返后找空档输出。胜利后拾取叛徒的右眼。','Parry the scythe sweeps and wait out the full dash sequence before countering. Draw the fireballs toward one side, then double back into the opening. Collect the Severed Right Eye of the Traitor.']);

boss('sierpes','巨蛇西耶尔佩斯','Sierpes','mourning','ending-c',3,
 ['前往哀伤与浩劫，准备雷电抗性。战斗沿蛇身展开，头部换边后先看脚下的尖刺，再往嘴边移动。','Enter Mourning and Havoc with lightning resistance. You fight on the serpent’s body. When the head changes sides, check the spikes beneath you before approaching its jaws.'],
 ['嘴张开时跳斩口中的弱点。雷击前先移出预警位置，看到蛇口闭合就退，避免被逼到边缘。战后取得叛徒的左眼，与右眼一起送回图书馆。','Jump and slash inside the open mouth. Move out of the lightning warnings and retreat when the jaws close so you have room to turn. Take the Broken Left Eye of the Traitor back to the library with the right eye.']);

boss('crisanta','圣膏军的克蕾莎','Crisanta of the Wrapped Agony','rooftops','masks',4,
 ['结局 C 必须在开战前装好第四张圣颜给的剑心。普通路线可以自由选剑心。她举剑防御时，轻砍一下引她反击，立即格挡后再突刺。','For Ending C, equip the Fourth Visage’s sword heart before the duel. Otherwise use your preferred heart. Tap her guard once to provoke a counter, parry immediately and answer with a lunge.'],
 ['斜向俯冲后还会有冲击波，躲过剑锋后先看地面。额外阶段里突进会连发，等她停住再反击。彻底胜利后回兄弟会上层礼拜堂找她领取圣痕。','A shockwave follows the diving slash. Watch the floor after avoiding the blade. In the extra phase, defend through the chained lunges until she stops. After winning that phase, return to the upper Brotherhood chapel for her wound.']);

boss('escribar','教皇与奇迹之子','Escribar and the Last Son of the Miracle','rooftops','endings',1,
 ['教皇瞬移后先确认他出现在哪边。屏障消失时贴近连斩，火雨开始就找两束火焰间的空档。第一战尽量保留血瓶，下一形态紧接着开始。','Locate Escribar after each teleport. Close in when his shield drops and stand between streams of fire during the rain. Save flasks for the next form, which follows immediately.'],
 ['第二形态先砍浮剑上的眼睛。面具打开后沿平台跳到脸侧攻击，面具合上就回到下层重新打剑。打赢后沿灰山向上走，结果取决于荆棘和圣痕。','Strike the eye on the floating sword first. When the mask opens, climb the platforms and slash the exposed face. Drop back to the sword when it shuts. After the fight, climb the ash mound to resolve your ending.']);

const endings=['endings','结局 A 与 B','Endings A and B',[
 ['先看 B，再看 A','See B before A','想在同一存档看两个结局，先留至少一座雕像的挑战未完成。击败最终首领，走上灰山触发 B。回到标题画面选择继续，暂时不要把存档升入下一周目。','Leave at least one arena unfinished. Beat the final boss and climb the ash mound for B. Choose Continue from the title screen. Do not ascend the save into another cycle.','rooftops','escribar'],
 ['把白色念珠染黑','Darken the bead','在群峰墓地的忏悔雕像旁拿到无瑕念珠，装备后死亡三次。确认它已变成黑色的 Weight of True Guilt，继续佩戴。','Collect the Immaculate Bead beside the confessor in Graveyard of the Peaks. Equip it and die three times. Check that it has become the black Weight of True Guilt and keep it equipped.','graveyard'],
 ['完成七场挑战','Clear all seven arenas','击碎雕像会失去该处的赎罪服务。佩戴黑色念珠进入碎石上的红圈，清完所有敌人才算完成。下方七个区域各有一座，顺序不限。','Breaking a statue removes its absolution service. Enter the red circle in the rubble with the black bead equipped and defeat every wave. Visit each of the seven areas below in any order.','full'],
 ['核对荆棘再上灰山','Check the Thorn','确认任务物品里的荆棘已长成 Cvstodia of Sin。没有领取克蕾莎的圣痕时，再次击败最终首领并登顶即可触发 A。若已领取该圣痕且完成真结局路线，则会进入 C。','Check that the Thorn has grown into Cvstodia of Sin. Without Crisanta’s wound, beat the final boss again and climb to the throne for A. With her wound and the true ending quest complete, the climb leads to C.','rooftops','ending-c']
]];
const trueEnding=['ending-c','结局 C 与双眼任务','Ending C and the Traitor’s Eyes',[
 ['上桥前去墓地','Visit the grave before the bridge','从洪多一带进入盐之回响，寻找妹妹的安息之地。与墓前的灵魂交谈，确认拿到未完成的肩衣，再带着三道圣痕上桥。若已在桥上杀死埃达斯，只能在下一周目重试这条线。','Enter Echoes of Salt from the Jondo side and find the Resting Place of the Sister. Speak to the spirit and check for the Incomplete Scapular before taking the three wounds to the bridge. Killing Esdras there locks this route for the cycle.','cistern','esdras'],
 ['取钥匙，打开图书馆暗门','Unlock the library door','和平过桥后，利用红色平台回到兄弟会上层礼拜堂，找埃达斯拿扭木钥匙。去禁书图书馆接下管理员的请求，找到撞墙的幽灵并让响声停止。回去对话，交出钥匙，进入暗门见第四张圣颜。','After the peaceful crossing, use the red platforms to reach the upper Brotherhood chapel. Get the Key Grown from Twisted Wood from Esdras. Accept Diosdado’s request in the library, silence the wall-banging ghost and return. Give him the key and enter the secret room to meet the Fourth Visage.','library'],
 ['双眼可以分头收集','Collect both eyes in either order','阿尔贝罗藏骨堂交满 30 根遗骨后击败伊西多拉取右眼。在哀伤与浩劫击败巨蛇取左眼。带齐两眼回暗室，换取 Apodictic Heart of Mea Culpa。','Deliver 30 bones to the Ossuary in Albero and defeat Isidora for the right eye. Defeat Sierpes in Mourning and Havoc for the left. Return both eyes to the hidden room for the Apodictic Heart of Mea Culpa.','albero','isidora','sierpes'],
 ['屋顶决斗前装上剑心','Equip the heart before the duel','这枚剑心装上后本周目无法取下。先做完需要卸下装备的图书馆谜题，再装备剑心挑战克蕾莎。打完追加阶段后，回兄弟会礼拜堂与她交谈，取得 Holy Wound of Abnegation。','The heart cannot be removed this cycle. Finish the library puzzle that requires unequipping gear first. Equip the heart and defeat Crisanta, including the extra phase. Return to the Brotherhood chapel and speak to her for the Holy Wound of Abnegation.','rooftops','crisanta'],
 ['完成七座雕像再登顶','Finish the seven arenas','按结局 A 的步骤把荆棘养到最终形态，确认背包中同时有克蕾莎的圣痕。击败奇迹之子后爬上灰山，沿新开启的道路继续完成最后一战。','Follow the Ending A arena route to fully grow the Thorn. Confirm you also have Crisanta’s wound. Defeat the Last Son, climb the ash mound and follow the newly opened path to the last confrontation.','rooftops','endings#step-3','escribar']
]];
module.exports={bosses,endings,trueEnding};
