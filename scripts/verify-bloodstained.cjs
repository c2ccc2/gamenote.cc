const fs = require('node:fs')
const assert = require('node:assert/strict')
const cheerio = require('cheerio')
const slug = 'bloodstained-ritual-of-the-night'
const sitemap = fs.readFileSync('sitemap.xml', 'utf8')
const read = file => cheerio.load(fs.readFileSync(file, 'utf8'))
const routes = ['', '/walkthrough', '/secrets', '/demons', '/armor', '/cooking', '/alchemy', '/weapons']
const local = require('./bloodstained-local.cjs')
routes.push(...[...local.areas,...local.extras,...require('./bloodstained-menu.cjs').pages].map(page=>'/'+page[0]))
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
    if(route==='/interactive-map'){
      assert.equal($('.bsmap-layer').length>0,true)
      assert.equal($('.bsmap-content table').length,0)
      assert.equal($('.bsmap-panel a[href$="/map-markers.html"]').length,0)
      assert.equal($('.bsmap-panel h1').length,0)
      continue
    }
    if(route==='/collectible-points'){
      assert.equal($('.bsmap-collectible').length,22)
      assert.equal($('.bsmap-collectible a[href*="?entry=misc-"]').length,22)
    }
    if(route==='/map-markers'){
      assert.equal($('.bsmap-content table').length,2)
      assert.ok($('.bsmap-content tbody tr').length>=22)
    }
    assert.equal($('.classic-nav [aria-current]').attr('href'), url)
    const menuPaths = $('.classic-nav a').map((_,a)=>a.attribs.href.split('#')[0]).get()
    assert.deepEqual([...new Set(menuPaths)].sort(),routes.map(key=>locale+'/games/'+slug+key+'.html').sort(),url)
    assert.equal($('.classic-nav-group').length,8)
    assert.equal(menuPaths.length,new Set(menuPaths).size,'Duplicate menu links: '+url)
    assert.equal($('#bloodstained-menu-shards a').first().attr('href'),locale+'/games/'+slug+'/shard-system.html')
    const mapLinks = $('#bloodstained-menu-maps a').map((_, a) => a.attribs.href).get()
    assert.deepEqual(mapLinks.slice(0, 2), ['abilities', 'bosses'].map(key => locale+'/games/'+slug+'/'+key+'.html'))
    const questLinks=$('#bloodstained-menu-quests a').map((_,a)=>a.attribs.href).get()
    assert.deepEqual(questLinks,['quests','quest-susie','quest-lindsay','quest-abigail','quest-benjamin','quest-farmer'].map(key=>locale+'/games/'+slug+'/'+key+'.html'))
    if(route==='/quest-susie')assert.equal($('.local-entry').length,21)
    assert.equal(mapLinks.at(-1), locale+'/games/'+slug+'/interactive-map.html')
    if (!route) {
      const homeGroup = $('.guide-index a[href$="/abilities.html"]').closest('section')
      assert.deepEqual(homeGroup.find('a').map((_, a) => a.attribs.href).get(), mapLinks)
    }
    assert.equal($('script[data-gamenote-gtm]').length, 1)
    if(route==='/shard-archive') assert.equal($('.local-entry').length,128,url)
    if(route==='/items') assert.equal($('.local-entry').length,610,url)
    if (route === '/demons') {
      const ids = $('tr[id]').map((_, el) => el.attribs.id).get().sort()
      assert.deepEqual(ids, Array.from({length:128}, (_, i) => 'demon-'+String(i+1).padStart(3,'0')))
      assert.equal($('#lookup').attr('data-total'), String(ids.length))
    }
  }
}
for (const [url, $] of pages) {
  const other = pages.get(url.startsWith('/en/') ? url.slice(3) : '/en'+url)
  const anchors = doc => doc('main [id]').map((_, el) => el.attribs.id).get()
  assert.deepEqual(anchors($), anchors(other), url)
  const sources = doc => doc('td a[href*="#demon-"],.record-field a[href*="#demon-"]').map((_, link) =>
    link.attribs.href.split('#')[1] + doc(link).find('small').text()
  ).get()
  assert.deepEqual(sources($), sources(other), url)
  if (/\/(armor|cooking|alchemy|weapons)\.html$/.test(url)) {
    assert.ok(sources($).length, 'No material links: '+url)
    assert.equal($('td:first-child').length, other('td:first-child').length, url)
    if(url.endsWith('/weapons.html')) assert.equal($('.local-entry').length,93,url)
  }
  $('a[href],img[src],link[href]').each((_, el) => {
    const target = new URL(el.attribs.href || el.attribs.src, 'https://gamenote.cc'+url)
    if (target.origin !== 'https://gamenote.cc') return
    const path = target.pathname
    assert.ok(fs.existsSync(path.slice(1)||'index.html'), url+' → '+path)
    if (target.hash && pages.has(path)) assert.equal(pages.get(path)(target.hash).length, 1, target.href)
  })
}
console.log('Verified '+pages.size+' Bloodstained pages and 128 bilingual demon IDs.')
