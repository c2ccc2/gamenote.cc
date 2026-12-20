const fs = require('node:fs');
const assert = require('node:assert/strict');
const {load} = require('cheerio');
const slug = 'ori-and-the-will-of-the-wisps';
const plan = fs.readFileSync('content/games/'+slug+'/目录规划.md','utf8');
const sections = [];
const routes = new Set();
const totals = {已有:0,续写:0,规划:0};
for (const line of plan.split(/\r?\n/)) {
  if (line.startsWith('## ') && line.includes(' / ')) {
    sections.push({titles:line.slice(3).split(' / '),pages:[]});
  }
  if (!line.startsWith('| ') || line.startsWith('| 路径名') || line.startsWith('| ---')) continue;
  const fields = line.split('|').slice(1,-1).map(s=>s.trim());
  assert(fields.length===5 && fields.every(Boolean),line);
  const [id,zh,en,status] = fields;
  assert(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id) && !routes.has(id),id);
  assert(/^(已有|(规划|续写) [ABCD])$/.test(status),status);
  routes.add(id);
  totals[status.split(' ')[0]]++;
  if (!status.startsWith('规划')) sections.at(-1).pages.push({id,titles:[zh,en]});
}
assert.equal(sections.length,10);
assert.equal(sections[0].pages[0].id,'home');
assert(plan.includes('共 '+routes.size+' 组中英文页面，其中 '+totals.已有+' 组已有正文、'+totals.续写+' 组需要续写、'+totals.规划+' 组待建。共 '+routes.size*2+' 个语言页面'));
assert(plan.includes('目录完成度为 '+Number((100*totals.已有/routes.size).toFixed(1))+'%'));
for (const [lang,prefix] of ['','/en'].entries()) {
  const base = prefix+'/games/'+slug;
  const href = id=>base+(id==='home'?'':'/'+id)+'.html';
  const pages = sections.flatMap(s=>s.pages);
  const groups = sections.slice(1).filter(s=>s.pages.length);
  for (const page of pages) {
    const file = href(page.id).slice(1);
    assert(fs.existsSync(file),file);
    if (page.id==='interactive-map') continue;
    const q = load(fs.readFileSync(file,'utf8'));
    const menu = q('.classic-nav');
    assert.deepEqual(menu.find('.classic-nav-group h2').toArray().map(h=>q(h).text()),groups.map(g=>g.titles[lang]),file);
    assert.deepEqual(menu.find('a').toArray().map(a=>[q(a).attr('href'),q(a).text(),q(a).attr('target')]),
      pages.map(p=>[href(p.id),p.titles[lang],p.id==='interactive-map'?'_blank':undefined]),file);
    menu.find('.classic-nav-group').each((i,node)=>{
      assert.deepEqual(q(node).find('a').toArray().map(a=>q(a).attr('href')),groups[i].pages.map(p=>href(p.id)),file);
    });
  }
}
console.log(routes.size,'route pairs',totals);
