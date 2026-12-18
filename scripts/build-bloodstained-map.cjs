// Builds the Bloodstained interactive map for GAME NOTE.
//
// Upstream data (louh/bloodstained-map, GPL-3.0) is vendored as
// content/games/bloodstained-ritual-of-the-night/map-upstream.json so the
// build never needs the network. Chinese display names live in
// map-translations.zh.json.
//
// The upstream artwork is an 8192x4096 raster drawn on a standard Web
// Mercator tile grid at zoom 5, so raster pixels are zoom-5 world pixels.
// The conversion below mirrors Leaflet's own EPSG3857 pointToLatLng
// (SphericalMercator + Transformation) so markers land exactly on the tiles.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const cheerio = require('cheerio');
const language = require('./lib/classic-language.cjs');

const root = path.resolve(__dirname, '..');
const slug = 'bloodstained-ritual-of-the-night';
const origin = 'https://gamenote.cc';
const contentDir = path.join(root, 'content/games', slug);
const assetDir = path.join(root, 'assets/bloodstained-map');

const upstream = JSON.parse(fs.readFileSync(path.join(contentDir, 'map-upstream.json'), 'utf8'));
const zh = JSON.parse(fs.readFileSync(path.join(contentDir, 'map-translations.zh.json'), 'utf8'));

const R = 6378137;                       // EPSG3857 sphere radius
const ZOOM = 5;                         // zoom level the 8192px raster belongs to
const WORLD = 256 * Math.pow(2, ZOOM);  // 8192 world pixels at that zoom
const GRID = upstream.grid;
const RASTER = upstream.raster;

/* ------------------------------------------------------------------ *
 * Coordinate helpers
 * ------------------------------------------------------------------ */

// Leaflet CRS.EPSG3857.pointToLatLng, reproduced exactly.
function pixelToLatLng(px, py) {
  const a = 0.5 / (Math.PI * R);
  const x = (px / WORLD - 0.5) / a;
  const y = (py / WORLD - 0.5) / -a;
  return {
    lat: (2 * Math.atan(Math.exp(y / R)) - Math.PI / 2) * 180 / Math.PI,
    lng: x * 180 / (Math.PI * R)
  };
}

// Inverse of the above; used to verify every marker round-trips.
function latLngToPixel(lat, lng) {
  const d = Math.PI / 180;
  const sin = Math.sin(lat * d);
  const mx = R * lng * d;
  const my = R * Math.log((1 + sin) / (1 - sin)) / 2;
  const a = 0.5 / (Math.PI * R);
  return { x: WORLD * (a * mx + 0.5), y: WORLD * (-a * my + 0.5) };
}

const gridX = (x) => GRID.baseX + x * GRID.width;
const gridY = (y) => GRID.baseY + y * GRID.height;

// Point in polygon, used to label every marker with the region it sits in.
function pointInRing(px, py, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if ((yi > py) !== (yj > py) && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

// A room is one grid cell; upstream stores an optional sub-cell offset.
function roomPixel(room, offset) {
  const m = offset || [0.5, 0.5];
  const left = gridX(room[0]);
  const right = gridX(room[0] + 1);
  const top = gridY(room[1]);
  const bottom = gridY(room[1] + 1);
  return { x: left + m[0] * (right - left), y: top + m[1] * (bottom - top) };
}

/* ------------------------------------------------------------------ *
 * Naming helpers
 * ------------------------------------------------------------------ */

const slugify = (value) => String(value || '')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

// The upstream item name objects carry a German name too; only English is used.
const en = (value) => (value && typeof value === 'object' ? value.en : value) || '';

const CHEST_LABEL = {
  'CHEST.WOODEN': ['木箱', 'Wooden chest'],
  'CHEST.GREEN': ['绿箱', 'Green chest'],
  'CHEST.RED': ['红箱', 'Red chest'],
  'CHEST.BLUE': ['蓝箱', 'Blue chest'],
  'HIDDEN.WALL': ['破墙隐藏物', 'Breakable wall']
};

const ROOM_LABEL = {
  VISIBLE: ['可见', 'Visible'],
  'HIDDEN.BELL': ['敲钟隐藏点', 'Bell hidden point'],
  'HIDDEN.WALL': ['破墙隐藏点', 'Breakable wall'],
  'HIDDEN.OFFSCREEN': ['画面外隐藏点', 'Off-screen hidden point']
};

const DEMON_CATEGORY = {
  boss: 'demon-boss',
  'secret boss': 'demon-secret'
};

const MISC_CATEGORY = {
  NPC: 'misc-npc',
  Chest: 'misc-chest',
  Upgrade: 'misc-upgrade',
  'Bonus room': 'misc-bonus'
};

const SHARD_CATEGORY = {
  CONJURE: 'shard-conjure',
  PASSIVE: 'shard-passive',
  DIRECTIONAL: 'shard-directional',
  MANIPULATIVE: 'shard-manipulative',
  FAMILIAR: 'shard-familiar',
  SKILL: 'shard-skill'
};

const ITEM_CATEGORY = {
  Material: 'item-material',
  Ingredient: 'item-ingredient',
  Supplies: 'item-supplies',
  Bullets: 'item-bullets',
  Weapon: 'item-weapon',
  'Head Armor': 'item-head',
  'Body Armor': 'item-body',
  Accessory: 'item-accessory',
  Scarf: 'item-scarf',
  Tome: 'item-tome',
  'Key Item': 'item-key',
  Nonexistent: 'item-other'
};

// Guide pages the marker popup can link to.
const GUIDE = {
  demons: '/games/' + slug + '/demons.html',
  items: '/games/' + slug + '/items.html',
  chests: '/games/' + slug + '/chests.html',
  hiddenRooms: '/games/' + slug + '/hidden-rooms.html',
  shards: '/games/' + slug + '/shard-archive.html',
  quests: '/games/' + slug + '/quests.html',
  secrets: '/games/' + slug + '/secrets.html',
  travel: '/games/' + slug + '/travel.html'
};

// Upstream area id -> guide page for that region.
const AREA_GUIDE = {
  0: '/games/' + slug + '/region-galleon-minerva.html',
  1: '/games/' + slug + '/region-arvantville.html',
  2: '/games/' + slug + '/region-entrance.html',
  3: '/games/' + slug + '/region-garden-of-silence.html',
  4: '/games/' + slug + '/region-dian-cecht-cathedral.html',
  5: '/games/' + slug + '/region-towers-of-twin-dragons.html',
  6: '/games/' + slug + '/region-livre-ex-machina.html',
  7: '/games/' + slug + '/region-bridge-of-evil.html',
  8: '/games/' + slug + '/region-underground-sorcery-lab.html',
  9: '/games/' + slug + '/region-forbidden-underground-waterway.html',
  10: '/games/' + slug + '/region-hidden-desert.html',
  11: '/games/' + slug + '/region-secret-sorcery-lab.html',
  12: '/games/' + slug + '/region-hellfire-cavern.html',
  13: '/games/' + slug + '/region-oriental-sorcery-lab.html',
  14: '/games/' + slug + '/region-hall-of-termination.html',
  15: '/games/' + slug + '/region-den-of-behemoths.html',
  16: '/games/' + slug + '/region-glacial-tomb.html',
  17: '/games/' + slug + '/secrets.html#step-2'
};

const DEMON_LABEL = {
  boss: ['首领', 'Boss'],
  'secret boss': ['隐藏首领', 'Secret boss']
};

/* ------------------------------------------------------------------ *
 * Collect entries and markers
 * ------------------------------------------------------------------ */

const entries = [];
const markers = [];
const areas = [];

const entryByKey = new Map();
const usedIds = new Set();
function addEntry(entry) {
  // Upstream repeats a few names (for example two "Schedar" entries), so the
  // generated id has to stay unique.
  let id = entry.id;
  let suffix = 2;
  while (usedIds.has(id)) {
    id = entry.id + '-' + suffix;
    suffix += 1;
  }
  entry.id = id;
  usedIds.add(id);
  entryByKey.set(entry.kind + ':' + entry.nameEn, entry);
  entries.push(entry);
  return entry;
}

// ---- areas -------------------------------------------------------
for (const area of upstream.areas) {
  const nameEn = en(area.name);
  const label = zh.areas[nameEn];
  assert(label, 'Missing Chinese area name: ' + nameEn);
  const ring = area.geo.geometry.coordinates[0].map(([px, py]) => {
    const { lat, lng } = pixelToLatLng(px, py);
    return [lat, lng];
  });
  areas.push({
    id: area.id,
    nameEn,
    guide: AREA_GUIDE[area.id] || '',
    ring
  });
}
const areaById = new Map(areas.map((area) => [area.id, area]));

// Region lookup by geometry, so every marker gets the region it actually sits in.
const areaRings = new Map(upstream.areas.map((area) => [area.id, area.geo.geometry.coordinates]));
function areaAt(px, py) {
  for (const [id, rings] of areaRings) {
    if (rings.some((ring) => pointInRing(px, py, ring))) return id;
  }
  return null;
}

// The guide's demon page only lists the demons it documents, so only link the
// anchors that really exist there.
const demonAnchors = new Set();
const demonsPage = path.join(root, 'games', slug, 'demons', 'index.html');
if (fs.existsSync(demonsPage)) {
  const demonsHtml = fs.readFileSync(demonsPage, 'utf8');
  for (const match of demonsHtml.matchAll(/id="demon-(\d{3})"/g)) demonAnchors.add(match[1]);
}
const demonGuide = (number) => {
  const id = String(number).padStart(3, '0');
  return demonAnchors.has(id) ? GUIDE.demons + '#demon-' + id : GUIDE.demons;
};

// ---- demons ------------------------------------------------------
const demonsByNumber = new Map();
for (const demon of upstream.demons) {
  const nameEn = en(demon.name);
  const label = zh.demons[nameEn];
  assert(label, 'Missing Chinese demon name: ' + nameEn);
  const category = DEMON_CATEGORY[demon.type] || 'demon-normal';
  const entry = addEntry({
    id: 'demon-' + demon.number,
    kind: 'demon',
    nameEn,
    label,
    category,
    number: demon.number,
    areaIds: (demon.areas || []).slice(),
    placements: 0,
    guide: demonGuide(demon.number),
    detail: demon.type ? { zh: DEMON_LABEL[demon.type][0], en: DEMON_LABEL[demon.type][1] } : null,
    dropRate: null
  });
  demonsByNumber.set(demon.number, entry);
  (demon.rooms || []).forEach((room, index) => {
    const point = roomPixel(room.coords, room.marker);
    const { lat, lng } = pixelToLatLng(point.x, point.y);
    const id = entry.id + (index ? '-' + (index + 1) : '');
    markers.push({
      id,
      entry: entry.id,
      group: 'demon',
      category,
      lat,
      lng,
      px: point.x,
      py: point.y,
      area: typeof room.area === 'number' ? room.area : (demon.areas || [])[0] ?? null,
      room: room.coords,
      note: null
    });
    entry.placements += 1;
  });
}

// ---- items -------------------------------------------------------
const SHOP_NPC = { room: [19, 27], entry: 'misc-dominique' };
const ALCHEMY_NPC = { room: [21, 27], entry: 'misc-johannes' };

for (const item of upstream.items) {
  const nameEn = en(item.name);
  const label = zh.items[nameEn];
  assert(label, 'Missing Chinese item name: ' + nameEn);
  const category = ITEM_CATEGORY[item.type] || 'item-other';
  const entry = addEntry({
    id: 'item-' + slugify(nameEn),
    kind: 'item',
    nameEn,
    label,
    category,
    areaIds: [],
    placements: 0,
    guide: GUIDE.items,
    detail: null,
    item: {
      type: item.type,
      subtype: item.subtype || '',
      shop: item.shop ? { price: item.shop.price, craft: !!item.shop.craft } : null,
      alchemy: item.alchemy ? (item.alchemy.recipe || null) : null,
      description: en(item.description) || '',
      drops: (item.demons || []).map((drop) => ({ id: drop.id, rate: drop.drop_rate })),
      farm: !!item.farm,
      cook: !!item.cook,
      quest: item.quest ? item.quest.npc : null
    }
  });
  entry.guide=GUIDE.items+'#'+entry.id;
  (item.chests || []).forEach((chest, index) => {
    if (!chest.room) return;
    const point = roomPixel(chest.room, chest.marker);
    const { lat, lng } = pixelToLatLng(point.x, point.y);
    const id = entry.id + (index ? '-' + (index + 1) : '');
    markers.push({
      id,
      entry: entry.id,
      group: 'item',
      category,
      lat,
      lng,
      px: point.x,
      py: point.y,
      area: typeof chest.area === 'number' ? chest.area : null,
      room: chest.room,
      note: chest.type || null
    });
    entry.placements += 1;
    if (typeof chest.area === 'number' && !entry.areaIds.includes(chest.area)) entry.areaIds.push(chest.area);
  });
}

// ---- misc --------------------------------------------------------
for (const misc of upstream.misc) {
  const nameEn = en(misc.name);
  const label = zh.misc[nameEn];
  assert(label, 'Missing Chinese misc name: ' + nameEn);
  const category = MISC_CATEGORY[misc.type] || 'misc-secret';
  const entry = addEntry({
    id: 'misc-' + slugify(nameEn),
    kind: 'misc',
    nameEn,
    label,
    category,
    areaIds: [],
    placements: 0,
    guide: misc.type === 'NPC' ? GUIDE.quests
      : (misc.type === 'Chest' ? GUIDE.chests
        : (misc.type === 'Upgrade' ? GUIDE.items : GUIDE.hiddenRooms)),
    detail: null,
    miscType: misc.type || ''
  });
  entry.relatedGuide=entry.guide;
  entry.guide='/games/'+slug+'/collectible-points.html#'+entry.id;
  (misc.rooms || []).forEach((room, index) => {
    const point = roomPixel(room.coords, room.marker);
    const { lat, lng } = pixelToLatLng(point.x, point.y);
    const id = entry.id + (index ? '-' + (index + 1) : '');
    markers.push({
      id,
      entry: entry.id,
      group: 'misc',
      category,
      lat,
      lng,
      px: point.x,
      py: point.y,
      area: typeof room.area === 'number' ? room.area : null,
      room: room.coords,
      note: room.type || null
    });
    entry.placements += 1;
    if (typeof room.area === 'number' && !entry.areaIds.includes(room.area)) entry.areaIds.push(room.area);
  });
}

// ---- shards ------------------------------------------------------
for (const shard of upstream.shards) {
  const nameEn = en(shard.name);
  const label = zh.shards[nameEn];
  assert(label, 'Missing Chinese shard name: ' + nameEn);
  const category = SHARD_CATEGORY[shard.type] || 'shard-conjure';
  const entry = addEntry({
    id: 'shard-' + slugify(nameEn),
    kind: 'shard',
    nameEn,
    label,
    category,
    areaIds: [],
    placements: 0,
    guide: GUIDE.shards,
    detail: null,
    shard: {
      type: shard.type,
      drops: (shard.demons || []).map((drop) => ({ id: drop.id, rate: drop.drop_rate }))
    }
  });
  entry.guide=GUIDE.shards+'#'+entry.id;
  (shard.rooms || []).forEach((room, index) => {
    // Shard rooms are plain [x, y] coordinate pairs.
    const point = roomPixel(room);
    const { lat, lng } = pixelToLatLng(point.x, point.y);
    const id = entry.id + (index ? '-' + (index + 1) : '');
    markers.push({
      id,
      entry: entry.id,
      group: 'shard',
      category,
      lat,
      lng,
      px: point.x,
      py: point.y,
      area: null,
      room: room,
      note: null
    });
    entry.placements += 1;
  });
}

// ---- verification ------------------------------------------------
// Region labels come from the geometry, so the map matches the upstream shapes.
const markersByEntryId = new Map();
for (const marker of markers) {
  const found = areaAt(marker.px, marker.py);
  if (found != null) marker.area = found;
  if (!markersByEntryId.has(marker.entry)) markersByEntryId.set(marker.entry, []);
  markersByEntryId.get(marker.entry).push(marker);
}
for (const entry of entries) {
  const list = markersByEntryId.get(entry.id) || [];
  const ids = [];
  for (const marker of list) {
    if (marker.area != null && !ids.includes(marker.area)) ids.push(marker.area);
  }
  if (ids.length) entry.areaIds = ids;
}

const totalMarkers = markers.length;
assert(totalMarkers === 821, 'Expected 821 map markers, got ' + totalMarkers);
for (const marker of markers) {
  assert(marker.px >= 0 && marker.px <= RASTER.width, 'Marker outside raster: ' + marker.id);
  assert(marker.py >= 0 && marker.py <= RASTER.height, 'Marker outside raster: ' + marker.id);
  const back = latLngToPixel(marker.lat, marker.lng);
  assert(Math.abs(back.x - marker.px) < 1e-6 && Math.abs(back.y - marker.py) < 1e-6,
    'Coordinate round-trip failed for ' + marker.id);
}

/* ------------------------------------------------------------------ *
 * Locale payload
 * ------------------------------------------------------------------ */

const CATEGORY_LABELS = {
  zh: {
    'area-outline': '区域轮廓',
    'demon-normal': '普通怪物',
    'demon-boss': '首领',
    'demon-secret': '隐藏首领',
    'item-material': '材料',
    'item-ingredient': '食材',
    'item-supplies': '补给与料理',
    'item-bullets': '弹药',
    'item-weapon': '武器',
    'item-head': '头部防具',
    'item-body': '身体防具',
    'item-accessory': '饰品',
    'item-scarf': '围巾',
    'item-tome': '魔导书',
    'item-key': '关键道具',
    'item-other': '其他条目',
    'misc-npc': 'NPC',
    'misc-chest': '宝箱',
    'misc-upgrade': '能力上限',
    'misc-bonus': '奖励房',
    'misc-secret': '隐藏房间与书架',
    'shard-conjure': '召唤碎片',
    'shard-passive': '被动碎片',
    'shard-directional': '方向碎片',
    'shard-manipulative': '操作碎片',
    'shard-familiar': '使魔碎片',
    'shard-skill': '技能碎片'
  },
  en: {
    'area-outline': 'Area outlines',
    'demon-normal': 'Regular demons',
    'demon-boss': 'Bosses',
    'demon-secret': 'Secret bosses',
    'item-material': 'Materials',
    'item-ingredient': 'Ingredients',
    'item-supplies': 'Supplies and food',
    'item-bullets': 'Bullets',
    'item-weapon': 'Weapons',
    'item-head': 'Head armor',
    'item-body': 'Body armor',
    'item-accessory': 'Accessories',
    'item-scarf': 'Scarves',
    'item-tome': 'Tomes',
    'item-key': 'Key items',
    'item-other': 'Other entries',
    'misc-npc': 'NPCs',
    'misc-chest': 'Chests',
    'misc-upgrade': 'Stat upgrades',
    'misc-bonus': 'Bonus rooms',
    'misc-secret': 'Secret rooms and bookcases',
    'shard-conjure': 'Conjure shards',
    'shard-passive': 'Passive shards',
    'shard-directional': 'Directional shards',
    'shard-manipulative': 'Manipulative shards',
    'shard-familiar': 'Familiar shards',
    'shard-skill': 'Skill shards'
  }
};

const GROUP_LABELS = {
  zh: { demon: '怪物', item: '道具与宝箱', misc: '隐藏与收集点', shard: '碎片' },
  en: { demon: 'Demons', item: 'Items and chests', misc: 'Secrets and collectibles', shard: 'Shards' }
};

const STRINGS = {
  zh: {
    title: '交互式地图',
    searchTitle: '搜索',
    searchPlaceholder: '搜索道具、怪物、碎片或隐藏点…',
    searchLabel: '在地图中搜索',
    searchEmpty: '没有找到匹配的条目',
    searchResults: '找到 {count} 条与「{query}」相关的结果',
    searchMore: '还有 {count} 条未显示',
    shopHint: '{name} 可在阿文特村多米尼克的商店购买',
    alchemyHint: '{name} 可在阿文特村约翰内斯的炼金台制作',
    noPlacement: '这个条目在地图上没有标出具体位置',
    layersTitle: '图层',
    showAll: '全部显示',
    hideAll: '全部隐藏',
    reset: '重置视野',
    loading: '正在加载地图…',
    places: '地图点',
    place: '地图点',
    area: '区域',
    areas: '区域',
    demon: '怪物',
    item: '道具',
    misc: '收集点',
    shard: '碎片',
    noArea: '—',
    guide: '查看攻略',
    chestWooden: '木箱',
    chestGreen: '绿箱',
    chestRed: '红箱',
    chestBlue: '蓝箱',
    chestWall: '破墙隐藏物',
    roomVisible: '可见',
    roomBell: '敲钟隐藏点',
    roomWall: '破墙隐藏点',
    roomOffscreen: '画面外隐藏点',
    shop: '商店',
    alchemy: '炼金',
    cooking: '烹饪',
    farm: '农场',
    quest: '委托',
    drop: '掉落',
    number: '编号',
    total: '共 {count} 个地图点',
    entryCount: '{count} 个条目',
    inArea: '区域',
    openOriginal: '打开上游地图 ↗'
  },
  en: {
    title: 'Interactive map',
    searchTitle: 'Search',
    searchPlaceholder: 'Search an item, demon, shard or secret…',
    searchLabel: 'Search the map',
    searchEmpty: 'No matching entry',
    searchResults: '{count} results for “{query}”',
    searchMore: '{count} more not shown',
    shopHint: '{name} is sold at Dominique’s shop in Arvantville',
    alchemyHint: '{name} is crafted at Johannes’ bench in Arvantville',
    noPlacement: 'This entry has no position marked on the map',
    layersTitle: 'Layers',
    showAll: 'Show all',
    hideAll: 'Hide all',
    reset: 'Reset view',
    loading: 'Loading map…',
    places: 'map points',
    place: 'map point',
    area: 'Area',
    areas: 'Areas',
    demon: 'Demon',
    item: 'Item',
    misc: 'Collectible',
    shard: 'Shard',
    noArea: '—',
    guide: 'Open the guide',
    chestWooden: 'Wooden chest',
    chestGreen: 'Green chest',
    chestRed: 'Red chest',
    chestBlue: 'Blue chest',
    chestWall: 'Breakable wall',
    roomVisible: 'Visible',
    roomBell: 'Bell hidden point',
    roomWall: 'Breakable wall',
    roomOffscreen: 'Off-screen hidden point',
    shop: 'Shop',
    alchemy: 'Alchemy',
    cooking: 'Cooking',
    farm: 'Farm',
    quest: 'Quest',
    drop: 'Drops',
    number: 'No.',
    total: '{count} map points in total',
    entryCount: '{count} entries',
    inArea: 'Area',
    openOriginal: 'Open the upstream map ↗'
  }
};

// Per-locale names for every entry and area.
function buildLocale(locale) {
  const labels = {};
  for (const entry of entries) {
    labels[entry.id] = locale === 'zh' ? entry.label : entry.nameEn;
  }
  const areaNames = {};
  for (const area of areas) areaNames[area.id] = locale === 'zh' ? zh.areas[area.nameEn] : area.nameEn;
  return { strings: STRINGS[locale], groups: GROUP_LABELS[locale], categories: CATEGORY_LABELS[locale], labels, areaNames };
}

// Shared, language independent entry facts.
const entryFacts = {};
for (const entry of entries) {
  const flags = [];
  if (entry.item && entry.item.shop) flags.push('shop');
  if (entry.item && entry.item.alchemy) flags.push('alchemy');
  if (entry.item && entry.item.cook) flags.push('cook');
  if (entry.item && entry.item.farm) flags.push('farm');
  entryFacts[entry.id] = {
    nameEn: entry.nameEn,
    category: entry.category,
    kind: entry.kind,
    number: entry.number || null,
    placements: entry.placements,
    guide: entry.guide,
    flags: flags.join(',')
  };
}

// Rounded to roughly a centimetre on the ground, which keeps the payload small.
const round = (value) => Math.round(value * 1e6) / 1e6;

const payload = {
  config: {
    zoom: ZOOM,
    minZoom: upstream.tiles.minZoom,
    maxZoom: upstream.tiles.maxZoom,
    raster: RASTER,
    grid: GRID,
    // Leaflet swaps {r} for "@2x" on retina displays.
    tileUrl: '/assets/bloodstained-map/tiles/{z}/{x}/{y}{r}.webp'
  },
  areas,
  entries: entryFacts,
  markers: markers.map((marker) => ({
    id: marker.id,
    entry: marker.entry,
    group: marker.group,
    category: marker.category,
    lat: round(marker.lat),
    lng: round(marker.lng),
    area: marker.area,
    note: marker.note
  })),
  locales: { zh: buildLocale('zh'), en: buildLocale('en') },
  totals: { markers: totalMarkers, entries: entries.length, areas: areas.length }
};

fs.mkdirSync(assetDir, { recursive: true });
fs.writeFileSync(path.join(assetDir, 'markers.js'), 'window.GAMENOTE_BSMAP=' + JSON.stringify(payload) + ';\n');

console.log(`Wrote ${path.join(assetDir, 'markers.js')} (${totalMarkers} markers, ${entries.length} entries, ${areas.length} areas)`);

/* ------------------------------------------------------------------ *
 * Static pages
 *
 * The guide rules require the readable body to live in the published
 * HTML, so the page carries the full marker index as ordinary tables.
 * JavaScript only adds the interactive map on top of that.
 * ------------------------------------------------------------------ */

const { schema, breadcrumb, escape } = require('../assets/routes.js');

const COPY = {
  zh: {
    lang: 'zh-CN',
    game: '血污：夜之仪式',
    title: '交互式地图',
    description: '《血污：夜之仪式》交互式地图：821 个怪物、道具、隐藏点与碎片标记点，按区域和分类筛选，支持中英文名称搜索。',
    guideHome: '攻略主页',
    siteHome: '网站主页',
    languageLink: 'English',
    monsters: '怪物图鉴',
    items: '道具图鉴',
    shards: '碎片图鉴',
    searchTitle: '搜索',
    searchPlaceholder: '搜索道具、怪物、碎片或隐藏点…',
    searchLabel: '在地图中搜索',
    layersTitle: '图层',
    showAll: '全部显示',
    hideAll: '全部隐藏',
    reset: '重置视野',
    loading: '正在加载地图…',
    aboutTitle: '地图说明',
    about1: '这张地图覆盖全图 821 个标记点：怪物 502 个、宝箱里的道具 140 个、隐藏房间与收集点 174 个、碎片 5 个。左侧可以按中文名或英文名搜索，也能逐类显示或隐藏图层。',
    about2: '底图是 8192×4096 的像素栅格图，按 zoom 5 的标准墨卡托网格切块。标记点先由房间网格换算成栅格像素，再换算成经纬度，因此每个点都精确落在底图的对应格子上。',
    about3: '本页汇总地图区域和标记分类，各类详细资料可通过对应图鉴入口查看。',
    areasTitle: '区域一览',
    statsTitle: '标记统计',
    listTitle: '地图标记总览',
    demonTitle: '怪物',
    itemTitle: '道具',
    miscTitle: '隐藏与收集点',
    shardTitle: '碎片',
    colName: '名称',
    colEnglish: '英文名',
    colCategory: '分类',
    colArea: '区域',
    colPoints: '地图点',
    colSource: '获取方式',
    colNumber: '编号',
    colType: '类型',
    colDrop: '掉落',
    guideLink: '查看攻略',
    noArea: '—',
    noPoints: '未标注',
    shop: '商店',
    shopCraft: '商店可制作',
    alchemy: '炼金',
    cooking: '烹饪',
    farm: '农场',
    quest: '委托',
    chest: '宝箱',
    drop: '掉落',
    unknown: '—',
    creditTitle: '资料来源与授权',
    credit1: '底图由 LadyNyaako 绘制，游戏画面版权归 ArtPlay / 505 Games 所有。',
    credit2: '标记数据来自开源项目 louh/bloodstained-map（GPL-3.0），本页在站内重新实现并补齐中文名称，本站同样以 GPL-3.0 发布。',
    credit3: '中文名称优先复用本站攻略库的既有译名，其余按游戏内官方中文与中文社区习惯补译。',
    upstream: '打开上游地图 ↗',
    totalMarkers: '全图共 {count} 个标记点',
    groupDemon: '怪物',
    groupItem: '道具与宝箱',
    groupMisc: '隐藏与收集点',
    groupShard: '碎片'
  },
  en: {
    lang: 'en',
    game: 'Bloodstained: Ritual of the Night',
    title: 'Interactive map',
    description: 'Interactive map for Bloodstained: Ritual of the Night with 821 demon, item, secret and shard markers, filterable by region and category.',
    guideHome: 'Guide home',
    siteHome: 'Site home',
    languageLink: '简体中文',
    monsters: 'Demon index',
    items: 'Item archive',
    shards: 'Shard archive',
    searchTitle: 'Search',
    searchPlaceholder: 'Search an item, demon, shard or secret…',
    searchLabel: 'Search the map',
    layersTitle: 'Layers',
    showAll: 'Show all',
    hideAll: 'Hide all',
    reset: 'Reset view',
    loading: 'Loading map…',
    aboutTitle: 'About this map',
    about1: 'The map covers all 821 markers in the game: 502 demon positions, 140 item chests, 174 secrets and collectibles, and 5 shard positions. Search by Chinese or English name in the panel and switch layers on and off.',
    about2: 'The artwork is an 8192×4096 pixel raster tiled on a standard zoom 5 Mercator grid. Each marker is converted from its room grid to raster pixels and then to coordinates, so every point sits exactly on its tile.',
    about3: 'The full marker index is written into the page below, so it stays readable with JavaScript disabled and links straight to the matching guide page.',
    areasTitle: 'Regions',
    statsTitle: 'Marker totals',
    listTitle: 'Map marker overview',
    demonTitle: 'Demons',
    itemTitle: 'Items',
    miscTitle: 'Secrets and collectibles',
    shardTitle: 'Shards',
    colName: 'Name',
    colEnglish: 'English name',
    colCategory: 'Category',
    colArea: 'Region',
    colPoints: 'Map points',
    colSource: 'Obtained by',
    colNumber: 'No.',
    colType: 'Type',
    colDrop: 'Drops from',
    guideLink: 'Open the guide',
    noArea: '—',
    noPoints: 'Not placed',
    shop: 'Shop',
    shopCraft: 'Shop, craftable',
    alchemy: 'Alchemy',
    cooking: 'Cooking',
    farm: 'Farm',
    quest: 'Quest',
    chest: 'Chest',
    drop: 'Drops',
    unknown: '—',
    creditTitle: 'Sources and licence',
    credit1: 'The map artwork was drawn by LadyNyaako. Game imagery belongs to ArtPlay and 505 Games.',
    credit2: 'The marker data comes from the open source project louh/bloodstained-map (GPL-3.0). This page reimplements it with Chinese names added, and GAME NOTE publishes it under the same licence.',
    credit3: 'Chinese names reuse the wording already used in this guide wherever possible; the rest follow the in-game Chinese release and community usage.',
    upstream: 'Open the upstream map ↗',
    totalMarkers: '{count} markers in total',
    groupDemon: 'Demons',
    groupItem: 'Items and chests',
    groupMisc: 'Secrets and collectibles',
    groupShard: 'Shards'
  }
};

const UPSTREAM_URL = 'https://bloodstainedmap.netlify.app/';
const SOURCE_URL = 'https://github.com/louh/bloodstained-map';

function groupEntries(kind) {
  return entries.filter((entry) => entry.kind === kind);
}

function areaNamesOf(entry, locale) {
  if (!entry.areaIds || !entry.areaIds.length) return COPY[locale].noArea;
  return entry.areaIds.map((id) => {
    const area = areaById.get(id);
    if (!area) return '';
    return locale === 'zh' ? zh.areas[area.nameEn] : area.nameEn;
  }).filter(Boolean).join('、');
}

function itemSourceText(entry, locale) {
  const c = COPY[locale];
  const item = entry.item;
  if (!item) return c.unknown;
  const parts = [];
  if (item.shop) parts.push(item.shop.craft ? c.shopCraft : c.shop + ' ' + item.shop.price + 'G');
  if (item.alchemy) parts.push(c.alchemy);
  if (item.cook) parts.push(c.cooking);
  if (item.farm) parts.push(c.farm);
  if (item.quest) parts.push(c.quest);
  if (item.drops && item.drops.length) {
    const names = item.drops.map((drop) => {
      const demon = demonsByNumber.get(drop.id);
      if (!demon) return '';
      return locale === 'zh' ? demon.label : demon.nameEn;
    }).filter(Boolean);
    if (names.length) parts.push(c.drop + '：' + names.join('、'));
  }
  if (entry.placements) parts.push(c.chest);
  return parts.length ? parts.join(' · ') : c.unknown;
}

function table(headers, rows) {
  if (!rows.length) return '';
  let html = '<div class="bsmap-table-wrap"><table><thead><tr>';
  headers.forEach((header) => { html += '<th>' + escape(header) + '</th>'; });
  html += '</tr></thead><tbody>';
  rows.forEach((cells) => {
    html += '<tr>';
    cells.forEach((cell) => { html += '<td>' + cell + '</td>'; });
    html += '</tr>';
  });
  html += '</tbody></table></div>';
  return html;
}

function guideCell(href, label) {
  return href ? '<a href="' + escape(href) + '" target="_blank" rel="noopener noreferrer">' + escape(label) + '</a>' : '';
}

function renderPage(locale) {
  const c = COPY[locale];
  const prefix = locale === 'en' ? '/en' : '';
  const url = prefix + '/games/' + slug + '/interactive-map.html';
  const zhUrl = '/games/' + slug + '/interactive-map.html';
  const enUrl = '/en/games/' + slug + '/interactive-map.html';
  const crumbs = [
    { label: 'GAME NOTE', href: prefix + '/' },
    { label: locale === 'en' ? 'Guides' : '攻略', href: prefix + '/games.html' },
    { label: c.game, href: prefix + '/games/' + slug + '.html' },
    { label: c.title, href: url }
  ];
  // Cache bust on everything the page pulls in, not just the data payload.
  const version = require('node:crypto')
    .createHash('sha1')
    .update(JSON.stringify(payload))
    .update(fs.readFileSync(path.join(assetDir, 'map.css'), 'utf8'))
    .update(fs.readFileSync(path.join(assetDir, 'map.js'), 'utf8'))
    .digest('hex')
    .slice(0, 10);

  // Region table
  const areaRows = areas.map((area) => {
    const count = markers.filter((marker) => marker.area === area.id).length;
    const label = locale === 'zh' ? zh.areas[area.nameEn] : area.nameEn;
    return [
      escape(label),
      escape(area.nameEn),
      '<span class="num">' + count + '</span>',
      guideCell(area.guide, c.guideLink)
    ];
  });

  // Category table
  const statsRows = [];
  for (const category of Object.keys(CATEGORY_LABELS[locale])) {
    if (category === 'area-outline') continue;
    const count = markers.filter((marker) => marker.category === category).length;
    const entriesCount = entries.filter((entry) => entry.category === category).length;
    if (!count && !entriesCount) continue;
    statsRows.push([
      escape(CATEGORY_LABELS[locale][category]),
      '<span class="num">' + count + '</span>',
      '<span class="num">' + entriesCount + '</span>'
    ]);
  }

  // Entry tables
  const demonRows = groupEntries('demon').map((entry) => {
    const number = String(entry.number).padStart(3, '0');
    return [
      escape(number),
      escape(locale === 'zh' ? entry.label : entry.nameEn),
      escape(entry.nameEn),
      escape(areaNamesOf(entry, locale)),
      '<span class="num">' + entry.placements + '</span>',
      guideCell(entry.guide, c.guideLink)
    ];
  });

  const itemRows = groupEntries('item').map((entry) => {
    const category = locale === 'zh'
      ? (ITEM_CATEGORY[entry.item.type] ? CATEGORY_LABELS.zh[ITEM_CATEGORY[entry.item.type]] : entry.item.type)
      : (ITEM_CATEGORY[entry.item.type] ? CATEGORY_LABELS.en[ITEM_CATEGORY[entry.item.type]] : entry.item.type);
    return [
      escape(locale === 'zh' ? entry.label : entry.nameEn),
      escape(entry.nameEn),
      escape(category),
      escape(areaNamesOf(entry, locale)),
      '<span class="num">' + (entry.placements || c.noPoints) + '</span>',
      escape(itemSourceText(entry, locale)),
      guideCell(entry.guide, c.guideLink)
    ];
  });

  const miscRows = groupEntries('misc').map((entry) => {
    const category = locale === 'zh'
      ? (MISC_CATEGORY[entry.miscType] ? CATEGORY_LABELS.zh[MISC_CATEGORY[entry.miscType]] : entry.miscType)
      : (MISC_CATEGORY[entry.miscType] ? CATEGORY_LABELS.en[MISC_CATEGORY[entry.miscType]] : entry.miscType);
    return [
      escape(locale === 'zh' ? entry.label : entry.nameEn),
      escape(entry.nameEn),
      escape(category),
      escape(areaNamesOf(entry, locale)),
      '<span class="num">' + entry.placements + '</span>',
      guideCell(entry.guide, c.guideLink)
    ];
  });

  const shardRows = groupEntries('shard').map((entry) => {
    const drops = (entry.shard.drops || []).map((drop) => {
      const demon = demonsByNumber.get(drop.id);
      if (!demon) return '';
      return (locale === 'zh' ? demon.label : demon.nameEn) +
        (drop.rate ? ' ' + Math.round(drop.rate * 100) + '%' : '');
    }).filter(Boolean).join('、');
    const category = locale === 'zh'
      ? (SHARD_CATEGORY[entry.shard.type] ? CATEGORY_LABELS.zh[SHARD_CATEGORY[entry.shard.type]] : entry.shard.type)
      : (SHARD_CATEGORY[entry.shard.type] ? CATEGORY_LABELS.en[SHARD_CATEGORY[entry.shard.type]] : entry.shard.type);
    return [
      escape(locale === 'zh' ? entry.label : entry.nameEn),
      escape(entry.nameEn),
      escape(category),
      escape(drops || c.unknown),
      '<span class="num">' + (entry.placements || c.noPoints) + '</span>',
      guideCell(entry.guide, c.guideLink)
    ];
  });

  const detailsUrl=prefix+'/games/'+slug+'/map-markers.html';
  const collectibleUrl=prefix+'/games/'+slug+'/collectible-points.html';
  const html = `<!doctype html>
<html lang="${c.lang}" data-theme="classic">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(c.title)} · ${escape(c.game)} | GAME NOTE</title>
<meta name="description" content="${escape(c.description)}">
<link rel="canonical" href="${origin + url}">
<link rel="alternate" hreflang="zh-CN" href="${origin + zhUrl}">
<link rel="alternate" hreflang="en" href="${origin + enUrl}">
<script type="application/ld+json" data-breadcrumb-schema>${schema(crumbs)}</script>
<link rel="stylesheet" href="/assets/ssmap/scripts/leaflet/leaflet.css">
<link rel="stylesheet" href="/assets/bloodstained-map/map.css?v=${version}"><link rel="stylesheet" href="/assets/classic-language.css"><script type="module" src="/assets/guide-feedback.js"></script>
<script src="/assets/ssmap/scripts/leaflet/leaflet.js" defer></script>
<script src="/assets/bloodstained-map/markers.js?v=${version}" defer></script>
<script src="/assets/bloodstained-map/map.js?v=${version}" defer></script>
</head>
<body class="bsmap-page" data-bsmap="${locale}">
<main class="bsmap-main" data-pagefind-body>
<section class="bsmap-stage" aria-label="${escape(c.title)}">
  <aside class="bsmap-panel" data-bsmap-panel>
    <a class="bsmap-brand" href="${prefix}/games/${slug}.html"><img src="/assets/catalog/${slug}.jpg" width="460" height="215" alt="${escape(c.game)}"><span>${escape(c.game)}</span></a>
    <nav class="bsmap-nav" data-guide-feedback><a href="${prefix}/games/${slug}.html">${escape(c.guideHome)}</a><a href="${locale==="en"?"/en.html":"/"}">${escape(c.siteHome)}</a><a href="${locale==="en"?zhUrl:enUrl}" hreflang="${locale==="en"?"zh-CN":"en"}">${escape(c.languageLink)}</a></nav>


    <div class="bsmap-search"><input type="search" data-bsmap-search placeholder="${escape(c.searchPlaceholder)}" autocomplete="off" aria-label="${escape(c.searchLabel)}"></div>
    <ul class="bsmap-results" data-bsmap-results data-open="false"></ul>
    <p class="bsmap-status" data-bsmap-status role="status" aria-live="polite"></p>
    <div class="bsmap-actions">
      <button type="button" data-bsmap-show-all>${escape(c.showAll)}</button>
      <button type="button" data-bsmap-hide-all>${escape(c.hideAll)}</button>
      <button type="button" data-bsmap-reset>${escape(c.reset)}</button>
    </div>
    <h2 class="bsmap-panel-title">${escape(c.layersTitle)}</h2>
    <div class="bsmap-layers" data-bsmap-layers>${Object.entries(CATEGORY_LABELS[locale]).filter(([key])=>key!=='area-outline'&&markers.some(marker=>marker.category===key)).map(([key,label])=>'<label class="bsmap-layer" data-category="'+escape(key)+'"><input type="checkbox" checked><span class="bsmap-swatch"></span><span class="bsmap-layer-name">'+escape(label)+'</span><span class="bsmap-count">'+markers.filter(marker=>marker.category===key).length+'</span></label>').join('')}</div>
  </aside>
  <div class="bsmap-map"><div class="bsmap-canvas" data-bsmap-canvas></div><div class="bsmap-loading" data-bsmap-loading hidden>${escape(c.loading)}</div><noscript><p class="bsmap-nojs"><a href="${detailsUrl}">${escape(c.listTitle)}</a></p></noscript></div>
</section>
</main>
</body>
</html>
`;
  const detailsHtml=`<!doctype html><html lang="${c.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(c.listTitle)} · ${escape(c.game)} | GAME NOTE</title><link rel="canonical" href="${origin+detailsUrl}"><link rel="alternate" hreflang="zh-CN" href="${origin}/games/${slug}/map-markers.html"><link rel="alternate" hreflang="en" href="${origin}/en/games/${slug}/map-markers.html"><link rel="stylesheet" href="/assets/bloodstained-map/map.css?v=${version}"><link rel="stylesheet" href="/assets/classic-language.css"><script type="module" src="/assets/guide-feedback.js"></script></head><body class="bsmap-page"><main><article class="bsmap-content" data-pagefind-body><nav data-guide-feedback><a href="${url}">${escape(c.title)}</a> · <a href="${prefix}/games/${slug}.html">${escape(c.guideHome)}</a> · <a href="${locale==="en"?"/games/":"/en/games/"}${slug}/map-markers.html">${escape(c.languageLink)}</a></nav><h1>${escape(c.listTitle)}</h1>
<h2>${escape(c.aboutTitle)}</h2>
<p>${escape(c.about1)}</p>
<p>${escape(c.about2)}</p>
<p>${escape(c.about3)} <a href="${UPSTREAM_URL}" target="_blank" rel="noopener noreferrer">${escape(c.upstream)}</a></p>
<p><strong>${escape(c.totalMarkers.replace('{count}', String(totalMarkers)))}</strong></p>

<h2>${escape(c.areasTitle)}</h2>
${table([c.colName, c.colEnglish, c.colPoints, ''], areaRows)}

<h2>${escape(c.statsTitle)}</h2>
${table([c.colCategory, c.colPoints, c.colName], statsRows)}


<h3><a href="${prefix}/games/${slug}/demons.html">${locale==="zh"?"怪物图鉴":"Demon archive"}</a></h3>
<h3><a href="${prefix}/games/${slug}/items.html">${locale==="zh"?"道具图鉴":"Item archive"}</a></h3>
<h3><a href="${collectibleUrl}">${escape(c.miscTitle)}</a></h3>
<h3><a href="${prefix}/games/${slug}/shard-archive.html">${locale==="zh"?"碎片图鉴":"Shard archive"}</a></h3>

<h2>${escape(c.creditTitle)}</h2>
<div class="bsmap-credit">
<ul>
<li>${escape(c.credit1)}</li>
<li>${escape(c.credit2)} <a href="${SOURCE_URL}" target="_blank" rel="noopener noreferrer">${SOURCE_URL}</a></li>
<li>${escape(c.credit3)}</li>
</ul>
</div>
</article></main></body></html>`;
  const categoryKeys=["misc-upgrade","misc-npc","misc-chest","misc-bonus","misc-secret"];
  const t=(zhText,enText)=>locale==="zh"?zhText:enText;
  const collectibleSections=categoryKeys.map(category=>{
    const group=groupEntries("misc").filter(entry=>entry.category===category);
    const cards=group.map(entry=>{
      const placements=markers.filter(marker=>marker.entry===entry.id);
      const regionCounts=new Map();
      placements.forEach(marker=>regionCounts.set(marker.area,(regionCounts.get(marker.area)||0)+1));
      const regions=[...regionCounts].map(([id,count])=>{
        const area=areaById.get(id);
        const label=area?t(zh.areas[area.nameEn],area.nameEn):t("未定位区域","Unknown area");
        return "<li>"+escape(label)+" · "+count+" "+t("处","points")+"</li>";
      }).join("");
      const markerLink=url+"?entry="+entry.id;
      const guide=entry.relatedGuide?prefix+entry.relatedGuide:"";
      return `<section class="bsmap-collectible" id="${escape(entry.id)}"><h3>${escape(t(entry.label,entry.nameEn))}</h3><div class="bsmap-collectible-body"><p><strong>${entry.placements} ${t("处地图标记","map points")}</strong></p><ul>${regions}</ul><p><a href="${escape(markerLink)}" target="_blank" rel="noopener noreferrer">${t("查看地图位置","View map locations")}</a>${guide?" · "+guideCell(guide,t("相关攻略","Related guide")):""}</p></div></section>`;
    }).join("");
    return `<section><h2>${escape(CATEGORY_LABELS[locale][category])}</h2>${cards}</section>`;
  }).join("");
  const collectibleHtml=`<!doctype html><html lang="${c.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(c.miscTitle)} · ${escape(c.game)} | GAME NOTE</title><meta name="description" content="${t("查找能力上限、NPC、宝箱、奖励房及隐藏书架的地图位置。","Find stat upgrades, NPCs, chests, bonus rooms and hidden bookcases.")}"><link rel="canonical" href="${origin+collectibleUrl}"><link rel="alternate" hreflang="zh-CN" href="${origin}/games/${slug}/collectible-points.html"><link rel="alternate" hreflang="en" href="${origin}/en/games/${slug}/collectible-points.html"><link rel="stylesheet" href="/assets/bloodstained-map/map.css?v=${version}"><link rel="stylesheet" href="/assets/classic-language.css"><script type="module" src="/assets/guide-feedback.js"></script></head><body class="bsmap-page"><main><article class="bsmap-content" data-pagefind-body><nav data-guide-feedback><a href="${prefix}/games/${slug}.html">${escape(c.guideHome)}</a> · <a href="${url}">${escape(c.title)}</a> · <a href="${prefix}/games/${slug}/hidden-rooms.html">${t("隐藏房间与破墙","Secret rooms and walls")}</a> · <a href="${locale==="en"?"/games/":"/en/games/"}${slug}/collectible-points.html">${escape(c.languageLink)}</a></nav><h1>${escape(c.miscTitle)}</h1><p>${t("22 类收集资料，共 174 处地图标记。点击地图位置可定位该类收集点。","22 collectible entries across 174 map markers. Open a map link to locate that entry.")}</p>${collectibleSections}</article></main></body></html>`;
  // Use the guide's published shell for the static map reference pages.
  function guideReferencePage(html, route, title) {
    const source = cheerio.load(html);
    const guide = cheerio.load(fs.readFileSync(path.join(root, prefix, 'games', slug, 'index.html'), 'utf8'));
    const pageCrumbs = [...crumbs.slice(0, -1), {label: title, href: route}];
    guide('title').text(source('title').text());
    guide('link[rel=canonical]').attr('href', origin + route);
    guide('link[hreflang=zh-CN]').attr('href', origin + route.replace(/^\/en\//, '/'));
    guide('link[hreflang=en]').attr('href', origin + '/en' + route.replace(/^\/en\//, '/'));
    guide('meta[data-pagefind-meta="title[content]"]').attr('content', title + ' · ' + c.game);
    if (source('meta[name=description]').length) guide('head').append(source('meta[name=description]').toString());
    guide('script[data-breadcrumb-schema]').text(schema(pageCrumbs));
    guide('head').append(`<link rel="stylesheet" href="/assets/bloodstained-map/map.css?v=${version}"><style>.bloodstained-shell .guide-tools{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.bloodstained-shell .bsmap-content{padding:0;background:transparent}</style>`);
    guide('.classic-nav a[aria-current]').removeAttr('aria-current');
    guide(`.classic-nav a[href="${route}"]`).attr('aria-current', 'page');
    guide('.guide-tools').html(breadcrumb(pageCrumbs, 'classic') + language(route.replace(/^\/en\//, '/'), locale === 'en'));
    source('.bsmap-content > nav').remove();
    guide('main').html(source('.bsmap-content').toString());
    return guide.html();
  }
  const collectibleDir=path.join(root,prefix,"games",slug,"collectible-points");
  fs.mkdirSync(collectibleDir,{recursive:true});
  fs.writeFileSync(path.join(collectibleDir,"index.html"),guideReferencePage(collectibleHtml, collectibleUrl, c.miscTitle));
  const detailsDir=path.join(root,prefix,"games",slug,"map-markers");
  fs.mkdirSync(detailsDir,{recursive:true});
  fs.writeFileSync(path.join(detailsDir,"index.html"),guideReferencePage(detailsHtml, detailsUrl, c.listTitle));
  const dir = path.join(root, prefix, 'games', slug, 'interactive-map');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  console.log(`Wrote ${path.join(dir, 'index.html')}`);
}

renderPage('zh');
renderPage('en');

// The map routes are produced here, so they also need a sitemap entry.
const sitemapPath = path.join(root, 'sitemap.xml');
if (fs.existsSync(sitemapPath)) {
  const mapUrls = [
    origin + '/games/' + slug + '/interactive-map.html',
    origin + '/en/games/' + slug + '/interactive-map.html',
    origin + '/games/' + slug + '/map-markers.html',
    origin + '/en/games/' + slug + '/map-markers.html',
    origin + '/games/' + slug + '/collectible-points.html',
    origin + '/en/games/' + slug + '/collectible-points.html'
  ];
  let xml = fs.readFileSync(sitemapPath, 'utf8');
  for (const url of mapUrls) {
    xml = xml.replace(new RegExp('\\s*<url><loc>' + url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '</loc></url>', 'g'), '');
  }
  xml = xml.replace('</urlset>', mapUrls.map((url) => '<url><loc>' + url + '</loc></url>').join('\n') + '\n</urlset>');
  fs.writeFileSync(sitemapPath, xml);
  console.log(`Added ${mapUrls.length} map routes to sitemap.xml`);
}
