/* Bloodstained: Ritual of the Night interactive map, self-hosted on GAME NOTE.
   Data shape: window.GAMENOTE_BSMAP = { config, areas, entries, markers, locales: { zh, en } } */
(function () {
  'use strict';

  var data = window.GAMENOTE_BSMAP;
  var root = document.querySelector('[data-bsmap]');
  if (!data || !root) return;

  var locale = root.getAttribute('data-bsmap') === 'en' ? 'en' : 'zh';
  var pack = data.locales[locale];
  var strings = pack.strings;
  var config = data.config;

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (character) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character];
    });
  }

  function labelOf(entryId) {
    return pack.labels[entryId] || (data.entries[entryId] && data.entries[entryId].nameEn) || entryId;
  }

  // Same forgiving comparison the upstream map uses, so "aries horns" finds
  // "Aries' Horns" and "8 bit" finds "8-bit Nightmare".
  function normalize(value) {
    return String(value == null ? '' : value)
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[\s\-.'’]/g, '')
      .replace(/&/g, 'and')
      .replace(/8/g, 'eight')
      .replace(/\/r$/, 'recipe')
      .toLowerCase();
  }

  // Keep the filter list independent of the map viewport.
  const panelKey = 'gamenote:map-panel:bloodstained';
  const scrollPanel = document.querySelector('.bsmap-panel');
  if (scrollPanel) {
    const restorePanel = () => {
      if (!scrollPanel.clientHeight) return;
      try { scrollPanel.scrollTop = Number(sessionStorage.getItem(panelKey)) || 0; } catch {}
    };
    window.addEventListener('pageshow',restorePanel);
    if (window.ResizeObserver) new ResizeObserver(restorePanel).observe(scrollPanel);
    const savePanel = () => {
      if (scrollPanel.clientHeight) {
        try { sessionStorage.setItem(panelKey,String(scrollPanel.scrollTop)); } catch {}
      }
    };
    scrollPanel.addEventListener('scroll',savePanel,{passive:true});
    window.addEventListener('pagehide',savePanel);
  }
  var map = L.map(root.querySelector('[data-bsmap-canvas]'), {
    crs: L.CRS.EPSG3857,
    attributionControl: false,
    zoomControl: false,
    minZoom: config.minZoom,
    maxZoom: config.maxZoom,
    zoomSnap: 0.25,
    maxBounds: [[0, -180], [85.0511287798, 180]],
    maxBoundsViscosity: 0.8
  });

  // Leaflet appends "@2x" on retina displays through the {r} placeholder.
  L.tileLayer(config.tileUrl, {
    minZoom: config.minZoom,
    maxZoom: config.maxZoom,
    noWrap: true,
    bounds: L.latLngBounds([0, -180], [85.0511287798, 180])
  }).addTo(map);

  L.control.zoom({ position: 'bottomright' }).addTo(map);

  var CATEGORY_COLOR = {
    'demon-normal': '#d94f4f',
    'demon-boss': '#ff8c1a',
    'demon-secret': '#a25bd6',
    'item-material': '#4f8fd9',
    'item-ingredient': '#57b487',
    'item-supplies': '#3fa9c9',
    'item-bullets': '#7a86c9',
    'item-weapon': '#c2557a',
    'item-head': '#8d7ad6',
    'item-body': '#6f6fbd',
    'item-accessory': '#d6a13d',
    'item-scarf': '#4fb3a5',
    'item-tome': '#b06bd6',
    'item-key': '#d67a3d',
    'item-other': '#8c93a1',
    'misc-npc': '#2f9e6b',
    'misc-chest': '#c98a2e',
    'misc-upgrade': '#3f9e57',
    'misc-bonus': '#b23f6f',
    'misc-secret': '#5b6675',
    'shard-conjure': '#e0b13a',
    'shard-passive': '#d59a2e',
    'shard-directional': '#c98a2e',
    'shard-manipulative': '#b5742a',
    'shard-familiar': '#a86426',
    'shard-skill': '#95571f'
  };

  /* ---------------------------------------------------------------- *
   * Area outlines
   * ---------------------------------------------------------------- */
  var areaLayer = L.layerGroup();
  var areaShapes = {};
  data.areas.forEach(function (area) {
    var shape = L.polygon(area.ring, {
      color: '#8b6fbd',
      weight: 1.5,
      opacity: 0.55,
      fillColor: '#8b6fbd',
      fillOpacity: 0.05,
      className: 'bsmap-area'
    });
    shape.on('click', function () {
      map.fitBounds(shape.getBounds(), { padding: [24, 24] });
      focusArea(area.id);
    });
    shape.bindTooltip(pack.areaNames[area.id], { sticky: true, direction: 'top' });
    areaShapes[area.id] = shape;
    areaLayer.addLayer(shape);
  });
  areaLayer.addTo(map);

  /* ---------------------------------------------------------------- *
   * Markers
   * ---------------------------------------------------------------- */
  var markerLayerByCategory = new Map();
  var markerById = new Map();
  var markersByEntry = new Map();

  data.markers.forEach(function (marker) {
    var layer = L.circleMarker([marker.lat, marker.lng], {
      radius: 14,
      color: CATEGORY_COLOR[marker.category] || '#666',
      fillColor: CATEGORY_COLOR[marker.category] || '#666',
      fillOpacity: 0.9,
      weight: 1,
      opacity: 0.95,
      className: 'bsmap-dot',
      bsmapId: marker.id
    });
    layer.bindTooltip(labelOf(marker.entry), { direction: 'top', offset: [0, -20] });
    layer.bindPopup(popupHtml(marker), { maxWidth: 320, minWidth: 220 });
    layer.on('click', function () {
      history.replaceState(null, '', '?marker=' + encodeURIComponent(marker.id));
    });
    if (!markerLayerByCategory.has(marker.category)) markerLayerByCategory.set(marker.category, L.layerGroup());
    markerLayerByCategory.get(marker.category).addLayer(layer);
    markerById.set(marker.id, layer);
    if (!markersByEntry.has(marker.entry)) markersByEntry.set(marker.entry, []);
    markersByEntry.get(marker.entry).push(layer);
  });

  function popupHtml(marker) {
    var facts = data.entries[marker.entry] || {};
    var html = '<div class="bsmap-popup"><h3>' + escapeHtml(labelOf(marker.entry)) + '</h3>';
    var rows = [];
    if (facts.kind === 'demon' && facts.number) {
      rows.push([strings.number, String(facts.number).padStart(3, '0')]);
    }
    if (facts.kind === 'item') {
      rows.push([locale === 'en' ? 'Category' : '分类', pack.categories[facts.category] || facts.category]);
    }
    var areaName = marker.area != null ? pack.areaNames[marker.area] : null;
    if (areaName) rows.push([strings.area, areaName]);
    if (marker.note) rows.push([locale === 'en' ? 'Placement' : '放置形式', noteLabel(marker)]);
    rows.push([locale === 'en' ? 'Map points' : '地图点', String(facts.placements || 0)]);
    html += '<dl>';
    rows.forEach(function (row) {
      html += '<dt>' + escapeHtml(row[0]) + '</dt><dd>' + escapeHtml(row[1]) + '</dd>';
    });
    html += '</dl>';
    if (facts.guide) {
      var guideUrl = locale === 'en' ? facts.guide.replace(/^\/games\//, '/en/games/') : facts.guide;
      html += '<p class="bsmap-popup-link"><a href="' + escapeHtml(guideUrl) + '" target="_blank" rel="noopener noreferrer">' +
        escapeHtml(strings.guide) + ' ↗</a></p>';
    }
    html += '</div>';
    return html;
  }

  function noteLabel(marker) {
    if (!marker.note) return strings.place;
    if (marker.note.indexOf('CHEST.') === 0) {
      return ({
        'CHEST.WOODEN': strings.chestWooden,
        'CHEST.GREEN': strings.chestGreen,
        'CHEST.RED': strings.chestRed,
        'CHEST.BLUE': strings.chestBlue,
        'HIDDEN.WALL': strings.chestWall
      })[marker.note] || marker.note;
    }
    return ({
      VISIBLE: strings.roomVisible,
      'HIDDEN.BELL': strings.roomBell,
      'HIDDEN.WALL': strings.roomWall,
      'HIDDEN.OFFSCREEN': strings.roomOffscreen
    })[marker.note] || marker.note;
  }

  /* ---------------------------------------------------------------- *
   * Panel
   * ---------------------------------------------------------------- */
  var layerList = root.querySelector('[data-bsmap-layers]');
  var searchInput = root.querySelector('[data-bsmap-search]');
  var results = root.querySelector('[data-bsmap-results]');
  var status = root.querySelector('[data-bsmap-status]');

  Object.keys(pack.categories).forEach(function (category) {
    if (category === 'area-outline') return;
    var layer = markerLayerByCategory.get(category);
    if (!layer) return;
    var row = layerList.querySelector('[data-category="'+category+'"]');
    if (!row) return;
    var input = row.querySelector('input');
    row.querySelector('.bsmap-swatch').style.background = CATEGORY_COLOR[category] || '#666';
    input.addEventListener('change', function () {
      if (input.checked) map.addLayer(layer);
      else map.removeLayer(layer);
    });
    layer.addTo(map);
  });

  // Region shortcuts.
  var areaTitle = document.createElement('h2');
  areaTitle.className = 'bsmap-panel-title';
  areaTitle.textContent = strings.areas;
  var areaList = document.createElement('div');
  areaList.className = 'bsmap-areas';
  data.areas.forEach(function (area) {
    var button = document.createElement('button');
    button.type = 'button';
    button.textContent = pack.areaNames[area.id];
    button.addEventListener('click', function () {
      map.fitBounds(areaShapes[area.id].getBounds(), { padding: [24, 24] });
      focusArea(area.id);
    });
    areaList.appendChild(button);
  });
  layerList.parentNode.appendChild(areaTitle);
  layerList.parentNode.appendChild(areaList);

  function focusArea(areaId) {
    var ids = data.markers.filter(function (marker) {
      return marker.area === areaId;
    }).map(function (marker) {
      return marker.id;
    });
    highlight(ids);
  }

  function highlight(ids) {
    var set = new Set(ids);
    var active = document.querySelectorAll('.bsmap-dot-active');
    for (var i = 0; i < active.length; i++) active[i].classList.remove('bsmap-dot-active');
    markerById.forEach(function (layer, id) {
      if (!set.has(id)) return;
      var element = layer.getElement && layer.getElement();
      if (element) element.classList.add('bsmap-dot-active');
    });
  }

  /* ---------------------------------------------------------------- *
   * Search
   * ---------------------------------------------------------------- */
  var searchable = Object.keys(data.entries).map(function (id) {
    var facts = data.entries[id];
    return {
      id: id,
      facts: facts,
      label: labelOf(id),
      haystack: normalize(labelOf(id) + ' ' + facts.nameEn)
    };
  });

  function runSearch() {
    var query = searchInput.value.trim();
    results.innerHTML = '';
    if (!query) {
      results.setAttribute('data-open', 'false');
      status.textContent = '';
      return;
    }
    var needle = normalize(query);
    var matches = searchable.filter(function (item) {
      return item.haystack.indexOf(needle) !== -1;
    });
    results.setAttribute('data-open', 'true');
    if (!matches.length) {
      status.textContent = strings.searchEmpty;
      return;
    }
    status.textContent = strings.searchResults
      .replace('{count}', String(matches.length))
      .replace('{query}', searchInput.value.trim());
    matches.slice(0, 80).forEach(function (item) {
      var li = document.createElement('li');
      var button = document.createElement('button');
      button.type = 'button';
      button.textContent = item.label;
      var meta = document.createElement('small');
      meta.textContent = pack.categories[item.facts.category] || '';
      button.appendChild(meta);
      button.addEventListener('click', function () {
        selectEntry(item);
      });
      li.appendChild(button);
      results.appendChild(li);
    });
    if (matches.length > 80) {
      var more = document.createElement('li');
      more.className = 'bsmap-more';
      more.textContent = strings.searchMore.replace('{count}', String(matches.length - 80));
      results.appendChild(more);
    }
  }

  function selectEntry(item) {
    var layers = markersByEntry.get(item.id) || [];
    var flags = String(item.facts.flags || '').split(',');
    if (!layers.length && (flags.indexOf('shop') !== -1 || flags.indexOf('alchemy') !== -1 || flags.indexOf('cook') !== -1)) {
      // Nothing is placed on the map: point at the shop or the alchemy bench.
      var shop = flags.indexOf('shop') !== -1;
      var npcId = shop ? 'misc-dominique' : 'misc-johannes';
      var npcLayers = markersByEntry.get(npcId) || [];
      if (npcLayers.length) {
        var npcGroup = L.featureGroup(npcLayers);
        map.fitBounds(npcGroup.getBounds().pad(0.4), { maxZoom: 5 });
        highlight(npcLayers.map(function (layer) { return layer.options.bsmapId; }));
      }
      status.textContent = (shop ? strings.shopHint : strings.alchemyHint)
        .replace('{name}', item.label);
      return;
    }
    if (!layers.length) {
      status.textContent = strings.noPlacement;
      return;
    }
    var group = L.featureGroup(layers);
    map.fitBounds(group.getBounds().pad(0.3), { maxZoom: 5 });
    highlight(layers.map(function (layer) { return layer.options.bsmapId; }));
    layers[0].openPopup();
  }

  var timer;
  searchInput.addEventListener('input', function () {
    clearTimeout(timer);
    timer = setTimeout(runSearch, 180);
  });

  /* ---------------------------------------------------------------- *
   * Buttons, initial view, deep links
   * ---------------------------------------------------------------- */
  var showAll = root.querySelector('[data-bsmap-show-all]');
  var hideAll = root.querySelector('[data-bsmap-hide-all]');
  var reset = root.querySelector('[data-bsmap-reset]');

  showAll.addEventListener('click', function () {
    markerLayerByCategory.forEach(function (layer) {
      map.addLayer(layer);
    });
    var boxes = layerList.querySelectorAll('input[type=checkbox]');
    for (var i = 0; i < boxes.length; i++) boxes[i].checked = true;
    map.addLayer(areaLayer);
  });
  hideAll.addEventListener('click', function () {
    markerLayerByCategory.forEach(function (layer) {
      map.removeLayer(layer);
    });
    var boxes = layerList.querySelectorAll('input[type=checkbox]');
    for (var i = 0; i < boxes.length; i++) boxes[i].checked = false;
  });

  // CSS pixels at fit, 2x and 4x. Leaflet zoom levels are logarithmic.
  var touchPins = matchMedia('(any-pointer: coarse)');
  function pinPixels(levels) {
    var z = Math.max(0, Math.min(2, levels));
    return Math.round(touchPins.matches ? 32 + 8*z : 28 + 4*z + 4*Math.max(0,z-1));
  }
  var fitBounds;
  function resizePins() {
    if (!fitBounds) return;
    var size = pinPixels(map.getZoom()-map.getBoundsZoom(fitBounds,false,[48,48]));
    var weight = (touchPins.matches ? 48 : 40) - size;
    markerById.forEach(function(layer){
      layer.setRadius(size/2);
      layer.setStyle({weight:weight,stroke:true,opacity:0});
    });
  }
  map.on('zoomend resize',resizePins);
  function resetView() {
    var bounds = L.latLngBounds([]);
    data.markers.forEach(function (marker) {
      bounds.extend([marker.lat, marker.lng]);
    });
    fitBounds = bounds;
    map.fitBounds(bounds, { padding: [24, 24] });
    resizePins();
  }
  reset.addEventListener('click', resetView);
  resetView();
  var selectedId=new URLSearchParams(location.search).get('entry');
  var selected=searchable.find(function(item){return item.id===selectedId;});
  if(selected){
    searchInput.value=selected.label;
    runSearch();
    selectEntry(selected);
  }

  var loading = root.querySelector('[data-bsmap-loading]');
  map.whenReady(function () {
    loading.hidden = true;
  });

  // Deep link: ?marker=<marker id> focuses a single marker.
  var requested = new URLSearchParams(window.location.search).get('marker');
  if (requested && markerById.has(requested)) {
    var layer = markerById.get(requested);
    map.setView(layer.getLatLng(), Math.max(map.getZoom(), 4));
    layer.openPopup();
  }
})();
