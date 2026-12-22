(()=>{
 function sync(){
  for(const link of document.querySelectorAll('.classic-language-switch a'))link.hash=location.hash
 }
 sync()
 window.addEventListener('hashchange',sync)
})()
