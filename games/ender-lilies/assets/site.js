(() => {
 'use strict';
 const storageKey = 'ender-lilies-language';
 const params = new URLSearchParams(location.search);
 let saved;
 try { saved = localStorage.getItem(storageKey); } catch { /* file:// may deny storage */ }
 let lang = ['zh', 'en'].includes(params.get('lang')) ? params.get('lang') : saved === 'en' ? 'en' : 'zh';
 const button = document.querySelector('[data-language]');
 const form = document.querySelector('[data-search-form]');
 const input = document.querySelector('[data-search-input]');
 const results = document.querySelector('[data-search-results]');
 const status = document.querySelector('[data-search-status]');
 const entries = JSON.parse(document.querySelector('#search-data')?.textContent || '[]');
 function search() {
  if (!input) return;
  const query = input.value.trim().toLocaleLowerCase();
  results.replaceChildren();
  results.hidden = !query;
  status.hidden = !query;
  if (!query) return;
  const terms = query.split(/\s+/);
  const found = entries.filter(entry => terms.every(term => entry.text.toLocaleLowerCase().includes(term)));
  status.textContent = lang === 'zh' ? `找到 ${found.length} 条结果${found.length ? '' : '，试试区域、Boss 英文名或能力名称。'}` : `${found.length} results${found.length ? '' : '. Try an area, boss or ability name.'}`;
  for (const entry of found) {
   const link = document.createElement('a');
   const title = document.createElement('strong');
   const detail = document.createElement('small');
   const target = new URL(entry.href, location.href); target.searchParams.set('lang',lang); link.href = target.href;
   title.textContent = entry.title[lang === 'zh' ? 0 : 1];
   detail.textContent = entry.description[lang === 'zh' ? 0 : 1];
   link.append(title, detail);
   results.append(link);
  }
 }
 // ===== Language renderer =====
 function renderLanguage() {
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.title = document.body.dataset[lang === 'zh' ? 'titleZh' : 'titleEn'];
  if (button) {
   button.textContent = lang === 'zh' ? '中文 / EN' : 'EN / 中文';
   button.setAttribute('aria-label', lang === 'zh' ? 'Switch to English' : '切换到中文');
  }
  if (input) {
   input.placeholder = lang === 'zh' ? '搜索道具、灵体、文书、区域或能力' : 'Search items, spirits, findings, areas or abilities';
   input.setAttribute('aria-label', lang === 'zh' ? '搜索攻略' : 'Search guides');
  }
  document.querySelectorAll('a[href]').forEach(link => {
   const raw = link.getAttribute('href');
   if (!raw || /^(?:[a-z]+:|\/\/|#)/i.test(raw)) return;
   const url = new URL(raw, location.href);
   if (!url.pathname.startsWith('/games/ender-lilies') || !url.pathname.endsWith('.html')) return;
   url.searchParams.set('lang', lang);
   link.setAttribute('href', `${url.pathname}${url.search}${url.hash}`);
  });
  try { localStorage.setItem(storageKey, lang); } catch { /* navigation keeps the preference */ }
  search();
 }
 button?.addEventListener('click', () => {
  lang = lang === 'zh' ? 'en' : 'zh';
  try { const url = new URL(location.href); url.searchParams.set('lang', lang); history.replaceState(null, '', url); } catch { /* file:// restriction */ }
  renderLanguage();
 });
 form?.addEventListener('submit', event => { event.preventDefault(); search(); });
 input?.addEventListener('input', search);
 renderLanguage();
 // ===== Stuck? help widget =====
 const stuckTemplates = {
 zh: {
  boss: `<p>卡在这个 Boss？常见的几种情况：</p><ul><li>先换上生存类遗物（祈祷念珠、损坏的音乐盒）撑住血量。</li><li>检查进入本区所需的<a href="/games/ender-lilies/abilities.html">前置能力</a>；本章首领奖励是在战后取得。</li><li>看 <a href="/games/ender-lilies/relics.html">遗物图鉴</a> 选耐久型配装。</li><li>同一招反复吃伤害？下一次只用闪避观察，不打输出。</li></ul>`,
  walkthrough: `<p>本章可能卡在某处：</p><ul><li>对照 <a href="/games/ender-lilies/abilities.html">能力解锁表</a> 看你是否已有本区所需动作。</li><li>如果够不到平台 / 过不去水域 / 爬不上墙，多半是能力问题而非路线问题。</li><li>缺前置能力？回 <a href="/games/ender-lilies/walkthrough.html">流程目录</a> 查上一章解锁条件。</li></ul>`,
  collection: `<p>找不到特定房间或道具？</p><ul><li>用搜索框输入道具名，或在地图目录输入标识定位区域。</li><li>各区域有场景地图，点开原尺寸对照地形与物品图标。</li><li>需要能力要求会标在每条房间上，先确认解锁再回访。</li></ul>`,
  spirits: `<p>找不到某个灵体？</p><ul><li>每个灵体都标注了取得章节，对照 <a href="/games/ender-lilies/walkthrough.html">流程目录</a>。</li><li>需要看具体房间？去 <a href="/games/ender-lilies/collection-guide.html">全收集攻略</a>。</li><li>已拥有灵体但想升级？回 <a href="/games/ender-lilies/endings.html">收集与结局</a> 看材料。</li></ul>`,
  relics: `<p>找不到某个遗物？</p><ul><li>每件遗物都标注了取得章节，对照 <a href="/games/ender-lilies/walkthrough.html">流程目录</a>。</li><li>需要看具体房间？去 <a href="/games/ender-lilies/collection-guide.html">全收集攻略</a> 找房间号。</li><li>进入禁区前强烈建议先拿到 <a href="/games/ender-lilies/relics.html#relic-heretic-mask">异端者面具</a>。</li></ul>`,
  endings: `<p>关于结局：</p><ul><li>三种结局对应不同条件：仁爱（A）/ 旅途终焉（B）/ 黎明祈愿（C 真结局）。</li><li>真结局需集齐 7 块石板文书残片并装备光耀的守护宝具。</li><li>不确定当前进度？回 <a href="/games/ender-lilies/walkthrough.html">流程目录</a> 对照章节状态。</li></ul>`,
  default: `<p>试试这些：</p><ul><li>用搜索框找区域 / Boss / 能力。</li><li>看 <a href="/games/ender-lilies/beginner.html">新手指南</a> 入门。</li><li>看 <a href="/games/ender-lilies/walkthrough.html">流程目录</a> 按章节推进。</li><li>看 <a href="/games/ender-lilies/collection-guide.html">全收集攻略</a> 找具体房间。</li></ul>`
 },
 en: {
  boss: `<p>Stuck on this boss? Common causes:</p><ul><li>Slot in survival relics (Prayer Beads, Broken Music Box) first.</li><li>Make sure you have the <a href="/games/ender-lilies/abilities.html">chapter ability</a>.</li><li>Check the <a href="/games/ender-lilies/relics.html">relic codex</a> for a durable loadout.</li><li>Keep dying to the same move? Spend the next attempt only dodging, no damage.</li></ul>`,
  walkthrough: `<p>Stuck in this chapter?</p><ul><li>Compare against the <a href="/games/ender-lilies/abilities.html">ability unlock chart</a>.</li><li>Can't reach a ledge / cross water / climb a wall? It's usually an ability gate, not a route problem.</li><li>Missing a prerequisite? Go back to the <a href="/games/ender-lilies/walkthrough.html">walkthrough index</a> and check the previous chapter.</li></ul>`,
  collection: `<p>Looking for a specific room or item?</p><ul><li>Use the search box above with a 1–168 room number to jump to the original article.</li><li>Each part has a high-resolution numbered overview at the top.</li><li>Required abilities are listed on each room entry.</li></ul>`,
  spirits: `<p>Can't find a spirit?</p><ul><li>Each spirit shows the chapter where it's obtained; check the <a href="/games/ender-lilies/walkthrough.html">walkthrough index</a>.</li><li>Need a specific room? See the <a href="/games/ender-lilies/collection-guide.html">collection guide</a>.</li><li>Have the spirit but want to upgrade? Check <a href="/games/ender-lilies/endings.html">collectibles & endings</a> for materials.</li></ul>`,
  relics: `<p>Can't find a relic?</p><ul><li>Each relic shows the chapter where it's obtained.</li><li>Need a specific room? See the <a href="/games/ender-lilies/collection-guide.html">collection guide</a> for the room number.</li><li>Get the <a href="/games/ender-lilies/relics.html#relic-heretic-mask">Heretic's Mask</a> before exploring the Verboten Domain.</li></ul>`,
  endings: `<p>About endings:</p><ul><li>Three endings: A Benevolence / B Journey's End / C Dawn Prayer (true ending).</li><li>True ending requires 7 Stone Tablet fragments + the Luminant Aegis Curio equipped.</li><li>Not sure of your progress? Check the <a href="/games/ender-lilies/walkthrough.html">walkthrough index</a>.</li></ul>`,
  default: `<p>Try one of these:</p><ul><li>Use the search box for an area, boss or ability.</li><li>Read the <a href="/games/ender-lilies/beginner.html">beginner guide</a>.</li><li>Open the <a href="/games/ender-lilies/walkthrough.html">walkthrough index</a>.</li><li>Browse the <a href="/games/ender-lilies/collection-guide.html">collection guide</a> for room-by-room lookup.</li></ul>`
 }
 };
 function detectPageType() {
  const p = location.pathname;
  if (/boss-[\w-]+\.html/.test(p)) return 'boss';
  if (/walkthrough-[\w-]+\.html/.test(p)) return 'walkthrough';
  if (/spirits\.html/.test(p)) return 'spirits';
  if (/relics\.html/.test(p)) return 'relics';
  if (/collection-guide/.test(p)) return 'collection';
  if (/endings\.html/.test(p)) return 'endings';
  return 'default';
 }
 const stuckBtn = document.querySelector('[data-stuck-toggle]');
 const stuckPanel = document.querySelector('[data-stuck-panel]');
 const stuckContent = document.querySelector('[data-stuck-content]');
 const stuckClose = document.querySelector('[data-stuck-close]');
 if (stuckBtn && stuckPanel && stuckContent) {
  const type = detectPageType();
  stuckContent.innerHTML = (stuckTemplates[lang] && stuckTemplates[lang][type]) || stuckTemplates[lang].default;
  const setOpen = (open) => {
   stuckPanel.hidden = !open;
   stuckBtn.setAttribute('aria-expanded', String(open));
   if (open) stuckPanel.focus();
  };
  stuckBtn.addEventListener('click', () => setOpen(stuckPanel.hidden));
  stuckClose?.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !stuckPanel.hidden) setOpen(false); });
  // Re-render content on language change
  const origRender = renderLanguage;
  renderLanguage = function() { origRender(); stuckContent.innerHTML = (stuckTemplates[lang] && stuckTemplates[lang][type]) || stuckTemplates[lang].default; };
 }
})();
