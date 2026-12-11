const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const cheerio = require('cheerio');
const groups = require('../content/games/lies-of-p/pages.cjs');
const root = path.resolve(__dirname, '..');
const source = path.join(root, 'content/games/lies-of-p');
const manifest = require('../content/games/lies-of-p/import-manifest.json');
for (const doc of manifest.documents) {
  assert.equal(doc.created, [...doc.versions].map(v => v.created).sort().at(-1), `Not latest: ${doc.name}`);
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(source, 'source', doc.name))).digest('hex'), doc.sha256, `Source drift: ${doc.name}`);
}
const routes = ['', ...groups.flatMap(([id,,entries]) => [id, ...entries.map(([slug]) => id + '/' + slug)])];
for (const route of routes) {
  const url = '/games/lies-of-p' + (route ? '/' + route : '') + '.html';
  const $ = cheerio.load(fs.readFileSync(path.join(root, url), 'utf8'));
  assert.equal($('h1').length, 1, url);
  assert.equal($('link[rel=canonical]').attr('href'), 'https://gamenote.cc' + url);
  assert.equal($('script[data-gamenote-gtm]').length, 1, `Missing shared analytics: ${url}`);
  assert.ok($('[data-pagefind-body]').text().length > 80, url);
  assert.equal($('.lop-prose details').length, 0, 'Core information must remain visible');
  assert.equal($('[data-lop-breadcrumb]').length, 1, `Guide breadcrumb was replaced: ${url}`);
  assert.equal($('[data-breadcrumb-schema]').length, 1, url);
  assert.equal($('[data-lop-breadcrumb] [aria-current="page"]').length, 1, url);
  assert.ok(!/[A-Za-z]/.test($('.classic-nav,.lop-toc,.lop-related').text()), `Mixed menu languages: ${url}`);
  assert.ok(!/Games|endings|beginner|overture/.test($('[data-lop-breadcrumb]').text()), url);
  assert.equal($('.classic-nav-group-items>a').length, groups.reduce((n, group) => n + group[2].length, 0), url);
  $('a[href],link[href],script[src],img[src]').each((_, el) => {
    const href = $(el).attr('href') || $(el).attr('src');
    if (!href.startsWith('/') && !href.startsWith('#')) return;
    const target = new URL(href, 'https://gamenote.cc' + url);
    const file = path.join(root, target.pathname.endsWith('/') ? target.pathname + 'index.html' : target.pathname);
    assert.ok(fs.existsSync(file), `Broken link ${url}: ${href}`);
    if (target.hash && target.pathname === url) assert.ok($('[id]').toArray().some(e => $(e).attr('id') === decodeURIComponent(target.hash.slice(1))), `Missing anchor: ${href}`);
  });
}
const home = fs.readFileSync(path.join(root, 'games.html'), 'utf8');
assert.ok(home.includes('/games/lies-of-p.html'), 'Missing guide directory entry');
assert.ok(fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8').includes('/games/lies-of-p.html'), 'Missing sitemap entry');
console.log(`Verified ${routes.length} Lies of P pages, links, anchors, visible content and latest-source hashes.`);
