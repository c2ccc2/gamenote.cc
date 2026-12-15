const fs = require('node:fs')
const assert = require('node:assert/strict')
const cheerio = require('cheerio')
const {gunzipSync} = require('node:zlib')

const site = 'https://gamenote.cc'
const xml = cheerio.load(fs.readFileSync('sitemap.xml','utf8'),{xmlMode:true})
const pages = xml('loc').toArray().map(el => xml(el).text().slice(site.length))
  .filter(route => /^\/(en\/)?games\/islets[./]/.test(route))
assert.equal(new Set(pages).size,pages.length)
const indexed = new Set()
for (const file of fs.readdirSync('pagefind/fragment')) {
  const fragment = gunzipSync(fs.readFileSync('pagefind/fragment/'+file)).toString()
  const url = fragment.match(/"url":"([^"]+)"/)?.[1]
  if (url) indexed.add(new URL(url,site).pathname)
}
const routes = new Set(pages)
for (const route of pages) {
  const zh = route.replace(/^\/en\//,'/')
  const lang = zh === route ? 'zh-CN' : 'en'
  const file = route.slice(1)
  assert(indexed.has(route),'Missing from Pagefind: '+route)
  for (const path of [file,file.slice(0,-5)+'/index.html']) {
    const $ = cheerio.load(fs.readFileSync(path,'utf8'))
    assert.equal($('html').attr('lang'),lang,path)
    assert.equal($('link[rel=canonical]').attr('href'),site+route,path)
    assert.equal($('script[data-gamenote-gtm]').length,1,path)
    assert.equal($('noscript').filter((_,n)=>$(n).html().includes('GTM-W5W5PT67')).length,1,path)
    assert.equal($('.classic-crumb').length,1,path)
    assert.equal(JSON.parse($('[data-breadcrumb-schema]').text()).itemListElement.at(-1).item,site+route,path)
    assert.equal($('#guide-menu a[aria-current]').length,1,path)
    assert.equal($('#guide-menu button[aria-expanded=true]').length,5,path)
    const menu = $('#guide-menu a').toArray().map(el=>$(el).attr('href'))
    assert.equal(new Set(menu).size,menu.length,path)
    for (const href of menu) assert(routes.has(href),href)
    for (const [language,href] of [['zh-CN',zh],['en','/en'+zh]]) {
      assert(routes.has(href),href)
      assert.equal($('link[hreflang="'+language+'"]').attr('href'),site+href,path)
      assert.equal($('.language-menu a[lang="'+language+'"]').attr('href'),href,path)
    }
    $('a[href],img[src],script[src],link[href]').each((_,el)=>{
      const target = new URL($(el).attr('href')||$(el).attr('src'),site+'/'+path)
      if (target.origin === site) assert(fs.existsSync('.'+decodeURIComponent(target.pathname)),path+' → '+target.pathname)
    })
  }
}
assert.equal(pages.length,102)
console.log('Verified '+pages.length+' bilingual Islets routes, directory copies, menus, assets, GTM, sitemap and Pagefind.')
