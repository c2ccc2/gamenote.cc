const fs = require('node:fs');
const path = require('node:path');
const {breadcrumb, schema, escape} = require('../assets/routes.js');
const language = require('./lib/classic-language.cjs');
const write = require('./lib/write-file.cjs');

const groups = [
  ['主线流程','Walkthrough',[
    ['inkwater-marsh','水墨沼泽 · 第一扇门','Inkwater Marsh · The first gate',[
      ['torch','取火把','Take the torch','与库分散后往左走，在火堆拿火把，打倒挡路的敌人。遇到锁住的精灵之门后向左折返，从平台下到门的下层。','After losing sight of Ku, go left to the fire. Take a torch and clear the enemy. At the locked Spirit Gate, turn left and drop through the platform.'],
      ['tokk','找到托克','Find Tokk','用火把打碎枯枝，在两侧岩壁之间来回蹬跳。与托克交谈，接下寻找楔石的任务。开门要两块，洞里只需找一块。','Break the branches with the torch and wall jump up the shaft. Speak to Tokk about the missing keystone. The gate needs two stones, but only one is hidden in the cave.'],
      ['moss','沿蓝色苔藓攀爬','Climb the blue moss','进入托克身后的洞穴。火把熄灭后继续走，踩上岩石，跳向头顶的蓝色苔藓。沿顶壁挪到边缘，再跳向旁边的岩壁。楔石在洞穴左上方。','Continue past Tokk even when the torch goes out. Jump from the rock to the blue moss overhead. Move along the ceiling to its edge, jump to the next wall and climb to the upper left for the keystone.'],
      ['gate','领第二块楔石','Collect the second stone','原路返回，再与托克交谈，拿到他手里的楔石。回到上层开门。如果门前只亮了一格，先检查是否漏了回程对话。','Retrace your steps and speak to Tokk again for his stone. Climb back to the gate. If you only have one stone, check that you spoke to Tokk on the way back.']
    ]],
    ['howls-den','豪尔的巢穴 · 二段跳','Howl’s Den · Double Jump',[
      ['blade','骸骨旁向右走','Turn right at the skeleton','击退豪尔后折返，沿地面的缺口向下走。到达骸骨旁时，记住左侧的门，向右跟着小家伙进入深处。靠近精灵树吸收光芒，获得精灵之刃。','After driving Howl away, backtrack and descend through the opening. At the skeleton, remember the gate on the left and follow the small creature right. Absorb the light of the Spirit Tree to learn Spirit Edge.'],
      ['well','先开传送点','Activate the Spirit Well','回去和莫基交谈，从对话位置的平台下去。清掉沿途敌人，继续往下，再向右找到精灵之井。激活后向左折返，寻找悬吊的木平台。','Return to the Moki and drop through the platform where you spoke. Fight your way down, then turn right to activate the Spirit Well. Head back left and look for a suspended wooden platform.'],
      ['stone','压低木台','Lower the platform','从木台右边把石块拖到台面上。等平台下降再借它跳到对面。继续向左，遇到两边封门的房间就先清完敌人。','Drag the rock from the right onto the wooden platform. Let it sink before jumping across. Continue left and defeat every enemy when the arena gates close.'],
      ['jump','取得二段跳','Learn Double Jump','从战斗房间左边离开，下到木台后向右找第二棵精灵树。吸收光芒后跳上左墙，蹬墙离开，再在空中补跳，拿到能让奥日贴住墙面的碎片。','Leave the arena on the left, drop to the wooden platform and head right to the second Spirit Tree. Absorb its light. Jump to the left wall, kick off and jump again in midair to reach the Sticky shard.']
    ]],
    ['marsh-return','重返水墨沼泽 · 再生','Back to the marsh · Regenerate',[
      ['beam','推石挡住光束','Block the beam','从二段跳精灵树走下方通道。找到拉杆后先拉下，让木台降到脚下。跳上木台，把石块往光束方向推，等光束被石块截断再从背光侧通过，拾取第一块楔石。','Take the lower passage from the Double Jump tree. Pull the lever to lower the wooden platform. Drop onto it and push the rock into the beam. Cross on the sheltered side to pick up a keystone.'],
      ['gate','在门边找第二块楔石','Look above the gate','回到最初落入巢穴的地方，找到骸骨左侧那扇门。沿门边的墙蹬跳上去，取第二块楔石。开门后用二段跳过水，打破左侧墙壁，打开返回沼泽的通道。','Return to the spot where you first dropped into the den. Wall jump beside the gate left of the skeleton for the second stone. Open the gate, double jump over the water and break the wall on the left to reconnect with the marsh.'],
      ['fork','回到追逐路段','Return to the chase route','从水边向上爬，打碎枯枝，沿水面平台绕回豪尔追逐你的地方。这里的莫基有支线任务。想拿矿石就先往右回战场，想学回血就跳过缺口往左走。','Climb from the water, cut through the branches and cross the platforms back to the chase route. A Moki offers a side quest here. Go right to the old arena for ore, or jump the gap and head left to learn a healing ability.'],
      ['heal','先看台下，再上台','Check beneath the ledge','上高台前先钻到台下，打碎枯枝可以拿到一枚同时提高输出和承伤的碎片。初次探索可以先不装备。跳上高台向左走，吸收精灵树的光芒学会再生。','Before climbing onto the ledge, duck underneath and cut the branches for a shard that increases both damage dealt and damage taken. Leave it unequipped if you need the extra safety. Climb up and head left to the tree for Regenerate.']
    ]],
    ['spirit-arc','精灵之弧与两颗眼石','Spirit Arc and the two Eyestones',[
      ['east','从第一扇门向上走','Climb above the first gate','回到托克附近最早打开的精灵之门，向上找制图师。水墨沼泽地图售价为 50 精灵之光。沿右上方的路打碎枯枝，借蓝色苔藓继续往右，穿过武器商人所在的空地。','Climb above the first gate near Tokk. The cartographer sells the marsh map for 50 Spirit Light. Take the upper right path, break the branches and follow the blue moss east through the weapon merchant’s clearing.'],
      ['statue','在青蛙雕像处放水','Drain the pool at the frog statue','从空地下去，经过空心木头，沿横杆向右荡。踩蓝色弹跳植物上到高处，越过尖刺，再抓绳荡过水池。等莫基拉动机关，踩升起的平台爬上雕像。还有第二根拉杆，在雕像右上角，需要自己拉。','Descend past the hollow log and swing east along the poles. Bounce on the blue plant, clear the spikes and use the rope to cross the pool. Wait for the Moki to raise the platforms. Climb the statue and pull a second lever yourself at the upper right.'],
      ['arc','下到池底取弓','Find the bow below','水位下降后跳到底部，清敌后往左，蹬墙翻过高处再往下找精灵树。学会精灵之弧后先装备，站在木台上瞄准树上方的蓝色圆靶。射中后借升起的平台蹬墙离开。','Drop into the drained basin, clear the enemies and go left. Wall jump over the rise and descend to the tree. Equip Spirit Arc, stand on the wooden platform and shoot the blue target above the tree. Ride up and wall jump out.'],
      ['first','第一颗眼石 · 尖刺上方','First eye · Above the spikes','先射头顶圆靶，让蓝色植物从尖刺间冒出。弹到木台上再射下一枚圆靶，等石墙移动后向上爬。贴住上方墙面，回身射对面的圆靶，进入打开的通道拿眼石。','Shoot overhead to raise a blue plant out of the spikes. Bounce to the wooden ledge and hit the next target to move the stone wall. Climb higher, cling to the wall and shoot across the gap to reveal the first eye.'],
      ['second','第二颗眼石 · 横杆上方','Second eye · Above the pole','落回下层向右，沿蓝色苔藓靠近横杆。第一次往上荡时在空中射中蓝靶，落回横杆后再荡一次，穿过打开的石门取眼石。带齐两颗回到青蛙雕像，开启通往夸洛克地穴的路。','Drop down and head right along the blue moss to a pole. Launch upward and shoot the target in midair. Catch the pole again and use a second swing to enter the open gate. Take both eyes back to the frog statue to open the way to Kwolok’s Hollow.']
    ]]
  ]],
  ['介绍','Basics',[['abilities','开局能力与碎片','Early abilities and shards',[
    ['edge','精灵之刃','Spirit Edge','在巢穴骸骨右侧的精灵树获得。把它分配到攻击键，靠近敌人挥砍，也能清除挡路的枯枝。','Absorb the tree to the right of the skeleton in the den. Assign Spirit Edge to an ability button. Swing at close range to hit enemies or clear branches.'],
    ['double','二段跳','Double Jump','压下悬吊木台并通过封门战后，在下层右侧的树获得。起跳后还能在空中跳一次。跨宽沟时先向前移动，接近最高点再补跳。','After the weighted platform and arena, visit the tree on the lower right. You gain one extra jump in the air. For wide gaps, carry forward momentum and save the extra jump until near the apex.'],
    ['heal','再生','Regenerate','从豪尔追逐路段向左上高台，在西侧精灵树取得。消耗能量恢复生命。先找安全的落脚点，等治疗完成再继续跳跃。','Climb the ledge west of the chase route and visit the tree. Regenerate converts energy into health. Find safe footing and finish healing before jumping onward.'],
    ['arc','精灵之弧','Spirit Arc','拉下青蛙雕像右上角的拉杆，在池底左路尽头的树取得。消耗能量射箭，既可攻击远处敌人，也能启动蓝色圆靶。机关前留些能量。','Drain the pool at the frog statue and take the left route below to the tree. Spend energy to shoot enemies or activate blue targets. Keep some energy in reserve for switches.'],
    ['sticky','黏附碎片','Sticky','在二段跳精灵树左上方取得。打开碎片菜单装入空槽，贴墙时就不会自动下滑。需要沿墙缓慢下降时可暂时卸下。','Collect it above and left of the Double Jump tree. Equip it in a shard slot to cling to walls without sliding. Unequip it when you want to slide down a shaft.']
  ]]]],
  ['支线','Side quests',[['fang','豪尔的獠牙','A Little Braver',[
    ['start','接取地点','Where to start','从巢穴用两块楔石开门后，沿水面上方的路返回追逐路段。和站在这里的莫基交谈，他想要一件能证明勇气的东西。','Open the den gate with two keystones and follow the upper path back to the chase route. Talk to the Moki looking for a token of courage.'],
    ['rope','从木架回跳抓绳','Jump back to the rope','向右回到用火把击退豪尔的地方。先跳上木架，转身往绳索方向跳。抓稳后荡到相邻平台，沿平台找到獠牙。上方更高的台子不在任务路线上。','Go right to the torch arena. Climb the wooden structure, turn and jump back toward the rope. Swing to the nearby platforms and follow them to the fang. Ignore the higher ledge above it.'],
    ['reward','交付奖励','Turn in the fang','带獠牙回到追逐路段，交给原来的莫基，获得一块格勒克矿石。之后可以交给工匠用于建设。','Return the fang to the same Moki on the chase route for one Gorlek Ore. Save it for a building project with the craftsman.']
  ]]]],
  ['首领','Bosses',[['howl','豪尔','Howl',[
    ['chase','追逐时先找火把','Run for the torch','开门后沿平台向前跑，别回头迎击。落到下一块平台再起跳，拿到火把后才转身。此时还没有二段跳，起跳太早容易落进平台间隙。','Run across the platforms after the gate opens. Wait for each landing before taking off again. You only have a single jump here. Turn to fight once you have the torch.'],
    ['bite','前扑撕咬','Lunging bite','站在火把刚能打到鼻尖的位置。豪尔向前探头时往后退，等咬合动作结束再上前打一下。如果身后空间充足，可以再补一下就退。','Stand where the torch just reaches the snout. Back away as Howl lunges. Step in for one hit after the jaws close. Add a second only if you have room to retreat.'],
    ['slam','下砸与反击','Ground slam','看到豪尔抬起前身就停止挥火把，退到落点外。等前爪落地再靠近反击。一直后退会被逼到边缘，利用每次下砸后的停顿打回去，直到豪尔撤走。','When Howl rears up, stop swinging and move clear of the landing spot. Approach after the paws hit the ground. Constant retreat leaves you cornered, so use each recovery to land a hit until Howl withdraws.']
  ]]]]
];
const hollow = require('./lib/ori-hollow.cjs');
groups[0][2].push(hollow.dash,hollow.bash);
groups.at(-1)[2].push(hollow.beetle);
groups[1][2][0][3].splice(4,0,
  ['dash','冲刺','Dash','在地穴绳索区下方，引甲虫撞墙后拉杆开门，下到精灵树处取得。冲刺能水平穿过空隙。先用二段跳取得高度，再冲向远处的平台。','Below the ropes in the Hollow, stun the beetle against a wall and pull the lever. Drop through the gate to the tree. Dash carries you horizontally. Gain height with Double Jump before crossing a wide gap.'],
  ['bash','猛击','Bash','击败角甲虫后引炮弹砸开地板，沿下层门前的左路找到精灵树。靠近敌人、灯笼或弹丸时借力改变方向。要击碎障碍，需把箭头指向障碍的反方向。','After the Horn Beetle fight, bait a mortar shot into the floor and take the left branch at the lower gate. The tree grants Bash. Launch off enemies, lanterns or projectiles. To send a projectile at a barrier, aim away from the barrier.']
);
const spring = require('./lib/ori-wellspring.cjs');
groups[0][2].push(spring.glades,spring.mill,spring.restart);
groups[2][2].push(spring.trade,spring.compass);
const abilities=groups[1][2][0];
abilities[1]='能力与碎片';
abilities[2]='Abilities and shards';
abilities[3].splice(6,0,['grapple','抓钩','Grapple','在泉源第一处水磨内经过锁住的出口，借横杆攀上蓝色苔藓，下落后右转找精灵树。靠近蓝花时发动，将奥日拉向花朵。猛击能选方向，抓钩则直接把你拉向目标。','Pass the locked exit in the first mill section. Swing to the blue moss, drop and turn right for the tree. Use Grapple near blue flowers to pull Ori toward them. Bash lets you aim freely, while Grapple draws you directly to its target.']);
abilities[3].push(['thorn','荆棘','Thorn','让入口处的水轮转动后，从第一座轮子向上走，沿蓝色苔藓向右，避开毒液喷口下落拾取。装入碎片槽后，受到攻击会对敌人造成反伤。','Restart the first wheels, ride the entrance wheel upward and follow the blue moss right. Drop between the jets to collect Thorn. Equip it to reflect damage when hit.']);
const optional={'marsh-return':['fang'],'wellspring-glades':['hand-to-hand'],wellspring:['hand-to-hand','lost-compass'],'mill-escape':['lost-compass']};
const woods = require('./lib/ori-woods.cjs');
groups[0][2].push(woods.entrance,woods.flight,woods.wisps);
groups[2][2].push(woods.tree,woods.family);
optional['silent-woods']=['tree-keeper','family-reunion'];
optional['tree-keeper']=['family-reunion'];
optional['family-reunion']=['tree-keeper'];
const progression=require('./lib/ori-progression.cjs');
progression.add(groups,abilities);
const field=require('./lib/ori-field.cjs');
field.add(groups);
const maps = require('./lib/ori-maps.cjs');
const collections=require('./lib/ori-collections.cjs');
collections.add(groups);
const completion=require('./lib/ori-completion.cjs');
groups.find(g=>g[1]==='Exploration and challenges')[2].push(...completion.pages);
optional['wellspring-glades'].push('rebuilding-the-glades','regrowing-the-glades','silent-map');
optional['mouldwood-depths']=['into-the-darkness'];
optional['luma-pools-depths']=['kwoloks-wisdom'];
optional['windswept-wastes']=['diamond-in-the-rough'];
optional['marsh-return'].push('into-the-burrows');
const sequence=groups[0][2].map(page=>page[0]);
sequence.splice(sequence.indexOf('howls-den'),0,'howl');
sequence.splice(sequence.indexOf('bash'),0,'horn-beetle');
sequence.splice(sequence.indexOf('mouldwood-depths'),0,'kwolok');
sequence.splice(sequence.indexOf('windswept-wastes'),0,'mora');
sequence.push('shriek');
const next=Object.fromEntries(sequence.map((id,i)=>[id,sequence[i+1]||'abilities']));
Object.assign(next,{fang:'marsh-return','lost-compass':'mill-escape','hand-to-hand':'wellspring',abilities:'ability-order','ability-order':'wisps',chases:'wisps',shriek:'chases','tree-keeper':'silent-woods','family-reunion':'silent-woods'});
for(const [, ,items] of groups.slice(1,-1)){
  items.forEach(([id],index)=>{if(!next[id]) next[id]=items[index+1]?.[0]||'';});
}

groups.splice(1,0,maps.group);
const origin = 'https://gamenote.cc';
const route = key => '/games/ori-and-the-will-of-the-wisps' + (key ? '/' + key : '') + '.html';
const pages = [['', '攻略首页', 'Guide home', []], ...groups.flatMap(group => group[2])];
const urls = [];
for (const en of [false, true]) {
  const prefix = en ? '/en' : '';
  const t = (zh, english) => en ? english : zh;
  const game = t('奥日与萤火意志','Ori and the Will of the Wisps');
  for (const [key, zh, english, entries] of pages) {
    const title = t(zh, english);
    const url = prefix + route(key);
    const link = ([id, a, b]) => '<a href="' + prefix + route(id) + '"' + (id === 'interactive-map' ? ' target="_blank" rel="noopener noreferrer"' : '') + (id === key ? ' aria-current="page"' : '') + '>' + escape(t(a,b)) + '</a>';
    const menu = '<div class="classic-nav-home">'+link(pages[0])+'<button class="classic-collapse-all" type="button" aria-expanded="true" aria-label="'+t('收起所有二级菜单','Collapse all submenu groups')+'">'+t('全部收起','Collapse all')+'</button></div>'+groups.map(([a,b,items])=>{
      const id = 'ori-and-the-will-of-the-wisps-menu-'+items[0][0];
      const label = escape(t(a,b));
      return '<section class="classic-nav-group"><div class="classic-nav-group-heading"><h2>'+label+'</h2><button class="classic-group-toggle" type="button" aria-expanded="true" aria-controls="'+id+'" aria-label="'+t('收起','Collapse ')+label+'">−</button></div><div class="classic-nav-group-items" id="'+id+'">'+items.map(link).join('')+'</div></section>';
    }).join('');
    const crumbs = [{label:'GAME NOTE',href:prefix+'/'},{label:t('攻略','Guides'),href:prefix+'/games.html'},{label:game,href:prefix+route('')}];
    if (key) crumbs.push({label:title,href:url});
    crumbs.at(-1).current = true;
    const description = key ? title+' · '+game : t('跟随奥日穿过水墨沼泽，寻找失散的库。主线从水墨沼泽写到柳树尽头，含灵光分支、追逐、首领与结局。','Follow Ori through Inkwater Marsh in search of Ku. Follow the story from Inkwater Marsh to Willow’s End, including wisp routes, escapes, bosses and the ending.');

    const go = id => link(pages.find(p=>p[0]===id));
    const body = completion.counts[key] ? completion.render(key,t,k=>prefix+route(k),go) : collections.info.has(key) ? collections.render(key,t,k=>prefix+route(k),go) : maps.group[2].some(([id])=>key===id) ? maps.render({key,t,en,route,prefix,game,go}) : field.records[key] ? field.render(key,entries,t,go,k=>prefix+route(k),maps,pages)+'<p>'+t('接着看','Continue with')+' → '+go(next[key])+'</p>' : key ? '<nav>'+entries.map(([id,a,b])=>'<a href="#'+id+'">'+t(a,b)+'</a>').join(' · ')+'</nav>'+
      entries.map(([id,a,b,c,d],i)=>'<section id="'+id+'"><h2>'+(i+1)+' · '+t(a,b)+'</h2><div class="ori-note">'+t(c,d)+'</div>'+progression.related(key,id,pages,k=>prefix+route(k),t)+(key==='abilities'&&field.links[key+'#'+id]?'<p>'+field.links[key+'#'+id].split(',').map(go).join(' · ')+'</p>':'')+maps.locations(key,id,t,prefix+route('interactive-map'))+'</section>').join('')+
      (optional[key]?'<p>'+t('可选支线','Optional quest')+' → '+optional[key].map(go).join(' · ')+'</p>':'')+
      '<p>'+t('接着看','Continue with')+' → '+go(next[key])+'</p>' :
      require('./lib/ori-home.cjs')({game,t,go,groups,sequence,cover:{img:'/assets/catalog/ori-and-the-will-of-the-wisps.jpg',start:prefix+route('inkwater-marsh')},credits:
      '<h2>'+t('资料与版权','Sources and credits')+'</h2><p><a href="https://gamefaqs.gamespot.com/xboxone/211254-ori-and-the-will-of-the-wisps/faqs/78217/inkwater-marsh">GameFAQs · Inkwater Marsh</a> · <a href="https://gamefaqs.gamespot.com/xboxone/211254-ori-and-the-will-of-the-wisps/faqs/78217/kwoloks-hollow">GameFAQs · Kwolok’s Hollow</a> · <a href="https://gamefaqs.gamespot.com/xboxone/211254-ori-and-the-will-of-the-wisps/faqs/78217/wellspring-glades">GameFAQs · Wellspring Glades</a> · <a href="https://gamefaqs.gamespot.com/xboxone/211254-ori-and-the-will-of-the-wisps/faqs/78217/the-wellspring">GameFAQs · The Wellspring</a> · <a href="https://gamefaqs.gamespot.com/xboxone/211254-ori-and-the-will-of-the-wisps/faqs/78217/silent-woods">GameFAQs · Silent Woods</a> · <a href="https://gamefaqs.gamespot.com/xboxone/211254-ori-and-the-will-of-the-wisps/faqs/78217/the-will-of-the-wisps">GameFAQs · The Will of the Wisps</a> · '+progression.sources+' · <a href="https://gamefaqs.gamespot.com/xboxone/211254-ori-and-the-will-of-the-wisps/faqs/78217/upgrades-spirit-shards">GameFAQs · Spirit Shards</a> · <a href="https://steamcommunity.com/stats/1057090/achievements/">Steam · Achievements</a> · <a href="https://gamefaqs.gamespot.com/xboxone/211254-ori-and-the-will-of-the-wisps/faqs/78217/achievements">GameFAQs · Achievements</a> · <a href="https://gamefaqs.gamespot.com/xboxone/211254-ori-and-the-will-of-the-wisps/faqs/78217/wellspring-glades-projects">GameFAQs · Glades projects</a> · <a href="https://www.pcgamer.com/all-ori-and-the-will-of-the-wisps-abilities-best-skills-map/">PC Gamer · Opher</a> · <a href="https://www.gamersheroes.com/game-guides/ori-and-the-will-of-the-wisps-side-quest-guide/">Gamers Heroes · Side quests</a> · <a href="https://www.magicgameworld.com/ori-and-the-will-of-the-wisps-pc-keyboard-controls-guide/">PC controls</a> · <a href="https://ailothaen.fr/ori/wotw-map/">Niwen Interactive Map — Ailothaen / Tigrex Dai</a> · Moon Studios / Xbox Game Studios · IGN Wiki</p><p>'+t('非官方攻略。游戏与封面版权归原权利人所有。','Unofficial guide. Game and cover art belong to their respective owners.')+'</p>'});
    let html = '<!doctype html><html lang="'+t('zh-CN','en')+'" data-theme="classic"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escape(title)+' | '+game+' | GAME NOTE</title><meta name="description" content="'+escape(description)+'"><link rel="canonical" href="'+origin+url+'"><link rel="alternate" hreflang="zh-CN" href="'+origin+route(key)+'"><link rel="alternate" hreflang="en" href="'+origin+'/en'+route(key)+'"><link rel="stylesheet" href="/assets/classic.css"><link rel="stylesheet" href="/assets/classic-menu.css"><link rel="stylesheet" href="/assets/classic-language.css"><link rel="stylesheet" href="/assets/ori-guide.css"><style>.classic-sidebar{min-width:0}.classic-sidebar details>summary{display:block}.classic-main img{max-width:100%;height:auto}.classic-entry h2{font-size:20px;color:#873834;margin:0 0 8px}.classic-main h2{font-size:20px;margin:22px 0 6px}.ori-note{padding:14px 18px;background:#fffefb;border:1px solid #a2b5bf}.classic-main{overflow-wrap:anywhere}</style><script type="application/ld+json">'+schema(crumbs)+'</script><script src="/assets/classic.js" defer></script></head><body class="classic" data-static-page=""><div class="classic-shell'+(key?'':' ori-shell')+'"><aside class="classic-sidebar" data-pagefind-ignore><a class="classic-brand" href="'+prefix+'/">GAME NOTE CLASSIC</a><details open><summary>'+t('收起目录','Collapse directory')+'</summary><nav class="classic-nav" aria-label="'+t('攻略目录','Guide contents')+'">'+menu+'</nav></details></aside><main id="main" class="classic-main" data-pagefind-body>'+'<div class="ori-bar">'+breadcrumb(crumbs,'classic')+language(route(key),en)+'</div>'+(key?'<h1>'+escape(title)+'</h1>':'')+body+'</main></div><script>document.querySelectorAll("a[hreflang]").forEach(a=>a.addEventListener("click",()=>a.hash=location.hash))</script></body></html>';
    if (key==='interactive-map') {
      html=html.split('<body')[0].replace('<script src="/assets/classic.js" defer></script>','')+'<body data-static-page="">'+body+'</body></html>';
    }
    const directory = url.slice(1,-5);
    fs.mkdirSync(directory,{recursive:true});
    write(path.join(directory,'index.html'),html);
    write(url.slice(1),html);
    urls.push(origin+url);
  }
  for (const file of (en?['en.html','en/index.html','en/games.html','en/games/index.html']:['index.html','games.html','games/index.html'])) {
    const html = fs.readFileSync(file,'utf8');
    const href = prefix+route('');
    const card = '<article class="game-card"><a class="game-cover-link" href="'+href+'"><img src="/assets/catalog/ori-and-the-will-of-the-wisps.jpg" alt="'+game+'" loading="lazy"></a><div class="game-copy"><div class="card-topline"><span class="status status--complete">'+t('已完成','Complete')+'</span></div><h3><a href="'+href+'">'+game+'</a></h3><p>'+t('主线与支线全流程、首领打法、交互地图和全收集清单。','Story and side quests, boss strategies, an interactive map and collectible checklists.')+'</p><a class="text-link" href="'+href+'">'+t('打开攻略档案','Open guide')+' →</a></div></article>';
    const cards=html.match(/<article class="game-card">[\s\S]*?<\/article>/g)||[];
    const old=cards.find(c=>c.includes('href="'+href+'"'));
    if(old && old!==card)write(file,html.replace(old,()=>card));
    if(!old && cards.length)write(file,html.replace(cards[0],()=>card+cards[0]));
  }
}
const sitemap = fs.readFileSync("sitemap.xml","utf8");
if (urls.some(url=>!sitemap.includes('<loc>'+url+'</loc>'))) write('sitemap.xml', sitemap.replace('</urlset>',urls.filter(url=>!sitemap.includes('<loc>'+url+'</loc>')).map(url=>'<url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>'));
