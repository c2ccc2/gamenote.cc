const runs={
 Ri1a:['向东跑，起终点高度接近。第一次抓花后观察影子的落点，若总是越过短台，把冲刺推迟到下一次离台。','Head east on a mostly level course. Watch where the ghost lands after the first grapple. If you overshoot the short ledge, save Dash for takeoff.'],
 Rk1a:['终点在西南低处。下落时先横移到缺口上方再松开方向，贴墙滑落会拖慢下落速度。最后一段再用冲刺横移。','The finish is down to the southwest. Line up over each gap and release the direction to avoid sliding down the wall. Save Dash for the final crossing.'],
 Rw1a:['终点偏西北。提前盯住转轮上升侧的踏板，借轮缘抬升后抓下一朵花。若错过抓点，下一趟试着晚半拍离轮。','Aim northwest. Ride a rising paddle toward the next flower. If you fall short of grapple range, stay on the wheel a little longer next run.'],
 Rs1a:['重点是向上爬。踩泡后先确认能否直接抓到上层，够不到再蹬墙。若影子在此拉开距离，检查是否在同一高度多踩了一次。','Prioritize height. After a bubble bounce, check for a grapple above before wall jumping. If the ghost pulls away here, look for an extra bounce at the same height.'],
 Rl1a:['终点在西北。入水就调整出水角度，贴岸撞墙时把起冲位置往池心移，出水后再用空中冲刺修正。','The finish lies northwest. Set the exit angle underwater. If you clip the bank, start closer to mid-pool and correct with Dash after surfacing.'],
 Rb1a:['两座石台在地图上几乎同高，先跟影子认清绕行方向。冰杆段提前按住下一跳方向，落杆后立即跳离，避免原地回抓。','Both pedestals sit at almost the same height. Follow the ghost around the bends first. Aim before touching each icy pole and jump off promptly to avoid grabbing it twice.'],
 Rd1a:['终点在东侧。连续抓叶时先看第二片的位置，第一片拉开后就转向下一片。撞刺时先练准离叶角度，再加冲刺。','Aim east. Locate the second leaf before pulling the first, then turn toward it immediately. If you hit spikes, practice the release angle before adding Dash.'],
 Rt1a:['向东北上升。入沙后先调方向再加速，瞄准下一颗沙球中心。若擦边掉下，下一趟提前在沙内转向。','Climb northeast. Steer inside the sand before accelerating toward the center of the next sandball. If you skim its edge, turn earlier underground.']
};
module.exports=(id,t)=>'<p class="ori-race">'+t(...runs[id])+'</p><div class="ori-times" hidden>'+
 [t('目标秒数','Target seconds'),t('个人最佳（秒）','Best seconds')].map(label=>'<label>'+label+' <input type="number" min="0.001" step="0.001" inputmode="decimal"></label>').join('')+
 '<output aria-live="polite"></output></div>';
