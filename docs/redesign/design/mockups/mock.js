// Mockup behaviour only: theme, menu, tag filter. Links to pages that are not mocked do nothing.
{
  const root = document.documentElement;
  const system = () => matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  const setTheme = t => { root.dataset.theme = t === 'dark' || t === 'light' ? t : system(); };
  setTheme(new URLSearchParams(location.search).get('theme'));
  addEventListener('message', e => { if (e.data?.theme) { setTheme(e.data.theme); const s = document.getElementById('theme-select'); if (s) s.value = e.data.theme; } });
  addEventListener('DOMContentLoaded', () => {
    parent.postMessage({ page: location.pathname.split('/').pop().replace('.html', '') }, '*');
    addEventListener('load', () => parent.postMessage({ size: [innerWidth, root.scrollWidth] }, '*'));
    const picker = document.getElementById('theme-select');
    picker.value = root.dataset.theme;
    picker.onchange = () => { setTheme(picker.value); parent.postMessage({ themed: root.dataset.theme }, '*'); };
    const btn = document.querySelector('.site-nav-toggle'), drawer = document.getElementById('site-nav-drawer');
    btn.onclick = () => { drawer.hidden = !drawer.hidden; btn.setAttribute('aria-expanded', String(!drawer.hidden)); };
    if (innerWidth < 900) document.querySelectorAll('.toc').forEach(t => { t.open = false; });
    document.addEventListener('click', e => { const a = e.target.closest('a'); if (a?.getAttribute('href').startsWith('/')) e.preventDefault(); });
    document.addEventListener('submit', e => e.preventDefault());
    const items = [...document.querySelectorAll('.post-item')], status = document.getElementById('tag-filter-status');
    document.getElementById('tag-filter-bar')?.addEventListener('click', e => {
      const b = e.target.closest('.tag-filter-btn'); if (!b) return;
      document.querySelectorAll('.tag-filter-active').forEach(x => x.classList.remove('tag-filter-active'));
      b.classList.add('tag-filter-active');
      let n = 0;
      for (const i of items) { i.hidden = b.dataset.tag !== 'all' && !i.dataset.tags.split(',').includes(b.dataset.tag); n += !i.hidden; }
      status.textContent = b.dataset.tag === 'all' ? '' : `Showing ${n} tagged "${b.textContent}"`;
    });
    document.getElementById('search-input')?.addEventListener('input', e => {
      const q = e.target.value.toLowerCase(); for (const i of items) i.hidden = !i.textContent.toLowerCase().includes(q);
    });
  });
}
