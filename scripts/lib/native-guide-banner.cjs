const assert = require('node:assert/strict');
const nativeBanner = "<aside aria-label=\"广告\" data-pagefind-ignore=\"all\"><p>广告</p><script async fetchpriority=\"high\" data-cfasync=\"false\" src=\"https://bauval.org/21/ee0d3c7c07d2ebbe6a06b67bc97b4df1\"></script><div id=\"container-ee0d3c7c07d2ebbe6a06b67bc97b4df1\"></div></aside>";

const guidePlacements = new Map([
  ['/games/phantom-blade-zero/', '.pbz-grid'],
  ['/games/astlibra-revision/', '.astlibra-library'],
  ['/games/the-first-berserker-khazan/', '.khazan-library-grid'],
  ['/games/an-jing-wei-guang/', 'h2:contains(专题入口) + ul.classic-links'],
]);

module.exports = function placeNativeBanner($, route) {
  const selector = guidePlacements.get(route);
  if (!selector || $('[id="container-ee0d3c7c07d2ebbe6a06b67bc97b4df1"]').length) return;
  const placement = $(selector);
  assert.equal(placement.length, 1, 'Native banner placement: ' + route);
  placement.after(nativeBanner);
};
