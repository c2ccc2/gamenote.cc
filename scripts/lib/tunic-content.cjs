const groups = require('./tunic-routes.cjs');
groups[0][2].push(['world-map','世界路线图','World route map',[
 ['阅读路线图','Reading the route map','路线图按推荐推进顺序列出区域连接、说明书地图页、前置能力和主要奖励，可直接进入对应流程。游戏允许部分区域提前探索。','The route map shows recommended area connections, manual references, requirements and rewards. Some areas can be explored out of order.'],
 ['三枚钥匙','Three keys','双钟开启封印神殿后，东部金库、环礁与采石场分别通向红、绿、蓝三枚钥匙。全部归还后进入后期流程。','After both bells open the Temple, the Eastern Vault, Atoll and Quarry lead to the red, green and blue keys. Return all three to begin the late game.'],
 ['地图与传送','Maps and warps','在各区域拾取说明书后翻阅对应地图。金色方形平台通过祈祷连接遥远彼岸，夜间部分路线会因侵蚀而阻断。','Read the matching map pages as you discover them. Prayer at golden square platforms connects the Far Shore. Corruption blocks some routes at night.']
]]);
module.exports=groups;
