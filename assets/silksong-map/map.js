(() => {
  const root = document.querySelector('[data-silk-map]');
  if (!root) return;
  const en = document.documentElement.lang === 'en';
  const tr = (zh, english) => en ? english : zh;
  const regionNames = {
    'MOSS GROTTO': '苔藓洞穴', 'Bone Bottom': '骸底镇', Mosshome: '苔穴', WORMWAYS: '沙噬虫道',
    'Weavenest Atla': '阿特拉织巢', 'THE MARROW': '髓骨洞窟', "HUNTER'S MARCH": '猎者小径',
    'DEEP DOCKS': '深坞', 'FAR FIELDS': '远野', "SINNER'S ROAD": '罪途', GREYMOOR: '灰沼',
    'Exhaust Organ': '废鸣管风琴', BILEWATER: '腐汁泽', Bellhart: '钟心镇', SHELLWOOD: '壳木林',
    'Blasted Steps': '风蚀长阶', 'MOUNT FAY': '雪灵山', 'HIGH HALLS': '高庭', Underworks: '圣堡工厂',
    'CHORAL CHAMBERS': '圣咏殿', WHITEWARD: '白愈厅', 'COGWORK CORE': '发条核心', 'THE CRADLE': '摇篮',
    'Pale Lake': '苍白湖', 'WHISPERING VAULTS': '低语书库', 'SANDS OF KARAK': '卡拉卡沙川',
    'Coral Tower': '珊瑚尖塔', VERDANIA: '翠庭', 'THE ABYSS': '深渊', 'PUTRIFIED DUCTS': '腐殖渠',
    Songclave: '圣歌盟地',
  };
  const transitNames = { Bench: '长椅', Bellway: '钟道', Ventrica: '圣脉枢管' };
  const get = name => root.querySelector('[data-map-' + name + ']');

  function start(data) {
    const L = window.L;
    get('workspace').hidden = false;
    const map = L.map(get('canvas'), {
      crs: L.CRS.Simple, minZoom: -3, maxZoom: 4, zoomSnap: 0.25, preferCanvas: true,
      attributionControl: false, scrollWheelZoom: false,
    });
    get('canvas').setAttribute('aria-label', tr('纺络地图画布，可用方向键平移', 'Pharloom map canvas. Use arrow keys to pan.'));
    const outlines = data.outlines.flatMap(area => area.lines);
    const bounds = L.latLngBounds(outlines.flat().concat(data.labels.map(label => label.pos)));
    const fit = () => map.fitBounds(bounds, { padding: [18, 18], animate: false });
    map.setMaxBounds(bounds.pad(0.45));
    L.polyline(outlines, { color: '#809ca9', weight: 2, opacity: 0.9, interactive: false }).addTo(map);
    L.polyline(data.links, { color: '#c4b890', weight: 2, opacity: 0.65, dashArray: '4 4', interactive: false }).addTo(map);
    const labels = data.labels.map(label => {
      const text = document.createElement('span');
      text.textContent = tr(regionNames[label.name] || label.name, label.name);
      return { main: label.name === label.name.toUpperCase(), marker: L.marker(label.pos, {
        interactive: false, keyboard: false, icon: L.divIcon({ className: 'silk-map-label', html: text, iconSize: [100, 16], iconAnchor: [0, 8] }),
      }) };
    });
    const refreshLabels = () => {
      for (const { main, marker } of labels) {
        if (main || map.getZoom() >= 0) marker.addTo(map);
        else marker.remove();
      }
    };
    map.on('zoomend', refreshLabels);
    refreshLabels();

    function showPoint(point) {
      const content = document.createElement('div');
      content.className = 'silk-map-popup';
      const title = document.createElement('strong');
      const name = en ? point.name : point.name.replace(/\b(Bench|Bellway|Ventrica)\b/g, word => transitNames[word]);
      title.textContent = name;
      const detail = document.createElement('span');
      detail.className = 'silk-map-detail';
      detail.textContent = name === point.name ? tr('长椅与传送', 'Benches and transit') : point.name;
      content.append(title, detail);
      L.popup({ maxWidth: 260 }).setLatLng(point.pos).setContent(content).openOn(map);
    }

    for (const point of data.categories.filter(category => category.group === 'benchTransport').flatMap(category => category.markers)) {
      L.circleMarker(point.pos, {
        radius: 4.5, color: '#75cfcc', weight: 1.5, fillOpacity: 0.9,
      }).on('click', () => showPoint(point)).addTo(map);
    }
    get('canvas').addEventListener('focusin', () => map.scrollWheelZoom.enable());
    get('canvas').addEventListener('focusout', event => {
      if (!get('canvas').contains(event.relatedTarget)) map.scrollWheelZoom.disable();
    });
    new ResizeObserver(() => map.invalidateSize()).observe(get('canvas'));
    get('status').hidden = true;
    fit();
  }

  fetch('/assets/silksong-map/points.json')
    .then(response => {
      if (!response.ok) throw new Error('Map data is unavailable');
      return response.json();
    })
    .then(start)
    .catch(() => {
      get('workspace').hidden = true;
      get('status').hidden = false;
      get('status').textContent = tr('地图加载失败，请刷新页面重试。', 'The map could not load. Refresh the page to try again.');
    });
})();
