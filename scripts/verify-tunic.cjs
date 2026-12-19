const fs = require('node:fs');
const assert = require('node:assert/strict');
const cheerio = require('cheerio');
const directions = require('../assets/tunic-map/directions.js');
const {groups,regions,related,wikiBase,regionSources,nodes,stock,maps,names,categories,markerZh,manualLocations,mainWalkthrough,walkthroughMarkers,checkpoints,chapterMaps,bossMarkers} = require('./lib/tunic-map-integrated.cjs');
const pages = [['', '', '', []], ...groups.flatMap(group=>group[2])];
for (const en of [false,true]) {
  const prefix = en ? '/en' : '';
  for (const [key,zh,english,entries] of pages) {
    const route = '/games/tunic'+(key?'/'+key:'')+'.html';
    const url=prefix+route;
    for (const file of [url.slice(1),url.slice(1,-5)+'/index.html']) {
      const $=cheerio.load(fs.readFileSync(file,'utf8'),{scriptingEnabled:false});
      const sharedMenuScript = $('script[src="/assets/classic.js"][defer]').length;
      $('script').remove();
      assert.equal($('html').attr('lang'),en?'en':'zh-CN',file);
      assert.equal($('link[rel=canonical]').attr('href'),'https://gamenote.cc'+url,file);
      if (key === 'interactive-map') {
        assert.equal(sharedMenuScript,0,file);
        assert.equal($('#map-sel option').length,maps.length,file);
        assert.equal($('noscript a').length,maps.length+1,file);
        assert.equal($('.map-toolbar button').length,5,file);
        assert.equal($('.map-nav a').length,2,file);
        for(const id of ['reset-view','show-all','hide-all','search-results','toggle-side','fullscreen','fit-map','progress-summary','progress-filter']) assert.equal($('#'+id).length,1,file);
      } else {
        assert.equal(sharedMenuScript,1,file);
        assert.equal($('.classic-sidebar > details[open] > .classic-nav').length,1,file);
        assert.equal($('.classic-collapse-all').length,1,file);
        const toggles=$('.classic-group-toggle').toArray();
        assert.equal(toggles.length,groups.length,file);
        toggles.forEach((button,i)=>{
          const target=$(button).attr('aria-controls');
          assert.equal(target,'tunic-menu-'+groups[i][2][0][0],file);
          assert.equal($('#'+target).length,1,file);
          assert.equal($(button).attr('aria-expanded'),'true',file);
        });
        assert.equal($('.classic-nav a[aria-current=page]').length,1,file);
        assert.equal($('.classic-nav a').length,pages.length,file);
        assert.equal($('.classic-nav a[href$="interactive-map.html"]').attr('target'),'_blank',file);
      }
      assert.equal($('.language-menu a[lang=en]').attr('href'),'/en'+route,file);
      assert.equal($('.language-menu a[lang=zh-CN]').attr('href'),route,file);
      assert.equal($('main .classic-entry').length,entries.length,file);
      if(['equipment','ability-cards'].includes(key)){
        const icons=$('main .tunic-item-icon').toArray();
        assert.equal(icons.length,entries.length,file);
        icons.forEach((icon,i)=>{
          assert.equal($(icon).attr('alt'),entries[i][en?1:0],file);
          const src=$(icon).attr('src');
          assert(src.startsWith('/assets/tunic-items/') && fs.existsSync(src.slice(1)),file+' missing item image');
          assert.equal(fs.readFileSync(src.slice(1)).subarray(0,8).toString('hex'),'89504e470d0a1a0a',src);
        });
        assert.equal(new Set(icons.map(icon=>$(icon).attr('src'))).size,icons.length,file);
      }
      const map=maps.find(item=>'map-'+item.id===key);
      if (map) {
        assert.equal($('main .tunic-marker-group tbody tr').length,map.markers.length,file);
        assert.equal($('main .tunic-full-map img').attr('src'),'/assets/tunic-map/'+map.image,file);
        assert.ok(fs.existsSync('assets/tunic-map/'+map.image),map.image);
        for (const marker of map.markers) {
          const row = $('[id="marker-'+marker.id+'"]');
          assert.equal(row.length,1,file);
          assert.ok(markerZh[marker.id],marker.id);
          assert.equal(row.find('th').text(),en?marker.title:markerZh[marker.id].title,file);
          const text = row.find('td').first().html().replace(/<br>/g,'\n');
          const decoded = cheerio.load('<span>'+text+'</span>').text();
          assert.equal(directions.normalize(decoded),directions.normalize((en?marker.description:markerZh[marker.id].description)||'—'),file);
          if(en) assert(!/[\u3400-\u9fff]/.test(row.text()),marker.id+' mixed Chinese');
          else assert(!/[A-Za-z]{2,}/.test(row.text()),marker.id+' mixed English');
        }
      }
      if (key === 'map-gallery') assert.equal($('.tunic-map-gallery article').length,maps.length,file);
      if (mainWalkthrough[key]) {
        assert.equal($('.tunic-chapter-check h3').length,checkpoints[key].length,file);
        assert.equal($('.tunic-chapter-figure').length,chapterMaps[key].length,file);
        assert.equal($('.tunic-chapter-point').length,chapterMaps[key].reduce((sum,figure)=>sum+figure[1].length,0),file);
        const expected=entries.flatMap(step=>step[4]);
        const links=$('main .tunic-walkthrough-marker').toArray();
        assert.equal(links.length,expected.length,file);
        links.forEach((anchor,i)=>{
          const dest=new URL($(anchor).attr('href'),'https://gamenote.cc');
          assert.equal(dest.searchParams.get('marker'),expected[i],file);
          assert.equal(dest.searchParams.get('map'),walkthroughMarkers.get(expected[i]).map,file);
          assert.equal($(anchor).attr('target'),'_blank',file);
        });
      }
      if (bossMarkers[key]) {
        const links=$('main .tunic-walkthrough-marker').toArray();
        assert.equal(links.length,bossMarkers[key].length,file);
        links.forEach((anchor,i)=>{
          const destination=new URL($(anchor).attr('href'),'https://gamenote.cc');
          const id=bossMarkers[key][i];
          assert.equal(destination.searchParams.get('marker'),id,file);
          assert.equal(destination.searchParams.get('map'),walkthroughMarkers.get(id).map,file);
          assert.equal($(anchor).attr('target'),'_blank',file);
        });
      }
      if (['equipment','ability-cards','potions','offering-locations','shop','key-items','secrets','fairies','treasures','gold-coins','moneybanks','golden-path','glyph-tower'].includes(key)) {
        const expected=entries.flatMap(row=>row[4]||[]);
        const links=$('main .tunic-walkthrough-marker').toArray();
        assert.equal(links.length,expected.length,file);
        links.forEach((element,i)=>{
          const target=new URL($(element).attr('href'),'https://gamenote.cc');
          assert.equal(target.searchParams.get('marker'),expected[i],file);
          assert.equal(target.searchParams.get('map'),walkthroughMarkers.get(expected[i]).map,file);
        });
      }
      if (key === 'manual-pages') {
        const links = $('main .tunic-manual-coordinate').toArray();
        assert.equal(links.length,28,file);
        links.forEach((anchor,i)=>{
          const destination=new URL($(anchor).attr('href'),'https://gamenote.cc');
          const location=manualLocations.get(i*2);
          assert.equal(destination.searchParams.get('map'),location.map,file);
          assert.equal(destination.searchParams.get('marker'),location.id,file);
          assert.equal($(anchor).attr('target'),'_blank',file);
          assert.equal($(anchor).text(),en?'View interactive map':'查看交互地图',file);
          assert.equal($(anchor).siblings('a[href*="book.tunic.wiki/instruction-booklet/img/"]').length,2,file);
        });
      }
      if (key === 'shop') assert.equal($('main tbody tr').length,stock.length,file);
      if (key === 'map-gallery') assert.equal($('main tbody tr').length,regions.length+require('./lib/tunic-map.cjs').length,file);
      if (key === 'map-gallery') assert.equal($('.tunic-map-node').length,nodes.length,file);
      if(entries.length >= 12 || mainWalkthrough[key]) {
        const anchors = $('.tunic-entry-index a').toArray();
        assert.equal(anchors.length,entries.length,file);
        anchors.forEach((anchor,i)=>assert.equal($(anchor).attr('href'),'#step-'+(i+1),file));
        anchors.forEach(anchor=>assert.equal($($(anchor).attr('href')).length,1,file));
      }
      if (entries.length) {
        const mixed = en ? /[\u3400-\u9fff]/ : /[A-Za-z]{2,}/;
        $('main .classic-entry, main .tunic-entry-index').each((_,node)=>assert(!mixed.test($(node).text()),file+' mixed language'));
      }
      if (['fairies','moneybanks'].includes(key)) assert.equal($('.tunic-entry-index.is-nowrap').length,1,file);
      $('.tunic-directions').each((_,node)=>{
        const rows=$(node).text().split('\n');
        assert(rows.length>1,file);
        rows.forEach((row,i)=>{
          const count=(row.match(/[↑↓←→]/g)||[]).length;
          assert(count>0 && count<=5,file);
          if(i<rows.length-1) assert.equal(count,5,file);
        });
      });
      entries.forEach((entry,i)=>{
        assert.equal(directions.normalize($('main .classic-entry').eq(i).find('p').text()),directions.normalize(entry[en?3:2]),file);
      });
      $('a[href^="/games/tunic"],a[href^="/en/games/tunic"]').each((_,el)=>{
        const target=new URL($(el).attr('href'),'https://gamenote.cc');
        const local=target.pathname.slice(1);
        assert(fs.existsSync(local),file+' → '+local);
        if(target.hash){
          const destination=cheerio.load(fs.readFileSync(local,'utf8'));
          assert(destination('[id="'+target.hash.slice(1)+'"]').length===1,file+' → '+target.href);
        }
        if(target.searchParams.has('marker')){
          const marker=walkthroughMarkers.get(target.searchParams.get('marker'));
          assert(marker && marker.map===target.searchParams.get('map'),file+' → '+target.href);
        }
      });
    }
  }
}
assert.equal(maps.length,13);
assert.equal(maps.reduce((sum,map)=>sum+map.markers.length,0),512);
assert.equal(Object.keys(markerZh).length,512);
console.log('Verified '+pages.length*2+' bilingual TUNIC routes and their directory copies, static entries and links.');














