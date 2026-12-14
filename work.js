/* "My work" page: three pillars, rendered from WORK_DATA (work-data.js)
   with charts from charts.js. Edit numbers and text in work-data.js. */
(function () {
  const D = window.WORK_DATA, C = window.Charts;
  const tabsEl = document.getElementById("workTabs");
  const panelsEl = document.getElementById("workPanels");
  if (!D || !C || !tabsEl || !panelsEl) return;

  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const track = (name, p) => { if (typeof window.gtag === "function") window.gtag("event", name, p || {}); };
  const h = (tag, attrs, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === "class") n.className = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? "" : v);
    }
    for (const kid of kids.flat()) if (kid != null && kid !== false) n.append(kid.nodeType ? kid : document.createTextNode(kid));
    return n;
  };
  const fmtNum = n => Number(n).toLocaleString("en");
  const U = D.ui || {};
  const fill = (str, vars) => String(str).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
  /* **bold** and ==red== emphasis */
  const rich = (str) => {
    const frag = document.createDocumentFragment();
    String(str || "").split(/(\*\*[^*]+\*\*|==[^=]+==)/).forEach(part => {
      if (!part) return;
      if (part.startsWith("**")) frag.append(h("strong", { class: "em-bold" }, part.slice(2, -2)));
      else if (part.startsWith("==")) frag.append(h("span", { class: "em-red" }, part.slice(2, -2)));
      else frag.append(part);
    });
    return frag;
  };
  const frame = (title, ...kids) => h("div", { class: "screen" }, h("p", { class: "screen-title" }, rich(title)), ...kids);

  /* ---------- Stats with count-up ---------- */
  function statsBlock(stats) {
    const dl = h("dl", { class: "work-stats" });
    stats.forEach(s => {
      const dd = h("dd", {}, (s.prefix || "") + fmtNum(s.value) + (s.suffix || ""));
      dd.dataset.value = s.value; dd.dataset.prefix = s.prefix || ""; dd.dataset.suffix = s.suffix || "";
      dl.append(h("div", {}, h("dt", {}, s.label), dd));
    });
    return dl;
  }
  /* Numbers are written in final form; the entrance is decoration only. */
  function countUp(dl) {
    if (reduceMotion) return;
    dl.classList.remove("stats-in"); void dl.offsetWidth; dl.classList.add("stats-in");
  }

  /* ================= Pillar 1: Delivers ================= */
  function delivers() {
    const d = D.delivers, wrap = h("div");

    const rail = h("div", { class: "cascade-rail", role: "tablist", "aria-label": "Steps of the HIV cascade" });
    const view = h("div", { class: "cascade-view", "aria-live": "polite" });
    const showStep = k => {
      [...rail.children].forEach((b, j) => b.setAttribute("aria-selected", String(j === k)));
      const s = d.cascade[k];
      view.replaceChildren(
        h("div", { class: "cascade-big" }, s.pct == null ? null : ringSvg(s.pct), h("div", {}, h("strong", {}, s.display), h("span", {}, s.unit))),
        h("p", { class: "cascade-did" }, h("b", {}, U.cascadeDid + " "), rich(s.did)));
    };
    d.cascade.forEach((s, k) => rail.append(h("button", { class: "cascade-step", type: "button", role: "tab", onclick: () => { showStep(k); track("work_cascade", { step: s.name }); } },
      h("span", { class: "cascade-num" }, String(k + 1)), h("span", {}, s.name))));
    showStep(0);
    wrap.append(frame(U.cascadeTitle, h("div", { class: "cascade" }, rail, view)));

    const keys = Object.keys(d.trends);
    const chips = h("div", { class: "trend-chips" });
    const title = h("p", { class: "trend-title" });
    const chartEl = h("div", { class: "trend-chart" });
    const readout = h("p", { class: "trend-readout", "aria-live": "polite" }, U.trendHint);
    const drawTrend = key => {
      const t = d.trends[key];
      [...chips.children].forEach(c => c.setAttribute("aria-pressed", String(c.dataset.key === key)));
      const first = t.points[0].v, last = t.points[t.points.length - 1].v;
      title.replaceChildren(h("strong", {}, t.label), ` ${first}${t.unit} → ${last}${t.unit}`);
      readout.textContent = U.trendHint;
      C.line(chartEl, t.points, { unit: t.unit, interventionAt: t.interventionAt, interventionLabel: t.interventionLabel, label: t.label + " by quarter",
        onPoint: (p, i) => { readout.textContent = `${p.q}: ${p.v}${t.unit}${i >= t.interventionAt ? ` (${U.trendAfter} ${t.interventionLabel.toLowerCase()})` : ` (${U.trendBefore})`}`; } });
    };
    keys.forEach(k => chips.append(h("button", { type: "button", "data-key": k, "aria-pressed": "false", onclick: () => { drawTrend(k); track("work_trend", { indicator: k }); } }, d.trends[k].label)));
    drawTrend(keys[0]);
    wrap.append(frame(U.trendTitle, chips, title, chartEl, readout));

    const sitesEl = h("div", { class: "sites-chart" });
    const toggle = h("button", { class: "chip-btn sites-toggle", type: "button" });
    let after = false;
    const drawSites = () => {
      C.dumbbell(sitesEl, d.sites, { showAfter: after, unit: "%", label: d.sitesIndicator, min: 60, max: 100 });
      toggle.textContent = after ? U.sitesShowBefore : U.sitesShowAfter;
    };
    toggle.addEventListener("click", () => { after = !after; drawSites(); track("work_sites_toggle", { after }); });
    drawSites();
    wrap.append(frame(d.sitesIndicator, sitesEl, toggle));

    wrap.append(frame(U.timeTitle, timeSaved(d.timeSaved)));
    return wrap;
  }

  function ringSvg(pct) {
    const r = 52, c = 2 * Math.PI * r, target = c * (1 - pct / 100);
    const el = h("div", { class: "ring" });
    el.innerHTML = `<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="${r}" class="ring-bg"/><circle cx="60" cy="60" r="${r}" class="ring-fg" stroke-dasharray="${c}" stroke-dashoffset="${reduceMotion ? target : c}"/></svg>`;
    if (!reduceMotion) requestAnimationFrame(() => requestAnimationFrame(() => { el.querySelector(".ring-fg").style.strokeDashoffset = String(target); }));
    return el;
  }

  function timeSaved(init) {
    const wrap = h("div", { class: "calc" });
    const mk = (label, min, max, val, unit) => {
      const input = h("input", { type: "range", min, max, value: val, "aria-label": label });
      const out = h("output", {}, `${val} ${unit}`);
      input.addEventListener("input", () => { out.textContent = `${input.value} ${unit}`; calc(); });
      wrap.append(h("label", { class: "calc-row" }, h("span", {}, label), input, out));
      return input;
    };
    const sites = mk(U.timeSites, 1, 40, init.sites, "sites");
    const depts = mk(U.timeDepts, 1, 12, init.depts, "depts");
    const hours = mk(U.timeHours, 1, 8, init.hours, "hours");
    const manual = h("strong", {}), bar = h("div", { class: "calc-bar manual" });
    wrap.append(h("div", { class: "calc-bars" },
      h("div", {}, h("span", {}, U.timeManual), bar, manual),
      h("div", {}, h("span", {}, U.timeAuto), h("div", { class: "calc-bar auto" }), h("strong", {}, U.timeAutoValue))));
    const note = h("p", { class: "calc-note" }); wrap.append(note);
    function calc() {
      const total = sites.value * depts.value * hours.value;
      manual.textContent = `${fmtNum(total)} hours`;
      bar.style.width = Math.max(8, Math.min(100, (total / 1920) * 100)) + "%";
      note.textContent = fill(U.timeNote, { days: fmtNum(Math.round(total / 8)) });
    }
    calc();
    return wrap;
  }

  /* ================= Pillar 2: Grows the organisation ================= */
  function grows() {
    const g = D.grows, wrap = h("div");
    const chartEl = h("div", { class: "funding-chart" });
    const readout = h("p", { class: "funding-readout", "aria-live": "polite" }, U.fundingHint);
    C.bars(chartEl, g.funding, { valueKey: "amount", labelKey: "year", label: "Funding by year", format: v => v.toFixed(1),
      onBar: it => { readout.replaceChildren(h("strong", {}, `${it.year}: ${it.label}`), ` · ${it.outcome}`); track("work_funding_bar", { year: it.year }); } });
    wrap.append(frame(fill(U.fundingTitle, { unit: g.fundingUnit }), chartEl, readout));
    return wrap;
  }

  /* ================= Pillar 3: Trains for real ================= */
  function trains() {
    const c = D.trains.cohort, wrap = h("div", { class: "evaluate" });
    const skills = h("div", { class: "skills" }, c.skills.map(sk => h("div", { class: "skill" },
      h("div", { class: "skill-head" }, h("strong", {}, rich(sk.name)), h("span", { class: "skill-gain" }, `${sk.pre}% → ${sk.post}%`)),
      h("p", { class: "skill-about" }, rich(sk.about)),
      h("div", { class: "skill-bar", role: "img", "aria-label": `${sk.name}: pre-test ${sk.pre}%, post-test ${sk.post}%` },
        h("span", { class: "skill-post", style: `width:${reduceMotion ? sk.post : sk.pre}%`, "data-post": sk.post }),
        h("span", { class: "skill-pre", style: `left:${sk.pre}%` })))));
    const progEl = h("div", { class: "eval-chart" });
    C.line(progEl, c.sessions.map(s => ({ q: s.label, v: s.avg })), { unit: "%", min: 40, max: 100, label: "Group average by session" });
    wrap.append(
      h("p", { class: "eval-sub" }, rich(U.skillsTitle)), skills,
      h("p", { class: "eval-sub" }, rich(U.sessionsTitle)), progEl,
      c.sessionsNote ? h("p", { class: "sessions-note" }, rich(c.sessionsNote)) : null);
    if (!reduceMotion) requestAnimationFrame(() => requestAnimationFrame(() => skills.querySelectorAll(".skill-post").forEach(b => { b.style.width = b.dataset.post + "%"; })));
    return frame(U.trainTitle, wrap);
  }

  /* ================= Tabs ================= */
  /* "My journey" tab and case studies: the text is written in work.html (so it reads without
     JavaScript); here it is moved into the tabs. Case studies go into the tab they prove. */
  const take = (id) => {
    const el = document.getElementById(id);
    if (!el) return null;
    el.classList.remove("work-panel");
    el.classList.add("screen", "inpanel");
    return el;
  };
  function journey() {
    const wrap = h("div", { class: "journey" });
    const about = document.getElementById("about");
    if (about) {
      about.querySelectorAll(":scope > p").forEach(p => wrap.append(p));
      about.remove();
    }
    ["career", "how-i-lead"].forEach(id => { const el = take(id); if (el) wrap.append(el); });
    return wrap;
  }
  const CASES = { grows: "case-renewal", trains: "case-gbv" };
  const builders = { delivers, grows, trains, journey };
  document.getElementById("whyLine").replaceChildren(rich(D.why));
  if (U.sectionTitle) document.getElementById("workTitle").textContent = U.sectionTitle;
  const lbl = document.querySelector("#work .section-label"); if (lbl && U.sectionLabel) lbl.textContent = U.sectionLabel;
  const backLink = document.querySelector("#work .work-foot a"); if (backLink && U.backToContact) backLink.textContent = U.backToContact;
  if (U.illustrativeNote) document.getElementById("illustrativeNote").textContent = U.illustrativeNote;
  document.getElementById("illustrativeNote").hidden = !U.illustrativeNote || !D.pillars.some(p => p.stats.some(s => s.illustrative));

  const panels = D.pillars.map((pl, i) => {
    tabsEl.append(h("button", { class: "work-tab", type: "button", role: "tab", id: "tab-" + pl.id, "aria-controls": "panel-" + pl.id, onclick: () => select(i, true) }, pl.tab));
    const stats = pl.stats && pl.stats.length ? statsBlock(pl.stats) : h("div", { hidden: true });
    const panel = h("section", { class: "work-panel", role: "tabpanel", id: "panel-" + pl.id, "aria-labelledby": "tab-" + pl.id, hidden: true },
      pl.lead ? h("p", { class: "claim-lead" }, rich(pl.lead)) : null,
      h("h3", {}, rich(pl.claim)),
      pl.sub ? h("p", { class: "claim-sub" }, rich(pl.sub)) : null,
      pl.meta ? h("p", { class: "work-meta" }, rich(pl.meta)) : null,
      stats,
      pl.highlight ? h("aside", { class: "highlight" + (pl.highlight.boxed === false ? " plain" : "") },
        h("span", { class: "highlight-label" }, pl.highlight.label),
        h("strong", {}, rich(pl.highlight.title)),
        h("p", {}, rich(pl.highlight.text))) : null);
    panel._pl = pl; panel._stats = stats;
    panelsEl.append(panel);
    return panel;
  });

  function build(panel) {
    if (panel._built) return;
    const pl = panel._pl;
    panel.append(builders[pl.id]());
    if (CASES[pl.id]) { const c = take(CASES[pl.id]); if (c) panel.append(c); }
    if (pl.photos && pl.photos.length) panel.append(h("div", { class: "photo-strip" }, pl.photos.map(src => h("img", { src, alt: "", loading: "lazy" }))));
    if (pl.details && pl.details.length) {
      const more = h("details", { class: "work-more" }, h("summary", {}, U.moreDetail));
      pl.details.forEach(d => more.append(h("div", { class: "more-block" }, h("h4", {}, rich(d.h)), d.text ? h("p", {}, rich(d.text)) : null, d.list ? h("ul", {}, d.list.map(x => h("li", {}, rich(x)))) : null)));
      panel.append(more);
    }
    panel._built = true;
    countUp(panel._stats);
  }

  function select(i, user) {
    panels.forEach((p, j) => { p.hidden = j !== i; });
    [...tabsEl.children].forEach((t, j) => { t.setAttribute("aria-selected", String(j === i)); t.tabIndex = j === i ? 0 : -1; });
    build(panels[i]);
    if (user) { track("work_tab", { tab: D.pillars[i].id }); history.replaceState(null, "", "#" + D.pillars[i].id); }
  }
  tabsEl.addEventListener("keydown", e => {
    const cur = [...tabsEl.children].findIndex(t => t.getAttribute("aria-selected") === "true");
    const n = D.pillars.length;
    let to = null;
    if (e.key === "ArrowRight") to = (cur + 1) % n;
    if (e.key === "ArrowLeft") to = (cur - 1 + n) % n;
    if (to != null) { select(to, true); tabsEl.children[to].focus(); }
  });

  const extra = document.querySelector(".extra");
  if (extra) extra.hidden = true;  /* its content is placed into the tabs as they open */
  const fromHash = D.pillars.findIndex(p => "#" + p.id === location.hash);
  select(fromHash >= 0 ? fromHash : 0, false);
  if (fromHash >= 0) document.getElementById("work").scrollIntoView();
})();
