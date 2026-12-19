/* Salt & Sanctuary interactive map, self-hosted on GAME NOTE.
   Data shape: window.GAMENOTE_SSMAP = { zh: {...}, en: {...} } */
(function () {
  'use strict';

  var root = document.querySelector('[data-ssmap]');
  if (!root || typeof window.GAMENOTE_SSMAP === 'undefined') return;

  var locale = root.getAttribute('data-ssmap') === 'en' ? 'en' : 'zh';
  var payload = window.GAMENOTE_SSMAP[locale];
  if (!payload) return;
  var strings = payload.strings;

  var combatTerms = {
    Slash: '斩击', Strike: '钝击', Physical: '物理', Knockback: '击退', Knockdown: '击倒',
    Lightning: '雷电', Fire: '火焰', Poison: '毒', Holy: '神圣', Arcane: '奥术',
    Elemental: '属性伤害', 'All Elements': '所有属性', 'Other Elements': '其他属性',
    'Fire traps': '火焰陷阱', AOE: '范围攻击', Projectiles: '投射物',
    'Stenchpods Summon': '召唤恶臭孢囊', Stagger: '硬直', Magic: '魔法',
    'Ranged Homing Magic': '远程追踪魔法', 'Close Melee Physical': '近身物理攻击',
    'Physical Melee': '物理近战', 'Physical Charge': '物理冲撞'
  };

  // Keep the filter list independent of the map viewport.
  const panelKey = 'gamenote:map-panel:salt';
  const scrollPanel = document.querySelector('.ssmap-panel');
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
  var map = L.map(root.querySelector('[data-ssmap-canvas]'), {
    drawControl: false,
    zoomControl: false,
    attributionControl: true,
    maxBounds: L.latLngBounds(L.latLng(-91, -270), L.latLng(91, 270)),
    minZoom: 0,
    maxZoom: 8,
    zoomSnap: 0.25
  });

  // Fit the island landmarks, excluding the surrounding empty tile area.
  var islandBounds = L.latLngBounds(payload.markers.concat(payload.locations).map(function (point) {
    return [point.lat, point.lng];
  }));
  // CSS pixels at fit, 2x and 4x. Leaflet zoom levels are logarithmic.
  var touchPins = matchMedia('(any-pointer: coarse)');
  function pinPixels(levels) {
    var z = Math.max(0, Math.min(2, levels));
    return Math.round(touchPins.matches ? 32 + 8*z : 28 + 4*z + 4*Math.max(0,z-1));
  }
  function fitIsland() {
    var size = map.getSize();
    var padding = Math.min(48, Math.round(Math.min(size.x, size.y) * 0.06));
    map.fitBounds(islandBounds, { padding: [padding, padding], animate: false });
    if (size.x >= 900) map.setZoom(map.getZoom() + 0.25, { animate: false });
  }
  function resizePins() {
    var size = map.getSize();
    var pad = 2*Math.min(48,Math.round(Math.min(size.x,size.y)*0.06));
    var fit = map.getBoundsZoom(islandBounds,false,[pad,pad]) + (size.x>=900 ? 0.25 : 0);
    map.getContainer().style.setProperty('--pin-size',pinPixels(map.getZoom()-fit)+'px');
  }
  map.on('zoomend resize',resizePins);
  fitIsland();
  resizePins();

  L.tileLayer('/assets/ssmap/tiles/{z}/{x}/{y}.webp', {
    maxNativeZoom: 7,
    minZoom: 0,
    maxZoom: 8,
    noWrap: true
  }).addTo(map);

  L.control.zoom({ position: 'bottomright' }).addTo(map);

  // Markers are grouped by their upstream group so the panel mirrors the guide structure.
  var groups = [];
  var groupIndex = new Map();
  payload.markers.forEach(function (marker) {
    if (!groupIndex.has(marker.groupKey)) {
      var group = {
        key: marker.groupKey,
        label: marker.group,
        categoryKey: marker.categoryKey,
        category: marker.category,
        markers: []
      };
      groupIndex.set(marker.groupKey, group);
      groups.push(group);
    }
    groupIndex.get(marker.groupKey).markers.push(marker);
  });

  var layerByGroup = new Map();
  groups.forEach(function (group) {
    var layer = L.layerGroup();
    layerByGroup.set(group.key, layer);
    group.markers.forEach(function (marker) {
      var icon = L.divIcon({
        className: 'ssmap-target',
        iconSize: null,
        html: '<img class="ssmap-icon" alt="" src="/assets/ssmap/images/markerIcons/' + encodeURIComponent(marker.icon).replace(/%2F/g,'/') + '">',
        popupAnchor: [0, -20]
      });
      var layerMarker = L.marker([marker.lat, marker.lng], { icon: icon, title: marker.label });
      layerMarker.bindTooltip(marker.label, { direction: 'left' });
      var popupContent = document.createElement('div');
      popupContent.innerHTML = popupHtml(marker);
      layerMarker.bindPopup(popupContent, { maxWidth: 340 });
      layerMarker.on('popupopen', function (event) {
        var details = event.popup.getElement().querySelector('details');
        if (details) details.ontoggle = function () { event.popup.update(); };
      });
      layerMarker.on('click', function () {
        history.replaceState(null, '', '?marker=' + encodeURIComponent(marker.id));
      });
      layer.addLayer(layerMarker);
    });
  });

  var locationsLayer = L.layerGroup();
  payload.locations.forEach(function (location) {
    var marker = L.marker([location.lat, location.lng], {
      icon: L.divIcon({
        className: 'ssmap-location',
        html: '<span class="ssmap-location-name">' + escapeHtml(location.label) + '</span>'
      }),
      interactive: false
    });
    locationsLayer.addLayer(marker);
  });
  locationsLayer.addTo(map);

  // Area names only become readable once the map is zoomed in, so hide them at overview zoom.
  function syncLocationVisibility() {
    var zoom = map.getZoom();
    locationsLayer.eachLayer(function (marker) {
      var element = marker.getElement();
      if (!element) return;
      element.style.visibility = zoom >= 3 ? 'visible' : 'hidden';
    });
  }
  map.on('zoomend', syncLocationVisibility);
  map.whenReady(function () { setTimeout(syncLocationVisibility, 0); });

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (character) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character];
    });
  }

  function statValue(value) {
    if (locale === 'en') return value;
    return String(value).split(/,\s*/).map(function (term) {
      term = term.trim();
      return Object.hasOwn(combatTerms, term) ? combatTerms[term] : term;
    }).join('、');
  }

  function popupHtml(marker) {
    var html = '<div class="ssmap-popup"><h3>' + escapeHtml(marker.label) + '</h3>';
    if (marker.stats) {
      var labels = strings.bossStats || {};
      html += '<dl>';
      Object.keys(marker.stats).forEach(function (key) {
        var label = labels[key] || key;
        if (String(marker.stats[key]).trim()) {
          html += '<dt>' + escapeHtml(label) + '</dt><dd>' + escapeHtml(statValue(marker.stats[key])) + '</dd>';
        }
      });
      html += '</dl>';
    }
    if (marker.description) {
      html += '<details><summary>' + (locale === 'en' ? 'Description' : '查看说明') +
        '</summary><p>' + escapeHtml(marker.description) + '</p></details>';
    }
    html += '</div>';
    return html;
  }

  // Panel: search box, per-group visibility, and show/hide helpers.
  var panel = root.querySelector('[data-ssmap-panel]');
  var searchInput = root.querySelector('[data-ssmap-search]');
  var results = root.querySelector('[data-ssmap-results]');
  var status = root.querySelector('[data-ssmap-status]');
  var layerList = root.querySelector('[data-ssmap-layers]');

  var showAll = panel.querySelector('[data-ssmap-show-all]');
  var hideAll = panel.querySelector('[data-ssmap-hide-all]');
  var resetView = panel.querySelector('[data-ssmap-reset]');
  var locationsToggle = panel.querySelector('[data-ssmap-locations-toggle]');

  showAll.addEventListener('click', function () {
    groups.forEach(function (group) {
      if (!map.hasLayer(layerByGroup.get(group.key))) map.addLayer(layerByGroup.get(group.key));
      group.input.checked = true;
    });
  });
  hideAll.addEventListener('click', function () {
    groups.forEach(function (group) {
      if (map.hasLayer(layerByGroup.get(group.key))) map.removeLayer(layerByGroup.get(group.key));
      group.input.checked = false;
    });
  });
  resetView.addEventListener('click', fitIsland);
  locationsToggle.addEventListener('click', function () {
    if (map.hasLayer(locationsLayer)) {
      map.removeLayer(locationsLayer);
      locationsToggle.checked = false;
    } else {
      map.addLayer(locationsLayer);
      locationsToggle.checked = true;
    }
  });

  groups.forEach(function (group) {
    var row = document.createElement('label');
    row.className = 'ssmap-group';
    var input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = true;
    var name = document.createElement('span');
    name.textContent = group.label;
    name.className = 'ssmap-group-name';
    var icon = document.createElement('img');
    icon.className = 'ssmap-group-icon';
    icon.src = '/assets/ssmap/images/markerIcons/' + group.markers[0].icon;
    icon.alt = '';
    icon.width = 22;
    icon.height = 22;
    var count = document.createElement('span');
    count.className = 'ssmap-count';
    count.textContent = group.markers.length;
    input.addEventListener('change', function () {
      if (input.checked) map.addLayer(layerByGroup.get(group.key));
      else map.removeLayer(layerByGroup.get(group.key));
    });
    row.appendChild(input);
    row.appendChild(icon);
    row.appendChild(name);
    row.appendChild(count);
    layerList.appendChild(row);
    group.input = input;
    map.addLayer(layerByGroup.get(group.key));
  });

  // Search matches the localised label and keeps the English name searchable.
  var searchable = payload.markers.map(function (marker) {
    return {
      marker: marker,
      haystack: (marker.label + ' ' + marker.labelEn).toLowerCase()
    };
  });

  function runSearch() {
    var query = searchInput.value.trim().toLowerCase();
    results.innerHTML = '';
    if (!query) {
      results.setAttribute('data-open', 'false');
      status.textContent = '';
      return;
    }
    var matches = searchable.filter(function (item) {
      return item.haystack.indexOf(query) !== -1;
    });
    results.setAttribute('data-open', 'true');
    if (!matches.length) {
      status.textContent = strings.searchEmpty;
      return;
    }
    status.textContent = strings.searchResults
      .replace('{count}', String(matches.length))
      .replace('{query}', searchInput.value.trim());
    matches.slice(0, 60).forEach(function (item) {
      var li = document.createElement('li');
      var button = document.createElement('button');
      button.type = 'button';
      button.textContent = item.marker.label;
      var group = document.createElement('small');
      group.textContent = item.marker.group;
      button.appendChild(group);
      button.addEventListener('click', function () {
        var group = groupIndex.get(item.marker.groupKey);
        if (group && !map.hasLayer(layerByGroup.get(group.key))) map.addLayer(layerByGroup.get(group.key));
        map.setView([item.marker.lat, item.marker.lng], Math.max(map.getZoom(), 4));
        var target = layerByGroup.get(item.marker.groupKey)
          .getLayers()
          .filter(function (layer) { return layer.options.title === item.marker.label; })[0];
        if (target) target.openPopup();
      });
      li.appendChild(button);
      results.appendChild(li);
    });
  }

  var timer;
  searchInput.addEventListener('input', function () {
    clearTimeout(timer);
    timer = setTimeout(runSearch, 200);
  });

  var loading = root.querySelector('[data-ssmap-loading]');
  map.whenReady(function () {
    loading.hidden = true;
  });

  // Deep link support: ?marker=id focuses a marker.
  var requested = new URLSearchParams(window.location.search).get('marker');
  if (requested) {
    var match = searchable.filter(function (item) { return item.marker.id === requested; })[0];
    if (match) {
      var layer = layerByGroup.get(match.marker.groupKey);
      if (layer && !map.hasLayer(layer)) map.addLayer(layer);
      map.setView([match.marker.lat, match.marker.lng], 4);
      var marker = layer.getLayers().filter(function (item) {
        return item.options.title === match.marker.label;
      })[0];
      if (marker) marker.openPopup();
    }
  }
})();
