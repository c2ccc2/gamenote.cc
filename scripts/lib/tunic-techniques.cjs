const {groups,regions,related,wikiBase,regionSources,nodes,stock}=require('./tunic-archive.cjs');
const pages=new Map(groups.flatMap(group=>group[2]).map(page=>[page[0],page[3]]));
const achievements=pages.get('achievements');
const setAchievement=(name,zh,en)=>{
 const row=achievements.find(entry=>entry[1]===name);
 row[2]=zh;row[3]=en;
};
setAchievement('Your pocket feels heavier...','持续在战斗中使用炸弹，达到隐藏奖励条件。说明书第17页边缘提示炸弹使用奖励。可用炸弹击中聚集的敌人并在雕像休息后检查补充炸弹。','Use bombs in combat until the hidden reward triggers. Page 17 hints at bomb-use rewards. Try hitting grouped enemies and check replenishment after resting.');
setAchievement('It uses stamina','装备剑，向前移动时同时按下闪避键和剑的使用键；成功完成翻滚后突刺。','Equip the sword, move forward and press dodge and the sword button together to perform a rolling stab.');
setAchievement('Game Over','至少保留一组未收集的说明书纸页，击败继承者进入战斗结局。字幕结束选重试即可继续收集。','Leave at least one manual sheet uncollected, defeat the Heir for the combat ending, then choose retry after the credits to continue collecting.');
setAchievement('Too Cute to Smash','同时持有10个存钱罐，达成前不要打碎。存钱罐数量有限。','Hold ten moneybanks simultaneously before smashing any. The supply is limited.');
const manual=pages.get('manual-pages');
const addCode=(label,zh,en)=>{const row=manual.find(entry=>entry[0]===label);row[2]+=' '+zh;row[3]+=' '+en;};
addCode('44–45','站在门前输入 ↓ → ↑ ← ↑ →。','At the door enter ↓ → ↑ ← ↑ →.');
addCode('48–49','站在金色纪念碑前输入 ↑ → ↓ ← ↓ → ↑ ←。','At the monument enter ↑ → ↓ ← ↓ → ↑ ←.');
const special=[
 ['全成就路线规划','Achievement route planning','第一次游玩时先保留存钱罐，最后挑战继承者前留至少一组说明书未收集。拿枪前不取剑属于独立的提前探索挑战，可以在另一个存档完成。','Keep moneybanks intact on the first run and leave one manual sheet uncollected before the final battle. Obtaining the gun before the sword is an early exploration challenge that can be done on a separate save.'],
 ['剑之前取得枪','Gun before sword','新建存档，拿木棍而保留东部森林英雄之墓的剑。前往环礁青蛙领域先取得魔法球，再到主世界北面采石场，利用钩点前往下层射击练习区，打开附近放枪的宝箱。','Start a fresh save, take the stick and leave the sword at the East Forest grave. Obtain the orb from Frog’s Domain, then head to the northern Quarry. Use grapple points to reach the lower firing range and open the gun chest.'],
 ['翻滚突刺','Rolling stab','装备剑并保有体力，移动过程中同时按闪避键和剑键。一次完整的前滚转入突刺即可触发成就，空地练习也可以。','Equip the sword and retain stamina. Move, then press dodge and attack together to roll into a stab. You can unlock it in an empty area.'],
 ['第一页边缘得奖提示','Bomb reward clue','第17页边缘暗示重复使用炸弹会得到奖励。购买普通爆炸炸弹，在敌人集中时投掷；获得奖励型炸弹补给后继续检查成就。','Page 17 hints that bomb use leads to a reward. Buy explosive bombs and throw them at enemy groups, then check the achievement when replenishable bonus bombs are granted.'],
 ['冰冻自己','Freeze yourself','将冰炸弹投在障碍物或脚边，走进爆炸范围，等待角色冻结。无须击中敌人。','Throw an ice bomb near a wall or your feet and stand within its blast until frozen. Hitting an enemy is unnecessary.'],
 ['战斗结局与智慧结局','Combat and wisdom endings','先留缺页并击败继承者，解锁「游戏结束」成就。字幕后选择重试，补齐说明书，再去继承者场地触发另一结局。','Defeat the Heir with missing pages to unlock Game Over. Retry after the credits, finish the manual and return for the alternate ending.']
];
groups.find(group=>group[0]==='收集与解谜')[2].push(['achievement-tips','特殊成就操作','Special achievement techniques',special]);
related.achievements.push('achievement-tips');related['achievement-tips']=['achievements','equipment','quarry','ending'];
const secrets=pages.get('secrets');
secrets.push(['说明书机关示例','Manual door examples','主世界水中平台附近的门（44–45页）输入 ↓ → ↑ ← ↑ →，金色纪念碑（48–49页）输入 ↑ → ↓ ← ↓ → ↑ ←。方向以控制器十字键或键盘方向键为准。','At the door near the Overworld water platform (44–45), enter ↓ → ↑ ← ↑ →. At the golden monument (48–49), enter ↑ → ↓ ← ↓ → ↑ ← using the D-pad or keyboard arrows.']);
related.secrets=['manual-pages','fairies','golden-path','treasures'];
module.exports={groups,regions,related,wikiBase,regionSources,nodes,stock};
