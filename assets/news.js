// Keep bookmarks for the former query-string filters working.
(() => {
  const url = new URL(location.href);
  const type = url.searchParams.get('type');
  if (!['all', 'note', 'news', 'review'].includes(type)) return;
  const filter = document.querySelector('[data-news-filter="' + type + '"]');
  if (!filter) return;
  url.searchParams.delete('type');
  location.replace(filter.href + url.search + url.hash);
})();
