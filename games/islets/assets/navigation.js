(() => {
  const doc = document.documentElement
  const en = doc.dataset.locale === 'en'
  const base = (en ? '/en' : '') + '/games/islets'
  const params = new URLSearchParams(location.search)
  const legacy = location.pathname.match(/\/(boss|walkthrough)-detail(?:\.html|\/)/)
  const id = params.get('id')
  const menu = document.querySelector('#guide-menu')
  const mobile = document.querySelector('[aria-controls="guide-menu"]')
  function toggle(button) {
    const expanded = button.getAttribute('aria-expanded') === 'true'
    button.setAttribute('aria-expanded', String(!expanded))
    document.getElementById(button.getAttribute('aria-controls')).hidden = expanded
  }
  const key = 'gamenote:classic-directory:/games/islets'
  const side = menu.parentElement
  const groups = [...menu.querySelectorAll('button[aria-controls]')]
  function saveMenu() {
    if (menu.hidden) return
    const closed = groups.filter(b=>b.getAttribute('aria-expanded')==='false').map(b=>b.getAttribute('aria-controls'))
    try { sessionStorage.setItem(key, JSON.stringify({closed,top:side.scrollTop,inner:menu.scrollTop})) } catch {}
  }
  function restoreMenu() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(key))
      if (!saved) return false
      groups.forEach(b=>{
        if(saved.closed.includes(b.getAttribute('aria-controls')) !== (b.getAttribute('aria-expanded')==='false')) toggle(b)
      })
      side.scrollTop = saved.top
      menu.scrollTop = saved.inner
      return true
    } catch { return false }
  }
  menu.addEventListener('click', saveMenu)
  window.addEventListener('pagehide',saveMenu)
  window.addEventListener('pageshow',e=>{if(e.persisted)restoreMenu()})
  function layout() {
    const desktop = matchMedia('(min-width: 861px)').matches
    menu.hidden = !desktop
    mobile.setAttribute('aria-expanded', String(desktop))
    if (desktop && !restoreMenu()) {
      const active = menu.querySelector('[aria-current]')
      if (active && active.getBoundingClientRect().bottom > innerHeight)
        menu.parentElement.scrollTop = active.offsetTop - innerHeight / 2
    }
  }
  mobile.onclick = () => { saveMenu(); toggle(mobile); if(!menu.hidden) restoreMenu() }
  menu.querySelectorAll('button').forEach(button => button.onclick = () => toggle(button))
  matchMedia('(min-width: 861px)').addEventListener('change', layout)
  layout()

  function detail(kind, value) {
    return base + '/' + (kind === 'boss' ? 'bosses' : 'walkthrough') + '/' + value + '.html'
  }
  if (legacy && id && Array.from(menu.querySelectorAll('a')).some(a => a.pathname === detail(legacy[1],id))) {
    location.replace(detail(legacy[1],id) + location.hash)
    return
  }
  function syncLanguage() {
    document.querySelectorAll('.language-menu a').forEach(a => {
      a.search = location.search
      const u = new URL(a.href)
      u.searchParams.delete('lang')
      const hash = location.hash.replace(/-en$/, '')
      u.hash = hash && a.lang === 'en' && document.getElementById(hash.slice(1)+'-en') ? hash+'-en' : hash
      a.href = u.href
    })
  }
  syncLanguage()
  addEventListener('hashchange', syncLanguage)
  if (params.get('lang') === 'en' && !en) {
    location.replace(document.querySelector('.language-menu a[lang=en]').href)
    return
  }
  const main = document.querySelector('main')
  if (main.querySelector('.boss-card,.chapter-card, a[href*="walkthrough-detail.html?id="]')) main.querySelector('.directory-fallback')?.remove()
  function normalizeLinks(root) {
    for (const a of root.querySelectorAll('a[href]')) {
      if (a.origin !== location.origin || a.pathname.startsWith('/games/islets/assets/')) continue
      if (en && a.pathname.startsWith('/games/islets')) a.pathname = '/en' + a.pathname
      const match = a.pathname.match(/\/(boss|walkthrough)-detail\.html$/)
      const value = new URL(a.href).searchParams.get('id')
      if (match && value) a.href = detail(match[1],value) + a.hash
      if (a.pathname.endsWith('/sky-city-map.html')) {
        a.target = '_blank'
        a.rel = 'noopener'
      }
    }
  }
  normalizeLinks(document.body)
  // Filters replace their result grids, so rebuild headings only for newly rendered cards.
  function formatEntries() {
    const cards = main.querySelectorAll('article:is(.area,.npc,.monster,.entry,.clue,.area-secret,.item),article.card[id],article.card:has(.check),article.letter')
    for (const card of cards) {
      if (card.closest('.guide-entry')) continue
      const heading = card.querySelector('h2,h3')
      if (!heading) continue
      const check = card.querySelector('.check')
      if (check) {
        check.setAttribute('aria-label',heading.textContent)
        check.setAttribute('aria-pressed',String(card.classList.contains('done')))
      }
      const entry = document.createElement('div')
      entry.className = 'guide-entry'
      entry.hidden = card.classList.contains('hidden')
      if (card.id) {
        entry.id = card.id
        card.removeAttribute('id')
      }
      card.before(entry)
      entry.append(heading,card)
    }
  }
  function upgradeAnchors() {
    const grid = main.querySelector('#grid')
    if (!grid || !main.querySelector('#notice')) return
    const entries = grid.querySelectorAll('.guide-entry')
    if (entries.length && entries[0].id) return
    main.querySelector('.upgrade-jumps')?.remove()
    if (!entries.length) return
    const nav = document.createElement('nav')
    nav.className = 'upgrade-jumps'
    nav.setAttribute('aria-label',en?'Jump to record':'按编号跳转')
    entries.forEach((entry,index) => {
      entry.id = entry.querySelector('.check').dataset.id
      if (index % 10) return
      const end = entries[Math.min(index+9,entries.length-1)]
      const link = document.createElement('a')
      link.href = '#'+entry.id
      link.textContent = entry.id.slice(-2)+'–'+end.querySelector('.check').dataset.id.slice(-2)
      nav.append(link)
    })
    if (entries.length > 10) grid.before(nav)
  }
  formatEntries()
  upgradeAnchors()
  new MutationObserver(() => {
    normalizeLinks(main)
    formatEntries()
    upgradeAnchors()
  }).observe(main, {childList:true,subtree:true})
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
})()
