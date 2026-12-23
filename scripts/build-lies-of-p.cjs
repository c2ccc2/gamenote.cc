const fs = require('node:fs');
const path = require('node:path');
const { escape: esc, breadcrumb, schema } = require('../assets/routes.js');
const write = require('./lib/write-file.cjs');
const groups = require('../content/games/lies-of-p/pages.cjs');
const root = path.resolve(__dirname, '..');
const source = path.join(root, 'content/games/lies-of-p');
const base = '/games/lies-of-p/';
const origin = 'https://gamenote.cc';
const plain = s => s.replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
// Menu copy is independent of the bilingual article headings.
const menuLabel = title => title
  .replace(/[（(][A-Za-z][A-Za-z\s'-]*[）)]/g, '')
  .replace(/P-Organ\s*材料/g, '器官升级材料')
  .replace(/P-Organ/g, '器官')
  .replace(/Boss/gi, '首领')
  .replace(/DLC\s*/g, '扩展内容')
  .replace(/NPC/g, '人物')
  .replace(/Build/g, '配装')
  .replace(/Alidoro/g, '阿里多罗')
  .replace(/NG\+\/NG\+\+/g, '二周目／三周目')
  .replace(/buff/gi, '增益')
  .replace(/S\s*级/g, '顶级')
  .replace(/\s*(?:Rise of P|Memory's Melody|Mad Donkey|Survivor|Puppet of the Future|The Atoned|The White Lady|Mad Clown Puppet|Walker of Illusions|Robber Weasel|Owl Doctor)/g, '')
  .replace(/([\u3400-\u9fff])\s+(?=[\u3400-\u9fff])/g, '$1')
  .replace(/\s+/g, ' ').trim();
const pages = groups.flatMap(([group, label, entries]) => entries.map(([id, name]) => {
  const override = path.join(source, 'articles', name + '.md');
  const md = fs.readFileSync(fs.existsSync(override) ? override : path.join(source, 'source', '匹诺曹的谎言-' + name + '.md'), 'utf8').replace(/\r\n/g, '\n');
  const title = plain(md.match(/^# (.+)/m)[1]).split('｜')[0].trim();
  const description = plain(md.match(/## 一句话\s+([^\n]+)/)?.[1] || `${title}：查看操作要点、获取方式与注意事项。`);
  return { group, label, id, name, md, title, description, url: base + group + '/' + id + '/' };
}));
const articleAliases = {
  '扩展内容新武器': 'overture/weapons',
  '扩展内容新军团臂': 'overture/legion-arms',
  '扩展内容区域点位': 'overture/regions',
  '扩展内容怎么进入': 'overture/entry',
  '扩展内容 100 奖杯遗漏': 'overture/trophies',
  '扩展内容 100% 奖杯遗漏': 'overture/trophies',
  '力量技巧元素配装': 'equipment/builds',
  'GoldenLie真结局武器': 'endings/golden-lie',
  '无名木偶隐藏Boss': 'endings/nameless-puppet-unlock',
  '无名木偶隐藏首领': 'endings/nameless-puppet-unlock',
};
function inline(s) {
  const tokens = [];
  const token = html => { tokens.push(html); return `\u0000${tokens.length - 1}\u0000`; };
  s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|#[^\s)]+)\)/g, (_, title, url) => token(`<a href="${esc(url)}">${esc(title)}</a>`));
  s = s.replace(/https?:\/\/[^\s<>）]+/g, url => token(`<a href="${esc(url)}" rel="noopener noreferrer">${esc(url)}</a>`));
  s = s.replace(/《([^》]+)》/g, (all, name) => {
    const p = pages.find(p => p.name.replace(/\s/g, '') === name.replace(/\s/g, '') || p.title === name || `${p.group}/${p.id}` === articleAliases[name]);
    return p ? token(`<a href="${p.url}">${esc(all)}</a>`) : all;
  });
  return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\u0000(\d+)\u0000/g, (_, n) => tokens[n]);
}
function render(md) {
  const lines = md.split('\n');
  let html = '', index = 0;
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i].trim();
    if (!line || /^# /.test(line) || /^---+$/.test(line)) continue;
    const h = line.match(/^(#{2,6})\s+(.+)$/);
    if (h) {
      // The one-line summary is already shown below the page title.
      if (h[1].length === 2 && h[2].trim() === '一句话') {
        while (i + 1 < lines.length && !/^##\s+/.test(lines[i + 1].trim())) i++;
        continue;
      }
      // Editorial tasks stay in the source archive, outside the reader's guide.
      if (/待补|待办/.test(h[2])) { while (i + 1 < lines.length && !/^## /.test(lines[i + 1])) i++; continue; }
      const id = 'section-' + (++index);
      html += `<h${h[1].length} id="${id}">${inline(h[2])}</h${h[1].length}>`;
    } else if (line.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const cells = lines[i].trim().replace(/^\||\|$/g, '').split('|').map(s => s.trim());
        if (!cells.every(c => /^:?-+:?$/.test(c))) rows.push(cells);
        i++;
      }
      i--;
      html += `<div class="lop-table" tabindex="0" role="region" aria-label="资料表，可横向滚动"><table><thead><tr>${rows[0].map(c => `<th scope="col">${inline(c)}</th>`).join('')}</tr></thead><tbody>${rows.slice(1).map(row => `<tr>${row.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    } else if (/^>/.test(line)) {
      const quote = [];
      while (i < lines.length && /^>/.test(lines[i])) {
        const text = lines[i].replace(/^>\s?/, '');
        if (!/^(栏目|对应搜索词|核对日期)|豆包 AI/.test(text)) quote.push(text);
        i++;
      }
      i--;
      if (quote.length) html += `<blockquote>${quote.map(inline).join('<br>')}</blockquote>`;
    } else if (/^(?:[-*] |\d+[.、] )/.test(line)) {
      const ordered = /^\d/.test(line), tag = ordered ? 'ol' : 'ul', items = [];
      while (i < lines.length && /^(?:[-*] |\d+[.、] )/.test(lines[i].trim())) { items.push(inline(lines[i].trim().replace(/^(?:[-*] |\d+[.、] )/, ''))); i++; }
      i--;
      html += `<${tag}>${items.map(t => `<li>${t}</li>`).join('')}</${tag}>`;
    } else html += `<p>${inline(line)}</p>`;
  }
  return html;
}
const list = entries => `<ul class="lop-cards">${entries.map(p => `<li><h3><a href="${p.url}">${esc(menuLabel(p.title))}</a></h3><p>${esc(p.description)}</p></li>`).join('')}</ul>`;
const urls = [];
function publish(url, title, description, body, group = '') {
  const crumbs = [{ label: 'GAME NOTE', href: '/' }, { label: '攻略', href: '/games/' }, { label: '匹诺曹的谎言', href: base }];
  if (group) crumbs.push({ label: menuLabel(groups.find(g => g[0] === group)[1]), href: base + group + '/' });
  if (url !== base && url !== base + group + '/') crumbs.push({ label: menuLabel(title), href: url });
  crumbs.at(-1).current = true;
  const sidebar = `<aside class="classic-sidebar" data-pagefind-ignore="all">
    <a class="classic-brand" href="/">GAME NOTE CLASSIC</a>
    <details open><summary>匹诺曹的谎言攻略目录</summary><nav class="classic-nav" aria-label="匹诺曹的谎言攻略目录">
      <div class="classic-nav-home"><a href="${base}"${url === base ? ' aria-current="page"' : ''}>专题首页</a><button class="classic-collapse-all" type="button" aria-expanded="true" aria-label="收起所有二级菜单">全部收起</button></div>
      ${groups.map(([id, name]) => `<section class="classic-nav-group"><div class="classic-nav-group-heading"><h2><a href="${base + id}/"${url === base + id + '/' ? ' aria-current="page"' : ''}>${esc(menuLabel(name))}</a></h2><button class="classic-group-toggle" type="button" aria-expanded="true" aria-controls="lop-menu-${id}" aria-label="收起${esc(menuLabel(name))}">−</button></div><div class="classic-nav-group-items" id="lop-menu-${id}">${pages.filter(p => p.group === id).map(p => `<a href="${p.url}"${url === p.url ? ' aria-current="page"' : ''}>${esc(menuLabel(p.title))}</a>`).join('')}</div></section>`).join('')}
    </nav></details>
  </aside>`;
  const html = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} | 匹诺曹的谎言攻略 · GAME NOTE</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${origin + url}"><link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/assets/classic.css"><link rel="stylesheet" href="/assets/classic-menu.css"><link rel="stylesheet" href="/assets/lies-of-p.css"><script src="/assets/classic.js" defer></script><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${origin + url}"><meta data-pagefind-meta="game[content]" content="匹诺曹的谎言 / Lies of P"><script type="application/ld+json" data-breadcrumb-schema>${schema(crumbs)}</script></head><body><a class="lop-skip" href="#main">跳到正文</a><div data-site-header></div><div class="wrap lop-frame" data-theme="classic"><div class="classic-shell lop-layout">${sidebar}<main class="lop-main" id="main">${breadcrumb(crumbs).replace('<nav', '<nav data-lop-breadcrumb')}<article data-pagefind-body><header class="lop-heading"><p class="eyebrow">LIES OF P / 攻略资料</p><h1>${esc(title)}</h1><p class="lead">${esc(description)}</p><p class="lop-status">已完成 · 2026-12-23</p></header>${body}</article></main></div></div><div data-site-footer></div><script src="/assets/routes.js"></script><script src="/assets/content.js"></script><script src="/assets/site.js"></script></body></html>\n`;
  const file = path.join(root, url, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  write(file, html);
  urls.push(url);
}
const homeTopics = [
  ['beginner', '先把开荒路线、加点和防御练熟。', ['first-five-hours', 'starting-weapons', 'stats']],
  ['systems', '了解器官升级和武器耐久机制。', ['p-organ', 'durability']],
  ['equipment', '比较武器组装、流派和配装推荐。', ['assembly', 'builds', 'recommendations']],
  ['bosses', '按流程找首领，卡关时直接查对应打法。', ['overview', 'king-of-puppets', 'nameless-puppet']],
  ['side-quests', '本体与《序曲》任务线：查起点、步骤、易漏选择和奖励。', ['toma', 'cecile', 'overture-goddard']],
  ['collectibles', '按区域补唱片、石英、武器和易漏物品。', ['regions', 'records', 'weapons']],
  ['endings', '核对人性、索菲亚选择和三个结局。含剧情剧透。', ['three-endings', 'humanity', 'sophia']],
  ['overture', '进入《序曲》后查新武器、首领和区域点位。含扩展内容剧透。', ['entry', 'weapons', 'bosses']],
];
const homeArticleLink = (group, id) => {
  const page = pages.find(p => p.group === group && p.id === id);
  if (!page) throw new Error(`Missing Lies of P homepage link: ${group}/${id}`);
  return `<a href="${page.url}">${esc(menuLabel(page.title))}</a>`;
};
const homeDescription = '从开局、武器配装到首领打法、人性结局与区域收集，按当前问题查找本体和《序曲》攻略。';
const home = `<section class="lop-home-intro" aria-labelledby="lop-home-intro-title"><div><h2 id="lop-home-intro-title">游戏介绍</h2><p>克拉特的旅程围绕探索、武器组装与防御节奏展开。初次游玩可先确定开局武器和加点方向，沿区域推进并开启星象仪与捷径；遇到难打的首领，再按流程查招式与应对方法。</p><div class="lop-home-actions"><a class="lop-home-primary" href="${base}beginner/first-five-hours/">开始开荒攻略 <span aria-hidden="true">→</span></a><a href="${base}bosses/overview/">查看首领顺序 <span aria-hidden="true">→</span></a></div></div><img src="/assets/lies-of-p-title.svg" width="960" height="540" alt="匹诺曹的谎言攻略专题封面" loading="eager"></section>
<section class="lop-home-route" aria-labelledby="lop-home-route-title"><div class="lop-home-section-head"><div><p class="lop-home-kicker">从这里开始</p><h2 id="lop-home-route-title">按现在遇到的问题查</h2></div></div><ol class="lop-home-route-list"><li><span class="lop-home-step">01</span><div><h3>${homeArticleLink('beginner', 'first-five-hours')}</h3><p>先确定开局、升级和探索顺序，减少前期走弯路。</p></div></li><li><span class="lop-home-step">02</span><div><h3>${homeArticleLink('bosses', 'overview')}</h3><p>按区域顺序找到当前首领，再进入单独的打法页。</p></div></li><li><span class="lop-home-step">03</span><div><h3>${homeArticleLink('collectibles', 'regions')}</h3><p>推进后按区域回查支线、物品和容易错过的点位。</p></div></li></ol></section>
<section class="lop-home-library" aria-labelledby="lop-home-library-title"><div class="lop-home-section-head"><div><p class="lop-home-kicker">攻略目录</p><h2 id="lop-home-library-title">按主题查找</h2></div><p>共 ${pages.length} 篇攻略；进入栏目可查看全部文章。</p></div><div class="lop-home-topics">${homeTopics.map(([id, summary, highlights]) => `<section class="lop-home-topic"><h3><a href="${base + id}/">${esc(menuLabel(groups.find(g => g[0] === id)[1]))}<span aria-hidden="true"> →</span></a></h3><p>${esc(summary)}</p><ul>${highlights.map(articleId => `<li>${homeArticleLink(id, articleId)}</li>`).join('')}</ul></section>`).join('')}</div></section>
<aside class="lop-home-note"><strong>阅读提示</strong><p>结局、人性、支线及收集攻略可能涉及剧情剧透。部分数值与路线仍在实机复核，请按当前进度查阅。</p></aside>`;
publish(base, '匹诺曹的谎言攻略', homeDescription, home);
const sideQuestChapters = {
  toma: '本体 · 第二章', 'weeping-woman': '本体 · 第二章', venigni: '本体 · 第三章', cecile: '本体 · 第四章',
  'old-lady': '本体 · 第六章', julian: '本体 · 第六章', adelina: '本体 · 第六章', belle: '本体 · 第七至九章',
  'broken-puppet': '本体 · 第八章', hugo: '本体 · 第八章', 'alidoro-eugenie': '本体 · 第十章', 'test-subject-826': '本体 · 第十一章',
  'overture-golden-seed': '序曲 · 第一章', 'overture-rosaura': '序曲 · 第一、三、四章', 'overture-goddard': '序曲 · 第一至四章',
  'overture-crusher-puppet': '序曲 · 第三章', 'overture-salao': '序曲 · 第四章',
};
const sideQuestWarnings = new Set(['toma', 'cecile', 'julian', 'adelina', 'broken-puppet', 'alidoro-eugenie', 'overture-rosaura', 'overture-goddard', 'overture-crusher-puppet', 'overture-salao']);
const sideQuestList = entries => `<ul class="lop-cards lop-quest-cards">${entries.map(p => `<li><p class="lop-quest-meta"><span>${esc(sideQuestChapters[p.id])}</span>${sideQuestWarnings.has(p.id) ? '<span class="lop-quest-warning">有易漏条件</span>' : ''}</p><h3><a href="${p.url}">${esc(menuLabel(p.title))}</a></h3><p>${esc(p.description)}</p></li>`).join('')}</ul>`;
for (const [id, name] of groups) {
  const entries = pages.filter(p => p.group === id);
  const body = id === 'side-quests'
    ? `<aside class="lop-quest-alert"><strong>优先检查</strong><p>废弃看守者前先找${homeArticleLink('side-quests', 'toma')}；大主教前交还${homeArticleLink('side-quests', 'cecile')}的圣印；人偶之王前给${homeArticleLink('side-quests', 'adelina')}苹果。${homeArticleLink('side-quests', 'julian')}的回答影响${homeArticleLink('side-quests', 'broken-puppet')}所需手势。《序曲》里先完成${homeArticleLink('side-quests', 'overture-goddard')}的对话与交付，再推进第四章。</p></aside><section><h2>本体支线与人物任务</h2><p>按章节顺序列出 12 条任务线。卡片显示章节、关键做法和奖励，进入详情可查看具体路线。</p>${sideQuestList(entries.filter(p => !p.id.startsWith('overture-')))}</section><section><h2>《序曲》支线</h2><p>按人物合并为 5 条任务线，其中罗莎乌拉需在三个地点依次完成。</p>${sideQuestList(entries.filter(p => p.id.startsWith('overture-')))}</section>`
    : list(entries);
  publish(base + id + '/', name, `匹诺曹的谎言${name}：按问题进入详细攻略。`, body, id);
}
for (const p of pages) {
  const html = render(p.md);
  const groupPages = pages.filter(other => other.group === p.group);
  const position = groupPages.indexOf(p);
  const linkedQuest = { toma: 'overture-golden-seed', 'overture-golden-seed': 'toma', julian: 'broken-puppet', 'broken-puppet': 'julian' }[p.id];
  const related = p.group === 'side-quests'
    ? [...new Set([groupPages[position - 1], groupPages[position + 1], groupPages.find(other => other.id === linkedQuest)].filter(Boolean))]
    : groupPages.filter(other => other !== p);
  publish(p.url, p.title, p.description, `${['endings','overture'].includes(p.group) ? '<p class="lop-notice">本页包含剧情、结局或 DLC 剧透。</p>' : ''}<div class="lop-prose">${html}</div><nav class="lop-related" aria-label="同栏目攻略" data-pagefind-ignore><h2>继续查阅</h2>${p.group === 'side-quests' ? `<a href="${base}side-quests/">支线任务列表</a>` : ''}${related.map(p => `<a href="${p.url}">${esc(menuLabel(p.title))}</a>`).join('')}</nav>`, p.group);
}
const oldBossErgo = base + 'equipment/boss-ergo';
const mergedWeapons = base + 'collectibles/weapons.html';
const redirect = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>普通武器 / 首领自我素兑换 | 匹诺曹的谎言 | GAME NOTE</title><link rel="canonical" href="${origin + mergedWeapons}"><meta name="robots" content="noindex,follow"><meta http-equiv="refresh" content="0; url=${mergedWeapons}"></head><body><main><p><a href="${mergedWeapons}">查看普通武器 / 首领自我素兑换</a></p></main></body></html>\n`;
write(path.join(root, oldBossErgo, 'index.html'), redirect);
write(path.join(root, oldBossErgo + '.html'), redirect);
const sitemap = path.join(root, 'sitemap.xml');
let xml = fs.readFileSync(sitemap, 'utf8').replace(/<url>\s*<loc>https:\/\/gamenote\.cc\/games\/lies-of-p(?:\/|\.html)[\s\S]*?<\/url>/g, '');
xml = xml.replace(/\s*<\/urlset>\s*$/, '</urlset>');
xml = xml.replace('</urlset>', urls.map(url => `<url><loc>${origin + url}</loc></url>`).join('') + '</urlset>');
write(sitemap, xml);
console.log(`Built Lies of P: ${pages.length} articles, ${groups.length} categories and guide home.`);
