(function () {
  const key = 'islets-language';
  const normalize = value => String(value || '').toLowerCase().startsWith('zh') ? 'zh' : 'en';
  let current = document.documentElement.dataset.locale;

  function apply(lang, remember = true) {
    current = normalize(lang);
    document.documentElement.lang = current === 'zh' ? 'zh-CN' : 'en';
    document.body.classList.toggle('english', current === 'en');
    document.querySelectorAll('[data-lang-current]').forEach(button => {
      button.textContent = current === 'zh' ? '中文' : 'EN';
      button.setAttribute('aria-label', current === 'zh' ? '当前语言：中文，点击切换为 English' : 'Current language: English; switch to Chinese');
    });
    if (remember) localStorage.setItem(key, current);
    window.dispatchEvent(new CustomEvent('islets:languagechange', { detail: { language: current } }));
    return current;
  }

  window.IsletsLanguage = { get: () => current, set: lang => apply(lang), toggle: () => apply(current === 'zh' ? 'en' : 'zh') };
  document.addEventListener('DOMContentLoaded', () => {
    apply(current, false);
    document.querySelectorAll('[data-lang-current]').forEach(button => button.addEventListener('click', window.IsletsLanguage.toggle));
  });

})();
