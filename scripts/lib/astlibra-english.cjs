const fs = require('node:fs');
const path = require('node:path');
const { escape } = require('../../assets/routes.js');
const classicLanguage = require('./classic-language.cjs');
const writeFile = require('./write-file.cjs');
const chapters = require('../../content/games/astlibra-revision/guide.en.cjs');

const base = '/games/astlibra-revision/';
const origin = 'https://gamenote.cc';
const cover = '/assets/catalog/astlibra-revision.jpg';
const link = (id, label) => '<a href="/en' + base + (id ? id + '/' : '') + '">' + escape(label) + '</a>';
const chapterList = '<ol>' + chapters.filter(([id]) => id.startsWith('walkthrough/') && id !== 'walkthrough/postscript')
  .map(([id, title]) => '<li>' + link(id, title) + '</li>').join('') + '</ol>';
const scales = require('./astlibra-scale-builds.cjs');
const entries = [
  ['', 'ASTLIBRA Revision Guide', '<img src="' + cover + '" width="460" height="215" alt="ASTLIBRA Revision cover" style="max-width:100%;height:auto"><p>Follow the main story chapter by chapter, learn how equipment mastery and KARON skills work, and prepare for the Postscript.</p><ul><li>' + link('systems/beginners', 'Getting started') + '</li><li>' + link('walkthrough', 'Main story walkthrough') + '</li><li>' + link('walkthrough/postscript', 'Postscript overview') + '</li></ul><p>The English guide includes the main story, Shiro’s route, Libra builds and beginner essentials. Use the Chinese guide for illustrated routes and detailed item, boss and collectible references.</p>'],
  ['walkthrough', 'Main Story Walkthrough', '<p>Each chapter lists the main objectives, route blockers and points where it helps to save or resupply.</p>' + chapterList],
  ['side-quests/ciro', 'Shiro’s survival route', [
    '<p>In Chapter 5, the girl at the castle entrance introduces herself as Sheero. The two decisions below keep Shiro’s route open.</p>',
    '<h2 id="choice">At the castle gate</h2><p>When asked whether Sheero should come along, choose No. Leave her at the entrance and continue through the castle.</p>',
    '<h2 id="return">After rejoining Gau</h2><p>Before fighting the Demon King, return to the entrance and speak to Sheero. Then finish the main fight and defeat the Marionette in the extra battle. Look for Shiro at the start of Chapter 6 to receive Love.</p>',
    '<p>'+link('walkthrough/chapter-5','Chapter 5')+' · '+link('walkthrough/chapter-6','Chapter 6')+'</p>'
  ].join('')],
  [scales.category, 'Libra', scales.overview(true)],
  ['systems/libra', 'Balance, cancellation and upgrades', scales.rules],
  ...scales.chapters.map(([id,,label]) => [scales.category+'/'+id, label+' · Libra', scales.render(id,true)]),
  ...chapters.map(([id, title, steps]) => [id, title, '<h2>' + (id.startsWith('systems/') ? 'Beginner essentials' : 'Progression checklist') + '</h2><ol>' + steps.map(step => '<li>' + escape(step) + '</li>').join('') + '</ol>' + (id === 'walkthrough/chapter-5' ? '<p>'+link('side-quests/ciro','Shiro’s survival route')+'</p>' : '')]),
];
const routes = new Set(entries.map(([id]) => base + (id ? id + '/' : '')));

function build(root) {
  const menu = entries.map(([id, title]) => [base + (id ? id + '/' : ''), title]);
  for (const [id, title, content] of entries) {
    const route = base + (id ? id + '/' : '');
    const enRoute = '/en' + route;
    const menuLink = ([href, label]) => '<a href="/en' + href + '"' + (route === href ? ' aria-current="page"' : '') + '>' + escape(label) + '</a>';
    const scaleRoot = base + scales.category + '/';
    const scaleLinks = menu.filter(([href]) => href === base+'systems/libra/' || href.startsWith(scaleRoot));
    const nav = menu.filter(entry => !scaleLinks.includes(entry)).map(menuLink).join('') +
      '<section class="classic-nav-group"><h2>'+menuLink(scaleLinks[0])+'</h2><div class="classic-nav-group-items">'+
      scaleLinks.slice(1).map(menuLink).join('')+'</div></section>';
    const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(title)}${id ? " | ASTLIBRA Revision" : ""} | GAME NOTE</title><meta name="description" content="${escape(title)} for ASTLIBRA Revision.">
<link rel="canonical" href="${origin + enRoute}"><link rel="alternate" hreflang="zh-CN" href="${origin + route}"><link rel="alternate" hreflang="en" href="${origin + enRoute}">
<link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/assets/classic.css"><link rel="stylesheet" href="/assets/classic-language.css"><link rel="stylesheet" href="/assets/khazan.css"><link rel="stylesheet" href="/assets/astlibra.css"></head>
<body class="khazan-classic astlibra-classic" data-theme="classic"><a class="classic-skip" href="#main">Skip to content</a><div class="classic-shell khazan-classic-shell">
<aside class="classic-sidebar" data-pagefind-ignore="all"><a class="classic-brand" href="/en/">GAME NOTE CLASSIC</a><details open><summary>Guide directory</summary><nav class="classic-nav" aria-label="Guide directory">${nav}</nav></details></aside>
<main class="classic-main" id="main">${classicLanguage(route, true)}<h1>${escape(title)}</h1>
<article class="khazan-classic-content" data-pagefind-body>${content}</article>
<footer class="classic-footer">${link('', 'Guide home')} · <a href="/en/catalog/astlibra-revision/">Game profile</a> · <a href="${route}" lang="zh-CN">中文图文攻略</a></footer></main></div></body></html>
`;
    const dir = path.join(root, enRoute.slice(1));
    fs.mkdirSync(dir, { recursive: true });
    writeFile(path.join(dir, 'index.html'), html);
  }
}
module.exports = { build, routes };

