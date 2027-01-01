// assets/js/theme-picker.js
// Token-based theme picker (System, Light, Dark) with OS sync and cross-tab persistence.

(function () {
  var STORAGE_KEY = "jl-theme";
  var VALID_PREFS = { system: true, light: true, dark: true, amber: true, solarized: true };
  var THEME_COLORS = {
    dark: "#0b0f12",
    light: "#e4e9e5",
    amber: "#120c05",
    solarized: "#002b36"
  };

  var mql = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function migrateLegacyKeys() {
    try {
      if (localStorage.getItem("theme") !== null || localStorage.getItem("lastDarkTheme") !== null) {
        localStorage.removeItem("theme");
        localStorage.removeItem("lastDarkTheme");
        if (!localStorage.getItem(STORAGE_KEY)) {
          localStorage.setItem(STORAGE_KEY, "system");
        }
      }
    } catch (e) {
      // Ignore storage errors
    }
  }

  function readPreference() {
    try {
      var val = localStorage.getItem(STORAGE_KEY);
      if (val && VALID_PREFS[val]) {
        return val;
      }
    } catch (e) {
      // Ignore storage errors
    }
    return "system";
  }

  function writePreference(pref) {
    try {
      localStorage.setItem(STORAGE_KEY, pref);
    } catch (e) {
      // Ignore storage errors
    }
  }

  function resolveTheme(pref) {
    if (pref === "system") {
      return mql && mql.matches ? "dark" : "light";
    }
    return pref;
  }

  function applyTheme(pref, shouldDispatch) {
    var resolved = resolveTheme(pref);
    var prev = document.documentElement.dataset.theme;
    document.documentElement.dataset.theme = resolved;

    var themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta && THEME_COLORS[resolved]) {
      themeColorMeta.setAttribute("content", THEME_COLORS[resolved]);
    }

    var colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
    if (colorSchemeMeta) {
      colorSchemeMeta.setAttribute("content", pref === "system" ? "light dark" : resolved === "light" ? "light" : "dark");
    }

    var select = document.querySelector("[data-theme-picker]");
    if (select && select.value !== pref) {
      select.value = pref;
    }

    if (shouldDispatch && prev !== resolved) {
      document.dispatchEvent(new CustomEvent("themechange", {
        bubbles: true,
        detail: { theme: resolved, preference: pref }
      }));
    }
  }

  migrateLegacyKeys();

  var initialPref = readPreference();
  applyTheme(initialPref, false);

  var select = document.querySelector("[data-theme-picker]");
  if (select) {
    select.value = initialPref;
    select.addEventListener("change", function () {
      var nextPref = VALID_PREFS[select.value] ? select.value : "system";
      writePreference(nextPref);
      applyTheme(nextPref, true);
    });
  }

  // Follow OS changes live when "System" is selected
  if (mql) {
    var onMediaChange = function () {
      if (readPreference() === "system") {
        applyTheme("system", true);
      }
    };
    if (typeof mql.addEventListener === "function") {
      mql.addEventListener("change", onMediaChange);
    } else if (typeof mql.addListener === "function") {
      mql.addListener(onMediaChange);
    }
  }

  // Sync theme across open tabs
  window.addEventListener("storage", function (event) {
    if (event.key === STORAGE_KEY) {
      applyTheme(readPreference(), true);
    }
  });
})();
