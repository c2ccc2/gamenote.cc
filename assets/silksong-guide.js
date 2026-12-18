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

const bossIndex = document.querySelector('.silk-boss-index');
if (bossIndex) {
  const filter = bossIndex.querySelector('.silk-boss-filter');
  const input = filter.querySelector('input');
  const cards = bossIndex.querySelectorAll('.silk-entry-body');
  const english = document.documentElement.lang.startsWith('en');
  function filterBosses() {
    const term = input.value.trim().toLowerCase();
    let count = 0;
    for (const card of cards) {
      card.hidden = !card.textContent.toLowerCase().includes(term);
      if (!card.hidden) count++;
    }
    for (const link of bossIndex.querySelectorAll('a[href^="#"]')) {
      const group = document.getElementById(link.hash.slice(1));
      group.hidden = link.hidden = !group.querySelector('.silk-entry-body:not([hidden])');
    }
    filter.querySelector('output').textContent = count ? count + ' / ' + cards.length :
      (english ? 'No matches. Try a shorter search.' : '没有匹配项，试试更短的关键词。');
  }
  input.addEventListener('input', filterBosses);
  filter.hidden = false;
  filterBosses();
}

for (const panel of document.querySelectorAll('[data-counter]')) {
  const en = document.documentElement.lang.startsWith('en');
  const boxes = [...panel.querySelectorAll('input[data-save]')];
  const prefix = 'silksong.' + panel.dataset.counter + '.v1.';
  const output = panel.querySelector('output');
  const checked = section => section.querySelectorAll('input:checked').length;
  function refresh() {
    if (panel.dataset.counter === 'quest') {
      const score = boxes.reduce((sum, box) => sum + (box.checked ? Number(box.value) : 0), 0);
      const needed = Math.max(0,17-score);
      output.textContent = (en ? 'Points ' : '已得 ') + score +
        (needed ? (en ? ' · Still needed ' : ' 点 · 还差 ') + needed : (en ? ' · Check the other requirements' : ' 点 · 已达标，请核对其他条件'));
      return;
    }
    let base = 0, sea = 0, fleas = 0;
    for (const group of panel.querySelectorAll('[data-unit]')) {
      const n = checked(group);
      const points = Math.floor(n / Number(group.dataset.unit));
      group.querySelector('output').textContent = n + ' / ' + group.querySelectorAll('input').length +
        (group.id === 'fleas' ? '' : ' · ' + points + '%');
      if (group.id === 'sea') sea = points;
      else if (group.id === 'fleas') fleas = n;
      else base += points;
    }
    if (!panel.querySelector('#tools')) {
      output.textContent = (en ? 'Remaining ' : '还差 ') + (7-sea) + '%';
      return;
    }
    output.textContent = (en ? 'Base ' : '本篇 ') + base + '% + ' + (en ? 'Expansion ' : '扩展 ') + sea +
      '% = ' + (base + sea) + '% · ' + (en ? 'Fleas ' : '跳蚤 ') + fleas + ' / 30';
  }
  function warn() {
    const note = panel.querySelector('[data-storage]');
    note.hidden = false;
    note.textContent = en ? 'Browser storage unavailable. Changes will not persist.' : '浏览器存储不可用，本次勾选无法保存。';
    output.after(note);
  }
  function restore() {
    try {
      for (const box of boxes) box.checked = localStorage.getItem(prefix + box.dataset.save) === '1';
    } catch { warn(); }
    refresh();
  }
  panel.addEventListener('change', ({target}) => {
    if (!boxes.includes(target)) return;
    try {
      const key = prefix + target.dataset.save;
      if (target.checked) localStorage.setItem(key, '1');
      else localStorage.removeItem(key);
    } catch { warn(); }
    refresh();
  });
  window.addEventListener('storage', restore);
  window.addEventListener('pageshow', restore);
  restore();
}
