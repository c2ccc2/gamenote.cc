const fs = require('node:fs');
const assert = require('node:assert/strict');
const {load} = require('cheerio');

module.exports = function verifyLinks(guidePages) {
  for (const prefix of ['', 'en/']) {
    const base = prefix+'games/ori-and-the-will-of-the-wisps';
    const docs = new Map();
    for (const [slug] of [...guidePages,['/interactive-map']]) {
      const path = base+slug;
      const html = fs.readFileSync(path+'.html','utf8');
      assert.equal(html,fs.readFileSync(path+'/index.html','utf8'),path);
      docs.set(path+'.html',load(html));
    }
    const points = JSON.parse(docs.get(base+'/interactive-map.html')('#points').text()).markers;
    const ids = new Set(points.map(m=>m.num));
    assert.equal(ids.size,388);
    for (const [file,q] of docs) {
      const slugs = q('main section[id]').map((_,el)=>q(el).attr('id')).get();
      assert.equal(slugs.length,new Set(slugs).size,file);
      assert(!q('main').text().includes('undefined'),file);
      for(const section of q('main .ori-note')) assert(q(section).text().trim().length>20,file);
      for (const a of q('a[href]')) {
        const [path,id] = q(a).attr('href').split('#');
        if (path.startsWith('/'+base)) assert(docs.has(path.slice(1)),file+' → '+path);
        if (!id) continue;
        if (id.startsWith('point=')) assert(ids.has(id.slice(6)),file+' → '+id);
        if (id.includes('=')) continue;
        const target = path ? docs.get(path.slice(1)) : q;
        if (target) assert(target('#'+id).length,file+' → '+path+'#'+id);
      }
    }
    const routes = points.filter(m=>m.guide);
    for (const m of routes) {
      const [key,id] = m.guide.split('#');
      const q = docs.get(base+'/'+key+'.html');
      assert(q && q('#'+id+' a[href$="point='+m.num+'"]').length,m.guide+' ↔ '+m.num);
    }
    console.log(base,docs.size,'pages',routes.length,'two-way links');
  }
};
