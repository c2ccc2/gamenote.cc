/* TUNIC offline interactive map viewer.
   Data is inlined into data.js (window.TUNIC_MAPS) so the page works over file:// too. */
(function () {
  'use strict';

  var DATA = window.TUNIC_MAPS || { maps: [] };
  var en = document.documentElement.lang === 'en';
  var translations = window.TUNIC_MARKERS_ZH || {};
  var labels = window.TUNIC_MAP_LABELS || { names: {}, categories: {} };
  function mapName(m) { return en ? m.name : (labels.names[m.id] || m.name); }
  function categoryName(c) { return en ? c.name : (labels.categories[c.name] || c.name); }
  var ICONS = {
    chest: 'M4 10h16v9H4z M4 14h16 M5 10a7 4 0 0 1 14 0 M12 13v3',
    scroll: 'M8 4h10v13a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-1h11 M8 8h6 M8 12h6',
    skull: 'M12 3a7 7 0 0 0-7 7c0 2.6 1.3 4.1 3 5v3h8v-3c1.7-.9 3-2.4 3-5a7 7 0 0 0-7-7Z M9.5 10.5h.01 M14.5 10.5h.01',
    swords: 'M4 4l9 9 M4 4h4 M4 4v4 M20 4l-9 9 M20 4h-4 M20 4v4 M7 15l-3 3 2 2 3-3 M17 15l3 3-2 2-3-3',
    map: 'M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z M9 4v14 M15 6v14',
    bag: 'M6 8h12l-1 12H7L6 8Z M9 8a3 3 0 0 1 6 0',
    star: 'm12 3 2.6 5.6 6 .7-4.5 4.1 1.3 6L12 16.4 6.6 19.4l1.3-6L3.4 9.3l6-.7L12 3Z',
    home: 'M4 11 12 4l8 7v9H4v-9Z M10 20v-5h4v5',
    portal: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z M12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z',
    quest: 'M12 5v9 M12 18.5h.01',
    npc: 'M12 4.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z M5 20a7 7 0 0 1 14 0',
    leaf: 'M5 19c0-8 5-14 14-14 0 9-6 14-14 14Z M5 19 14 10',
    paw: 'M7 11h.01 M17 11h.01 M10 7h.01 M14 7h.01 M8 17c0-3 2-5 4-5s4 2 4 5c0 2-8 2-8 0Z',
    anchor: 'M12 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z M12 7v13 M5 13a7 7 0 0 0 14 0 M9 10h6',
    flame: 'M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 3',
    dot: 'M12 12h.01'
  };
  var ICON_ALIAS = {
    chest: 'chest', treasure: 'chest', crate: 'chest', barrel: 'chest',
    scroll: 'scroll', book: 'scroll', contract: 'scroll', notice: 'scroll', haiku: 'scroll',
    skull: 'skull', monster: 'skull', camp: 'skull',
    sword: 'swords', swords: 'swords', knight: 'swords', fist: 'swords',
    map: 'map', sign: 'map', entrance: 'map',
    merchant: 'bag', coin: 'bag', inn: 'bag', wine: 'bag',
    sparkles: 'star', mythic: 'star', shard: 'star', rune: 'star', talisman: 'star',
    heart: 'star', potion: 'star', grace: 'star', atom: 'star',
    home: 'home', castle: 'home', lighthouse: 'home', ruin: 'home', dungeon: 'home',
    pillar: 'home', statue: 'home', cave: 'home',
    portal: 'portal', quest: 'quest', question: 'question',
    npc: 'npc', herb: 'leaf', tree: 'leaf', bamboo: 'leaf',
    fox: 'paw', boat: 'anchor', anchor: 'anchor', campfire: 'flame', lamp: 'flame'
  };

  var map = null;
  var cluster = null;
  var cur = null;
  var entries = [];
  var sel = {};
  var iconCache = {};
  var pinSize = 32;

  var $mapSel = document.getElementById('map-sel');
  var $cats = document.getElementById('cats');
  var $q = document.getElementById('q');
  var $status = document.getElementById('status');
  var $showAll = document.getElementById('show-all');
  var $hideAll = document.getElementById('hide-all');
  var $results = document.getElementById('search-results');
  var $progress = document.getElementById('progress-summary');
  var $progressFilter = document.getElementById('progress-filter');
  var progressKey = 'gamenote.tunic.map.completed.v1';
  var completed = new Set();
  try {
    var saved = JSON.parse(localStorage.getItem(progressKey) || '[]');
    if (Array.isArray(saved)) completed = new Set(saved.filter(function(id){return typeof id === 'string';}));
  } catch (_) {}
  function updateProgress() {
    var all = DATA.maps.flatMap(function(area){return area.markers;});
    var count = function(markers){return markers.filter(function(k){return completed.has(k.id);}).length;};
    $progress.textContent = (en?'Area: ':'本区域：') + count(cur.markers) + ' / ' + cur.markers.length + (en?' · All maps: ':' · 全地图：') + count(all) + ' / ' + all.length;
  }
  function matchesProgress(id) {
    return $progressFilter.value === 'all' || completed.has(id) === ($progressFilter.value === 'done');
  }
  function updateCompletedPin(entry) {
    var element=entry.marker.getElement();
    if(element) element.classList.toggle('marker-completed',completed.has(entry.id));
  }
  var $app = document.querySelector('.app');
  var activeMarker = null;
  var groupLabels = {Collectibles:'收集品', Offerings:'升级祭品', Locations:'地点', Other:'其他', 'Boss Fight':'首领'};

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function svg(icon) {
    var key = ICON_ALIAS[icon] || icon;
    var d = ICONS[key] || ICONS.dot;
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" ' +
      'stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>';
  }

  function md(text) {
    return esc(text || '')
      .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
      .replace(/\*([^*]+)\*/g, '<i>$1</i>')
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '$1');
  }

  // CSS pixels at fit, 2x and 4x. Leaflet zoom levels are logarithmic.
  var touchPins = matchMedia('(any-pointer: coarse)');
  function pinPixels(levels) {
    var z = Math.max(0, Math.min(2, levels));
    return Math.round(touchPins.matches ? 32 + 8*z : 28 + 4*z + 4*Math.max(0,z-1));
  }
  function markerSizeForZoom() {
    return pinPixels(map.getZoom() - map.getBoundsZoom([[0,0],[cur.height,cur.width]],false,[16,16]));
  }

  function updatePinSizes() {
    var next = markerSizeForZoom();
    if (next === pinSize) return;
    pinSize = next;
    iconCache = {};
    entries.forEach(function(entry){
      entry.marker.setIcon(pinIcon(entry.cid,entry.meta));
      updateCompletedPin(entry);
    });
    if (activeMarker && activeMarker.getElement()) activeMarker.getElement().classList.add('marker-active');
    if (cluster) cluster.refreshClusters();
  }

  function pinIcon(cid, meta) {
    if (!iconCache[cid]) {
      iconCache[cid] = L.divIcon({
        className: 'tunic-pin-target',
        html: '<div class="pin" style="--pin:' + (meta.color || '#2b7be4') + '">' + svg(meta.icon) + '</div>',
        iconSize: [pinSize, pinSize],
        iconAnchor: [pinSize / 2, pinSize / 2],
        popupAnchor: [0, -pinSize / 2]
      });
    }
    return iconCache[cid];
  }

  function clusterIcon(g) {
    var children = g.getAllChildMarkers();
    var front = children[0].options.icon.options.html;
    var other = children.find(function(child){ return child.options.icon.options.html !== front; });
    var back = other ? other.options.icon.options.html : front;
    var size = touchPins.matches ? 48 : 40;
    var label = children.length + (en ? ' markers. Zoom in' : ' 个标记，点击展开');
    return L.divIcon({
      className: 'tunic-cluster',
      html: '<div class="clu" title="' + label + '">' + back + front + '</div>',
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2]
    });
  }

  function renderCats(m) {
    var counts = {};
    (m.categories || []).forEach(function (c) { counts[c.id] = 0; });
    (m.markers || []).forEach(function (k) { counts[k.categoryId] = (counts[k.categoryId] || 0) + 1; });
    var list = (m.categories || []).filter(function (c) { return counts[c.id]; });
    var groups = Array.from(new Set(list.map(function(c){return c.group || 'Other';})));
    $cats.innerHTML = groups.map(function(group){
      var rows = list.filter(function(c){return (c.group || 'Other') === group;});
      return '<h3 class="cat-group">' + esc(en ? group : (groupLabels[group] || group)) + '</h3>' + rows.map(function(c){
        return '<button type="button" class="cat" data-cid="' + esc(c.id) + '" aria-pressed="true">' +
          '<span class="sw" style="background:' + esc(c.color || '#2b7be4') + '">' + svg(c.icon) + '</span>' +
          '<span class="nm">' + esc(categoryName(c)) + '</span><span class="ct">' + counts[c.id] + '</span></button>';
      }).join('');
    }).join('');
    list.forEach(function (c) { sel[c.id] = true; });
  }

  function refresh() {
    if (!cluster) return;
    var q = $q.value.trim().toLowerCase();
    var shown = 0;
    var layer = L.layerGroup();
    entries.forEach(function (e) {
      if (!sel[e.cid]) return;
      if (!matchesProgress(e.id)) return;
      if (q && e.search.indexOf(q) < 0) return;
      layer.addLayer(e.marker);
      shown++;
    });
    cluster.clearLayers();
    cluster.addLayer(layer);
    updateProgress();
    $status.textContent = shown + ' / ' + entries.length + (en ? ' markers visible' : ' 个标记可见') +
      (cur.basemap === 'reference' ? (en ? ' · Reference map' : ' · 参考图') : cur.basemap === 'native-4096' ? (en ? ' · 4096px native map' : ' · 原生 4096 底图') : (en ? ' · Composite map' : ' · 合成底图'));
    Array.prototype.forEach.call($cats.querySelectorAll('.cat'), function (b) {
      b.classList.toggle('off', !sel[b.dataset.cid]);
      b.setAttribute('aria-pressed', String(!!sel[b.dataset.cid]));
    });
  }

  function load(id) {
    cur = DATA.maps.filter(function (m) { return m.id === id; })[0] || DATA.maps[0];
    if (!cur) return;
    $mapSel.value = cur.id;
    if (map) { map.remove(); map = null; }
    cluster = null;
    entries = [];
    sel = {};
    iconCache = {};

    activeMarker = null;
    var H = cur.height, W = cur.width;
    var bounds = L.latLngBounds([0, 0], [H, W]);
    map = L.map('map', {
      crs: L.CRS.Simple,
      minZoom: -5,
      zoomControl: false,
      maxZoom: 0.5,
      zoomSnap: 0.25,
      zoomDelta: 0.5,
      attributionControl: true,
      maxBoundsViscosity: 0.85
    });
    L.imageOverlay('/assets/tunic-map/' + cur.image, bounds).addTo(map);
    map.attributionControl.setPrefix(false);
    if (cur.attribution) map.attributionControl.addAttribution(cur.attribution);
    map.fitBounds(bounds, {padding:[8,8]});
    pinSize = markerSizeForZoom();
    map.on('zoomend resize',updatePinSizes);

    cluster = L.markerClusterGroup({
      maxClusterRadius: function(zoom){return zoom >= -1 ? 64 : zoom >= -2 ? 52 : 46;},
      spiderfyOnMaxZoom: true,
      showCoverageOnHover: false,
      removeOutsideVisibleBounds: true,
      chunkedLoading: true,
      iconCreateFunction: clusterIcon
    });
    map.addLayer(cluster);

    var meta = {};
    (cur.categories || []).forEach(function (c) { meta[c.id] = c; });

    entries = (cur.markers || []).map(function (k) {
      var m = meta[k.categoryId] || { id: k.categoryId, name: k.categoryId, color: '#2b7be4', icon: 'dot' };
      var local = !en && translations[k.id];
      var title = local ? local.title : k.title;
      var description = local ? local.description : k.description;
      var marker = L.marker([H - Number(k.y), Number(k.x)], {
        icon: pinIcon(k.categoryId, m),
        title: title || categoryName(m)
      });
      var guideLinks=(labels.markerGuides && labels.markerGuides[k.id] || []).map(function(g){return '<a class="pop-link" href="'+esc((en?'/en':'')+g.href)+'">'+esc(en?g.en:g.zh)+'</a>';}).join('');
      marker.bindPopup(
        '<div class="pop"><div class="pop-c" style="--c:' + esc(m.color || '#2b7be4') + '"><i></i>' +
        esc(mapName(cur)) + ' · ' + esc(categoryName(m)) + '</div><div class="pop-t">' + esc(title || categoryName(m)) + '</div>' +
        (description ? '<div class="pop-d">' + window.TUNIC_DIRECTIONS.format(description, md) + '</div>' : '') + '<label class="pop-completed"><input type="checkbox" data-complete="'+esc(k.id)+'">'+(en?'Mark as completed':'标记为已完成')+'</label><a class="pop-link" href="' + (en ? '/en' : '') + '/games/tunic/map-' + esc(cur.id) + '.html#marker-' + esc(k.id) + '" target="_blank" rel="noopener noreferrer">' + (en ? 'View map entry' : '查看地图条目') + '</a>'+guideLinks+'</div>',
        { maxWidth: 320, minWidth: 180, autoPan: true, autoPanPadding:[20,50] }
      );
      marker.on('add',function(){var element=marker.getElement();if(element)element.classList.toggle('marker-completed',completed.has(k.id));});
      marker.on('popupopen', function(){
        var checkbox=marker.getPopup().getElement().querySelector('[data-complete]');
        checkbox.checked=completed.has(k.id);
        checkbox.addEventListener('change',function(){
          if(checkbox.checked)completed.add(k.id);else completed.delete(k.id);
          try{localStorage.setItem(progressKey,JSON.stringify(Array.from(completed)));}catch(_){}
          updateCompletedPin({marker:marker,id:k.id});
          if(!matchesProgress(k.id))refresh();else updateProgress();
          renderResults();
        });
        if (activeMarker && activeMarker.getElement()) activeMarker.getElement().classList.remove('marker-active');
        activeMarker = marker;
        if (marker.getElement()) marker.getElement().classList.add('marker-active');
        var url = new URL(location.href);
        url.searchParams.set('map',cur.id);
        url.searchParams.set('marker',k.id);
        history.replaceState(null,'',url);
      });
      marker.on('popupclose', function(){
        if (marker.getElement()) marker.getElement().classList.remove('marker-active');
      });
      return {
        marker: marker,
        id: k.id,
        cid: k.categoryId,
        meta: m,
        search: [k.title,m.name,categoryName(m),k.description,title,description,cur.name,mapName(cur)].join(' ').toLowerCase()
      };
    });

    renderCats(cur);
    refresh();
    renderResults();
    var requested = new URLSearchParams(location.search).get('marker');
    if (requested) focusMarker(requested);
  }


  function fitMap() {
    if (!map || !cur) return;
    map.invalidateSize();
    map.fitBounds([[0,0],[cur.height,cur.width]],{padding:[8,8]});
  }

  function focusMarker(id) {
    var entry = entries.find(function(item){return item.id===id;});
    if (!entry) return;
    sel[entry.cid]=true;
    if(!matchesProgress(id))$progressFilter.value='all';
    var query=$q.value.trim().toLowerCase();
    if(query && !entry.search.includes(query)) $q.value='';
    refresh();
    renderResults();
    cluster.zoomToShowLayer(entry.marker,function(){entry.marker.openPopup();});
  }

  function renderResults() {
    var query=$q.value.trim().toLowerCase();
    if (!query) { $results.innerHTML=''; return; }
    var matches=[];
    DATA.maps.forEach(function(area){
      var meta=new Map(area.categories.map(function(c){return [c.id,c];}));
      area.markers.forEach(function(k){
        if(!matchesProgress(k.id))return;
        var c=meta.get(k.categoryId);
        var local=translations[k.id]||{};
        var words=[k.title,k.description,local.title,local.description,area.name,mapName(area),c && c.name,c && categoryName(c)].join(' ').toLowerCase();
        if(words.includes(query)) matches.push({area:area,id:k.id,title:en?k.title:local.title||k.title,category:c?categoryName(c):''});
      });
    });
    matches.sort(function(a,b){return Number(b.area.id===cur.id)-Number(a.area.id===cur.id);});
    $results.innerHTML=matches.length ? '<p class="search-empty">'+matches.length+(en?' matching markers':' 个匹配标记')+'</p>'+matches.map(function(item){
      return '<button type="button" class="search-result" data-map="'+esc(item.area.id)+'" data-marker="'+esc(item.id)+'"><span>'+(completed.has(item.id)?'✓ ':'')+esc(item.title)+'</span><small>'+esc(mapName(item.area)+' · '+item.category)+'</small></button>';
    }).join('') : '<p class="search-empty">'+(en?'No matching markers':'没有匹配的标记')+'</p>';
  }

  function setSidebar(open) {
    $app.classList.toggle('sidebar-open',open);
    document.getElementById('toggle-side').setAttribute('aria-expanded',String(open));
    if(map) map.invalidateSize();
  }

  function updateFullscreen() {
    var control=document.getElementById('fullscreen');
    var active=!!document.fullscreenElement;
    control.setAttribute('aria-pressed',String(active));
    control.textContent=active?(en?'Exit fullscreen':'退出全屏'):(en?'Fullscreen':'全屏');
    if(map) map.invalidateSize();
  }

  function init() {
    $app.classList.add('has-js');
    DATA.maps.forEach(function (m) {
      var opt = document.createElement('option');
      opt.value = m.id;
      opt.textContent = mapName(m) + ' · ' + (m.markers || []).length;
      if (!$mapSel.querySelector('option[value="' + m.id + '"]')) $mapSel.appendChild(opt);
    });
    $mapSel.addEventListener('change', function () {
      var url = new URL(location.href);
      url.searchParams.set('map', $mapSel.value);
      url.searchParams.delete('marker');
      history.replaceState(null, '', url);
      load($mapSel.value);
    });
    $cats.addEventListener('click', function (e) {
      var b = e.target.closest('.cat');
      if (!b) return;
      sel[b.dataset.cid] = !sel[b.dataset.cid];
      refresh();
    });
    $q.addEventListener('input',function(){refresh();renderResults();});
    $progressFilter.addEventListener('change',function(){refresh();renderResults();});
    $results.addEventListener('click',function(event){
      var button=event.target.closest('button[data-marker]');
      if(!button)return;
      var url=new URL(location.href);url.searchParams.set('map',button.dataset.map);url.searchParams.delete('marker');history.replaceState(null,'',url);
      if(cur.id!==button.dataset.map)load(button.dataset.map);
      if(window.matchMedia('(max-width:720px)').matches)setSidebar(false);
      focusMarker(button.dataset.marker);
    });
    document.getElementById('reset-view').addEventListener('click',fitMap);
    document.getElementById('fit-map').addEventListener('click',fitMap);
    document.getElementById('zoom-in').addEventListener('click',function(){if(map)map.zoomIn();});
    document.getElementById('zoom-out').addEventListener('click',function(){if(map)map.zoomOut();});
    document.getElementById('toggle-side').addEventListener('click',function(){setSidebar(!$app.classList.contains('sidebar-open'));});
    document.getElementById('fullscreen').addEventListener('click',function(){
      if(document.fullscreenElement){document.exitFullscreen().catch(function(){});}
      else if($app.requestFullscreen){$app.requestFullscreen().catch(function(){});}
    });
    document.addEventListener('fullscreenchange',updateFullscreen);
    window.addEventListener('resize',function(){if(map)map.invalidateSize();});
    document.querySelectorAll('a[hreflang]').forEach(function(a){a.addEventListener('click',function(){
      var target=new URL(a.href);target.search=location.search;a.href=target.href;
    });});
    $showAll.addEventListener('click', function () {
      Object.keys(sel).forEach(function (k) { sel[k] = true; });
      $q.value='';
      $progressFilter.value='all';
      refresh();renderResults();
    });
    $hideAll.addEventListener('click', function () {
      Object.keys(sel).forEach(function (k) { sel[k] = false; });
      refresh();
    });
    if (DATA.maps.length) load(new URLSearchParams(location.search).get('map') || DATA.maps[0].id);
  }

  init();
})();
