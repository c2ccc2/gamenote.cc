(() => {
  const boxes = Array.from(document.querySelectorAll('[data-gta-check]'));
  if (!boxes.length) return;
  const key = 'gamenote:gta6:check:';
  const counters = Array.from(document.querySelectorAll('[data-gta-count]'));

  function update() {
    for (const counter of counters) {
      const group = boxes.filter(box => box.dataset.gtaGroup === counter.dataset.gtaCount);
      const goal = Number(counter.dataset.gtaGoal) || group.length;
      counter.textContent = Math.min(goal, group.filter(box => box.checked).length) + ' / ' + goal;
    }
  }

  function restore() {
    for (const box of boxes) {
      try { box.checked = localStorage.getItem(key + box.dataset.gtaCheck) === '1'; }
      catch { /* The checklist remains usable for this page. */ }
    }
    update();
  }

  for (const box of boxes) {
    box.addEventListener('change', () => {
      try { localStorage.setItem(key + box.dataset.gtaCheck, box.checked ? '1' : '0'); }
      catch { /* Storage may be unavailable in private browsing. */ }
      update();
    });
  }
  restore();
  window.addEventListener('pageshow', restore);
  window.addEventListener('storage', event => {
    if (!event.key || event.key.startsWith(key)) restore();
  });
})();
