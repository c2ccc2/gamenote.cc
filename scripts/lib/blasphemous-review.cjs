const checks=[
 ['探索与收集','Exploration and collectibles',[
  ['map','地图缺口','Map gaps','对照全境图，先查地图边缘未走通的出口。再看慈悲梦境的双梯房、图书馆竖井底和监狱两处金门。','Compare the world map with unexplored exits along the edges. Recheck the two ladders in Mercy Dreams, the Library shaft and both golden cells in the prison.','atlas','secrets','keys'],
  ['bones','44 件遗骨','44 bones','回阿尔贝罗藏骨堂核对空位。特图狄拉的任务遗骨单独交给教堂窗口的神父。','Inspect the empty spaces in the Albero Ossuary. Take Tentudía’s quest remains separately to the church window.','bones','tentudia'],
  ['children','38 名月光之子','38 Children of Moonlight','救出 20 名和 38 名时都要回沉睡的画布找约西内罗，分别领取金丝布和祷文。','Visit Jocinero in Sleeping Canvases at 20 and 38 rescues for the Linen and the prayer respectively.','children','route-canvas#step-2'],
  ['relics','7 件圣物','7 relics','水下跳不高先补瑞登托，树根不生长就检查卵是否已孵化并交给喷泉里的领主。','Finish Redento’s pilgrimage for movement in water. For root bridges, check that you hatched the egg and offered it at the fountain.','relics','redento','altasgracias','blessings']
 ]],
 ['装备与强化','Equipment and upgrades',[
  ['beads','30 颗原版念珠','30 original beads','同一颗蜡珠只保留当前阶段。先查三家商店和雕像挑战奖励，再对照红蓝蜡烛。','Only the current stage of each wax bead remains in your inventory. Check shops and arena rewards before revisiting candles.','beads','shops','puzzles#step-3'],
  ['prayers','13 个原版祷文','13 original prayers','缺少庇护所舞曲就找维里迪安娜，缺棘发曲查克莱奥法斯，缺神光天降查教堂窗口。','Check Viridiana for Zarabanda, Cleofás for Tiento and the church window for Debla.','prayers','viridiana','cleofas','tentudia'],
  ['hearts','9 枚原版剑心','9 original sword hearts','检查第二场雕像奖励和画布蜡烛密室。准备走结局 C，先做三书谜题，再安装不可卸下的剑心。','Check the second arena reward and the candle chamber. For Ending C, solve the book puzzle before equipping the permanent heart.','hearts','puzzles#step-2','ending-c#step-4'],
  ['stats','生命与热情各 6 次','6 health and 6 Fervour upgrades','两条上限分开核对。圣油常在暗墙后，尤其留意监狱银门后的壁画房。','Audit both bars separately. Look behind false walls for oil, especially in the mural room beyond the silver gate.','health','fervour','secrets#step-15'],
  ['slots','8 个空血瓶与 6 个绳结','8 vessels and 6 knots','空瓶要去血泉灌装，绳结要回兄弟会交付。用过水银会减少持瓶数，按拾取地点复查。','Fill vessels at fountains and deliver knots to the Brotherhood. Quicksilver reduces flask count, so verify pickup locations.','vessels','quicksilver','knots'],
  ['shrines','7 座孽刃祭坛','7 Mea Culpa shrines','检查剑的等级是否达到七级，遗漏的祭坛先看圣杯试炼。另想拿「血与泪」，还要买齐 15 个技能。','Check for sword level seven. Look behind the chalice trial for a missed shrine. Buying all 15 skills also earns Blood and Tears.','shrines','chalice','skills']
 ]],
 ['最终战与存档','Final battle and save file',[
  ['arenas','七场忏悔雕像挑战','Seven Confessor Dungeons','还想看 B 就先留一场，击败最终首领登灰山后选择继续。再补最后一场，检查荆棘是否变成 Cvstodia of Sin。','For B, leave one arena open, beat the final boss and climb the ash mound. Choose Continue, clear the last arena and verify that the Thorn became Cvstodia of Sin.','arenas','endings#step-1'],
  ['ending','确认结局 A 与存档进度','Verify Ending A and save progress','若同时规划 A 和 C，先别领取克蕾莎的圣痕。完成七场挑战后打最终战，登顶看 A，再回标题画面核对存档。仍要查漏时选择继续，暂缓升入下一周目。','For both A and C, delay taking Crisanta’s wound. Clear the arenas, defeat the final boss and ascend for A. Check your save at the title screen. Choose Continue while you still have gaps to fill.','endings','route-summit','ending-c']
 ]]
];
function render(t,related,pairs){
 const intro=t('「见证奇迹」看标题画面的存档完成度。地图百分比只反映探索进度，Steam 成就另行统计。以下是本体一周目排查顺序，勾选表示已核对，不会读取游戏存档或计算游戏百分比。','For Witness of the Miracle, check your save at the title screen. Map coverage and Steam achievements are separate. Use this first-run checklist to track what you have checked. It cannot read your save or calculate its percentage.');
 const nav=checks.map(([z,e],i)=>'<a href="#group-'+i+'">'+t(z,e)+'</a>').join(' · ');
 const sections=checks.map(([z,e,rows],i)=>'<h2 id="group-'+i+'">'+t(z,e)+'</h2><div class="classic-entry"><ul class="collect-list">'+rows.map(([id,a,b,c,d,...targets])=>{
  const groups=require('../../content/games/blasphemous/achievements.json');
  const matches={map:['atlas'],stats:['health','fervour','vessels'],slots:['knots'],ending:['endings','completion']}[id]||[id];
  const badges=groups.flatMap((g,i)=>g[2].flatMap(([zh,en,,,refs],j)=>matches.includes(refs[0])?['<a href="achievements.html#achievement-'+i+'-'+j+'">'+t(zh,en)+'</a>']:[]));
  const layer={bones:'cat-bone',children:'cat-cherub'}[id];
  const pins=layer?Object.entries(pairs).filter(([pin,v])=>pin.startsWith('full-')&&v[1]===layer).map(([pin,[other,,,,prefix]])=>prefix+pin+','+prefix+other).join(' '):'';
  const count=pins?'<p data-pairs="'+pins+'"></p>':'';
  return '<li id="'+id+'"><label><input type="checkbox" data-review="'+id+'"> <strong>'+t(a,b)+'</strong></label><p>'+t(c,d)+'</p>'+count+(badges.length?'<p>'+t('相关成就 · ','Achievements · ')+badges.join(' · ')+'</p>':'')+'<p>'+targets.map(related).join(' · ')+'</p></li>';
 }).join('')+'</ul></div>').join('');
 return '<p>'+intro+'</p><p>'+related('achievements')+'</p><nav>'+nav+'</nav><p id="review-count" aria-live="polite"></p>'+sections+'<script defer src="/assets/blasphemous/review.js"></script>';
}
module.exports={render};
