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
function inline(s) {
  const tokens = [];
  const token = html => { tokens.push(html); return `\u0000${tokens.length - 1}\u0000`; };
  s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|#[^\s)]+)\)/g, (_, title, url) => token(`<a href="${esc(url)}">${esc(title)}</a>`));
  s = s.replace(/https?:\/\/[^\s<>）]+/g, url => token(`<a href="${esc(url)}" rel="noopener noreferrer">${esc(url)}</a>`));
  s = s.replace(/《([^》]+)》/g, (all, name) => {
    const p = pages.find(p => p.name.replace(/\s/g, '') === name.replace(/\s/g, '') || p.title === name);
    return p ? token(`<a href="${p.url}">${esc(all)}</a>`) : all;
  });
  return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\u0000(\d+)\u0000/g, (_, n) => tokens[n]);
}
function render(md) {
  const lines = md.split('\n');
  let html = '', toc = [], index = 0;
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i].trim();
    if (!line || /^# /.test(line) || /^---+$/.test(line)) continue;
    const h = line.match(/^(#{2,6})\s+(.+)$/);
    if (h) {
      // Editorial tasks stay in the source archive, outside the reader's guide.
      if (/待补|待办/.test(h[2])) { while (i + 1 < lines.length && !/^## /.test(lines[i + 1])) i++; continue; }
      const id = 'section-' + (++index);
      if (h[1].length === 2) toc.push([id, plain(h[2])]);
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
  return { html, toc };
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
  const html = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} | 匹诺曹的谎言攻略 · GAME NOTE</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${origin + url}"><link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/assets/classic.css"><link rel="stylesheet" href="/assets/classic-menu.css"><link rel="stylesheet" href="/assets/lies-of-p.css"><script src="/assets/classic.js" defer></script><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${origin + url}"><meta data-pagefind-meta="game[content]" content="匹诺曹的谎言 / Lies of P"><script type="application/ld+json" data-breadcrumb-schema>${schema(crumbs)}</script></head><body><a class="lop-skip" href="#main">跳到正文</a><div data-site-header></div><div class="wrap lop-frame" data-theme="classic"><div class="classic-shell lop-layout">${sidebar}<main class="lop-main" id="main">${breadcrumb(crumbs).replace('<nav', '<nav data-lop-breadcrumb')}<article data-pagefind-body><header class="lop-heading"><p class="eyebrow">LIES OF P / 攻略资料</p><h1>${esc(title)}</h1><p class="lead">${esc(description)}</p><p class="lop-status">整理中 · 2026-12-11</p></header>${body}</article></main></div></div><div data-site-footer></div><script src="/assets/routes.js"></script><script src="/assets/content.js"></script><script src="/assets/site.js"></script></body></html>\n`;
  const file = path.join(root, url, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  write(file, html);
  urls.push(url);
}
publish(base, '匹诺曹的谎言攻略', '从开局、武器配装到 Boss 打法、人性结局与区域收集，按当前问题查找本体和《序曲》攻略。', `<section class="lop-start"><h2>从这里开始</h2><p><a href="${base}beginner/first-five-hours/">初次游玩：开荒前 5 小时</a> · <a href="${base}bosses/overview/">卡关：Boss 顺序与打法</a> · <a href="${base}collectibles/regions/">查漏：本体区域点位</a></p><p>结局、人性、支线和收集页包含剧情剧透，请按当前进度阅读。当前收录 ${pages.length} 篇攻略，部分数值与路线仍待实机复核。</p></section>${groups.map(([id, name]) => `<section><h2><a href="${base + id}/">${menuLabel(name)}</a></h2>${list(pages.filter(p => p.group === id))}</section>`).join('')}`);
for (const [id, name] of groups) publish(base + id + '/', name, `匹诺曹的谎言${name}：按问题进入详细攻略。`, list(pages.filter(p => p.group === id)), id);
for (const p of pages) {
  const { html, toc } = render(p.md);
  const siblings = pages.filter(other => other.group === p.group && other.id !== p.id);
  publish(p.url, p.title, p.description, `${['endings','overture'].includes(p.group) ? '<p class="lop-notice">本页包含剧情、结局或 DLC 剧透。</p>' : ''}<nav class="lop-toc" aria-label="本页目录" data-pagefind-ignore><strong>本页内容</strong><ul>${toc.map(([id, title]) => `<li><a href="#${id}">${esc(menuLabel(title))}</a></li>`).join('')}</ul></nav><div class="lop-prose">${html}</div><nav class="lop-related" aria-label="同栏目攻略" data-pagefind-ignore><h2>继续查阅</h2>${siblings.map(p => `<a href="${p.url}">${esc(menuLabel(p.title))}</a>`).join('')}</nav>`, p.group);
}
const sitemap = path.join(root, 'sitemap.xml');
let xml = fs.readFileSync(sitemap, 'utf8').replace(/<url>\s*<loc>https:\/\/gamenote\.cc\/games\/lies-of-p(?:\/|\.html)[\s\S]*?<\/url>/g, '');
xml = xml.replace('</urlset>', urls.map(url => `<url><loc>${origin + url}</loc></url>`).join('') + '</urlset>');
write(sitemap, xml);
console.log(`Built Lies of P: ${pages.length} articles, ${groups.length} categories and guide home.`);
