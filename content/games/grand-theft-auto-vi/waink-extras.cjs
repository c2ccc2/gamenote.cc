const billboards=[
 ['mariana','Mariana County','Grassrivers 与 North Mariana County 交界、公路中央，Richardson Hunting Supplies 以东。扫描广告牌西面。','Road median east of Richardson Hunting Supplies near the Grassrivers boundary. Scan the west-facing side.'],
 ['vice-dale','Vice-Dale County','Balsero 的 Ron Stop’n’Snack 西北，公路匝道南侧。扫描西面。','Northwest of Balsero’s Ron Stop’n’Snack, south of the ramp. Scan the west side.'],
 ['leonard','Leonard County','Waning Sands，Lake Leonida 东岸、Mount Hailes Club 西北路口附近。广告牌在公路东侧，扫描北面。','Near the northwest corner of Mount Hailes Club on Lake Leonida’s eastern shore. Scan the north side of the board east of the highway.'],
 ['lummox','Lummox County','Grayson 东南、Mount Kalaga National Park 公路西侧。扫描北面。','On the west side of the highway southeast of Grayson near Mount Kalaga. Scan the north side.']
];
const tags=[
 ['Shore Dr','Vice Beach 南端公园边缘。','At the edge of the park on Vice Beach’s southern tip.'],
 ['South Vice Beach','南端公园北几个街区，靠海侧。','A few blocks north of the southern park, on the ocean side.'],
 ['Koko Blvd','Port Vice City 跨海通道连接处。','Near the causeway from Port Vice City.'],
 ['Huevo St','Ocean Beach 靠海湾一侧向内一个街区。','One block inland from the bay side of Ocean Beach.'],
 ['Ocean Beach','离沙滩一个街区的路面。','One block inland from the beach.'],
 ['Grape St','Vice Beach 中部大公园南侧。','Just south of the central park.'],
 ['Portside Ln','与 Starfish Island 相对的海湾侧。','On the bay side facing Starfish Island.'],
 ['Vespucci Island 对岸 / Opposite Vespucci Island','大公园西面，海湾沿岸。','West of the central park, on the bay shore.'],
 ['Cabega St','大公园北端。','At the northern end of the central park.'],
 ['D St','大公园以东数个街区。','A few blocks east of the central park.'],
 ['North Vice Beach','从沙滩向内两个街区。','Two blocks inland from the northern beach.'],
 ['Oleander Blvd','Oldby Island 的街道路面。','Street pavement on Oldby Island.'],
 ['Washington Beach','靠近沙滩的地面。','On the ground near the beach.'],
 ['Washington Beach 井盖 / Manhole','通往南侧桥梁北面，带直升机坪的高楼前井盖。','Manhole in front of the helipad tower just north of the bridge.'],
 ['Mariposa Ave','Washington Beach，Leaf Links 桥附近。','Near the bridge to Leaf Links.']
].map(([name,zh,en],i)=>['tag-'+(i+1),name,zh,en]);
const murals=[
 ['loophole','Loophole Architecture','Rockridge 的 Parlor Apartments，从大厅坐电梯到屋顶，拍摄西侧圆形建筑。','Take the lobby lift to the roof of Parlor Apartments in Rockridge and frame the round structure to the west.'],
 ['theater','Compliance Theater','Downtown 剧院屋顶，搭电梯或直升机抵达，登南侧天线俯拍。','Reach the theater roof by lift or helicopter, then climb the southern antenna to photograph the roof below.'],
 ['extraction','Extraction Service','Downtown New Quay Plaza，乘电梯登楼，从屋顶西北角拍西侧下方屋面。','Use the lift at New Quay Plaza and photograph the lower western roof from the northwest corner.'],
 ['privatized','Privatized Pains Socialized Gains','Ocean Beach 的 Effluvia Bar 西北人行道，拍摄东南停车楼下的画作。','Stand northwest of Effluvia Bar and photograph the artwork beneath the parking garage to the southeast.'],
 ['terms','You Signed the Terms & Conditions','Crosstown Mule City Line 站南侧人行道，等彩绘列车停稳后再拍。若提示重试，留在站南侧等下一趟彩绘列车，空站台不计数。','Wait on the pavement south of Crosstown Mule City Line until the painted train stops. If prompted to retry, wait for the next painted train. An empty platform does not count.']
];
module.exports=[['waink-billboards','Peewees 广告牌','Peewees billboards',billboards],['waink-tags','No Flusher 涂鸦','No Flusher tags',tags],['murals','1010 壁画与跑车','1010 murals and car',murals]];
