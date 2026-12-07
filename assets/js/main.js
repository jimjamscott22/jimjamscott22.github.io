// assets/js/main.js

(function () {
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
      if (matches && document.activeElement.closest(".nav-menu, .console-settings, .nav-footer")) {
        navToggle.focus();
      }
      setExpanded(!matches);
    });
  }

  // Reserved for future enhancements:
  // - typewriter intro on homepage
  // - hover glitch on console panels
  // - tiny network-status easter eggs
})();
