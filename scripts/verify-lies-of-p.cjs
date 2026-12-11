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
  if (route.includes('/')) {
    assert.ok(!/[A-Za-z]/.test($('h1').text()), `Mixed article title: ${url}`);
    $('.lop-prose table tbody tr').each((_, row) => {
      $(row).find('td').slice(0, 2).each((__, cell) => {
        assert.ok(!/[\u3400-\u9fff]{2,}\s+[A-Z][a-z]{2,}/.test($(cell).text()), `Mixed table label: ${url}`);
      });
    });
  }
  assert.equal($('link[rel=canonical]').attr('href'), 'https://gamenote.cc' + url);
  assert.equal($('script[data-gamenote-gtm]').length, 1, `Missing shared analytics: ${url}`);
  assert.ok($('[data-pagefind-body]').text().length > 80, url);
  assert.equal($('.lop-prose details').length, 0, 'Core information must remain visible');
  if ($('.lop-prose').length) {
    assert.ok($('.lop-heading .lead').text().trim(), `Missing opening summary: ${url}`);
    assert.ok(!$('.lop-prose h2').toArray().some(el => $(el).text().trim() === '一句话'), `Duplicate summary heading: ${url}`);
    assert.ok(!$('.lop-prose p').toArray().some(el => $(el).text().trim() === $('.lop-heading .lead').text().trim()), `Duplicate summary paragraph: ${url}`);
  }
  assert.equal($('.lop-toc').length, 0, `Contents block returned: ${url}`);
  if (route === 'side-quests') assert.equal($('.lop-quest-cards li').length, groups.find(group => group[0] === 'side-quests')[2].length, 'Missing visible side quest summaries');
  assert.equal($('[data-lop-breadcrumb]').length, 1, `Guide breadcrumb was replaced: ${url}`);
  assert.equal($('[data-breadcrumb-schema]').length, 1, url);
  assert.equal($('[data-lop-breadcrumb] [aria-current="page"]').length, 1, url);
  assert.ok(!/[A-Za-z]/.test($('.classic-nav,.lop-related').text()), `Mixed menu languages: ${url}`);
  assert.equal($('a[href*="/equipment/boss-ergo"]').length, 0, `Removed article still linked: ${url}`);
  assert.ok(!/Games|endings|beginner|overture/.test($('[data-lop-breadcrumb]').text()), url);
  assert.equal($('.classic-nav-group-items>a').length, groups.reduce((n, group) => n + group[2].length, 0), url);
  assert.deepEqual($('.classic-nav-group-heading h2 a').map((_, el) => $(el).attr('href')).get(), groups.map(([id]) => `/games/lies-of-p/${id}.html`), `Wrong menu order: ${url}`);
  if (!route) assert.deepEqual($('.lop-home-topic h3 a').map((_, el) => $(el).attr('href')).get(), groups.map(([id]) => `/games/lies-of-p/${id}.html`), 'Homepage topics differ from menu order');
  $('a[href],link[href],script[src],img[src]').each((_, el) => {
    const href = $(el).attr('href') || $(el).attr('src');
    if (!href.startsWith('/') && !href.startsWith('#')) return;
    const target = new URL(href, 'https://gamenote.cc' + url);
    const file = path.join(root, target.pathname.endsWith('/') ? target.pathname + 'index.html' : target.pathname);
    assert.ok(fs.existsSync(file), `Broken link ${url}: ${href}`);
    if (target.hash && target.pathname === url) assert.ok($('[id]').toArray().some(e => $(e).attr('id') === decodeURIComponent(target.hash.slice(1))), `Missing anchor: ${href}`);
  });
}
for (const oldUrl of ['/games/lies-of-p/equipment/boss-ergo.html', '/games/lies-of-p/equipment/boss-ergo/index.html']) {
  const old = cheerio.load(fs.readFileSync(path.join(root, oldUrl), 'utf8'));
  assert.equal(old('meta[http-equiv="refresh"]').attr('content'), '0; url=/games/lies-of-p/collectibles/weapons.html');
  assert.equal(old('link[rel="canonical"]').attr('href'), 'https://gamenote.cc/games/lies-of-p/collectibles/weapons.html');
}
const home = fs.readFileSync(path.join(root, 'games.html'), 'utf8');
assert.ok(home.includes('/games/lies-of-p.html'), 'Missing guide directory entry');
assert.ok(fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8').includes('/games/lies-of-p.html'), 'Missing sitemap entry');
console.log(`Verified ${routes.length} Lies of P pages, links, anchors, visible content and latest-source hashes.`);
