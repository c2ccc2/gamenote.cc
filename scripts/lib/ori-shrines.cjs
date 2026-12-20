const tactics={
  Hi1:['豪尔的巢穴','Howl’s Den',
    '从 I51 找脚下的裂地。若重击还没学会，可以先挑战奥菲尔下方的 I57。',
    'Look below I51 for the cracked floor. If you lack Spirit Smash, try I57 below Opher first.',
    '把地面敌人引到一边，起跳越过前排，转身打落单目标。被夹击时先跳出包围，再用下砸落到空地。',
    'Draw ground enemies to one side, jump over the front line and turn to isolate one target. When surrounded, jump clear before slamming onto open ground.'],
  Hi2:['水墨沼泽 · 3 波','Inkwater Marsh · 3 waves',
    '从初遇奥菲尔的空地下到空心木头，打断横木左端，沿苔藓绕过毒水和尖刺。过转轮后连续踩两处弹垫，第二处向右弹进神殿。向左是能量碎片支路。',
    'Drop below Opher’s clearing and break the left end of the log and follow the moss past the toxic pool and spikes. Beyond the wheel, use both springs. Bounce right from the second for the shrine or left for an energy fragment.',
    '第一波用短连击熟悉攻击距离。第二波优先清掉能跨场攻击的目标。第三波保留一次空中变向机会，等地面安全再落下。清场后沿左上绳索出去，打通返回大厅的路。',
    'Use short combos to judge reach in wave one. In wave two, prioritize anything attacking across the arena. Keep an aerial correction in reserve for wave three. Afterward, climb the upper-left ropes and open the shortcut to the cavern.'],
  Hg1:['泉源林地 · 磨坊方向','Wellspring Glades · Mill approach',
    '从 G32 向西北走，按 G33 的金圈对照树枝高度。若已进入磨坊内部，退回室外再看林地一侧。',
    'Head northwest from G32 and compare the branches with the ring at G33. If you are inside the mill, return outside to the Glades side.',
    '把场地中段留作撤退路线。远近敌人同时出现时，先诱近身敌人出招，越过它再用弓点射远处目标。换波时等弹道清空再横穿。',
    'Keep the middle open for retreats. Against a mixed group, bait a melee swing, vault over it and shoot the distant attacker. Wait for stray shots to pass before crossing between waves.'],
  Hs1:['寂静森林 · 东侧下路','Silent Woods · Lower eastern path',
    '从 S31 向东，走空地下方的岔路。若已到沙漠入口井 T37，向西折返找下层入口。',
    'Take the lower fork east of S31. If you reach the desert well T37, double back west and check below the clearing.',
    '对准可猛击的来弹时，让奥日的箭头指向安全落点，弹丸会沿反方向飞出。若反弹角度会让自己撞进敌群，先脱身再射击。',
    'When Bashing a projectile, point Ori’s arrow toward a safe landing. The shot travels the opposite way. If lining up a return shot would send Ori into the crowd, escape first and use the bow.'],
  Hd1:['沃林深处 · 灯笼支路','Mouldwood Depths · Lantern path',
    '从 D23 向西南找交接灯笼的莫基。先确认能照亮返程暗道，再往西去 D28。',
    'Go southwest from D23 toward the lantern trade. Check that you can light the return passage before heading west to D28.',
    '进场前给闪光留一个技能位。连续作战时用短剑收掉残血目标，只有远处敌人封住落点时再用弓。战后先看能量余量再走暗道。',
    'Keep Flash assigned for the approach. Finish weakened enemies with Spirit Edge and use the bow when a distant foe blocks your landing. Check energy before returning through the dark.']
};
module.exports=(id,t)=>{
  const [a,b,c,d,e,f]=tactics[id];
  return '<div class="ori-shrine"><p><strong>'+t(a,b)+'</strong></p><p>'+t(c,d)+'</p><p><strong>'+t('打法建议','Combat tips')+'</strong> · '+t(e,f)+'</p></div>';
};
