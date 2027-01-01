// assets/js/main.js

(function () {
  // Mobile navigation drawer
  const siteNavToggle = document.querySelector(".site-nav-toggle");
  const siteNavDrawer = document.getElementById("site-nav-drawer");

  if (siteNavToggle && siteNavDrawer) {
    const wideViewport = window.matchMedia("(min-width: 768px)");

    function setDrawerOpen(open) {
      siteNavDrawer.hidden = !open;
      siteNavToggle.setAttribute("aria-expanded", String(open));
      siteNavToggle.textContent = open ? "Close" : "Menu";
    }

    siteNavToggle.hidden = false;
    setDrawerOpen(false);
    document.documentElement.classList.add("nav-ready");

    siteNavToggle.addEventListener("click", () => {
      const isOpen = siteNavToggle.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!isOpen);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !siteNavDrawer.hidden) {
        setDrawerOpen(false);
        siteNavToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        !siteNavDrawer.hidden &&
        !siteNavDrawer.contains(event.target) &&
        !siteNavToggle.contains(event.target)
      ) {
        setDrawerOpen(false);
      }
    });

    wideViewport.addEventListener("change", ({ matches }) => {
      if (matches && !siteNavDrawer.hidden) {
        setDrawerOpen(false);
      }
    });
  }
})();
