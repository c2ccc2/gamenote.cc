const fs = require('node:fs');
const { execFileSync } = require('node:child_process');
const { load } = require('cheerio');
process.chdir(require('node:path').join(__dirname, '..'));
const origin = 'https://gamenote.cc';
const xml = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const map = load(fs.readFileSync('sitemap.xml', 'utf8'), { xml: true });
const urls = new Set(map('url > loc').toArray().map(el => map(el).text().trim()));
if (!urls.size) throw Error('Empty sitemap');

// Prefer commit times over checkout times. Include edits pending publication.
const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const dates = new Map();
let date;
for (const row of git('log', '--format=@%ct', '--name-only', '--', '*.html').split(/\r?\n/)) {
  if (/^@\d+$/.test(row)) date = new Date(Number(row.slice(1)) * 1000).toISOString();
  else if (row && !dates.has(row)) dates.set(row, date);
}
for (const file of git('diff', '--name-only', 'HEAD', '--', '*.html').split(/\r?\n/)) dates.delete(file);
const entries = [...urls].map(url => {
  const u = new URL(url);
  if (u.origin !== origin) throw Error(url);
  const file = u.pathname.slice(1) + (u.pathname.endsWith('/') ? 'index.html' : '');
  const html = fs.readFileSync(file, 'utf8');
  const title = load(html.match(/<title\b[^>]*>[\s\S]*?<\/title>/i)?.[0] || '')('title').text().trim();
  if (!title) throw Error('Missing title: ' + file);
  return { url: xml(url), title: xml(title), updated: dates.get(file) || fs.statSync(file).mtime.toISOString() };
}).sort((a,b) => b.updated.localeCompare(a.updated));
const feed = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<feed xmlns="http://www.w3.org/2005/Atom">',
  '  <id>https://gamenote.cc/atom.xml</id>',
  '  <title>GAME NOTE 攻略与游戏资料</title>',
  '  <author><name>GAME NOTE</name></author>',
  '  <link rel="self" href="https://gamenote.cc/atom.xml" />',
  '  <link rel="alternate" href="https://gamenote.cc/" />',
  '  <updated>' + entries[0].updated + '</updated>',
  ...entries.map(({url,title,updated}) => [
    '  <entry>', '    <id>' + url + '</id>', '    <title>' + title + '</title>',
    '    <link rel="alternate" href="' + url + '" />',
    '    <updated>' + updated + '</updated>', '  </entry>'
  ].join('\n')),
  '</feed>', ''
].join('\n');
fs.writeFileSync('atom.xml', feed);
console.log('atom.xml:', entries.length);
