// assets/js/tag-filter.js
// Filters .post-item elements by tag. A #tag-<name> link turns on the matching filter.
(function () {
  const bar = document.getElementById('tag-filter-bar');
  const list = document.getElementById('filtered-post-list');
  const status = document.getElementById('tag-filter-status');
  if (!bar || !list) return;

  const posts = Array.from(list.querySelectorAll('.post-item'));
  const buttons = Array.from(bar.querySelectorAll('.tag-filter-btn'));

  function activate(btn) {
    const tag = btn.dataset.tag;

    buttons.forEach(function (b) {
      b.classList.toggle('tag-filter-active', b === btn);
      b.setAttribute('aria-pressed', String(b === btn));
    });

    let visible = 0;
    posts.forEach(function (post) {
      const match = tag === 'all' || (post.dataset.tags || '').split(',').includes(tag);
      post.hidden = !match;
      if (match) visible++;
    });

    if (status) {
      status.textContent = tag === 'all' ? '' : 'Showing ' + visible + ' tagged "' + btn.textContent.trim() + '"';
    }
  }

  function activateFromHash() {
    if (!location.hash.startsWith('#tag-')) return;
    const btn = buttons.find(function (b) { return '#' + b.id === location.hash; });
    if (!btn) return;
    const fold = btn.closest('details');
    if (fold) fold.open = true;
    activate(btn);
    bar.scrollIntoView({ block: 'start' });
  }

  bar.addEventListener('click', function (e) {
    const btn = e.target.closest('.tag-filter-btn');
    if (btn) activate(btn);
  });

  window.addEventListener('hashchange', activateFromHash);
  activateFromHash();
})();
