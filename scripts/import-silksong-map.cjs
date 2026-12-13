const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const input = process.argv[2];
assert.ok(input, 'Usage: node scripts/import-silksong-map.cjs <silksong_map_data.json>');
const source = JSON.parse(fs.readFileSync(input, 'utf8'));
const { mapEdges, mapLinks } = source.interactiveMap;
const coordinates = point => Array.isArray(point) && point.length === 2 && point.every(Number.isFinite);
const segments = lines => lines.filter(line => line.length === 2 && line.every(coordinates));
const outlines = mapEdges
  .filter(area => !/\bTODO\b/i.test(area.name))
  .map(area => ({ lines: segments(area.lines) }));
const links = segments(Object.values(mapLinks).flat());
const labels = source.locations.filter(label => coordinates(label.pos)).map(({ name, pos }) => ({ name, pos }));
assert.ok(outlines.length && links.length && labels.length, 'Missing geometry in map snapshot');

// Exclude markers clearly outside the main map instead of expanding the initial view
// to encompass disconnected source placeholders.
const geometry = outlines.flatMap(area => area.lines.flat()).concat(links.flat(), labels.map(label => label.pos));
const lower = [0, 1].map(axis => Math.min(...geometry.map(point => point[axis])) - 100);
const upper = [0, 1].map(axis => Math.max(...geometry.map(point => point[axis])) + 100);
const withinMap = pos => coordinates(pos) && pos.every((value, axis) => value >= lower[axis] && value <= upper[axis]);
const seen = new Set();
const categories = source.categories.map(({ id, name, group, list }) => {
  const markers = [];
  for (const marker of list) {
    const { pos, name: title, uid } = marker;
    if (!withinMap(pos) || !title?.trim()) continue;
    const idBase = id + '-' + uid;
    const idWithCoordinates = idBase + '-' + pos.join(',');
    const key = seen.has(idBase) ? idWithCoordinates : idBase;
    if (seen.has(key)) continue;
    seen.add(key);
    markers.push({ id: key, name: title.trim(), pos });
  }
  return { id, name, group, markers };
});
assert.ok(categories.every(category => source.groups.some(group => group.id === category.group)), 'Unknown marker group');
const result = { outlines, links, labels, categories };
const target = path.join(__dirname, '../assets/silksong-map/points.json');
fs.mkdirSync(path.dirname(target), { recursive: true });
fs.writeFileSync(target, JSON.stringify(result) + '\n');
console.log('Imported ' + categories.reduce((count, category) => count + category.markers.length, 0) + ' map markers.');
