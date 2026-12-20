const spots = [
 ['Burg Facility 1','Riquezas Keys 西面海域，Mile Zero Air Station 以西。','West of Riquezas Keys and Mile Zero Air Station.'],
 ['Wrecked Galleon','Abismo Key 正南。','South of Abismo Key.'],
 ['Downed Private Jet','Key Lento 南部桥梁南侧，Abismo Key 东南面。','Southeast of Abismo Key, below the bridge to Key Lento.'],
 ['Coral Farm','Abismo Key 东端向东南出海。','Southeast from the eastern tip of Abismo Key.'],
 ['Nuestra Señora de la Ética Laxa','Abismo Key 东侧，Key Lento 南端西南。','Between eastern Abismo Key and southwest Key Lento.'],
 ['Nuestra Señora de la Noche','Key Lento 最南端东南方向。','Southeast from the southern tip of Key Lento.'],
 ['Sunken Fishing Vessel','Key Lento 南段东南岸外。','Off the southeastern shoreline of southern Key Lento.'],
 ['Nuestra Señora Lujuriosa','Key Lento 南段东南海岸附近。','Close to the southeast coast of southern Key Lento.'],
 ['Urca de Cinco Torres','Key Lento 东南沿岸。','Off Key Lento’s southeast coast.'],
 ['Wrecked Submarine','Key Lento 南部向东远海。','Well offshore east of southern Key Lento.'],
 ['Urca de Santa Sierra','Key Lento 南段以东开放水域。','In deeper water east of southern Key Lento.'],
 ['Burg Facility 5','Key Lento 东侧、沉没潜艇北面。','East of Key Lento and north of the submarine wreck.'],
 ['Sunken Passenger Jet','Key Lento 中部向东远海。','Far offshore east of central Key Lento.'],
 ['Old Shipwreck','Key Lento 中段东侧外海。','Offshore east of the middle of Key Lento.'],
 ['Submerged Fishing Boat','Key Lento 中段东部海域。','Waters east of central Key Lento.'],
 ['Freighter Wreck','Key Lento 中部东岸，靠岸一侧。','Closer to shore off central Key Lento’s east coast.'],
 ['Sunken Helicopter','Key Lento 北段东岸外。','Off the east coast of northern Key Lento.'],
 ['Wrecked Sailing Ship','Shoeless Keys 东南，Key Lento 北部东面。','Southeast of Shoeless Keys and east of northern Key Lento.'],
 ['Sunken Yacht','Key Lento 北端，Shoeless Keys 东南方向。','Off northern Key Lento towards southeast Shoeless Keys.'],
 ['Sailboat Wreck','Corsair Key 东南外海。','Southeast offshore from Corsair Key.'],
 ['Sunken Fighter Plane','Corsair Key 南侧，Shoeless Keys 东面。','South of Corsair Key, east of Shoeless Keys.'],
 ['Nuestra Señora del Ocio','Corsair Key 东南，Island Dreams 剧情潜水点。','Southeast of Corsair Key at the Island Dreams dive site.'],
 ['Underwater Hotel','Key Lento 西北侧海湾，Plunge Masters Deep Sea Chalet 附近。','Just off the bay shore near Plunge Masters Deep Sea Chalet.'],
 ['Trolley Car Reefs','Maroon Key 北面、Key Lento 西侧水域。','North of Maroon Key, west of Key Lento.'],
 ['Burg Facility 4','Riquezas Keys 北面，Leonida Bay 南部外海。','North of Riquezas Keys and south of Leonida Bay.'],
 ['Leonida Bay Carcass','Watson Bay 西侧的海湾近岸。','In Leonida Bay near the western coast of Watson Bay.'],
 ['Bobcat Key Carcass','Henry J Edwards Airport 南边近海。','Offshore south of Henry J Edwards Airport.'],
 ['Aquatic Bones','Bobcat Key 西南开放水域。','Open water southwest of Bobcat Key.'],
 ['Capri Sound Carcass','Capri 西面 Belpoint 岛东南端外海。','Off southeastern Belpoint, west of Capri.'],
 ['Burg Facility 3','Port Gellhorn 西面 Sandbars 西北外海。','Northwest of the Sandbars, west of Port Gellhorn.'],
 ['Selfie Circle','Borrachero Sound，Crude Islands 东南。','Southeast of Crude Islands in Borrachero Sound.'],
 ['Kraken Sculpture','Dalton Island 与 Gloriana Key 向东的外海。','East of Dalton Island and Gloriana Key in the Atlantic.'],
 ['Burg Facility 2','Little Hardin Island 南端东侧海域。','Off the eastern side of southern Little Hardin Island.']
];
const sets = [
 ['Nuestra Señora de la Ética Laxa','Abismo Key 东侧','east of Abismo Key',5,'初始委托','initial contract','5'],
 ['Nuestra Señora de la Noche','Key Lento 南端东南','southeast of Key Lento’s southern tip',7,'初始委托','initial contract','6'],
 ['Urca de Cinco Torres','Key Lento 东南海岸','southeast coast of Key Lento',6,'交付前两组后回访 Kenton','revisit Kenton after the first two sets','9'],
 ['Nuestra Señora Lujuriosa','Key Lento 南段东南近岸','near the southeast shore of southern Key Lento',6,'交付前两组后回访 Kenton','revisit Kenton after the first two sets','8'],
 ['Urca de Santa Sierra','Key Lento 南部以东较远海域','farther east of southern Key Lento',6,'交付前两组后回访 Kenton','revisit Kenton after the first two sets','11'],
 ['Bobcat Dive Site','Bobcat Key 西侧 Leonida Bay 海底','Leonida Bay west of Bobcat Key',6,'完成第三至五组及 Maritime Disputes 后','after sets 3–5 and Maritime Disputes'],
 ['Belpoint Strait','Belpoint 南端之外','off southern Belpoint',5,'完成第三至五组及 Maritime Disputes 后','after sets 3–5 and Maritime Disputes']
];
module.exports = {
  pages:[
    ['underwater','水下探索','Underwater discoveries',spots.map(([name,zh,en],index)=>['dive-'+(index+1),name,zh+' 乘船抵达后穿潜水装备下潜，靠近目标直到探索登记。',en+' Dive with scuba gear and approach until discovery is registered.'])],
    ['kenton','Kenton 寻宝','Kenton treasure sets',sets.map(([name,zh,en,count,unlockZh,unlockEn,discovery],index)=>['set-'+(index+1),name,zh+'。'+unlockZh+'。需用金属探测器找齐 '+count+' 件宝物，地图宝箱卡片可核对进度。',en+'. '+unlockEn+'. Recover all '+count+' treasures using the detector; track them on the purple chest card.',null,null,discovery])]
  ]
};
