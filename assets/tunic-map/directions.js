(function(root,factory){
  if(typeof module==='object' && module.exports) module.exports=factory();
  else root.TUNIC_DIRECTIONS=factory();
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const sequence=/[↑↓←→](?:\s*[↑↓←→]){5,}/g;
  function format(text, renderText){
    let html='', start=0;
    for(const match of String(text||'').matchAll(sequence)){
      html+=renderText(text.slice(start,match.index));
      const arrows=match[0].match(/[↑↓←→]/g);
      const rows=[];
      for(let i=0;i<arrows.length;i+=5) rows.push(arrows.slice(i,i+5).join(' '));
      html+='<code class="tunic-directions">'+rows.join('\n')+'</code>';
      start=match.index+match[0].length;
    }
    return html+renderText(String(text||'').slice(start));
  }
  function normalize(text){
    return String(text||'').replace(/([↑↓←→])\s+(?=[↑↓←→])/g,'$1');
  }
  return {format,normalize};
});
