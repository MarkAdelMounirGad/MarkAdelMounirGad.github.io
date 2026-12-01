/* "My work" page: tabs + interactive screens.
   Text lives in the WORK object below. Edit it to change what the page says. */

const WORK = [
  {
    id: "healthcare",
    tab: "Healthcare",
    title: "HIV prevention, care and treatment",
    meta: "Program Director (May 2025 – present) · Deputy Program Director (Sept 2022 – Apr 2025) · Coptic Hope Center, Nairobi & Vihiga · PEPFAR/CDC-funded",
    summary: "I run a full HIV programme across 24+ sites: finding people who don't know their status, starting them on treatment and keeping them virally suppressed.",
    stats: [
      { value: "24+", label: "implementation sites" },
      { value: "1,550+", label: "staff led" },
      { value: "55,000+", label: "people reached each quarter" },
      { value: "USD 8M+", label: "annual CDC funding managed" }
    ],
    screen: "cascade",
    details: [
      { h: "What the programme covers", list: ["HIV testing services and index testing", "Linkage to care and antiretroviral therapy (ART)", "Treatment continuity, viral load monitoring and suppression", "Prevention of mother-to-child transmission (PMTCT)", "TB/HIV integration, PrEP, advanced HIV disease", "Cervical cancer screening and services for priority populations"] },
      { h: "How I lead it", list: ["Weekly technical-assistance meetings and monthly site visits", "Routine performance reviews against PEPFAR/CDC indicators", "Continuous Quality Improvement (CQI) on underperforming sites", "Cross-team corrective action: clinical, lab, pharmacy, M&E and community"] },
      { h: "Research: CASCADE cervical cancer study", text: "Co-Investigator (May 2025 – present) with Prof. Michael H. Chung, Emory University. HPV testing and early detection of cervical cancer among women living with HIV, built into existing HIV care. Partners include Emory, NCI/NIH, University of Wisconsin–Madison, University of Washington and Fred Hutch." },
      { h: "Earlier: DREAMS project, Siaya (Dec 2019 – Aug 2022)", list: ["10,000+ adolescent girls and young women reached each year", "40+ workshops and safe spaces a year: HIV prevention, psychosocial support, life skills, economic empowerment", "100% budget utilisation and no compliance findings across three annual audits", "Child safeguarding and data confidentiality throughout"] }
    ]
  },
  {
    id: "multicountry",
    tab: "Multi-country",
    title: "One programme, five countries",
    meta: "Project Manager, Treatment Literacy Project (Sept 2022 – Apr 2025) · Coptic Mission / Coptic Hospitals · funded by Brot für die Welt",
    summary: "A community health-education programme run the same way in five very different countries, with one playbook I built and adapted for each context.",
    stats: [
      { value: "5", label: "countries" },
      { value: "8", label: "sites" },
      { value: "40+", label: "facilitators and community health workers" },
      { value: "20,000+", label: "community members reached each year" }
    ],
    screen: "cycle",
    details: [
      { h: "Results", list: ["Wrote the successful multi-country renewal: EUR 900,000+ for a 3-year cycle", "Standardised monitoring and reporting tools across all sites, improving reporting consistency by about 40%", "Integrated Post-Violence Care into HIV literacy sessions", "Shared training tools and IEC materials across countries, cutting duplication and cost"] },
      { h: "What made it work", text: "The same assess, deliver and review logic everywhere, with room for each country's language, culture and health system. End-of-cycle learning reviews fed field feedback straight back into the next cycle's design." }
    ]
  },
  {
    id: "training",
    tab: "Training",
    title: "Building people, not just programmes",
    meta: "Training I designed and delivered, and training I completed",
    summary: "Most of my results come through other people, so I invest in training them: facilitators across five countries, students in ten technical colleges, and colleagues adopting new tools.",
    stats: [
      { value: "40+", label: "facilitators trained in 5 countries" },
      { value: "10", label: "TVET colleges, 12-week GBV course" },
      { value: "18", label: "colleagues from 9 departments onboarded to a new system" },
      { value: "+30%", label: "adherence to best practice after weekly TA sessions" }
    ],
    screen: "training",
    details: [
      { h: "Partnership with Nairobi County Ministry of Education", text: "I saw a gap in gender-based violence (GBV) awareness and approached the county Ministry of Education. Early meetings were cautious because of past experiences with other partners, so I was clear about what we could and could not provide. We agreed schools, locations, duration and curriculum, and delivered the full 12 weeks of GBV literacy sessions in all 10 TVET colleges. The Ministry later invited my team to review the prevention sections of its own curricula." }
    ]
  },
  {
    id: "innovations",
    tab: "Innovations",
    title: "Tools I built to fix real problems",
    meta: "Digital monitoring and reporting systems · Google Sheets, Apps Script, Looker Studio, Power BI",
    summary: "I'm a pharmacist by training, not a developer. When the paperwork was slowing the programme down, I learned to build the tools myself.",
    stats: [
      { value: "< 1 min", label: "site-visit reporting for all sites, down from 936 hours" },
      { value: "−30%", label: "reporting time with automated dashboards" },
      { value: "+20%", label: "data quality from weekly digital monitoring" },
      { value: "26", label: "sites still using my site-visit system" }
    ],
    screen: "innovations",
    details: [
      { h: "The site-visit system: how it happened", text: "Nine departments recorded site-visit findings on paper, then typed them into separate reports. Consolidating took about a day per site, and earlier guidance was hard to follow up. I designed an online system to remove the double entry and track every finding. My supervisor first said no, so I built a working demonstration showing the time saved. It was approved. I trained 18 colleagues from 9 departments, piloted it, improved it from their feedback, then rolled it out to all 26 sites. It is still in use today." },
      { h: "My toolbox", list: ["Google Sheets (advanced) and Google Apps Script", "Looker Studio and Power BI dashboards", "SPSS for statistical analysis", "MySQL databases", "Python, SQL and web foundations (self-taught)"] }
    ]
  },
  {
    id: "writing",
    tab: "Writing",
    title: "Writing that wins funding and changes practice",
    meta: "Grant proposals · donor reports · conference abstracts · SOPs and training guides · regulatory submissions",
    summary: "Good programmes need to be explained well to be funded. I write the proposals, reports and guides that keep the work going.",
    stats: [
      { value: "USD 8M+", label: "annual CDC funding: continuation applications and budgets" },
      { value: "EUR 900K+", label: "3-year multi-country renewal, sole author" },
      { value: "IAS · INTEREST", label: "international HIV conference abstracts" },
      { value: "3", label: "regulatory submissions to the Egyptian Drug Authority" }
    ],
    screen: "writing",
    details: []
  }
];

/* ------------------------------------------------------------------ */

(function () {
  const tabsEl = document.getElementById("workTabs");
  const panelsEl = document.getElementById("workPanels");
  if (!tabsEl || !panelsEl) return;

  const h = (tag, attrs, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === "class") n.className = v;
      else if (k === "html") n.innerHTML = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? "" : v);
    }
    for (const kid of kids.flat()) if (kid != null) n.append(kid.nodeType ? kid : document.createTextNode(kid));
    return n;
  };
  const track = (name, p) => { if (typeof window.gtag === "function") window.gtag("event", name, p || {}); };
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Screens ---------- */
  const SCREENS = {

    /* Healthcare: walk the HIV cascade */
    cascade() {
      const steps = [
        { name: "Find", value: 2000, display: "2,000+", unit: "new HIV cases found a year",
          did: "Targeted and index testing, plus recency testing to spot recent infections. I led a CQI push that lifted recency-testing performance from 35% to 98%.",
          before: 35, after: 98, compareLabel: "Recency testing performance" },
        { name: "Link", value: 95, display: "95%+", unit: "linked to treatment (ART)",
          did: "Tighter M&E follow-up of every newly diagnosed person, with weekly site reviews and quick corrective action where linkage slipped." },
        { name: "Monitor", value: 95, display: "95%+", unit: "viral load coverage",
          did: "Tracked sample collection and results turnaround across sites, so every person on treatment gets their viral load checked." },
        { name: "Suppress", value: 97, display: "97%+", unit: "viral suppression",
          did: "CQI on underperforming sites: adherence support, treatment optimisation and follow-up. Viral suppression improved by about 15% on those sites." }
      ];
      let i = 0;
      const root = h("div", { class: "screen cascade" });
      const rail = h("div", { class: "cascade-rail", role: "tablist", "aria-label": "Steps of the HIV cascade" });
      const view = h("div", { class: "cascade-view", "aria-live": "polite" });
      root.append(h("p", { class: "screen-title" }, "Walk the HIV cascade: tap each step"), rail, view);

      steps.forEach((s, k) => rail.append(h("button", { class: "cascade-step", type: "button", role: "tab", onclick: () => show(k) },
        h("span", { class: "cascade-num" }, String(k + 1)), h("span", {}, s.name))));

      function ring(pct) {
        const r = 52, c = 2 * Math.PI * r;
        const svg = h("div", { class: "ring", html:
          `<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="${r}" class="ring-bg"/><circle cx="60" cy="60" r="${r}" class="ring-fg" stroke-dasharray="${c}" stroke-dashoffset="${c}"/></svg>` });
        requestAnimationFrame(() => requestAnimationFrame(() => {
          svg.querySelector(".ring-fg").style.strokeDashoffset = String(c * (1 - Math.min(pct, 100) / 100));
        }));
        return svg;
      }

      function show(k) {
        i = k;
        [...rail.children].forEach((b, j) => b.setAttribute("aria-selected", String(j === k)));
        const s = steps[k];
        const big = h("div", { class: "cascade-big" },
          s.value <= 100 ? ring(s.value) : null,
          h("div", {}, h("strong", {}, s.display), h("span", {}, s.unit)));
        const body = [big, h("p", { class: "cascade-did" }, h("b", {}, "What I did: "), s.did)];
        if (s.before != null) {
          const bar = h("div", { class: "compare" });
          const fill = h("span", { class: "compare-fill" });
          const label = h("span", { class: "compare-val" }, s.before + "%");
          const toggle = h("button", { class: "chip-btn", type: "button", "aria-pressed": "false" }, "Show after my changes");
          bar.append(h("div", { class: "compare-track" }, fill), label);
          let after = false;
          const set = () => {
            const v = after ? s.after : s.before;
            fill.style.width = v + "%"; label.textContent = v + "%";
            toggle.textContent = after ? "Show before" : "Show after my changes";
            toggle.setAttribute("aria-pressed", String(after));
          };
          toggle.addEventListener("click", () => { after = !after; set(); track("work_compare", { step: s.name }); });
          set();
          body.push(h("div", { class: "compare-box" }, h("p", { class: "compare-label" }, s.compareLabel), bar, toggle));
        }
        view.replaceChildren(...body);
      }
      show(0);
      return root;
    },

    /* Multi-country: programme cycle + countries */
    cycle() {
      const countries = ["Kenya", "Zambia", "Nigeria", "Tanzania", "DR Congo"];
      const stages = [
        { name: "Design", text: "Built the implementation playbook: training frameworks, session guides, mentoring schedules and data-collection tools." },
        { name: "Adapt", text: "Reviewed the SOPs for each country's context, so one model worked across five health systems and languages." },
        { name: "Train", text: "Trained 40+ facilitators and community health workers to deliver HIV, sexual and reproductive health and Post-Violence Care sessions." },
        { name: "Deliver", text: "Sessions in 8 sites reaching 20,000+ community members a year, improving treatment adherence and reducing stigma." },
        { name: "Monitor", text: "One set of monitoring and reporting tools for every country, making reports about 40% more consistent and comparable." },
        { name: "Learn", text: "End-of-cycle learning reviews combined field feedback, observations and assessment data into the next design." },
        { name: "Renew", text: "Used that evidence to write the renewal proposal that secured EUR 900,000+ for another 3 years." }
      ];
      const root = h("div", { class: "screen cycle" });
      const map = h("div", { class: "country-row", "aria-label": "Countries" },
        countries.map(c => h("span", { class: "country" }, h("i", { "aria-hidden": "true" }), c)));
      const wheel = h("div", { class: "cycle-steps", role: "tablist", "aria-label": "Programme cycle" });
      const out = h("div", { class: "cycle-out", "aria-live": "polite" });
      const play = h("button", { class: "chip-btn", type: "button" }, "Play the cycle");
      root.append(h("p", { class: "screen-title" }, "The programme cycle I ran every year: tap a stage"), map, wheel, out, play);

      let cur = 0, timer = null;
      stages.forEach((s, k) => wheel.append(h("button", { type: "button", role: "tab", class: "cycle-step", onclick: () => { stop(); show(k); } },
        h("span", { class: "cycle-n" }, String(k + 1)), s.name)));
      function show(k) {
        cur = k;
        [...wheel.children].forEach((b, j) => { b.setAttribute("aria-selected", String(j === k)); b.classList.toggle("done", j < k); });
        out.replaceChildren(h("strong", {}, stages[k].name), h("p", {}, stages[k].text));
        [...map.children].forEach((c, j) => c.classList.toggle("lit", k >= 3 || j <= k));
      }
      function stop() { clearInterval(timer); timer = null; play.textContent = "Play the cycle"; }
      play.addEventListener("click", () => {
        if (timer) return stop();
        play.textContent = "Pause"; track("work_cycle_play");
        if (cur === stages.length - 1) show(0);
        timer = setInterval(() => { if (cur >= stages.length - 1) return stop(); show(cur + 1); }, reduceMotion ? 3500 : 2200);
      });
      show(0);
      return root;
    },

    /* Training: delivered vs completed */
    training() {
      const delivered = [
        { t: "Facilitator training framework", w: "Treatment Literacy Project · 5 countries", d: "40+ facilitators and community health workers trained on HIV, SRH and Post-Violence Care, with session guides and mentoring schedules." },
        { t: "GBV literacy course", w: "Nairobi County Ministry of Education · 2024", d: "12 weeks of gender-based violence literacy sessions delivered in 10 TVET colleges." },
        { t: "Digital site-visit system rollout", w: "Coptic Hope Center · 9 departments", d: "Oriented 18 colleagues, piloted, refined from their feedback, then scaled to 26 sites." },
        { t: "Weekly technical assistance", w: "Regional and site teams", d: "Weekly TA sessions that raised adherence to global best practice by about 30%." },
        { t: "Quality-control analysts", w: "Marcyrl Pharmaceutical Industries · Cairo", d: "Trained 10+ analysts in quality and safety standards." }
      ];
      const completed = [
        ["CDC", "HIV case-based surveillance and recency testing; CQI for HIV service delivery; index testing and partner notification", "2022–2025"],
        ["CDC", "Annual technical updates: treatment optimisation, PrEP and PEP, GBV and post-violence care, programme compliance", "2022–2025"],
        ["CDC Kenya", "Data use, data quality audits (DQA), SIMS and supply chain management", "2023–2025"],
        ["CDC partner training", "Monitoring and evaluation for development programmes", "2020"],
        ["CDC partner training", "Donor compliance, programme documentation and reporting", "2021"],
        ["Brot für die Welt", "Project management and multi-country coordination", "2022"],
        ["Brot für die Welt", "Budget monitoring; risk management, compliance and documentation controls", "2022"],
        ["Brot für die Welt", "Grant writing, funding renewal and donor reporting", "2023"],
        ["CITI Program", "Human subjects research ethics (for the CASCADE study)", ""],
        ["Self-directed", "Python, SQL and web development foundations (Code with Mosh); Google Apps Script; dashboards and reporting automation", "2022–2023"]
      ];
      const root = h("div", { class: "screen training" });
      const seg = h("div", { class: "seg", role: "tablist", "aria-label": "Training type" });
      const out = h("div", { class: "training-out" });
      root.append(h("p", { class: "screen-title" }, "Switch between training I gave and training I took"), seg, out);
      const views = {
        "I delivered": () => delivered.map(x => h("details", { class: "train-card" },
          h("summary", {}, h("strong", {}, x.t), h("span", {}, x.w)), h("p", {}, x.d))),
        "I completed": () => h("ul", { class: "train-list" }, completed.map(([who, what, when]) =>
          h("li", {}, h("span", { class: "train-who" }, who), h("span", {}, what), when ? h("span", { class: "train-when" }, when) : null)))
      };
      Object.keys(views).forEach((k, j) => seg.append(h("button", { type: "button", role: "tab", onclick: () => pick(k) }, k)));
      function pick(k) {
        [...seg.children].forEach(b => b.setAttribute("aria-selected", String(b.textContent === k)));
        const v = views[k](); out.replaceChildren(...[].concat(v));
        track("work_training_view", { view: k });
      }
      pick("I delivered");
      return root;
    },

    /* Innovations: try the site-visit system + time calculator + narrative generator */
    innovations() {
      const root = h("div", { class: "screen innov" });
      const seg = h("div", { class: "seg", role: "tablist", "aria-label": "Tools" });
      const out = h("div", { class: "innov-out" });
      root.append(h("p", { class: "screen-title" }, "Try the tools I built (sample data)"), seg, out);

      const tools = {
        "Site-visit tracker": siteVisit,
        "Time saved": timeSaved,
        "Numbers → report": narrative
      };
      Object.keys(tools).forEach(k => seg.append(h("button", { type: "button", role: "tab", onclick: () => pick(k) }, k)));
      function pick(k) {
        [...seg.children].forEach(b => b.setAttribute("aria-selected", String(b.textContent === k)));
        out.replaceChildren(tools[k]());
        track("work_tool_view", { tool: k });
      }

      function siteVisit() {
        const findings = [];
        const wrap = h("div", { class: "app" });
        const site = h("select", { "aria-label": "Site" }, ["Site 04", "Site 11", "Site 17"].map(s => h("option", {}, s)));
        const dept = h("select", { "aria-label": "Department" }, ["Pharmacy", "Laboratory", "Clinical", "M&E", "Community"].map(s => h("option", {}, s)));
        const issue = h("select", { "aria-label": "Finding" }, [
          "Test-kit stock below 2 weeks", "Registers not updated", "Viral-load samples delayed",
          "Missed appointments not traced", "Data entry backlog"].map(s => h("option", {}, s)));
        const due = h("select", { "aria-label": "Follow up within" }, ["7 days", "14 days", "30 days"].map(s => h("option", {}, s)));
        const add = h("button", { class: "btn-gold", type: "button" }, "Log finding");
        const table = h("table", { class: "app-table" },
          h("thead", {}, h("tr", {}, ["Site", "Dept", "Finding", "Due", "Status"].map(x => h("th", {}, x)))), h("tbody", {}));
        const empty = h("p", { class: "app-empty" }, "No findings yet. Log one above, the way a supervisor does on a site visit.");
        const gen = h("button", { class: "chip-btn", type: "button", disabled: true }, "Generate site report");
        const report = h("div", { class: "app-report", "aria-live": "polite" });

        add.addEventListener("click", () => {
          findings.push({ site: site.value, dept: dept.value, issue: issue.value, due: due.value, open: true });
          render(); gen.disabled = false; track("work_demo_log");
        });
        gen.addEventListener("click", () => {
          const t0 = performance.now();
          const bySite = {};
          findings.forEach(f => (bySite[f.site] = bySite[f.site] || []).push(f));
          const ms = Math.max(1, Math.round(performance.now() - t0));
          report.replaceChildren(
            h("p", { class: "report-head" }, `Report generated in ${ms} ms · on paper this was about 4 hours per department`),
            ...Object.entries(bySite).map(([s, fs]) => h("div", { class: "report-site" },
              h("strong", {}, s + ` · ${fs.filter(f => f.open).length} open, ${fs.filter(f => !f.open).length} closed`),
              h("ul", {}, fs.map(f => h("li", {}, `${f.dept}: ${f.issue} (${f.open ? "follow up within " + f.due : "resolved"})`))))));
          track("work_demo_report");
        });
        function render() {
          const tb = table.tBodies[0];
          tb.replaceChildren(...findings.map((f, k) => h("tr", {},
            h("td", {}, f.site), h("td", {}, f.dept), h("td", {}, f.issue), h("td", {}, f.due),
            h("td", {}, h("button", { class: "status " + (f.open ? "open" : "closed"), type: "button",
              onclick: () => { f.open = !f.open; render(); } }, f.open ? "Open" : "Resolved")))));
          empty.hidden = findings.length > 0; table.hidden = findings.length === 0;
        }
        render();
        wrap.append(h("div", { class: "app-form" },
          h("label", {}, "Site", site), h("label", {}, "Department", dept),
          h("label", { class: "wide" }, "Finding", issue), h("label", {}, "Follow up", due), add),
          empty, h("div", { class: "app-scroll" }, table), gen, report);
        return wrap;
      }

      function timeSaved() {
        const wrap = h("div", { class: "calc" });
        const mk = (label, min, max, val, unit) => {
          const input = h("input", { type: "range", min, max, value: val, "aria-label": label });
          const v = h("output", {}, `${val} ${unit}`);
          input.addEventListener("input", () => { v.textContent = `${input.value} ${unit}`; calc(); });
          wrap.append(h("label", { class: "calc-row" }, h("span", {}, label), input, v));
          return input;
        };
        const sites = mk("Sites visited", 1, 40, 26, "sites");
        const depts = mk("Departments reporting", 1, 12, 9, "depts");
        const hours = mk("Hours to write up each visit", 1, 8, 4, "hours");
        const manual = h("strong", {}), auto = h("strong", {}, "< 1 minute");
        const bars = h("div", { class: "calc-bars" },
          h("div", {}, h("span", {}, "On paper"), h("div", { class: "calc-bar manual" }), manual),
          h("div", {}, h("span", {}, "With my system"), h("div", { class: "calc-bar auto" }), auto));
        const note = h("p", { class: "calc-note" });
        wrap.append(bars, note);
        function calc() {
          const total = sites.value * depts.value * hours.value;
          manual.textContent = `${total.toLocaleString("en")} hours`;
          note.textContent = `That is about ${Math.round(total / 8)} working days handed back to the teams for every full round of visits, with every finding traceable.`;
        }
        calc();
        return wrap;
      }

      function narrative() {
        const wrap = h("div", { class: "narr" });
        const f = {
          site: h("select", {}, ["Site 04", "Site 11", "Site 17"].map(s => h("option", {}, s))),
          tested: h("input", { type: "number", value: 640, min: 0 }),
          positive: h("input", { type: "number", value: 38, min: 0 }),
          linked: h("input", { type: "number", value: 37, min: 0 }),
          vl: h("input", { type: "number", value: 96, min: 0, max: 100 })
        };
        const outP = h("p", { class: "narr-out", "aria-live": "polite" });
        const grid = h("div", { class: "narr-form" },
          h("label", {}, "Site", f.site), h("label", {}, "People tested", f.tested),
          h("label", {}, "New positives", f.positive), h("label", {}, "Started on ART", f.linked),
          h("label", {}, "Viral suppression %", f.vl));
        Object.values(f).forEach(el => el.addEventListener("input", write));
        function write() {
          const t = +f.tested.value || 0, p = +f.positive.value || 0, l = Math.min(+f.linked.value || 0, p), v = +f.vl.value || 0;
          const yieldPct = t ? (p / t * 100).toFixed(1) : "0";
          const link = p ? Math.round(l / p * 100) : 0;
          const linkTxt = link >= 95 ? `meeting the 95% target` : `below the 95% target; the team will trace the ${p - l} ${p - l === 1 ? "person" : "people"} not yet started on treatment this week`;
          const vlTxt = v >= 95 ? `Viral suppression is strong at ${v}%.` : `Viral suppression is ${v}%, so adherence support will be stepped up for clients with high viral loads.`;
          outP.textContent = `This month ${f.site.value} tested ${t.toLocaleString("en")} people and identified ${p} new HIV ${p === 1 ? "case" : "cases"} (yield ${yieldPct}%). ${l} ${l === 1 ? "was" : "were"} started on ART, a linkage rate of ${link}%, ${linkTxt}. ${vlTxt}`;
        }
        write();
        wrap.append(h("p", { class: "narr-intro" }, "Change the numbers. The report paragraph rewrites itself, the way my Google Sheets and Apps Script tools draft donor narratives from programme data."), grid, h("div", { class: "narr-doc" }, h("span", {}, "Draft narrative"), outP));
        return wrap;
      }

      pick("Site-visit tracker");
      return root;
    },

    /* Writing: what I write, for whom, and what it achieved */
    writing() {
      const items = [
        { t: "Grant proposals and renewals", who: "CDC/PEPFAR · Brot für die Welt",
          d: "Continuation applications and budgets behind USD 8M+ a year in CDC funding. Sole author of the Treatment Literacy Project renewal, which secured EUR 900,000+ for three more years.",
          how: ["Programme results and field evidence", "Performance data against donor indicators", "Budget and workplan", "Lessons from learning reviews"] },
        { t: "Donor reports", who: "CDC · Brot für die Welt",
          d: "Regular programme and compliance reports that combine indicator data with what is happening in the field. No compliance findings in three DREAMS audit cycles.",
          how: ["Indicator tables", "Narrative of progress and gaps", "Corrective actions", "Compliance documentation"] },
        { t: "Conference abstracts", who: "IAS · INTEREST and other international HIV conferences",
          d: "Authored and co-authored abstracts on HIV prevention, treatment literacy, Post-Violence Care and programme sustainability.",
          how: ["Question", "Methods", "Results", "Conclusions for practice"] },
        { t: "SOPs and training guides", who: "Site teams · facilitators in 5 countries",
          d: "Standard operating procedures, facilitator frameworks and session guides that let dozens of people deliver the same quality.",
          how: ["Step-by-step procedures", "Session plans", "Data-collection tools", "Mentoring schedules"] },
        { t: "Regulatory submissions", who: "Egyptian Drug Authority",
          d: "Supported 3 regulatory submissions with validated analytical methods during my quality-control role.",
          how: ["Method development", "Validation data", "Documentation"] }
      ];
      const root = h("div", { class: "screen writing" });
      const list = h("div", { class: "write-list", role: "tablist", "aria-label": "Types of writing" });
      const doc = h("article", { class: "write-doc", "aria-live": "polite" });
      root.append(h("p", { class: "screen-title" }, "Pick a document type to open it"), h("div", { class: "write-layout" }, list, doc));
      items.forEach((it, k) => list.append(h("button", { type: "button", role: "tab", onclick: () => open(k) }, it.t)));
      function open(k) {
        [...list.children].forEach((b, j) => b.setAttribute("aria-selected", String(j === k)));
        const it = items[k];
        doc.replaceChildren(
          h("p", { class: "write-who" }, it.who),
          h("h4", {}, it.t),
          h("p", {}, it.d),
          h("p", { class: "write-sub" }, "What goes into it"),
          h("ol", {}, it.how.map(x => h("li", {}, x))));
        track("work_writing_view", { type: it.t });
      }
      open(0);
      return root;
    }
  };

  /* ---------- Tabs ---------- */
  const panels = [];
  WORK.forEach((area, i) => {
    const tab = h("button", { class: "work-tab", type: "button", role: "tab", id: "tab-" + area.id, "aria-controls": "panel-" + area.id }, area.tab);
    tab.addEventListener("click", () => select(i, true));
    tabsEl.append(tab);

    const panel = h("section", { class: "work-panel", role: "tabpanel", id: "panel-" + area.id, "aria-labelledby": "tab-" + area.id, hidden: true });
    panel.append(
      h("h3", {}, area.title),
      h("p", { class: "work-meta" }, area.meta),
      h("p", { class: "work-summary" }, area.summary),
      h("dl", { class: "work-stats" }, area.stats.map(s => h("div", {}, h("dt", {}, s.label), h("dd", {}, s.value)))));
    panel._area = area;
    panels.push(panel);
    panelsEl.append(panel);
  });

  function build(panel) {
    if (panel._built) return;
    const area = panel._area;
    if (SCREENS[area.screen]) panel.append(SCREENS[area.screen]());
    if (area.details && area.details.length) {
      const more = h("details", { class: "work-more" }, h("summary", {}, "More detail"));
      area.details.forEach(d => more.append(h("div", { class: "more-block" },
        h("h4", {}, d.h), d.text ? h("p", {}, d.text) : null, d.list ? h("ul", {}, d.list.map(x => h("li", {}, x))) : null)));
      panel.append(more);
    }
    panel._built = true;
  }

  function select(i, user) {
    panels.forEach((p, j) => { p.hidden = j !== i; });
    [...tabsEl.children].forEach((t, j) => { t.setAttribute("aria-selected", String(j === i)); t.tabIndex = j === i ? 0 : -1; });
    build(panels[i]);
    if (user) {
      track("work_tab", { tab: WORK[i].id });
      history.replaceState(null, "", "#" + WORK[i].id);
      tabsEl.children[i].scrollIntoView({ block: "nearest", inline: "center", behavior: reduceMotion ? "auto" : "smooth" });
    }
  }
  tabsEl.addEventListener("keydown", e => {
    const cur = [...tabsEl.children].findIndex(t => t.getAttribute("aria-selected") === "true");
    if (e.key === "ArrowRight") { select((cur + 1) % WORK.length, true); tabsEl.children[(cur + 1) % WORK.length].focus(); }
    if (e.key === "ArrowLeft") { const n = (cur - 1 + WORK.length) % WORK.length; select(n, true); tabsEl.children[n].focus(); }
  });

  const start = Math.max(0, WORK.findIndex(a => "#" + a.id === location.hash));
  select(start, false);
  if (location.hash && start >= 0 && WORK[start] && "#" + WORK[start].id === location.hash) {
    document.getElementById("work").scrollIntoView();
  }
})();
