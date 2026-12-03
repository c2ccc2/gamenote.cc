const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const contentDir = path.join(root, 'content/games/salt-and-sanctuary');
// The upstream marker dump is vendored so the build never needs the network.
const upstream = path.join(contentDir, 'map-upstream-markers.json');

const locales = JSON.parse(fs.readFileSync(path.join(contentDir, 'map-locales.json'), 'utf8'));
const labels = JSON.parse(fs.readFileSync(path.join(contentDir, 'map-markers.json'), 'utf8')).locale;

const descriptionsZh = require('../content/games/salt-and-sanctuary/map-descriptions.zh.json');

const cleanText = text => String(text || '').replace(/\uFFFD/g, '').replace(/[ \t]+/g, ' ').replace(/\s*\n\s*/g, '\n').trim();

// Upstream popups embed HTML with wiki links and a couple of stray characters.
// Keep the readable prose, drop the markup, and pull the boss combat facts out.
function parsePopup(popup) {
  const html = String(popup || '');
  const name = (html.match(/<h1>([\s\S]*?)<\/h1>/) || [])[1];
  const description = (html.match(/<i>([\s\S]*?)<\/i>/) || [])[1];
  const stats = {};
  const statLabels = { Health: 'health', 'Attack Types': 'attackTypes', 'Weak vs': 'weakVs', 'Strong vs': 'strongVs' };
  for (const [label, key] of Object.entries(statLabels)) {
    const re = new RegExp('<b>' + label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ':<\\/b>([\\s\\S]*?)<br\\s*/?>');
    const found = html.match(re);
    if (found) stats[key] = cleanText(found[1]);
  }
  const source = (html.match(/href="\s*(https?:[^"\s]+)\s*"/) || [])[1];
  return {
    name: cleanText(name),
    description: cleanText(String(description || '').replace(/<br\s*\/?>/gi, '\n')),
    stats,
    source: source || null
  };
}

function build() {
  const upstreamData = JSON.parse(fs.readFileSync(upstream, 'utf8'));
  const out = {};
  for (const locale of ['zh', 'en']) {
    const strings = locales[locale];
    const groupLabels = labels[locale].groupLabels;
    const categoryLabels = labels[locale].categoryLabels;
    const markerLabels = labels[locale].markerLabels;
    const locationLabels = labels[locale].locationLabels;
    // Upstream tooltips carry stray leading/trailing spaces, so match on both forms.
    const lookup = tooltip => markerLabels[tooltip] || markerLabels[` ${tooltip}`] || markerLabels[`${tooltip} `] || markerLabels[` ${tooltip} `];
    const markers = upstreamData.markers.map(marker => {
      const tooltip = marker.tooltip.trim();
      const entry = {
        id: marker.id,
        icon: marker.icoPath,
        group: groupLabels[marker.group] || marker.group,
        groupKey: marker.group,
        category: categoryLabels[marker.category] || marker.category,
        categoryKey: marker.category,
        lat: marker.lat,
        lng: marker.lng,
        label: lookup(tooltip) || tooltip,
        labelEn: tooltip
      };
      const popup = parsePopup(marker.popup);
      if (popup.description || Object.keys(popup.stats).length) {
        if (locale === 'zh' && popup.description && !descriptionsZh[marker.id]) {
          throw new Error('Missing Chinese marker description: ' + marker.id);
        }
        entry.description = locale === 'zh' ? descriptionsZh[marker.id] || '' : popup.description;
        if (Object.keys(popup.stats).length) entry.stats = popup.stats;
        if (popup.source) entry.source = popup.source;
      }
      return entry;
    });
    const locations = upstreamData.locations.map(location => ({
      id: location.id,
      label: locationLabels[location.location] || location.location,
      labelEn: location.location,
      lat: location.lat,
      lng: location.lng
    }));
    out[locale] = { strings, markers, locations };
    // Surface any upstream label we could not translate. English falls back to the upstream name.
    if (locale === 'zh') {
      const missing = [...new Set(upstreamData.markers.map(m => m.tooltip.trim()))].filter(t => !lookup(t));
      if (missing.length) console.warn(`[ssmap] ${locale}: ${missing.length} untranslated marker labels`);
    }
  }
  return out;
}

const target = path.join(root, 'assets/ssmap/markers.js');
fs.mkdirSync(path.dirname(target), { recursive: true });
fs.writeFileSync(target, 'window.GAMENOTE_SSMAP=' + JSON.stringify(build()) + ';\n');
console.log(`Wrote ${target}`);
