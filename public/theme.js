// VeilPay light/dark theme.
// First visit follows the device system setting. Once Tobex/the user taps
// the toggle, that choice is remembered in this browser (localStorage).
(function () {
  var KEY = "veilpay-theme";
  function storedTheme() {
    try {
      var value = window.localStorage.getItem(KEY);
      return value === "dark" || value === "light" ? value : null;
    } catch (e) {
      return null;
    }
  }
  function systemTheme() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }
  function applyTheme(theme, remember) {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.style.colorScheme = theme;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0e1512" : "#f6f5f1");
    document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
      var dark = theme === "dark";
      button.setAttribute("aria-pressed", dark ? "true" : "false");
      button.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
      // Icon-only toggle: moon in light theme, sun in dark theme.
      button.innerHTML = dark
        ? '<svg class="vp-icon" aria-hidden="true" focusable="false"><use href="./icons.svg#vp-sun"></use></svg>'
        : '<svg class="vp-icon" aria-hidden="true" focusable="false"><use href="./icons.svg#vp-moon"></use></svg>';
    });
    if (remember) {
      try { window.localStorage.setItem(KEY, theme); } catch (e) {}
    }
  }

  applyTheme(storedTheme() || systemTheme(), false);

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(document.documentElement.getAttribute("data-theme") || systemTheme(), false);
    document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
      button.addEventListener("click", function () {
        var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next, true);
      });
    });
  });

  // If the user has not chosen manually, keep following live system changes.
  if (window.matchMedia) {
    var query = window.matchMedia("(prefers-color-scheme: dark)");
    var onSystemChange = function () {
      if (!storedTheme()) applyTheme(systemTheme(), false);
    };
    if (query.addEventListener) query.addEventListener("change", onSystemChange);
    else if (query.addListener) query.addListener(onSystemChange);
  }
})();
