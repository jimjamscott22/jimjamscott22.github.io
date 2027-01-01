// assets/js/main.js

(function () {
  // Redesigned Sticky Top Bar mobile navigation drawer (Phase 3+)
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

  // Legacy sidebar nav collapse (used while legacy_styles: true pages exist)
  const navPanel = document.querySelector(".nav-panel");
  const navToggle = document.querySelector(".nav-toggle");

  if (navPanel && navToggle) {
    const narrowViewport = window.matchMedia("(max-width: 900px)");

    function setExpanded(expanded) {
      navPanel.classList.toggle("nav-collapsed", !expanded);
      navToggle.setAttribute("aria-expanded", String(expanded));
    }

    setExpanded(!narrowViewport.matches);
    navToggle.hidden = false;

    navToggle.addEventListener("click", () => {
      setExpanded(navToggle.getAttribute("aria-expanded") === "false");
    });

    narrowViewport.addEventListener("change", ({ matches }) => {
      if (matches && document.activeElement && document.activeElement.closest(".nav-menu, .console-settings, .nav-footer")) {
        navToggle.focus();
      }
      setExpanded(!matches);
    });
  }
})();
