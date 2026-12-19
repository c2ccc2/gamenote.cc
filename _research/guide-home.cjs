// Run from repository root with node _research/guide-home.cjs
const fs = require('node:fs');
const {load} = require('cheerio');
for (const en of [false,true]) {
  const t = (zh,eng) => en ? eng : zh;
  const $ = load(fs.readFileSync(t('','en/')+'games/phantom-blade-zero.html'));
  const a = $('aside a');
  const link = (el,label) => '<a href="'+el.attr('href')+'">'+label+'</a>';
  const grid = $('.pbz-grid a');
  const heading = (n,title) => '<h2><small>'+n+'</small>'+title+'</h2>';
  const group = (nodes,fn) => nodes.toArray().map((el,i)=>fn($(el),i)).join('');
  const title = $('h1').text();
  const updates = load(fs.readFileSync(t('','en/')+'updates/index.html'));
  const note = updates('a[href*="/updates/phantom-blade-zero-guide-"]').first();
  const date = note.parent().parent().find('time').attr('datetime');
  if (!date || !note.siblings('p').length) throw Error('Missing guide update');
  const file = t('guide-home','guide-home-en')+'.html';
  const html = `<!doctype html><html lang="${t('zh-CN','en')}"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>${title} · GAME NOTE</title><link rel="stylesheet" href="guide-home.css">
<body><aside><a class="brand" href="/">GAME NOTE <small>CLASSIC</small></a>
<details open><summary>${t('攻略目录','Guide contents')}</summary>
<a href="#top">${t('专题首页','Overview')}</a>
${$('aside .classic-nav-group').toArray().map(g=>'<details open><summary>'+$(g).find('h2').text()+'</summary>'+group($(g).find('a').slice(1),el=>$.html(el))+'</details>').join('')}
</details></aside>
<main id="top"><nav><a href="/games.html">${t('游戏攻略','Guides')}</a>　/　${title}<a style="margin-left:auto" href="${t('guide-home-en','guide-home')}.html">${t('English','简体中文')}</a></nav>
<header><div><small>${t('武林卷宗','MARTIAL ARCHIVES')}</small><h1>${title}</h1>
<p>${$('.pbz-info p').first().text()}</p>
${link(a.eq(3),t('从悲泣溪谷开始 →','Start at Weeping Creek →'))}</div>
${$('.pbz-landscape').html()}</header>
<section class="guide-status"><strong>${/guide-complete/.test(note.attr('href')) ? t('攻略已完成','Guide complete') : t('攻略更新','Guide update')}</strong>
<time datetime="${date}">${date}</time><span>${note.siblings('p').first().html()}</span>
${link(note,t('更新详情 →','Details →'))}</section>
${heading('01',t('主线流程','Walkthrough'))}
<section class="route">${group(a.slice(3,13),(el,i)=>link(el,'<b>'+String(i+1).padStart(2,'0')+'</b>'+el.text()))}</section>
${heading('02',t('攻略手册','Field guide'))}
<section class="library">${group(grid,el=>$.html(el))}</section>
${heading('03',t('游戏资料','Game information'))}
${$.html($('.pbz-facts'))}${$.html($('.pbz-info p').last())}
</main></body></html>`;
  const page = load(html);
  for (const el of page('a,img,link').toArray()) {
    const url = el.attribs.href || el.attribs.src;
    if (!url || url.includes('undefined')) throw Error(String(url));
    if (url.startsWith('/')) {
      const path = url.split('#')[0].slice(1);
      if (path && !fs.existsSync(path)) throw Error(path);
      page(el).attr(el.name==='img'?'src':'href','../'+url.slice(1));
    }
  }
  console.log(file,page('aside a').length,page('.route a').length);
  fs.writeFileSync('_research/'+file,page.html());
}
