/* Superior Ballistics site interactions. No dependencies. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const shot = /[?&]shot=1/.test(location.search); // review screenshots: no entrance motion
  const reduce = shot || matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (shot) {
    document.documentElement.classList.add("is-shot");
    $$('img[loading="lazy"]').forEach((i) => (i.loading = "eager"));
  }
  const loaded = () => document.documentElement.classList.add("is-loaded");
  requestAnimationFrame(() => requestAnimationFrame(loaded));
  setTimeout(loaded, 300); // a background tab may not run animation frames

  // ------------------------------------------------ reveal on scroll
  const io = new IntersectionObserver(
    (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }),
    { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
  );
  $$("[data-reveal]").forEach((el) => io.observe(el));
  $$(".bento, .tiers, .tuts, .faq").forEach((g) =>
    [...g.children].forEach((c, i) => c.hasAttribute("data-reveal") && (c.style.transitionDelay = `${Math.min(i, 6) * 60}ms`))
  );

  // ------------------------------------------------ anchors on the pages one folder down
  // The app opens tutorials/#setup and privacy/#... cold; the web font can load after the
  // browser's jump and push the target down, so jump again once fonts and images are in,
  // unless the visitor has already scrolled by hand.
  if (document.body.classList.contains("sub") && location.hash.length > 1) {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) {
      let moved = false;
      ["wheel", "touchstart", "keydown"].forEach((ev) => addEventListener(ev, () => (moved = true), { once: true, passive: true }));
      const go = () => { if (!moved) target.scrollIntoView({ block: "start" }); };
      if (document.fonts) document.fonts.ready.then(go);
      addEventListener("load", go, { once: true });
    }
  }

  // ------------------------------------------------ nav
  const nav = $("[data-nav]");
  const onScroll = () => nav.classList.toggle("is-scrolled", scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  const toggle = $(".nav-toggle");
  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Menu");
  };
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  $$(".nav-links a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); toggle.focus(); } });
  matchMedia("(max-width: 760px)").addEventListener("change", (e) => { if (!e.matches) setMenu(false); });

  // ------------------------------------------------ segmented control (tabs)
  const tabsEl = $("[data-tabs]");
  if (tabsEl) {
    const tabs = $$('[role="tab"]', tabsEl);
    const select = (t, focus) => {
      tabs.forEach((b) => {
        const on = b === t;
        b.setAttribute("aria-selected", String(on));
        b.tabIndex = on ? 0 : -1;
        $("#" + b.getAttribute("aria-controls")).hidden = !on;
      });
      const id = t.id.replace("tab-", "");
      $$(".slide", tabsEl).forEach((s) => s.classList.toggle("is-on", s.dataset.slide === id));
      if (focus) t.focus();
      t.scrollIntoView({ block: "nearest", inline: "nearest" });
    };
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => select(t));
      t.addEventListener("keydown", (e) => {
        const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (k) { e.preventDefault(); select(tabs[(i + k + tabs.length) % tabs.length], true); }
        if (e.key === "Home") { e.preventDefault(); select(tabs[0], true); }
        if (e.key === "End") { e.preventDefault(); select(tabs[tabs.length - 1], true); }
      });
    });
  }

  // ------------------------------------------------ gallery buttons
  const gal = $("[data-gallery]");
  if (gal) {
    const step = () => ($(".g-item", gal)?.getBoundingClientRect().width || 240) + 24;
    $$("[data-g]").forEach((b) => b.addEventListener("click", () => gal.scrollBy({ left: +b.dataset.g * step(), behavior: reduce ? "auto" : "smooth" })));
    gal.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); gal.scrollBy({ left: (e.key === "ArrowRight" ? 1 : -1) * step(), behavior: reduce ? "auto" : "smooth" }); }
    });
  }

  // ------------------------------------------------ drop curve in the force breakdown tile
  const traj = $("[data-traj]");
  if (traj) {
    const data = JSON.parse($("#traj-data").textContent);
    const rows = data.rows; // [range m, drop cm, vel m/s, mach, time s]
    const svg = $("svg", traj);
    const plot = $(".traj-plot", traj);
    const out = Object.fromEntries($$("[data-k]", traj).map((b) => [b.dataset.k, b]));
    const NS = "http://www.w3.org/2000/svg";
    const T = rows[rows.length - 1][4];
    const D_TOP = 80, D_BOT = -1450;
    let x, y, live, dot, raf, played = false;
    const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
    const el = (tag, attrs, parent = svg) => {
      const n = document.createElementNS(NS, tag);
      for (const k in attrs) n.setAttribute(k, attrs[k]);
      parent.appendChild(n);
      return n;
    };
    const pathTo = (n) => rows.slice(0, n).map((r, i) => `${i ? "L" : "M"}${x(r[0]).toFixed(1)},${y(r[1]).toFixed(1)}`).join("");
    function draw() {
      const W = plot.clientWidth, H = plot.clientHeight;
      if (!W) return;
      const m = { l: 40, r: 10, t: 10, b: 22 };
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      svg.textContent = "";
      x = (r) => m.l + (r / 1000) * (W - m.l - m.r);
      y = (d) => m.t + ((D_TOP - d) / (D_TOP - D_BOT)) * (H - m.t - m.b);
      const line = css("--line"), accent = css("--accent");
      const g = el("g", { stroke: line, "stroke-width": 1 });
      for (let r = 0; r <= 1000; r += 250) {
        el("line", { x1: x(r), x2: x(r), y1: m.t, y2: H - m.b }, g);
        const t = el("text", { x: x(r), y: H - 6, "text-anchor": r === 1000 ? "end" : r ? "middle" : "start" }); t.textContent = r === 1000 ? "1000 m" : r;
      }
      for (let d = 0; d >= -1200; d -= 400) {
        el("line", { x1: m.l, x2: W - m.r, y1: y(d), y2: y(d) }, g);
        const t = el("text", { x: m.l - 6, y: y(d) + 3.5, "text-anchor": "end" }); t.textContent = d === 0 ? "0" : "−" + Math.abs(d);
      }
      const sx = x(data.sonic);
      el("line", { x1: sx, x2: sx, y1: m.t, y2: H - m.b, stroke: "#f5a524", "stroke-dasharray": "3 3" });
      const st = el("text", { x: sx - 5, y: m.t + 12, "text-anchor": "end" }); st.textContent = "Mach 1"; st.style.fill = "#d98a0b";
      live = el("path", { d: pathTo(played ? rows.length : 1), fill: "none", stroke: accent, "stroke-width": 3, "stroke-linecap": "round", "stroke-linejoin": "round" });
      const lr = played ? rows[rows.length - 1] : rows[0];
      dot = el("circle", { cx: x(lr[0]), cy: y(lr[1]), r: 5, fill: accent });
    }
    const setRead = (r) => {
      out.r.textContent = Math.round(r[0]);
      out.t.textContent = r[4].toFixed(2);
      out.m.textContent = r[3].toFixed(2);
      out.d.textContent = (r[1] < 0 ? "−" : "") + Math.abs(r[1]).toFixed(0);
    };
    const play = () => {
      cancelAnimationFrame(raf);
      if (reduce) { played = true; draw(); setRead(rows[rows.length - 1]); return; }
      const dur = 2600, t0 = performance.now();
      played = false;
      const stepF = (now) => {
        const p = Math.min(1, (now - t0) / dur), tt = p * T;
        let i = rows.findIndex((r) => r[4] >= tt); if (i < 0) i = rows.length - 1;
        const a = rows[Math.max(0, i - 1)], b = rows[i];
        const k = b[4] === a[4] ? 1 : Math.min(1, Math.max(0, (tt - a[4]) / (b[4] - a[4])));
        const r = a.map((v, j) => v + (b[j] - v) * k);
        live.setAttribute("d", pathTo(i) + `L${x(r[0]).toFixed(1)},${y(r[1]).toFixed(1)}`);
        dot.setAttribute("cx", x(r[0])); dot.setAttribute("cy", y(r[1]));
        setRead(r);
        if (p < 1) raf = requestAnimationFrame(stepF); else played = true;
      };
      raf = requestAnimationFrame(stepF);
    };
    if (reduce) played = true;
    draw();
    if (!reduce) setRead(rows[0]);
    const ro = new ResizeObserver(() => draw());
    ro.observe(plot);
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", draw);
    const tio = new IntersectionObserver((es) => { if (es[0].isIntersecting) { play(); tio.disconnect(); } }, { threshold: 0.5 });
    tio.observe(traj);
    traj.addEventListener("click", play);
  }
})();
