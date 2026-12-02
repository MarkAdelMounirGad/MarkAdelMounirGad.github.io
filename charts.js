/* Small hand-drawn SVG charts in the site's gold style.
   Every data point is a focusable button: click, tap or Enter shows its value. */
window.Charts = (function () {
  const NS = "http://www.w3.org/2000/svg";
  const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const s = (tag, attrs, parent) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  };
  const focusable = (node, label, fire) => {
    node.setAttribute("tabindex", "0");
    node.setAttribute("role", "button");
    node.setAttribute("aria-label", label);
    node.classList.add("pt");
    node.addEventListener("click", fire);
    node.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fire(); } });
  };
  const svgRoot = (el, w, h, label) => {
    el.replaceChildren();
    const svg = s("svg", { viewBox: `0 0 ${w} ${h}`, class: "chart", role: "img", "aria-label": label });
    el.appendChild(svg);
    return svg;
  };

  /* Line chart. series: [{q, v}] ; opts: {min, max, unit, interventionAt, interventionLabel, label, onPoint} */
  function line(el, series, opts = {}) {
    const W = 400, H = 230, L = 34, R = 14, T = 24, B = 30;
    const svg = svgRoot(el, W, H, opts.label || "Line chart");
    const vals = series.map(p => p.v);
    const min = opts.min ?? Math.max(0, Math.floor((Math.min(...vals) - 8) / 10) * 10);
    const max = opts.max ?? 100;
    const x = i => L + (i * (W - L - R)) / Math.max(1, series.length - 1);
    const y = v => T + (1 - (v - min) / (max - min)) * (H - T - B);

    for (let g = min; g <= max; g += 10) {
      s("line", { x1: L, x2: W - R, y1: y(g), y2: y(g), class: "grid" }, svg);
      if ((g - min) % 20 === 0) s("text", { x: L - 8, y: y(g) + 4, class: "axis", "text-anchor": "end" }, svg).textContent = g;
    }
    series.forEach((p, i) => { if (series.length <= 6 || i === series.length - 1 || (i % 2 === 0 && i < series.length - 2)) s("text", { x: x(i), y: H - 8, class: "axis", "text-anchor": i === 0 ? "start" : i === series.length - 1 ? "end" : "middle" }, svg).textContent = p.q; });

    if (opts.interventionAt != null) {
      const xi = x(opts.interventionAt);
      s("rect", { x: xi, y: T, width: W - R - xi, height: H - T - B, class: "after-zone" }, svg);
      s("line", { x1: xi, x2: xi, y1: T - 6, y2: H - B, class: "marker" }, svg);
      s("text", { x: xi + 6, y: T + 6, class: "marker-label" }, svg).textContent = opts.interventionLabel || "Intervention";
    }

    const d = series.map((p, i) => `${i ? "L" : "M"}${x(i)} ${y(p.v)}`).join(" ");
    const area = s("path", { d: `${d} L${x(series.length - 1)} ${H - B} L${x(0)} ${H - B} Z`, class: "area" }, svg);
    const path = s("path", { d, class: "line" }, svg);
    if (!reduce()) {
      const len = path.getTotalLength ? path.getTotalLength() : 1000;
      path.style.strokeDasharray = len; path.style.strokeDashoffset = len;
      area.style.opacity = 0;
      requestAnimationFrame(() => requestAnimationFrame(() => { path.style.strokeDashoffset = 0; area.style.opacity = ""; }));
    }

    series.forEach((p, i) => {
      const g = s("g", {}, svg);
      s("circle", { cx: x(i), cy: y(p.v), r: 14, class: "hit" }, g);
      s("circle", { cx: x(i), cy: y(p.v), r: 5, class: "dot" }, g);
      focusable(g, `${p.q}: ${p.v}${opts.unit || ""}`, () => {
        svg.querySelectorAll(".pt").forEach(n => n.classList.remove("on")); g.classList.add("on");
        opts.onPoint && opts.onPoint(p, i);
      });
    });
    return svg;
  }

  /* Vertical bars. items: [{...}] ; opts: {valueKey, labelKey, format, label, onBar} */
  function bars(el, items, opts = {}) {
    const W = 400, H = 230, L = 8, R = 8, T = 30, B = 30;
    const svg = svgRoot(el, W, H, opts.label || "Bar chart");
    const vk = opts.valueKey || "value", lk = opts.labelKey || "label";
    const max = Math.max(...items.map(i => i[vk])) * 1.12 || 1;
    const slot = (W - L - R) / items.length, bw = Math.min(64, slot * 0.6);
    s("line", { x1: L, x2: W - R, y1: H - B, y2: H - B, class: "grid" }, svg);
    items.forEach((it, i) => {
      const h = ((H - T - B) * it[vk]) / max;
      const cx = L + slot * i + slot / 2;
      const g = s("g", {}, svg);
      const r = s("rect", { x: cx - bw / 2, y: H - B - h, width: bw, height: h, rx: 6, class: "bar" }, g);
      if (!reduce()) { r.style.transformOrigin = `${cx}px ${H - B}px`; r.style.transform = "scaleY(0)"; requestAnimationFrame(() => requestAnimationFrame(() => (r.style.transform = ""))); }
      s("text", { x: cx, y: H - B - h - 8, class: "bar-val", "text-anchor": "middle" }, g).textContent = opts.format ? opts.format(it[vk]) : it[vk];
      s("text", { x: cx, y: H - 10, class: "axis", "text-anchor": "middle" }, g).textContent = it[lk];
      focusable(g, `${it[lk]}: ${opts.format ? opts.format(it[vk]) : it[vk]}`, () => {
        svg.querySelectorAll(".pt").forEach(n => n.classList.remove("on")); g.classList.add("on");
        opts.onBar && opts.onBar(it, i);
      });
    });
    return svg;
  }

  /* Horizontal before/after rows. rows: [{name, before, after}] ; opts: {showAfter, min, max, unit, label, beforeLabel, afterLabel} */
  function dumbbell(el, rows, opts = {}) {
    const rowH = 40, W = 400, L = 138, R = 46, T = 8;
    const H = T + rows.length * rowH + 8;
    const svg = svgRoot(el, W, H, opts.label || "Before and after");
    const min = opts.min ?? 50, max = opts.max ?? 100;
    const x = v => L + ((v - min) / (max - min)) * (W - L - R);
    rows.forEach((r, i) => {
      const cy = T + i * rowH + rowH / 2;
      s("text", { x: L - 12, y: cy + 4, class: "axis row-label", "text-anchor": "end" }, svg).textContent = r.name;
      s("line", { x1: x(min), x2: x(max), y1: cy, y2: cy, class: "track" }, svg);
      const v = opts.showAfter ? r.after : r.before;
      s("line", { x1: x(r.before), x2: x(v), y1: cy, y2: cy, class: "gain" }, svg);
      s("circle", { cx: x(r.before), cy, r: 6, class: "dot-before" }, svg);
      const g = s("g", {}, svg);
      const c = s("circle", { cx: x(r.before), cy, r: 8, class: opts.showAfter ? "dot-after" : "dot-before-hollow" }, g);
      if (!reduce()) requestAnimationFrame(() => requestAnimationFrame(() => c.setAttribute("cx", x(v))));
      else c.setAttribute("cx", x(v));
      s("text", { x: W - 8, y: cy + 5, class: "bar-val", "text-anchor": "end" }, svg).textContent = v + (opts.unit || "");
      focusable(g, `${r.name}: ${opts.beforeLabel || "before"} ${r.before}${opts.unit || ""}, ${opts.afterLabel || "after"} ${r.after}${opts.unit || ""}`, () => opts.onRow && opts.onRow(r, i));
    });
    return svg;
  }

  return { line, bars, dumbbell };
})();
