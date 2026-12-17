const fs = require('node:fs')
const assert = require('node:assert/strict')
const cheerio = require('cheerio')
const slug = 'bloodstained-ritual-of-the-night'
const sitemap = fs.readFileSync('sitemap.xml', 'utf8')
const read = file => cheerio.load(fs.readFileSync(file, 'utf8'))
const routes = ['', '/walkthrough', '/secrets', '/shards', '/demons', '/armor', '/cooking', '/alchemy', '/weapons']
const pages = new Map()
for (const locale of ['', '/en']) {
  for (const route of routes) {
    const url = locale+'/games/'+slug+route+'.html'
    const file = url.slice(1)
    const $ = read(file)
    pages.set(url, $)
    const canonical = 'https://gamenote.cc'+url
    assert.equal($('link[rel=canonical]').attr('href'), canonical)
    assert.ok(sitemap.includes('<loc>'+canonical+'</loc>'), url)
    assert.equal($('main').html(), read(file.slice(0,-5)+'/index.html')('main').html(), url)
    assert.equal($('.classic-nav [aria-current]').attr('href'), url)
    assert.equal($('script[data-gamenote-gtm]').length, 1)
    if (route === '/demons') {
      const ids = $('tr[id]').map((_, el) => el.attribs.id).get().sort()
      assert.deepEqual(ids, Array.from({length:127}, (_, i) => 'demon-'+String(i+1).padStart(3,'0')))
      assert.equal($('#lookup').attr('data-total'), String(ids.length))
    }
  }
}
for (const [url, $] of pages) {
  const other = pages.get(url.startsWith('/en/') ? url.slice(3) : '/en'+url)
  const anchors = doc => doc('main [id]').map((_, el) => el.attribs.id).get()
  assert.deepEqual(anchors($), anchors(other), url)
  const sources = doc => doc('td a[href*="#demon-"]').map((_, link) =>
    link.attribs.href.split('#')[1] + doc(link).find('small').text()
  ).get()
  assert.deepEqual(sources($), sources(other), url)
  if (/\/(armor|cooking|alchemy|weapons)\.html$/.test(url)) {
    assert.ok(sources($).length, 'No material links: '+url)
    assert.equal($('td:first-child').length, other('td:first-child').length, url)
  }
  $('a[href],img[src],link[href]').each((_, el) => {
    const target = new URL(el.attribs.href || el.attribs.src, 'https://gamenote.cc'+url)
    if (target.origin !== 'https://gamenote.cc') return
    const path = target.pathname
    assert.ok(fs.existsSync(path.slice(1)||'index.html'), url+' → '+path)
    if (target.hash && pages.has(path)) assert.equal(pages.get(path)(target.hash).length, 1, target.href)
  })
}
console.log('Verified '+pages.size+' Bloodstained pages and 127 bilingual demon IDs.')
