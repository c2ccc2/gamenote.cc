const achievements=require('../../content/games/ori-and-the-will-of-the-wisps/achievements.json');
const {markers,regions}=require('../../assets/ori-map/data.json');
const assert=require('node:assert/strict');
const routes=[
 ['i','I41','从豪尔战场折返，去再生树前先钻进平台下方，打碎枯枝拿鲁莽。再回巢穴用重击破开骨桥。','Backtrack from Howl and cut the branches under the ledge before Regenerate for Reckless. Return to the den and smash the bone bridge.','marsh-return'],
 ['k','K26','从制图师向西，靠近第一块落石引它落下。站上石顶射右上蓝靶，冲过短暂打开的门拿高速射击。','Go west from Lupo and trigger the first falling block. Stand on it, shoot the upper-right switch and dash through for Quickshot.','kwoloks-hollow'],
 ['g','G30','完成清荆棘后回中央大树找电弧。再检查湖底向右的通道，浮出水面进入制图师住所。','Clear the thorns and revisit the central tree for Arcing. Swim right along the lake bottom and surface inside the passage to Lupo’s home.','grom'],
 ['w','W31','第一处水磨外往西破墙，滑下左墙找拉杆，借藤蔓弹丸和悬灯升到生命收割所在的高台。','Break the west wall outside the first mill door. Slide down to the lever and Bash off vine shots and lanterns for Life Harvest.','wellspring'],
 ['s','S22','从东侧井往西找到试炼起点，向上检查高于主路的平台。解锁炮弹跳跃后再回收高处的充盈。','Go west from the eastern well to the trial start. Check the ledges above the main path and return with Launch for Overflow.','ku-flight'],
 ['m','M02','在地牢门口用猛击依次敲左、中、左、右、右、中、左。侧门打开后进去吸收先祖之光。','Bash the bells left, middle, left, right, right, middle, left. Enter the side opening for Ancestral Light.','into-the-burrows'],
 ['l','L32','水位升高后回封门战房间左边，从水下朝左侧高岸斜冲，落到平台拿能量收割。','After raising the water, return left of the arena. Swim Dash diagonally out of the pool onto the high ledge for Energy Harvest.','luma-pools-depths'],
 ['b','B27','从雪山井往左上，带挖掘穿过积雪拿生命之力。如果只学了灵光迸射，先记下位置再去沙地。','Burrow through snow northwest of the mountain well for Lifeforce. If you only have Light Burst, mark it and visit the wastes first.','windswept-wastes'],
 ['d','D15','闪光树西边的黄囊放出萤火虫。跟到第二次向下飞时贴左墙进入暗道，找交换灯笼的莫基。标记是能力树。','Follow the firefly west of the Flash tree. On its second descent slip through the left wall to the lantern trader. The pin marks the tree.','hand-to-hand'],
 ['t','T31','拿到挖掘后返回断桥西侧，找露出沙面的铁铲，从旁边向下钻出宝石。标记是能力树，宝石要去林地鉴定。','Return west of the broken bridge after learning Burrow. Dig beside the shovel and take the gem to the Glades. The pin marks the tree.','diamond-in-the-rough'],
 ['r','R02','从井往西到灵光汇合的祭坛，继续往西找地图石。先完成水壶交接再来，否则无法嵌入碎片。','Head west from the well to the shrine and continue west to the Map Stone. Complete the canteen trade first to obtain the fragment.','windtorn-ruins'],
 ['e','E15','从入口穿上方传送门，沿墙向西发射，借红球升高再向东找制图师。击破右侧蓝点墙打开回入口的捷径。标记是附近的井。','Enter the portal above the entrance, Launch west and Bash upward. Go east past Lupo and break the blue-dotted wall for a shortcut back. The pin marks the well.','willows-end']
];
const pages=[['secrets','隐藏区域','Secrets and hidden paths',routes],['completion','全收集查漏','Completion checklist',routes],['achievements','全成就攻略','Achievements',achievements.flatMap(g=>g[2])]];
assert.equal(pages[2][3].length,37);
assert.equal(new Set(pages[2][3].map(r=>r[0])).size,37);
const counts=Object.fromEntries(pages.map(([id,,,rows])=>[id,rows.length]));
const layers={L:'life-cells',E:'energy-cells',G:'gorlek-ore',S:'spirit-light',I:'keystones',D:'seeds',T:'spirit-wells',A:'shards',H:'combat-shrines',R:'spirit-trials',W:'wisp-index'};
function render(key,t,url,go){
 const lang=t('zh','en');
 const tick=(id,label)=>'<label hidden class="ori-tick"><input type="checkbox" value="'+id+'"> '+label+'</label>';
 const toolbar='<div class="ori-progress" hidden><output aria-live="polite"></output> <button type="button">'+t('只看未完成','Show unfinished')+'</button> <small>'+t('本机记录，中英文共用','Saved in this browser across languages')+'</small></div>';
 const wrap=body=>'<div data-tracker="'+key+'">'+toolbar+body+'</div><script defer src="/assets/ori-checklist.js"></script>';
 if(key==='achievements'){
   const intro=t('按 Steam 的 37 项成就整理，中文为攻略简称，英文为平台名称。使用 Xbox 时请以个人成就列表为准。建议首轮收集，另开存档做禁用类挑战；限时和零死亡可以分开练。','Based on the 37 Steam achievements. Check your Xbox profile for platform differences. Collect on a first run and use separate saves for restrictions, speed and survival.');
   return wrap('<p>'+intro+'</p><nav>'+achievements.map(([a,b],i)=>'<a href="#set-'+i+'">'+t(a,b)+'</a>').join(' · ')+'</nav>'+achievements.map(([a,b,rows],i)=>'<h2 id="set-'+i+'">'+t(a,b)+'</h2>'+rows.map(([name,zh,c,d,link])=>{
      const id=name.toLowerCase().replace(/[^a-z]+/g,'-');
      return '<section id="'+id+'"><h3>'+t(zh+' · ','')+name+'</h3><div class="ori-note">'+t(c,d)+'<br>'+go(link)+tick(id,t('已解锁','Unlocked'))+'</div></section>';
   }).join('')).join(''));
 }
 const complete=key==='completion';
 const intro=complete?t('先完成物品交换并嵌入地图石，再装备奥秘检查隐藏墙。下方数字仅统计本站标记，不等于游戏百分比。试炼起终点只算一场，林地任务还需交付。按游戏地图确认每个区域后再勾选。','Install the Map Stone Fragment and equip Secret to check hidden walls. Counts below are map pins, not completion percentages. Trial endpoints form one race. Check quest hand-ins and your in-game map before ticking each area.'):t('从当前区域选择回访路线。先用奥秘碎片辨认暗墙，遇到裂地换精灵重击。若机关在墙的另一面，从对应章节的正向路线绕回。','Select a return route. Equip Secret to spot hidden walls and use Spirit Smash on cracked floors. For switches behind barriers, follow the linked chapter from its entrance.');
 return wrap('<p>'+intro+'</p><p>'+go('hand-to-hand')+' · '+go('diamond-in-the-rough')+' · '+go(complete?'secrets':'completion')+'</p><nav>'+routes.map(([code])=>'<a href="#check-'+code+'">'+regions.find(r=>r.code===code).name[lang]+'</a>').join(' · ')+'</nav>'+routes.map(([code,pin,zh,en,link])=>{
   const r=regions.find(r=>r.code===code),items=markers.filter(m=>m.region===code);
   assert(items.some(m=>m.num===pin),pin);
   const tags=Object.entries(layers).map(([l,page])=>{
     const n=items.filter(m=>m.layer===l&&(l!=='R'||m.id.endsWith('a'))).length;
     return n?go(page)+' × '+n:'';
   }).filter(Boolean).join(' · ');
   const details=complete?'<p>'+tags+'</p><a href="'+url('regional-maps')+'#region-'+code+'">'+t('分区标记','Area pins')+' · '+items.length+'</a> · '+go('secrets').replace('secrets.html','secrets.html#check-'+code):t(zh,en)+'<p>'+go(link)+' · <a target="_blank" rel="noopener" href="'+url('interactive-map')+'#point='+pin+'">'+t('地图参照点','Map reference')+' '+pin+' ↗</a></p>';
   return '<section id="check-'+code+'"><h2>'+r.name[lang]+'</h2><div class="ori-note">'+details+tick(code,t('已核对','Checked'))+'</div></section>';
 }).join(''));
}
module.exports={pages,counts,render};
