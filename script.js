/* Mark A. Mounir — interactive profile
   All content comes from profile.json. Edit that file, not this one. */

(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);

  const ICONS = {
    save: '<path d="M12 4v11"/><path d="M7 10l5 5 5-5"/><path d="M5 20h14"/>',
    email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    whatsapp: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 2 .9c-.3 1.2-1.3 1.8-2.5 1.6A7 7 0 0 1 8.4 9.8C8.2 8.6 8.8 7.6 10 7.3l.9 2z"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
    website: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'
  };

  const el = (tag, attrs = {}, text) => {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === undefined || v === null || v === false) continue;
      if (k === "class") node.className = v;
      else node.setAttribute(k, v === true ? "" : v);
    }
    if (text !== undefined) node.textContent = text;
    return node;
  };

  const sampleTag = (item) => {
    if (!item || item.sample !== true) return null;
    const tag = el("span", { class: "sample-tag", title: "Example content — replace in profile.json" }, "Sample");
    return tag;
  };

  /* ---------- Analytics (Google Analytics 4) ---------- */
  function initAnalytics(id) {
    if (!/^G-[A-Z0-9]+$/i.test(id || "")) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", id, { anonymize_ip: true });
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    document.head.appendChild(s);
  }
  function track(name, params) {
    if (typeof window.gtag === "function") window.gtag("event", name, params || {});
  }

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2400);
  }

  /* ---------- Hero ---------- */
  function renderHero(p) {
    document.title = `${p.name} · ${p.title}`;
    $("name").textContent = p.name || "";
    $("title").textContent = p.title || "";
    $("org").textContent = p.organization || "";
    $("orgSep").hidden = !(p.title && p.organization);
    $("location").textContent = p.location || "";
    $("intro").textContent = p.intro || p.tagline || "";

    const initials = (p.name || "")
      .split(/\s+/).filter(w => /^[A-Za-z]/.test(w) && w.length > 1)
      .map(w => w[0]).slice(0, 2).join("").toUpperCase();
    $("initials").textContent = initials;

    const img = $("photo");
    const frame = img.parentElement;
    img.alt = p.name ? `Portrait of ${p.name}` : "";
    if (p.photo) {
      img.onerror = () => frame.classList.add("no-photo");
      img.src = p.photo;
    } else {
      frame.classList.add("no-photo");
    }
  }

  function actionButtons(c, includeSave) {
    const list = [];
    if (includeSave && c.vcard) list.push({ key: "save", label: "Save contact", href: c.vcard, download: true, primary: true });
    if (c.showEmail && c.email) list.push({ key: "email", label: "Email", href: `mailto:${c.email}` });
    if (c.showPhone && c.phone) list.push({ key: "phone", label: "Call", href: `tel:${c.phone.replace(/\s+/g, "")}` });
    if (c.showWhatsApp && c.whatsapp) list.push({ key: "whatsapp", label: "WhatsApp", href: `https://wa.me/${c.whatsapp.replace(/\D/g, "")}`, external: true });
    if (c.showLinkedIn && c.linkedin) list.push({ key: "linkedin", label: "LinkedIn", href: c.linkedin, external: true });
    if (c.website) list.push({ key: "website", label: "Website", href: c.website, external: true });

    return list.map(a => {
      const link = el("a", {
        class: a.primary ? "btn btn-primary" : "btn",
        href: a.href,
        download: a.download || false,
        target: a.external ? "_blank" : false,
        rel: a.external ? "noopener" : false
      });
      link.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[a.key]}</svg>`;
      link.append(document.createTextNode(a.label));
      link.addEventListener("click", () => track("contact_action", { action: a.key }));
      return link;
    });
  }

  function renderActions(c) {
    $("actions").replaceChildren(...actionButtons(c, true));
    $("actionsFooter").replaceChildren(...actionButtons(c, true));
  }

  /* ---------- Impact counters ---------- */
  function renderImpact(data) {
    if (!data || data.show === false || !data.items || !data.items.length) return;
    $("impactHeading").textContent = data.heading || "At a glance";
    const stats = $("stats");
    const fmt = new Intl.NumberFormat("en");
    data.items.forEach(item => {
      const wrap = el("div", { class: "stat" });
      const dd = el("dd", { "data-value": item.value, "data-suffix": item.suffix || "" }, fmt.format(item.value) + (item.suffix || ""));
      const dt = el("dt", {}, item.label);
      const tag = sampleTag(item);
      if (tag) dt.append(tag);
      wrap.append(dd, dt);
      stats.append(wrap);
    });
    $("impact").hidden = false;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;

    const numbers = stats.querySelectorAll("dd");
    numbers.forEach(n => (n.textContent = "0" + n.dataset.suffix));
    const io = new IntersectionObserver((entries) => {
      if (!entries.some(e => e.isIntersecting)) return;
      io.disconnect();
      const start = performance.now();
      const dur = 1400;
      const tick = (now) => {
        const t = Math.min(1, (now - start) / dur);
        const ease = 1 - Math.pow(1 - t, 3);
        numbers.forEach(n => {
          n.textContent = fmt.format(Math.round(Number(n.dataset.value) * ease)) + n.dataset.suffix;
        });
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(stats);
  }

  /* ---------- Capabilities explorer ---------- */
  function renderCaps(data) {
    if (!data || data.show === false || !data.items || !data.items.length) return;
    $("capsHeading").textContent = data.heading || "What I bring";
    const tabs = $("capsTabs");
    const panel = $("capsPanel");

    const select = (i, focus) => {
      tabs.querySelectorAll(".cap-tab").forEach((t, j) => {
        t.setAttribute("aria-selected", String(i === j));
        t.tabIndex = i === j ? 0 : -1;
      });
      const item = data.items[i];
      const h = el("h3", {}, item.name);
      const tag = sampleTag(item);
      if (tag) h.append(tag);
      const nodes = [h, el("p", { class: "summary" }, item.summary || "")];
      if (item.inPractice && item.inPractice.length) {
        nodes.push(el("p", { class: "in-practice" }, "In practice"));
        const ul = el("ul");
        item.inPractice.forEach(x => ul.append(el("li", {}, x)));
        nodes.push(ul);
      }
      panel.replaceChildren(...nodes);
      panel.classList.remove("swap"); void panel.offsetWidth; panel.classList.add("swap");
      panel.setAttribute("aria-labelledby", "cap-tab-" + i);
      if (focus) tabs.children[i].focus();
    };

    data.items.forEach((item, i) => {
      const b = el("button", { class: "cap-tab", role: "tab", id: "cap-tab-" + i, "aria-controls": "capsPanel", type: "button" }, item.name);
      b.addEventListener("click", () => { select(i); track("view_capability", { name: item.name }); });
      tabs.append(b);
    });
    tabs.addEventListener("keydown", (e) => {
      const cur = [...tabs.children].findIndex(t => t.getAttribute("aria-selected") === "true");
      const n = data.items.length;
      if (["ArrowRight", "ArrowDown"].includes(e.key)) { e.preventDefault(); select((cur + 1) % n, true); }
      if (["ArrowLeft", "ArrowUp"].includes(e.key)) { e.preventDefault(); select((cur - 1 + n) % n, true); }
    });
    select(0);
    $("caps").hidden = false;
  }

  /* ---------- Journey timeline ---------- */
  function renderJourney(data) {
    if (!data || data.show === false || !data.items || !data.items.length) return;
    $("journeyHeading").textContent = data.heading || "Where I've worked";
    const ol = $("timeline");
    data.items.forEach((item, i) => {
      const li = el("li", { class: "stop" });
      li.innerHTML = '<svg class="beat" viewBox="0 0 32 32" aria-hidden="true"><path d="M2 16h8l3-8 5 16 3-8h9"/></svg>';
      const det = el("details", { open: i === 0 });
      const sum = el("summary");
      sum.append(el("span", { class: "period" }, item.period || ""));
      const job = el("span", { class: "job" }, item.role || "");
      const tag = sampleTag(item);
      if (tag) job.append(tag);
      sum.append(job);
      sum.append(el("span", { class: "where" }, [item.organization, item.place].filter(Boolean).join(", ")));
      det.append(sum);
      if (item.details && item.details.length) {
        const ul = el("ul");
        item.details.forEach(d => ul.append(el("li", {}, d)));
        det.append(ul);
      }
      li.append(det);
      ol.append(li);
    });
    $("journey").hidden = false;
  }

  /* ---------- Work deck ---------- */
  function renderWork(data) {
    if (!data || data.show === false || !data.items || !data.items.length) return;
    $("workHeading").textContent = data.heading || "Work in practice";
    $("workIntro").textContent = data.intro || "";
    const stage = $("deckStage");
    const deck = $("deck");
    const total = data.items.length;
    let index = 0;

    data.items.forEach((item, i) => {
      const s = el("article", { class: "slide", "aria-roledescription": "slide", "aria-label": `${i + 1} of ${total}`, hidden: i !== 0 });
      const h = el("h3", {}, item.title);
      const tag = sampleTag(item);
      if (tag) h.append(tag);
      s.append(h);
      if (item.context) s.append(el("p", { class: "context" }, item.context));
      if (item.image) s.append(el("img", { src: item.image, alt: item.imageAlt || "", loading: "lazy" }));

      const body = el("div", { class: "slide-body" });
      const ol = el("ol");
      (item.actions || []).forEach(a => ol.append(el("li", {}, a)));
      body.append(ol);
      const res = el("div", { class: "result" });
      if (item.metric) res.append(el("span", { class: "metric" }, item.metric));
      if (item.metricLabel) res.append(el("span", { class: "metric-label" }, item.metricLabel));
      if (item.result) res.append(el("p", {}, item.result));
      body.append(res);
      s.append(body);
      stage.append(s);
    });

    const slides = stage.querySelectorAll(".slide");
    const go = (to) => {
      if (to < 0 || to >= total || to === index) return;
      const dir = to > index ? "enter-next" : "enter-prev";
      slides[index].hidden = true;
      index = to;
      const s = slides[index];
      s.hidden = false;
      s.classList.remove("enter-next", "enter-prev"); void s.offsetWidth; s.classList.add(dir);
      update();
      track("view_story", { index: index + 1 });
    };
    const update = () => {
      $("deckCount").textContent = `${index + 1} / ${total}`;
      $("prevSlide").disabled = index === 0;
      $("nextSlide").disabled = index === total - 1;
    };
    $("prevSlide").addEventListener("click", () => go(index - 1));
    $("nextSlide").addEventListener("click", () => go(index + 1));
    deck.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
      if (e.key === "Escape" && deck.classList.contains("is-presenting")) togglePresent();
    });

    // Swipe
    let x0 = null, y0 = null;
    stage.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    stage.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      const dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(index + (dx < 0 ? 1 : -1));
      x0 = null;
    });

    // Present mode: real full screen where supported, a fixed overlay elsewhere (iPhone)
    const btn = $("presentBtn");
    const togglePresent = () => {
      const fsActive = document.fullscreenElement === deck;
      const overlay = deck.classList.contains("is-presenting");
      if (fsActive) { document.exitFullscreen(); return; }
      if (overlay) { deck.classList.remove("is-presenting"); document.body.style.overflow = ""; btn.textContent = "Present"; return; }
      track("present_mode", {});
      if (deck.requestFullscreen) {
        deck.requestFullscreen().catch(() => {
          deck.classList.add("is-presenting"); document.body.style.overflow = "hidden"; btn.textContent = "Exit";
        });
      } else {
        deck.classList.add("is-presenting"); document.body.style.overflow = "hidden"; btn.textContent = "Exit";
      }
      deck.tabIndex = -1; deck.focus();
    };
    btn.addEventListener("click", togglePresent);
    document.addEventListener("fullscreenchange", () => {
      btn.textContent = document.fullscreenElement === deck ? "Exit" : "Present";
    });

    update();
    $("work").hidden = false;
  }

  /* ---------- CV ---------- */
  async function renderCv(cv) {
    if (!cv || cv.show === false || !cv.file) return;
    try {
      const r = await fetch(cv.file, { method: "HEAD", cache: "no-store" });
      if (!r.ok) return; // file not uploaded yet: keep the section hidden
    } catch (e) { return; }
    $("cvNote").textContent = cv.note || "";
    const link = $("cvLink");
    link.href = cv.file;
    link.addEventListener("click", () => track("contact_action", { action: "view_cv" }));
    $("cv").hidden = false;
  }

  /* ---------- Share ---------- */
  function bindShare(siteUrl, name) {
    const url = siteUrl || location.href.split("#")[0];
    $("shareBtn").addEventListener("click", async () => {
      track("share_profile", {});
      if (navigator.share) {
        try { await navigator.share({ title: name, url }); } catch (e) { /* dismissed */ }
        return;
      }
      try { await navigator.clipboard.writeText(url); toast("Link copied"); }
      catch (e) { toast(url); }
    });
  }

  /* ---------- Boot ---------- */
  fetch("profile.json", { cache: "no-store" })
    .then(r => { if (!r.ok) throw new Error("profile.json not found"); return r.json(); })
    .then(d => {
      initAnalytics(d.analytics && d.analytics.measurementId);
      const p = d.person || {};
      renderHero(p);
      renderActions(d.contact || {});
      renderImpact(d.impact);
      renderCaps(d.capabilities);
      renderJourney(d.journey);
      renderWork(d.work);
      renderCv(d.cv);
      bindShare(d.siteUrl, p.name);
    })
    .catch(err => {
      console.error(err);
      $("intro").textContent = "This profile could not load its details. Check that profile.json is valid JSON.";
    });
})();
