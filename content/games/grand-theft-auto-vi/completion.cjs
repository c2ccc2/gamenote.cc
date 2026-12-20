const requirements=[
 ['story','故事与任务 / Story and tasks',[
 ['main','完成主线','Finish the story','100%'],
 ['optional','可选任务','Optional tasks',100],
 ['gang','帮派据点','Gang operations',39],
 ['banks','银行任务','Bank jobs',22],
 ['loan','贷款店任务','Payday loan jobs',7],
 ['smash','砸抢任务','Smash and grabs',34],
 ['stick','持枪抢劫','Stick ups',50],
 ['narcotics','游戏内违禁品销赃','Narcotics fenced','$100,000'],
 ['jewelry','珠宝销赃','Jewelry fenced','$100,000'],
 ['bills','标记钞票销赃','Marked bills fenced','$250,000'],
 ['vaults','金库任务','Vaults',8],
 ['vehicles','载具销赃','Vehicles fenced','$200,000']
 ]],
 ['explore','探索与活动 / Exploration and activities',[
 ['kenton','Kenton 寻宝套组','Kenton sets',5],
 ['cards','卡片套组','Card sets',15],
 ['waink','WAiNK 扫描','WAiNK scans',100],
 ['underwater','水下发现','Underwater discoveries',33],
 ['books','杂志与书籍漫画','Publications',30],
 ['meditations','冥想点','Meditation spots',15],
 ['flamingos','火烈鸟收集','Cocaine Flamingos',100],
 ['playlists','独特播放列表','Unique playlists',2],
 ['styles','穿搭风格','Styles discovered',70],
 ['races','不同赛事获胜','Unique races won',30],
 ['race-gold','赛事挑战金牌','Race challenge golds',30],
 ['range','射击场金牌','Shooting range golds',42],
 ['games','游玩电子游戏','Video games played',4],
 ['pool','台球对手','Pool opponents defeated',5],
 ['golf','迷你高尔夫场地','Mini golf locations',2],
 ['hoops','篮球投篮点','Basketball hoops',90],
 ['drone','无人机计时赛','Drone trials',42],
 ['stunts','特技','Stunts',300],
 ['challenges','挑战','Challenges',70],
 ['bret','Bret 狩猎委托','Bret hunting decks',15]
 ]],
 ['discovery','图鉴发现 / Discovery',[
 ['vehicle-models','基础车型','Base vehicle models',200],
 ['weapon-models','标准武器','Standard weapons',50],
 ['animals','动物发现','Animals discovered',100]
 ]]
];
module.exports={requirements,page:['completion','成就与完成度','Achievements & completion',requirements.map(([id,label])=>[id,label,'在通关后的 Progress > Stats > 100% Completion 核对以下目标。','Check these targets in the post-story Progress > Stats > 100% Completion menu.'])]};
