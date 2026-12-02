/* Design switch: adds a button that toggles between the dark-and-gold design
   and the light design, and remembers the choice on this device. */
(function () {
  var KEY = "mam-design";
  var root = document.documentElement;
  var read = function () { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  var save = function (v) { try { localStorage.setItem(KEY, v); } catch (e) { /* storage unavailable */ } };
  var current = function () { return root.getAttribute("data-theme") === "light" ? "light" : "dark"; };

  var ICON_SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var ICON_MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>';

  function apply(theme) {
    if (theme === "light") root.setAttribute("data-theme", "light");
    else root.removeAttribute("data-theme");
  }
  apply(read() === "light" ? "light" : "dark");

  function render(btn) {
    var light = current() === "light";
    btn.innerHTML = (light ? ICON_MOON : ICON_SUN) + "<span>" + (light ? "Dark design" : "Light design") + "</span>";
    btn.setAttribute("aria-label", light ? "Switch to the dark design" : "Switch to the light design");
    btn.setAttribute("aria-pressed", String(light));
  }

  function init() {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "theme-toggle";
    btn.id = "themeToggle";
    btn.addEventListener("click", function () {
      var next = current() === "light" ? "dark" : "light";
      apply(next); save(next); render(btn);
      if (typeof window.gtag === "function") window.gtag("event", "design_switch", { design: next });
    });
    render(btn);
    document.body.appendChild(btn);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
