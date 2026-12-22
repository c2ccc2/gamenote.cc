const assert = require('node:assert/strict')
const fs = require('node:fs')
const {load} = require('cheerio')

for (const game of [1, 3]) {
  const recipes = require('./lib/souls-exchange.cjs')[game].trim().split('\n')
  const expected = recipes.reduce((sum, row) =>
    sum + (row.split('|').length - 3) / (game === 1 ? 2 : 3), 0)
  for (const prefix of ['', 'en/']) {
    const root = prefix + 'games/dark-souls-' + game
    const pages = new Map()
    for (const file of [root + '.html', ...fs.readdirSync(root)
      .filter(name => name.endsWith('.html') && name !== 'index.html')
      .map(name => root + '/' + name)]) {
      const read = path => {
        const $ = load(fs.readFileSync(path))
        if (path.includes('/map-') || path.includes('/world-map')){
          const count=path.includes('/world-map')?$('.region').length:1
          assert.equal($('.map-zh').length,prefix?0:count,path)
          assert.equal($('#translate').length,prefix?0:1,path)
          if (!prefix) $('.spot,#spots li span').each((_,node)=>assert.match($(node).text(),/\p{Script=Han}/u,path))
        }
        $('script,style,template').remove()
        return $
      }
      const $ = read(file)
      const directory = read(file.slice(0,-5) + '/index.html')
      if(game===1&&file.endsWith('/weapons.html')){
        for(const [type,count] of Object.entries({straight:13,great:13,ultra:5,dagger:6,thrust:5,curved:7,curvedGreat:3,katana:4})){
          assert.equal($('[data-sword="'+type+'"]').length,count,file)
        }
        assert.equal($('[data-sword] .soul-card p').length,112,file)
      }
      if(game===1&&file.endsWith('/shields.html')){
        const tables=$('.shield-scroll tbody')
        assert.deepEqual(tables.toArray().map(el=>$(el).find('tr').length),[10,20,9,4])
        assert.equal($('.gear-entry .soul-card').length,43)
        assert.equal(new Set(tables.find('a').toArray().map(a=>$(a).attr('href'))).size,43)
        tables.find('tr').each((_,row)=>{
          const a=$(row).find('a')
          const entry=$('#'+a.attr('href').split('#')[1])
          assert.equal(entry.find('h2').text(),a.text())
          assert.equal($(row).find('td').length,9)
          assert.equal(entry.find('.soul-card p').length,3)
        })
      }
      if(game===1&&file.endsWith('/spells.html')){
        assert.equal($('.gear-entry').length,71)
        assert.equal($('[data-pack=dlc]').length,5)
        for(const [i,total] of [24,23,19].entries()){
          assert.equal($('[data-pack=base][data-school="'+i+'"]').length,total)
        }
        assert.equal($('.gear-entry .gear-stat strong').length,71)
        assert.equal($('.gear-entry .soul-card p').length,142)
      }
      if(file.endsWith('/achievements.html')){
        assert.equal($('.gear-entry h2').length,game===1?41:43)
        assert.equal($('.gear-entry p').length,game===1?41:43)
      }
      assert.equal($('.souls').text(), directory('.souls').text(), file)
      assert.doesNotMatch($('.souls').text(), /undefined|NaN/, file)
      assert.ok($('.souls h1,.app h1').text().trim(), file)
      if (game===3 && file.endsWith('/rings.html')) {
        const counts=[0,0,0,0]
        $('.gear-entry h2').each((_,h)=>counts[Number($(h).text().match(/\+([123])$/)?.[1]||0)]++)
        assert.deepEqual(counts,[71,20,16,9],file)
        const rows=$('#ring-ranks tbody tr')
        assert.equal(rows.length,9,file)
        rows.each((_,row)=>{
          const links=$(row).find('a')
          assert.equal(links.length,4,file)
          const base=links.first().attr('href').split('#')[1]
          links.each((rank,a)=>{
            const id=base+(rank?'-'+rank:'')
            assert.equal($(a).attr('href').split('#')[1],id)
            assert.equal($(a).text(),$('#'+id+' .gear-stat strong').text(),id)
          })
        })
      }
      if (file.endsWith('/world-map.html')) {
        assert.equal($('.region').length, directory('.region').length)
        assert.equal($('.region li').length, game === 1 ? 144 : 325)
        $('.region').each((_, el) => assert.ok(fs.existsSync($(el).attr('data-img').slice(1))))
      }
      pages.set(file, $)
    }
    const exchange = root + '/boss-souls.html'
    const $ = pages.get(exchange)
    assert.equal($('.gear-entry').length, recipes.length)
    const choices = $('.gear-entry li a')
    assert.equal(choices.length, expected + Number(game === 3))
    choices.each((_, node) => {
      const [file, id] = $(node).attr('href').slice(1).split('#')
      const entry = pages.get(file)('#' + id)
      const recipe = $(node).closest('section').attr('id')
      assert.equal(entry.find('a[href="/' + exchange + '#' + recipe + '"]').length, 1, id)
      assert.ok(entry.find('.gear-stat strong').text().trim(), id)
      assert.ok(entry.find('p').length >= 2, id)
    })
    for (const [file, page] of pages) {
      page('.souls a,.classic-nav a,.region a').each((_, node) => {
        const href = page(node).attr('href')
        if (!href.startsWith('/' + root)) return
        const [target, id] = href.slice(1).split('?')[0].split('#')
        assert.ok(pages.has(target), file + ' -> ' + href)
        if (id) assert.equal(pages.get(target)('[id]').filter((_, el) => el.attribs.id === decodeURIComponent(id)).length, 1, href)
      })
    }
    console.log(root, pages.size, 'pages,', choices.length, 'linked recipes')
  }
}
