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
      if(game===1&&file.endsWith('/armor.html')){
        assert.equal($('.gear-entry table.armor-parts').length,56,file)
        assert.equal($('.armor-parts tbody tr').length,220,file)
        const english=file.includes('en/games/')
        assert.equal($('#hunter-set tbody th').text(),english?'ChestHandsLegs':'胸手腿',file)
        for(const id of ['hollow-soldier-set','hollow-thiefs-set','hollow-warrior-set']){
          assert.equal($('#'+id+' tbody th').text(),english?'HeadChestLegs':'头胸腿',file)
        }
      }
      if(game===1&&file.endsWith('/headgear.html')){
        assert.equal($('.gear-entry').length,14,file)
        assert.equal($('.gear-entry a[href*="armor.html#"]').length,3,file)
      }
      if(game===1&&file.endsWith('/casting-tools.html')){
        assert.equal($('.gear-entry').length,20,file)
        assert.equal($('.gear-entry .gear-stat strong').length,20,file)
        assert.equal($('.gear-entry a[href*="weapons.html#"]').length,2,file)
        assert.equal($('#flame-route').length,1,file)
      }
      if(game===1&&file.endsWith('/weapons.html')){
        for(const [type,count] of Object.entries({spear:10,halberd:9,whip:3,fist:4,axe:6,greataxe:5,hammer:9,greatHammer:6,straight:13,great:13,ultra:5,dagger:6,thrust:5,curved:7,curvedGreat:3,katana:4})){
          assert.equal($('[data-sword="'+type+'"]').length,count,file)
        }
        assert.equal($('[data-sword]').length,108,file)
        $('[data-sword]').each((_,el)=>assert.equal($(el).find('.soul-card p').length,2,el.attribs.id))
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
      if(game===1&&file.endsWith('/knights-honor.html')){
        assert.equal($('.gear-entry').length,47,file)
        assert.equal($('.gear-entry .soul-card > a:first-of-type').length,47,file)
        assert.equal($('.gear-entry a[href*="boss-souls.html#"]').length,15,file)
        assert.equal($('.gear-entry li:first-child').length,47,file)
      }
      if(game===1&&file.endsWith('/discovery.html')){
        assert.equal($('.armor-parts tbody tr').length,11,file)
        assert.equal($('.armor-parts tbody td').last().text(),'410',file)
      }
      if(game===1&&file.endsWith('/farming.html')){
        assert.equal($('.gear-entry:has(a[target="_blank"][href*="/map-"]) .soul-card p').length,15,file)
        assert.equal($('[data-goals]').attr('data-goals'),'ds1-farming',file)
      }
      if(game===1&&/\/(route-7|route-6|route-5|route-4|route-3|start|builds|hidden-areas|hidden-bonfires|keys)\.html$/.test(file)){
        const key=file.split('/').pop().slice(0,-5)
        const count={'route-7':17,'route-6':16,'route-5':17,'route-4':12,'route-3':13,start:7,builds:6,'hidden-areas':7,'hidden-bonfires':6,keys:15}[key]
        assert.equal($('[data-goals]').attr('data-goals'),'ds1-'+key,file)
        assert.equal($('article .sgrid').first().find('a').length,count,file)
        assert.equal($('.gear-entry:has(a[target="_blank"][href*="/map-"]) .soul-card p').length,count,file)
      }
      if(game===1&&/\/(snuggly|estus)\.html$/.test(file)){
        const estus=file.endsWith('/estus.html')
        assert.equal($('.gear-entry .soul-card p').length,estus?7:20,file)
        assert.equal($('article .sgrid a').length,estus?7:20,file)
        if(estus)assert.equal($('.armor-parts tbody tr').length,8,file)
      }
      if(game===1&&file.endsWith('/achievement-route.html')){
        assert.equal($('.gear-entry').length,12,file)
        assert.equal($('.gear-entry:has(a)').length,12,file)
        assert.equal($('[data-goals]').attr('data-goals'),'ds1-roadmap',file)
      }
      if(game===1&&file.includes('/npc-')){
        const quest=file.split('/npc-')[1].slice(0,-5)
        const expectedSteps={ingward:5,ciaran:3,gough:4,chester:3,griggs:5,patches:4,dusk:5,shiva:3,lautrec:6,pyromancers:5,reah:4,solaire:6,siegmeyer:7,logan:6}[quest]
        assert.equal($('.gear-entry').length,expectedSteps,file)
        assert.equal($('.gear-entry .soul-card p').length,expectedSteps,file)
        assert.equal($('.gear-entry:has(a[target="_blank"][href*="/map-"])').length,expectedSteps,file)
        assert.equal($('[data-goals]').attr('data-goals'),'ds1-npc-'+quest,file)
      }
      if(game===1&&file.endsWith('/magic-upgrades.html'))assert.equal($('#buffs tbody tr').length,3,file)
      if(game===1&&file.endsWith('/pyromancy-upgrades.html'))assert.equal($('.armor-parts tbody td').last().text(),'340,500',file)
      if(game===1&&file.endsWith('/upgrades.html')){
        assert.equal($('article h1 + #weapon-limits').length,1,file)
        assert.equal($('article input[type="checkbox"], [data-goals], script[src$="souls-goals.js"]').length,0,file)
        assert.equal($('#weapon-limits li').length,11,file)
        assert.equal($('#weapon-limits a[href^="#goal-"]').length,10,file)
        assert.equal($('.classic-nav-group:has(a[href$="/upgrades.html"]) .classic-nav-group-items a').length,7,file)
        assert.equal($('[data-goal-list] .gear-entry').length,10,file)
        assert.equal($('[data-goal-list] a[href*="achievements.html#goal-"]').length,10,file)
        assert.equal($('[data-goal-list] a[href*="slabs.html#pickup-"]').length,9,file)
        assert.equal($('a[id^="slab-"]').length,4,file)
      }
      if(game===1&&file.endsWith('/embers.html')){
        for(const [smith,count] of Object.entries({'andre-of-astora':5,'rickert-of-vinheim':2,vamos:2,'giant-blacksmith':1})){
          assert.equal($('#'+smith+' .gear-entry h4').length,count,file)
          assert.equal($('#'+smith+' a[href$="merchants.html#'+smith+'"]').length,1,file)
        }
        assert.equal($('.smith a[href*="upgrades.html#goal-"]').length,10,file)
        assert.equal($('#giant-blacksmith li a:not([href*="boss-souls.html"])').length,17,file)
      }
      if(game===1&&file.endsWith('/merchants.html')){
        assert.equal($('.shop').length,23,file)
        assert.equal($('.shop tbody tr').length,311,file)
        assert.equal($('.shop tbody td').length,933,file)
      }
      if(game===1&&file.endsWith('/slabs.html')){
        assert.equal($('.gear-entry').length,9,file)
        assert.equal($('.gear-entry li').length,27,file)
      }
      if(game===1&&file.includes('/boss-')&&!file.endsWith('/boss-souls.html'))assert.equal($('.gear-entry p').length,4,file)
      if(game===1&&file.endsWith('/covenants.html'))assert.equal($('.gear-entry').length,9,file)
      if(game===3&&file.endsWith('/materials.html')){
        assert.equal($('.armor-parts tbody tr').length,17,file)
        assert.equal($('#slab-uses').length,1,file)
        assert.equal($('article h2').last().text(),prefix?'Farming materials':'刷强化石',file)
      }
      if(game===3&&file.endsWith('/slabs.html'))assert.equal($('.gear-entry li').length,45,file)
      if(game===3&&file.endsWith('/gems.html')){
        assert.equal($('.gear-entry').length,16,file)
        assert.equal($('.gear-entry a[href*="embers.html#coal-"]').length,15,file)
        assert.equal($('.gear-entry a[href*="map-"]').length,16,file)
      }
      if(game===3&&file.endsWith('/embers.html'))assert.equal($('[id^="coal-"]').length,5,file)
      if(game===1&&file.endsWith('/materials.html')){
        const costs=['11223','11223','11223','11223','11223','11223',...Array(9).fill('1123'),'11224','11224','11224']
        assert.equal($('.stone-costs').length,costs.length,file)
        $('.stone-costs').each((i,table)=>{
          let sum=0
          const rows=$(table).find('tbody tr')
          assert.equal(rows.length,costs[i].length,file)
          rows.each((j,row)=>{
            const cost=Number(costs[i][j])
            sum+=cost
            assert.equal($(row).find('td').first().text(),String(cost),file)
            assert.equal($(row).find('td').last().text(),String(sum),file)
          })
        })
        assert.equal($('.stone-path strong').length,9,file)
        assert.equal($('#slab-uses tbody').length,4,file)
        assert.equal($('#slab-uses tbody tr').length,9,file)
        assert.equal($('#slab-uses + #farm-chunks').length,1,file)
        assert.equal($('article h2').last().attr('id'),'farm-chunks',file)
      }
      if(game===1&&/\/(embers|materials)\.html$/.test(file)){
        assert.equal($('.gear-entry').length,10,file)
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
