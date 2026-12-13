// The localized pages share anchor IDs. Carry the current section across languages.
document.querySelectorAll('.classic-language-switch a[hreflang]').forEach(link => {
  const destination = new URL(link.href);
  const updateAnchor = () => {
    destination.hash = location.hash;
    link.href = destination.href;
  };
  updateAnchor();
  window.addEventListener('hashchange', updateAnchor);
});

const progressList = document.querySelector('.silk-progress');
if (progressList) {
  const en = document.documentElement.lang.startsWith('en');
  const status = progressList.querySelector('p');
  const boxes = [...progressList.querySelectorAll('input')];
  const key = 'silksong.walkthrough.v1.';
  function updateProgress() {
    status.querySelector('output').textContent = (en ? 'Completed ' : '已完成 ') +
      boxes.filter(box => box.checked).length + ' / ' + boxes.length;
  }
  function storageWarning() {
    status.querySelector('span').textContent = en ? 'Storage unavailable. Changes are temporary.' : '无法保存，本次勾选仅在当前页面有效。';
  }
  status.hidden = false;
  status.querySelector('span').textContent = en ? 'Saved in this browser' : '进度保存在此浏览器';
  for (const box of boxes) {
    box.hidden = false;
    try { box.checked = localStorage.getItem(key + box.value) === '1'; }
    catch { storageWarning(); }
    box.addEventListener('change', () => {
      try { localStorage.setItem(key + box.value, box.checked ? '1' : '0'); }
      catch { storageWarning(); }
      updateProgress();
    });
  }
  updateProgress();
}
