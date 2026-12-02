/* Design menu: lets visitors pick one of four designs and remembers the choice on this device.
   classic  = original dark and gold (default)
   light    = clinical light
   notebook = field notebook   (light base + notebook skin)
   kitenge  = kitenge textile   (light base + kitenge skin) */
(function () {
  var KEY = "mam-design";
  var DESIGNS = [
    { id: "classic", label: "Classic", note: "Dark and gold" },
    { id: "light", label: "Light", note: "Clean and clinical" },
    { id: "notebook", label: "Field notebook", note: "Site-visit notebook",
      fonts: "https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&family=Special+Elite&display=swap" },
    { id: "kitenge", label: "Kitenge", note: "East African fabric",
      fonts: "https://fonts.googleapis.com/css2?family=Unbounded:wght@600;700;800&display=swap" }
  ];
  var root = document.documentElement;
  var read = function () { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  var save = function (v) { try { localStorage.setItem(KEY, v); } catch (e) { /* storage unavailable */ } };
  var find = function (id) { for (var i = 0; i < DESIGNS.length; i++) if (DESIGNS[i].id === id) return DESIGNS[i]; return DESIGNS[0]; };
  var current = find(read());

  function loadFonts(d) {
    if (!d.fonts || document.querySelector('link[data-design-fonts="' + d.id + '"]')) return;
    var l = document.createElement("link");
    l.rel = "stylesheet"; l.href = d.fonts; l.setAttribute("data-design-fonts", d.id);
    document.head.appendChild(l);
  }
  function apply(d) {
    current = d;
    if (d.id === "classic") root.removeAttribute("data-theme"); else root.setAttribute("data-theme", "light");
    if (d.id === "notebook" || d.id === "kitenge") root.setAttribute("data-skin", d.id); else root.removeAttribute("data-skin");
    root.setAttribute("data-design", d.id);
    loadFonts(d);
  }
  apply(current);

  var ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.8 1.6-1.6 0-.5-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6H16a5 5 0 0 0 5-5c0-4.1-4-7.6-9-7.6z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10.5" cy="7.5" r="1.2"/><circle cx="15" cy="7.5" r="1.2"/></svg>';

  function init() {
    var wrap = document.createElement("div");
    wrap.className = "design-menu";
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "theme-toggle"; btn.id = "themeToggle";
    btn.setAttribute("aria-haspopup", "true"); btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", "designList");
    var list = document.createElement("div");
    list.className = "design-list"; list.id = "designList"; list.hidden = true;
    list.setAttribute("role", "group"); list.setAttribute("aria-label", "Choose a design");

    function renderBtn() { btn.innerHTML = ICON + "<span>Design: " + current.label + "</span>"; }
    function renderList() {
      list.innerHTML = "";
      DESIGNS.forEach(function (d) {
        var o = document.createElement("button");
        o.type = "button"; o.className = "design-option"; o.setAttribute("data-design", d.id);
        o.setAttribute("aria-pressed", String(d.id === current.id));
        o.innerHTML = '<span class="swatch swatch-' + d.id + '" aria-hidden="true"></span><span><strong>' + d.label + "</strong><small>" + d.note + "</small></span>";
        o.addEventListener("click", function () {
          apply(d); save(d.id); renderBtn(); renderList(); close();
          if (typeof window.gtag === "function") window.gtag("event", "design_switch", { design: d.id });
        });
        list.appendChild(o);
      });
    }
    function open() { list.hidden = false; btn.setAttribute("aria-expanded", "true"); var sel = list.querySelector('[aria-pressed="true"]'); if (sel) sel.focus(); }
    function close() { list.hidden = true; btn.setAttribute("aria-expanded", "false"); }
    btn.addEventListener("click", function () { if (list.hidden) open(); else close(); });
    document.addEventListener("click", function (e) { if (!wrap.contains(e.target)) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !list.hidden) { close(); btn.focus(); } });

    renderBtn(); renderList();
    wrap.appendChild(btn); wrap.appendChild(list);
    document.body.appendChild(wrap);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
