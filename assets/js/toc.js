// assets/js/toc.js
// Marks the section being read in the "On this page" list (_includes/toc.html).
(function () {
  const links = Array.from(document.querySelectorAll('.toc-link'));
  if (!links.length) return;

  const sections = links
    .map(function (link) {
      return { link: link, heading: document.getElementById(link.getAttribute('href').slice(1)) };
    })
    .filter(function (s) { return s.heading; });

  function setActive(active) {
    links.forEach(function (link) {
      link.classList.toggle('toc-active', link === active);
      if (link === active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }

  function update() {
    // The last heading above the top third of the screen is the one being read
    const line = window.innerHeight / 3;
    let current = sections[0];
    sections.forEach(function (s) {
      if (s.heading.getBoundingClientRect().top <= line) current = s;
    });
    const atEnd = window.scrollY > 0 &&
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (atEnd) current = sections[sections.length - 1];
    if (current) setActive(current.link);
  }

  let queued = false;
  window.addEventListener('scroll', function () {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; update(); });
  }, { passive: true });
  update();
})();
