const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const source = process.argv[2];
if (!source) throw Error('Usage: node scripts/import-lies-of-p-local.cjs <source directory>');
const dest = path.join(root, 'content/games/lies-of-p');
fs.mkdirSync(path.join(dest, 'source'), { recursive: true });
const groups = new Map();
for (const file of fs.readdirSync(source).filter(f => f.endsWith('.md'))) {
  const name = file.replace(/ \(\d+\)(?=\.md$)/, '');
  const stat = fs.statSync(path.join(source, file));
  const entry = { file, created: stat.birthtime.toISOString(), modified: stat.mtime.toISOString() };
  if (!groups.has(name)) groups.set(name, []);
  groups.get(name).push(entry);
}
const manifest = [];
for (const [name, versions] of [...groups].sort(([a], [b]) => a.localeCompare(b, 'zh'))) {
  versions.sort((a, b) => b.created.localeCompare(a.created) || b.modified.localeCompare(a.modified) || b.file.localeCompare(a.file, 'en', { numeric: true }));
  const selected = versions[0];
  const bytes = fs.readFileSync(path.join(source, selected.file));
  fs.writeFileSync(path.join(dest, 'source', name), bytes);
  manifest.push({ name, selected: selected.file, created: selected.created, sha256: crypto.createHash('sha256').update(bytes).digest('hex'), versions });
}
fs.writeFileSync(path.join(dest, 'import-manifest.json'), JSON.stringify({ selection: 'Newest filesystem creation time; modification time then numeric filename break ties.', documents: manifest }, null, 2) + '\n');
console.log(`Imported ${manifest.length} latest documents from ${[...groups.values()].flat().length} files.`);
