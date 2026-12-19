module.exports=function(pages,related,maps){
 const index=new Map(pages.map(page=>[page[0],page[3]]));
 const markers=maps.flatMap(map=>map.markers.map(marker=>({...marker,category:map.categories.find(c=>c.id===marker.categoryId)?.name})));
 const arrows=text=>(String(text||'').match(/[↑↓←→]/g)||[]).join('');
 const fairies=index.get('fairies');
 fairies[0][4]=['gzN6t51IET','B7FpYSZJ0P'];
 for(const row of fairies.slice(1)){
   const matches=markers.filter(m=>m.category==='Secret Fairy'&&arrows(m.description)===arrows(row[2]));
   if(matches.length!==1)throw Error('Unmatched fairy '+row[0]);
   row[4]=[matches[0].id];
 }
 const hints=[
  ['沿花朵的排列方向读取路径。','Trace the arrangement of flowers.'],
  ['获得月桂冠后前往南侧小岛，沿花朵图案输入。','With Laurels, reach the southern islet and follow the flower pattern.'],
  ['查看西钟下面墙面和拐角连续的图案。','Trace the continuous pattern around the wall corner beneath the west bell.'],
  ['由东侧桥下的水池进入隐藏区域，沿图案输入。','Find the hidden area under the eastern bridge and trace its pattern.'],
  ['进入瀑布后的集会点，按墙面图案输入。','Enter the gathering place behind the waterfall and trace its wall pattern.'],
  ['以封印神殿地面图案为线索。','Use the floor pattern in the Sealed Temple.'],
  ['沿采石场花朵图案读取方向。建议先装备清道夫面具。','Follow the flowers in the Quarry; equip the Scavenger Mask first.'],
  ['取得月桂冠并恢复实体后，在旧屋睡觉切换至夜晚。沿东部森林石柱到狐狸幽灵处，观察其手臂方向。','With Laurels and restored form, sleep at Old House to switch to night. Reach the forest fox ghost via pillars and follow its hand gestures.'],
  ['在大图书馆长廊仔细观察墙面连续图案。','Study the continuous pattern in the Great Library hallway.'],
  ['通过门谜题进入西侧桥下的区域后再输入。','Enter the area below the western bridge through its door puzzle before entering this sequence.'],
  ['依据说明书第34页左下角指南针方向判断风向标图案。','Use the compass diagram in the bottom-left corner of page 34 to read the vane.'],
  ['观察旧屋挂毯上的路线。','Trace the pattern on the Old House tapestry.'],
  ['经主世界东北瀑布后的隐蔽入口进入，观察敌人的行走顺序。','Enter the hidden passage behind the northeastern waterfall and observe the enemy patrol.'],
  ['用炸弹破开狐狸雕像附近标记的墙，观察金色立方体的移动。','Bomb the marked wall near the shrine and follow the golden cube’s movement.'],
  ['参考第52页的隐形路线图案。','Use the invisible-path pattern on page 52.'],
  ['按喷泉周围蓝色地砖的排列顺序读取方向。','Read the arrangement of blue tiles around the fountain.'],
  ['使用月桂冠到达西部花园树岛，按花朵数量1至6的方位读取。','Use Laurels to reach the tree island and read flowers in count order from one to six.'],
  ['在第二座狐狸雕像西北方沿连续图案读取。','Trace the continuous pattern northwest of the second garden shrine.'],
  ['按蜡烛数量1至6的方位顺序输入。','Read the candle directions in count order from one to six.'],
  ['金色方尖碑由散落的四个部件组成，将图案拼合后读取。','Reassemble the pattern from the four scattered golden obelisk pieces.']
 ];
 fairies.slice(1).forEach((row,i)=>{row[2]=hints[i][0]+' '+row[2];row[3]=hints[i][1]+' '+row[3];});
 const treasures=index.get('treasures');
 const treasureIds=['2nqrSS6o84','sswpdzmusJ','yuQHwhRrup','grg2ZGUFgi','RMeOB4bsyN','syUXIpmd0x','B7FpYSZJ0P','qQTpsMvKr5','9AyTOfQhBf','52IOh9MoFq','s3YVYaMFxu','CUqpG1pmgH'];
 treasures.forEach((row,i)=>row[4]=[treasureIds[i]]);
 treasures[1][2]='夜间进入大教堂，调查内部两道隐藏墙并解开神圣十字门。取得月桂冠且恢复实体后在旧屋床上切换至白天，从外侧后门通道返回已开启的房间，开箱取得宝藏。';
 treasures[1][3]='At night enter the Cathedral, reveal both hidden walls and solve the Holy Cross door. With Laurels and corporeal form restored, sleep at Old House to switch to daytime, then use the exterior back route to reach the opened room and claim the chest.';
 treasures[1][4].push('OXR3XsCVCK');
 const coins=index.get('gold-coins');
 const coinIds=[[],['HBNQXmgaPz'],['K7nJBFAup2'],['Fg6yjsDRcq'],['FlH3jdBE7V'],['tNRfPVQK3o'],['MYUbyD2HCR'],['yRlTc4SpYq'],['ozpa5l3OfI'],['McOoPvtPnK'],['nYLRtOxxMi'],['7wcCWWp4FT'],['lvKYip6Inr'],['NGejsh6FSS'],['TPKb84A6gx'],['AUa6rXZw9P'],['SkhU2IOXlw'],['3AP44X1ZBi']];
 if(coins.length!==coinIds.length)throw Error('Coin marker count mismatch');
 coins.forEach((row,i)=>row[4]=coinIds[i]);
 coins.at(-2)[2]='完成井下后，在任意已开放的商店花费999金币购买第一枚。';
 coins.at(-2)[3]='After finishing the Well, buy the first coin at an available shop for 999 gems.';
 coins.at(-1)[2]='访问沼泽商店后解锁第二枚，再花费999金币购买。';
 coins.at(-1)[3]='Visit the Swamp shop to unlock the second coin, then buy it for 999 gems.';
 const banks=index.get('moneybanks');
 const bankIds=[[],['9CqLukJB1h'],['yiMwRuLxet'],['864jQcNJzw'],['QQfgpEZ8cW'],['DIZDb3yl7V'],['HUzOHvKHJK'],['XxAJzsECbX'],['3ycu5LZzsO'],['R48jNb1oMA'],['xi8cXuFH4n'],['jsSdx0fzOe'],['BQB84hkbLe']];
 if(banks.length!==bankIds.length)throw Error('Moneybank marker count mismatch');
 banks.forEach((row,i)=>row[4]=bankIds[i]);
 banks[0][2]=banks[0][2].replace('Too Cute to Smash','太可爱舍不得砸');
 banks[10][2]=banks[10][2].replace('A Secret Legend','秘密传说');
 const secrets=index.get('secrets');
 secrets.push(['旧屋说明书门','Old House manual door','在旧屋取得盾牌后继续进入深处隐藏门，按菱形起点和门上刻纹输入 ↑ ← ↓ → ↓ ←，获取52–53页。','Beyond the shield room, trace the marked Old House door and enter ↑ ← ↓ → ↓ ← for pages 52–53.',['KRlTUEahg9','RxnqVyY0XC']]);
 secrets[2][4]=['RS5u1f5vwb','vq8mZVcalU'];
 const grid='48  11   2   6  52 / 27  21   4  50  42 / 15  22  55  31  33 / 46  28   9  40  18 / 34  16  12  39  44';
 index.get('golden-path').splice(1,0,['25格页码索引','25-square page index','第49页黄金之路的页码网格逐行排列如下：'+grid+'。55指封底。按各纸页隐藏线条方向拼接，从最下排中间第12页格子下方进入。','The page 49 grid, read row by row: '+grid+'. 55 refers to the back cover. Assemble fragments and start below the bottom-center square for page 12.']);
 const glyph=markers.find(m=>m.id==='Pu8egJmIHR');
 const code=arrows(glyph.description).split('').join(' ');
 const tower=[
  ['进入字形塔','Entering the Glyph Tower','旧屋盾牌所在区域附近有陈列秘密宝藏的房间；收集至少6件秘密宝藏后，房间中央出现发光传送门，进入字形塔。','A trophy room near the shield room displays secret treasures. At six or more, a glowing portal opens in its center and leads to the Glyph Tower.',['QTR4owAjJg']],
  ['说明书第54页的线索','Page 54 clue','第54页提示从内部观看黄金之路并反向演奏：先将5×5路线用左右镜像翻转，再从中心终点倒序向外读取。字形塔的长指令与直接打开山门的指令不同。','Page 54 hints at reflecting the Golden Path horizontally and tracing it backward from the center to the outside. This gives a different sequence from the Mountain Door code.'],
  ['字形塔完整方向指令','Complete Glyph Tower sequence','站在字形塔内连续输入下列方向。每行末尾直接继续下一行：'+code,'Enter the following sequence inside the Glyph Tower, continuing across line breaks: '+code,['Pu8egJmIHR']],
  ['解谜结果','Puzzle result','成功后塔上符文会变化并呈现游戏外的隐藏网址线索。这属于额外秘密，常规两种结局与说明书全收集无须完成字形塔。','Solving the puzzle changes the tower glyphs to reveal a hidden web-address clue. This optional secret is independent of the two standard endings and manual completion.']
 ];
 pages.push(['glyph-tower','字形塔谜题','Glyph Tower puzzle',tower]);
 related['glyph-tower']=['golden-path','treasures','fairies'];
 related['golden-path']=[...(related['golden-path']||[]),'glyph-tower'];
 related.treasures=[...(related.treasures||[]),'glyph-tower'];
};
