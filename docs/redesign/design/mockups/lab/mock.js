// Lets the viewer page set the theme and follow links between mockups.
addEventListener('message', e => {
  const pick = document.querySelector('[data-theme-picker]');
  if (e.data?.theme && pick) { pick.value = e.data.theme; pick.dispatchEvent(new Event('change', { bubbles: true })); }
});
parent.postMessage({ page: location.pathname.split('/').pop().replace('.html', '') }, '*');
