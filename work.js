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
  const frame = (title, ...kids) => h("div", { class: "screen" }, h("p", { class: "screen-title" }, title), ...kids);

  /* Segmented switcher: items [{label, render}] */
  function switcher(cls, items, onPick) {
    const bar = h("div", { class: "seg " + cls, role: "tablist" });
    const out = h("div", { class: "seg-out" });
    const pick = i => {
      [...bar.children].forEach((b, j) => b.setAttribute("aria-selected", String(i === j)));
      out.replaceChildren(items[i].render());
      onPick && onPick(items[i], i);
    };
    items.forEach((it, i) => bar.append(h("button", { type: "button", role: "tab", onclick: () => pick(i) }, it.label)));
    pick(0);
    return [bar, out];
  }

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
  function countUp(dl) {
    if (reduceMotion) return;
    const nums = [...dl.querySelectorAll("dd")];
    const t0 = performance.now(), dur = 1100;
    const tick = now => {
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      nums.forEach(n => { n.textContent = n.dataset.prefix + fmtNum(Math.round(n.dataset.value * e)) + n.dataset.suffix; });
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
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
        h("p", { class: "cascade-did" }, h("b", {}, "What I did: "), s.did));
    };
    d.cascade.forEach((s, k) => rail.append(h("button", { class: "cascade-step", type: "button", role: "tab", onclick: () => { showStep(k); track("work_cascade", { step: s.name }); } },
      h("span", { class: "cascade-num" }, String(k + 1)), h("span", {}, s.name))));
    showStep(0);
    wrap.append(frame("Walk the HIV cascade: tap each step", h("div", { class: "cascade" }, rail, view)));

    const keys = Object.keys(d.trends);
    const chips = h("div", { class: "trend-chips" });
    const title = h("p", { class: "trend-title" });
    const chartEl = h("div", { class: "trend-chart" });
    const readout = h("p", { class: "trend-readout", "aria-live": "polite" }, "Tap a point to see its value.");
    const drawTrend = key => {
      const t = d.trends[key];
      [...chips.children].forEach(c => c.setAttribute("aria-pressed", String(c.dataset.key === key)));
      const first = t.points[0].v, last = t.points[t.points.length - 1].v;
      title.replaceChildren(h("strong", {}, t.label), ` ${first}${t.unit} → ${last}${t.unit}`);
      readout.textContent = "Tap a point to see its value.";
      C.line(chartEl, t.points, { unit: t.unit, interventionAt: t.interventionAt, interventionLabel: t.interventionLabel, label: t.label + " by quarter",
        onPoint: (p, i) => { readout.textContent = `${p.q}: ${p.v}${t.unit}${i >= t.interventionAt ? " (after " + t.interventionLabel.toLowerCase() + ")" : " (before)"}`; } });
    };
    keys.forEach(k => chips.append(h("button", { type: "button", "data-key": k, "aria-pressed": "false", onclick: () => { drawTrend(k); track("work_trend", { indicator: k }); } }, d.trends[k].label)));
    drawTrend(keys[0]);
    wrap.append(frame("See indicators move after my interventions", chips, title, chartEl, readout));

    const sitesEl = h("div", { class: "sites-chart" });
    const toggle = h("button", { class: "chip-btn sites-toggle", type: "button" });
    let after = false;
    const drawSites = () => {
      C.dumbbell(sitesEl, d.sites, { showAfter: after, unit: "%", label: d.sitesIndicator, min: 60, max: 100 });
      toggle.textContent = after ? "Show before" : "Show after my changes";
    };
    toggle.addEventListener("click", () => { after = !after; drawSites(); track("work_sites_toggle", { after }); });
    drawSites();
    wrap.append(frame(d.sitesIndicator + ": the weakest sites, before and after", sitesEl, toggle));

    wrap.append(frame("Reporting time saved by the digital system I built", timeSaved(d.timeSaved)));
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
    const sites = mk("Sites visited", 1, 40, init.sites, "sites");
    const depts = mk("Departments reporting", 1, 12, init.depts, "depts");
    const hours = mk("Hours to write up each visit", 1, 8, init.hours, "hours");
    const manual = h("strong", {}), bar = h("div", { class: "calc-bar manual" });
    wrap.append(h("div", { class: "calc-bars" },
      h("div", {}, h("span", {}, "On paper"), bar, manual),
      h("div", {}, h("span", {}, "With my system"), h("div", { class: "calc-bar auto" }), h("strong", {}, "< 1 minute"))));
    const note = h("p", { class: "calc-note" }); wrap.append(note);
    function calc() {
      const total = sites.value * depts.value * hours.value;
      manual.textContent = `${fmtNum(total)} hours`;
      bar.style.width = Math.max(8, Math.min(100, (total / 1920) * 100)) + "%";
      note.textContent = `About ${fmtNum(Math.round(total / 8))} working days handed back to the teams for each full round of visits.`;
    }
    calc();
    return wrap;
  }

  /* ================= Pillar 2: Grows the organisation ================= */
  function grows() {
    const g = D.grows, wrap = h("div");
    const chartEl = h("div", { class: "funding-chart" });
    const readout = h("p", { class: "funding-readout", "aria-live": "polite" }, "Tap a year to see what was written and what it won.");
    C.bars(chartEl, g.funding, { valueKey: "amount", labelKey: "year", label: "Funding by year", format: v => v.toFixed(1),
      onBar: it => { readout.replaceChildren(h("strong", {}, `${it.year}: ${it.label}`), ` · ${it.outcome}`); track("work_funding_bar", { year: it.year }); } });
    wrap.append(frame(`Funding behind the proposals I wrote or led (${g.fundingUnit})`, chartEl, readout));

    const [bar, out] = switcher("doc-switch", g.docs.map(doc => ({
      label: doc.type,
      render: () => h("article", { class: "write-doc" },
        h("p", { class: "write-who" }, `${doc.type} · ${doc.who}`),
        h("h4", {}, doc.title),
        ...doc.body.map(([k, v]) => h("div", { class: "doc-row" }, h("span", { class: "doc-k" }, k), h("p", {}, v))))
    })), it => track("work_doc_view", { type: it.label }));
    wrap.append(frame("Open a sample of my writing", bar, out));
    return wrap;
  }

  /* ================= Pillar 3: Trains for real ================= */
  function trains() {
    const t = D.trains;
    const steps = ["Learn", "Practise", "Test", "Evaluate"];
    let cur = 0, visitorScore = null;
    const rail = h("ol", { class: "train-steps", "aria-label": "Training platform steps" });
    const stage = h("div", { class: "train-stage", "aria-live": "polite" });
    const next = h("button", { class: "btn-gold step-next", type: "button" });
    const back = h("button", { class: "chip-btn step-back", type: "button" }, "Back");
    steps.forEach((s, i) => rail.append(h("li", {}, h("button", { type: "button", onclick: () => go(i) }, h("span", {}, String(i + 1)), s))));
    next.addEventListener("click", () => go(cur + 1));
    back.addEventListener("click", () => go(cur - 1));

    const views = [
      () => h("div", { class: "lesson" },
        h("p", { class: "lesson-topic" }, "Module: " + t.topic),
        h("h4", {}, t.lesson.title),
        h("ul", {}, t.lesson.points.map(p => h("li", {}, p)))),
      () => {
        const fb = h("p", { class: "scenario-feedback", hidden: true });
        const opts = h("div", { class: "scenario-opts" });
        t.scenario.options.forEach(o => opts.append(h("button", { type: "button", class: "scenario-opt", onclick: e => {
          opts.querySelectorAll("button").forEach(b => b.classList.remove("good", "bad"));
          e.currentTarget.classList.add(o.good ? "good" : "bad");
          fb.hidden = false; fb.className = "scenario-feedback " + (o.good ? "good" : "bad"); fb.textContent = o.feedback;
          track("work_train_practice", { good: o.good });
        } }, o.text)));
        return h("div", { class: "scenario" }, h("p", { class: "scenario-prompt" }, t.scenario.prompt), opts, fb);
      },
      () => {
        const form = h("form", { class: "quiz", onsubmit: e => e.preventDefault() });
        const check = h("button", { type: "button", class: "btn-gold quiz-check", disabled: true }, "Check answers");
        const score = h("p", { class: "quiz-score", "aria-live": "polite" });
        t.quiz.forEach((q, i) => form.append(h("fieldset", { class: "quiz-q" }, h("legend", {}, `${i + 1}. ${q.q}`),
          q.options.map((o, j) => h("label", {}, h("input", { type: "radio", name: "q" + i, value: j }), h("span", {}, o))))));
        form.addEventListener("change", () => {
          check.disabled = t.quiz.some((_, i) => !form.querySelector(`input[name=q${i}]:checked`));
        });
        check.addEventListener("click", () => {
          let right = 0;
          t.quiz.forEach((q, i) => {
            const fs = form.querySelectorAll("fieldset")[i];
            const picked = +form.querySelector(`input[name=q${i}]:checked`).value;
            fs.classList.toggle("right", picked === q.answer); fs.classList.toggle("wrong", picked !== q.answer);
            if (picked === q.answer) right++;
          });
          visitorScore = Math.round((right / t.quiz.length) * 100);
          score.textContent = `Your score: ${visitorScore}% (${right} of ${t.quiz.length}). Next, see how a supervisor tracks the whole group.`;
          track("work_train_quiz", { score: visitorScore });
        });
        return h("div", {}, form, check, score);
      },
      () => evaluate()
    ];

    function evaluate() {
      const c = t.cohort, wrap = h("div", { class: "evaluate" });
      const skillsEl = h("div", { class: "eval-chart" }), progEl = h("div", { class: "eval-chart" });
      const people = c.people.slice();
      if (visitorScore != null) people.push({ name: "You", pre: null, post: visitorScore, you: true });
      const table = h("table", { class: "cohort-table" },
        h("thead", {}, h("tr", {}, ["Trainee", "Pre", "Post", "Status"].map(x => h("th", {}, x)))),
        h("tbody", {}, people.map(p => {
          const coach = p.post < c.coachingBelow;
          return h("tr", { class: p.you ? "you" : null },
            h("td", {}, p.name), h("td", {}, p.pre == null ? "–" : p.pre + "%"), h("td", {}, p.post + "%"),
            h("td", {}, h("span", { class: coach ? "coach-flag" : "ok-flag" }, coach ? "Needs coaching" : "On track")));
        })));
      C.dumbbell(skillsEl, c.skills.map(s => ({ name: s.name, before: s.pre, after: s.post })), { showAfter: true, unit: "%", min: 30, max: 100, label: "Skill scores pre and post", beforeLabel: "pre-test", afterLabel: "post-test" });
      C.line(progEl, c.sessions.map(s => ({ q: s.label, v: s.avg })), { unit: "%", min: 40, max: 100, label: "Group average by session" });
      wrap.append(
        h("p", { class: "eval-sub" }, "Skill scores: pre-test (hollow) to post-test (gold)"), skillsEl,
        h("p", { class: "eval-sub" }, "Group average: pre-test, two modules, post-test, and a check 3 months later"), progEl,
        h("p", { class: "eval-sub" }, "Trainee progress and follow-up"), h("div", { class: "app-scroll" }, table),
        ...(visitorScore == null ? [h("p", { class: "eval-hint" }, "Take the test in step 3 to see yourself in this table.")] : []));
      return wrap;
    }

    function go(i) {
      if (i < 0 || i >= steps.length) return;
      cur = i;
      [...rail.children].forEach((li, j) => { li.classList.toggle("on", j === i); li.classList.toggle("done", j < i); li.querySelector("button").setAttribute("aria-current", j === i ? "step" : "false"); });
      stage.replaceChildren(views[i]());
      next.hidden = i === steps.length - 1;
      next.textContent = "Next: " + (steps[i + 1] || "");
      back.hidden = i === 0;
      track("work_train_step", { step: steps[i] });
    }
    go(0);
    return frame("Try one of my training platforms: learn, practise, test, then see the supervisor's view",
      rail, stage, h("div", { class: "train-nav" }, back, next));
  }

  /* ================= Tabs ================= */
  const builders = { delivers, grows, trains };
  document.getElementById("whyLine").textContent = D.why;
  document.getElementById("illustrativeNote").hidden = !D.pillars.some(p => p.stats.some(s => s.illustrative));

  const panels = D.pillars.map((pl, i) => {
    tabsEl.append(h("button", { class: "work-tab", type: "button", role: "tab", id: "tab-" + pl.id, "aria-controls": "panel-" + pl.id, onclick: () => select(i, true) }, pl.tab));
    const stats = statsBlock(pl.stats);
    const panel = h("section", { class: "work-panel", role: "tabpanel", id: "panel-" + pl.id, "aria-labelledby": "tab-" + pl.id, hidden: true },
      h("h3", {}, pl.claim), h("p", { class: "work-meta" }, pl.meta), stats);
    panel._pl = pl; panel._stats = stats;
    panelsEl.append(panel);
    return panel;
  });

  function build(panel) {
    if (panel._built) return;
    const pl = panel._pl;
    panel.append(builders[pl.id]());
    if (pl.photos && pl.photos.length) panel.append(h("div", { class: "photo-strip" }, pl.photos.map(src => h("img", { src, alt: "", loading: "lazy" }))));
    if (pl.details && pl.details.length) {
      const more = h("details", { class: "work-more" }, h("summary", {}, "More detail"));
      pl.details.forEach(d => more.append(h("div", { class: "more-block" }, h("h4", {}, d.h), d.text ? h("p", {}, d.text) : null, d.list ? h("ul", {}, d.list.map(x => h("li", {}, x))) : null)));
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

  const fromHash = D.pillars.findIndex(p => "#" + p.id === location.hash);
  select(fromHash >= 0 ? fromHash : 0, false);
  if (fromHash >= 0) document.getElementById("work").scrollIntoView();
})();
