const groups = require('./tunic-collection.cjs');
const directions = code => [...code.replaceAll(' ','')].map(letter=>({U:'↑',D:'↓',L:'←',R:'→'})[letter]).join(' ');
const fairyData = [
 ['森林要塞前花路','Flowers before Forest Fortress','UL DLDLDL URDRRDR'],
 ['主世界南侧小岛','Southern Overworld island','URDLDLDLDLU'],
 ['西钟塔下方墙面','Wall beneath western bell','URULDLULURDRDRULURDRD'],
 ['东侧桥下水池','Pool beneath eastern bridge','RULURDRURDLDR'],
 ['秘密集会点','Secret Gathering Place','DRURURULULURURUL DLDLDRDLDRDRUR'],
 ['封印神殿地面','Sealed Temple floor','URULURULURDRUUL'],
 ['采石场','Quarry','URDLURULDLURRD'],
 ['东部森林夜间','East Forest at night','UDUDLRLRDLUR'],
 ['大图书馆长廊','Great Library hallway','ULDLURULURULDRDLULDLURULURURDLDRDLDR'],
 ['主世界西侧桥下','Under western Overworld bridge','LURURDRURULLLURU'],
 ['东部森林入口南侧风向标','Compass south of East Forest','LRDUUDRLURDLUDRL'],
 ['旧屋墙上挂毯','Old House tapestry','UURDDRUURDDD'],
 ['主世界东北瀑布后','Behind northeastern waterfall','DDRURDLDRURDD'],
 ['狐狸雕像旁炸弹破墙','Bombable wall by fox statue','RRRRUUUURRRUUURRUURU'],
 ['桥下隐形迷宫','Invisible maze below bridge','ULDLURDRURDLULU'],
 ['旧屋南部小水池','Small pond south of Old House','DLLDURD'],
 ['西部花园西南树岛','Southwestern West Garden tree island','LDRLUD'],
 ['西部花园第二雕像西北','Northwest of second garden shrine','URULURULURDRULDLURULURULU'],
 ['东部金库要塞','Fortress of the Eastern Vault','RLDRUL'],
 ['东部森林下层','Lower East Forest','DRDLULDLURULURURULURDRDRDLDRDLU']
];
const fairies = [['寻找与奖励','Seeking and rewards','在任意位置输入 ↑ ← ↑ → ↓ → 寻找附近妖精。到主世界北部瀑布后的秘密集会点领取奖励：10只解锁说明书最后一组纸页，20只获得秘密宝藏。','Enter ↑ ← ↑ → ↓ → to locate a nearby fairy. At the gathering place behind the northern Overworld waterfall, ten fairies yield a manual sheet and twenty yield a treasure.'],...fairyData.map(([zh,en,code],i)=>[String(i+1).padStart(2,'0')+' '+zh,String(i+1).padStart(2,'0')+' '+en,'站在谜题附近，输入方向键：'+directions(code),'At the puzzle, enter: '+directions(code)])];
const golden = [
 ['拼合方法','Constructing the path','阅读第49页的5×5格子，以第22页的示例理解数字和页码的关系。分别找出25个页面上的线条，按格子位置拼接。遇到横切短线时重复对应方向。入口在最下方中格，终点在中心。','Use the 5×5 grid on page 49 and the example on page 22. Locate the line fragment on each of the 25 numbered pages and assemble them in the matching squares. Repeat a direction at a crossing mark. Start below the middle bottom cell and finish in the center.'],
 ['山门完整答案','Complete mountain door answer','站在山门前连续输入：'+directions('ULDL ULDL URUR ULUR DRUL ULUR ULDL URUU LURD RDRU RDLD RURR DRUR DRUR RDLD LDRD RDLL DRDL DRUR DRUR RDDL URUL DLUL ULUR RULU'),'At the mountain door enter: '+directions('ULDL ULDL URUR ULUR DRUL ULUR ULDL URUU LURD RDRU RDLD RURR DRUR DRUR RDLD LDRD RDLL DRDL DRUR DRUR RDDL URUL DLUL ULUR RULU')],
 ['封面与结局','Cover and ending','打开山门上山领取封面及第1页，检查说明书是否完整，再去见继承者。','Climb beyond the mountain door for the cover and page 1, check the booklet and approach the Heir.']
];
const treasures = [
 ['Mr Mayor','主世界最初钥匙门后的墙纹。输入 '+directions('RULURDRULDLURULD'),'Pattern behind the first locked door. Enter '+directions('RULURDRULDLURULD')],
 ['A Secret Legend','夜间进入大教堂，走外部梯子通往左侧后门，在已开启的密道中取宝箱。','At night use the Cathedral exterior ladder and left-hand back entrance after opening its secret route.'],
 ['Sacred Geometry','在风车前观察叶片，按第53页的次序输入 '+directions('DLLUURRLDRUD'),'At the windmill use page 53 and enter '+directions('DLLUURRLDRUD')],
 ['Vintage','关闭游戏声音，在主世界西部小岛附近的水中静止60秒，查看第1页浮现提示。按下，再按右11次、左12次。完整指令：↓ → → → → → → → → → → → ← ← ← ← ← ← ← ← ← ← ← ←','Mute game audio, stand still in water by the western island for 60 seconds and consult page 1. Press down, right 11 times, left 12 times. Full sequence: ↓ → → → → → → → → → → → ← ← ← ← ← ← ← ← ← ← ← ←'],
 ['Just Some Pals','沼泽东南，将四个金色骷髅滚进同一小水坑，其中一个在高处。','Roll four golden skulls into the small southeast Swamp pool; one is on a ledge.'],
 ['Regal Weasel','东部森林下层，用魔杖和魔法匕首同时发动冻结高台史莱姆，再用魔法球拉到高台。','Freeze the ledge slime in Lower Forest with wand and dagger together, then grapple to it.'],
 ['Spring Falls','救出全部20只妖精，回秘密集会点取宝箱。','Rescue all 20 fairies and return to their gathering place.'],
 ['Power Up','旧屋外风铃旁，按第34页乐谱输入 '+directions('UDRUDLUDLRDLRU'),'At Old House chimes, use page 34 and enter '+directions('UDRUDLUDLRDLRU')],
 ['Back to Work','起始传送台，按第11页图案输入 '+directions('RDLULLDRRDD'),'At the first warp pad, use page 11 and enter '+directions('RDLULLDRRDD')],
 ['Phonomath','使用月桂冠到环礁最西南角小岛。','Use Laurels to reach the far southwestern Atoll island.'],
 ['Dusty','在东部金库英雄之墓北面跨越断口进洞，击碎四堆落叶。','Dash north of the Eastern Vault grave into a cave and destroy four leaf piles.'],
 ['Forever Friend','在传送枢纽按第41页线索向西南瞬移至隐藏平台。','Follow page 41 and dash southwest from the warp hub onto the hidden platform.']
].map(([name,zh,en],i)=>['#'+(i+1)+' '+['市长','秘密传说','神圣几何','复古','一些伙伴','皇家黄鼠狼','泉瀑','能量提升','返回工作','音数谜题','尘封','永远的朋友'][i],'#'+(i+1)+' '+name,zh,en]);
groups.find(group=>group[0]==='收集与解谜')[2].push(['fairies','妖精全收集','All fairies',fairies],['treasures','秘密宝藏','Secret treasures',treasures],['golden-path','黄金之路','Golden Path',golden]);
module.exports=groups;
