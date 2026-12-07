const { escape } = require('../../assets/routes.js');

module.exports = function classicLanguage(route, en, englishRoute = route) {
  const zhUrl = escape(route);
  return `<nav class="classic-language-switch classic-language-switch--button" aria-label="${en ? 'Language' : '语言'}">
    <details class="language-menu">
      <summary><span aria-hidden="true">◎</span> ${en ? 'English' : '简体中文'} <span class="language-chevron" aria-hidden="true"></span></summary>
      <div class="language-menu-options">
        <a href="${zhUrl}" lang="zh-CN" hreflang="zh-CN"${en ? '' : ' aria-current="page"'}>简体中文</a>
        <a href="/en${escape(englishRoute)}" lang="en" hreflang="en"${en ? ' aria-current="page"' : ''}>English${englishRoute === route ? '' : '（攻略首页）'}</a>
      </div>
    </details>
  </nav>`;
};
