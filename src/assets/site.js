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
    { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
  );
  $$("[data-reveal]").forEach((el) => io.observe(el));
  $$(".stats, .cards, .steps, .tuts, .plans, .faq").forEach((g) =>
    [...g.children].forEach((c, i) => c.hasAttribute("data-reveal") && (c.style.transitionDelay = `${Math.min(i, 6) * 70}ms`))
  );

  // ------------------------------------------------ nav
  const nav = $("[data-nav]");
  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle("is-scrolled", y > 8);
    if (!nav.classList.contains("is-open")) nav.classList.toggle("is-hidden", y > 300 && y > lastY + 2);
    if (y < lastY - 2) nav.classList.remove("is-hidden");
    lastY = y;
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const toggle = $(".nav-toggle");
  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Menu");
    document.body.style.overflow = open ? "hidden" : "";
    ["main", ".foot", ".skip"].forEach((s) => { const n = $(s); if (n) n.inert = open; });
  };
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  $$(".nav-links a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", (e) => e.key === "Escape" && nav.classList.contains("is-open") && (setMenu(false), toggle.focus()));
  matchMedia("(max-width: 920px)").addEventListener("change", (e) => { if (!e.matches) setMenu(false); });

  // scroll-spy
  const links = $$("[data-spy]");
  const map = new Map(links.map((a) => [a.dataset.spy, a]));
  const so = new IntersectionObserver(
    (es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((l) => l.classList.remove("is-active"));
      map.get(e.target.id)?.classList.add("is-active");
    }),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  [...map.keys()].forEach((id) => { const t = document.getElementById(id); if (t) so.observe(t); });

  // ------------------------------------------------ hero carousel
  const car = $("[data-carousel]");
  if (car) {
    const slides = $$(".slide", car);
    const dots = $$("[data-slide]", car);
    const nEl = $("[data-slide-n]", car);
    const capEl = $("[data-slide-caption]", car);
    const pauseBtn = $("[data-pause]", car);
    const caps = slides.map((s) => s.getAttribute("aria-label").replace(/^\d+ of \d+: /, ""));
    let cur = 0, timer = null, paused = reduce, hover = false;
    const go = (i) => {
      cur = (i + slides.length) % slides.length;
      slides.forEach((s, k) => { s.classList.toggle("is-on", k === cur); s.setAttribute("aria-hidden", String(k !== cur)); });
      dots.forEach((d, k) => { d.classList.toggle("is-on", k === cur); d.setAttribute("aria-current", String(k === cur)); });
      nEl.textContent = String(cur + 1).padStart(2, "0");
      capEl.textContent = caps[cur];
    };
    const run = () => { clearInterval(timer); if (!paused && !hover) timer = setInterval(() => go(cur + 1), 4200); };
    dots.forEach((d) => d.addEventListener("click", () => { go(+d.dataset.slide); run(); }));
    pauseBtn.addEventListener("click", () => {
      paused = !paused;
      pauseBtn.setAttribute("aria-pressed", String(paused));
      pauseBtn.setAttribute("aria-label", paused ? "Play the slideshow" : "Pause the slideshow");
      run();
    });
    if (reduce) { pauseBtn.setAttribute("aria-pressed", "true"); pauseBtn.setAttribute("aria-label", "Play the slideshow"); }
    car.addEventListener("mouseenter", () => { hover = true; run(); });
    car.addEventListener("mouseleave", () => { hover = false; run(); });
    car.addEventListener("focusin", () => { hover = true; run(); });
    car.addEventListener("focusout", () => { hover = false; run(); });
    document.addEventListener("visibilitychange", () => (document.hidden ? clearInterval(timer) : run()));
    run();
  }

  // ------------------------------------------------ trajectory figure
  const traj = $("[data-traj]");
  if (traj) {
    const data = JSON.parse($("#traj-data").textContent);
    const rows = data.rows; // [range m, drop cm, vel m/s, mach, time s]
    const svg = $("svg", traj);
    const plot = $(".traj-plot", traj);
    const out = Object.fromEntries($$("[data-k]", traj).map((b) => [b.dataset.k, b]));
    const NS = "http://www.w3.org/2000/svg";
    const T = rows[rows.length - 1][4];
    const D_TOP = 60, D_BOT = -1450;
    let W, H, x, y, live, dot, raf, played = false;
    const el = (tag, attrs, parent = svg) => {
      const n = document.createElementNS(NS, tag);
      for (const k in attrs) n.setAttribute(k, attrs[k]);
      parent.appendChild(n);
      return n;
    };
    const fmt = (v, d) => (v < 0 ? "−" : "") + Math.abs(v).toFixed(d);
    const pathTo = (n) => rows.slice(0, n).map((r, i) => `${i ? "L" : "M"}${x(r[0]).toFixed(1)},${y(r[1]).toFixed(1)}`).join("");

    function draw() {
      W = plot.clientWidth; H = plot.clientHeight;
      const narrow = W < 600;
      const m = { l: narrow ? 46 : 64, r: narrow ? 16 : 28, t: 24, b: 30 };
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      svg.textContent = "";
      x = (r) => m.l + (r / 1000) * (W - m.l - m.r);
      y = (d) => m.t + ((D_TOP - d) / (D_TOP - D_BOT)) * (H - m.t - m.b);
      const grid = el("g", { stroke: "rgba(238,240,243,0.07)", "stroke-width": 1 });
      for (let r = 0; r <= 1000; r += 100) {
        el("line", { x1: x(r), x2: x(r), y1: m.t, y2: H - m.b }, grid);
        if (!narrow || r % 200 === 0) { const t = el("text", { x: x(r), y: H - 10, "text-anchor": r === 1000 ? "end" : "middle" }); t.textContent = r === 1000 ? (narrow ? "1000" : "1000 m") : r; }
      }
      for (let d = 0; d >= -1400; d -= 200) {
        el("line", { x1: m.l, x2: W - m.r, y1: y(d), y2: y(d) }, grid);
        const t = el("text", { x: m.l - 10, y: y(d) + 3.5, "text-anchor": "end" }); t.textContent = d === 0 ? "0 cm" : fmt(d, 0);
      }
      el("line", { x1: m.l, x2: W - m.r, y1: y(0), y2: y(0), stroke: "rgba(238,240,243,0.35)", "stroke-dasharray": "2 4" });
      const los = el("text", { x: x(narrow ? 560 : 500), y: y(0) - 8, "text-anchor": "middle" }); los.textContent = "line of sight";
      el("circle", { cx: x(100), cy: y(rows.find((r) => r[0] === 100)[1]), r: 3.5, fill: "none", stroke: "rgba(238,240,243,0.6)" });
      const z = el("text", { x: x(100) + 8, y: y(0) - 8 }); z.textContent = "zero 100 m";
      const sx = x(data.sonic);
      el("line", { x1: sx, x2: sx, y1: m.t, y2: H - m.b, stroke: "#ffb547", "stroke-opacity": 0.65, "stroke-dasharray": "3 3" });
      const st = el("text", { x: sx - 8, y: m.t + 28, "text-anchor": "end", fill: "#ffb547" }); st.textContent = `Mach 1 · ${Math.round(data.sonic)} m`;
      st.style.fill = "#ffb547";
      const defs = el("defs", {});
      const f = el("filter", { id: "glow", x: "-20%", y: "-20%", width: "140%", height: "140%" }, defs);
      el("feGaussianBlur", { stdDeviation: 4, result: "b" }, f);
      const mg = el("feMerge", {}, f); el("feMergeNode", { in: "b" }, mg); el("feMergeNode", { in: "SourceGraphic" }, mg);
      live = el("path", { d: pathTo(played ? rows.length : 1), fill: "none", stroke: "#4fa3ff", "stroke-width": 2.2, "stroke-linecap": "round", filter: "url(#glow)" });
      const lr = played ? rows[rows.length - 1] : rows[0];
      dot = el("circle", { cx: x(lr[0]), cy: y(lr[1]), r: 5, fill: "#0a0c0f", stroke: "#4fa3ff", "stroke-width": 2 });
    }
    const setRead = (r) => {
      out.r.textContent = Math.round(r[0]);
      out.t.textContent = r[4].toFixed(3);
      out.v.textContent = r[2].toFixed(1);
      out.m.textContent = r[3].toFixed(3);
      out.d.textContent = fmt(r[1], 1);
    };
    const play = () => {
      cancelAnimationFrame(raf);
      if (reduce) { played = true; draw(); setRead(rows[rows.length - 1]); return; }
      const dur = 3200, t0 = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        const tt = p * T; // replay in flight time, slowed down
        let i = rows.findIndex((r) => r[4] >= tt); if (i < 0) i = rows.length - 1;
        const a = rows[Math.max(0, i - 1)], b = rows[i];
        const k = b[4] === a[4] ? 1 : (tt - a[4]) / (b[4] - a[4]);
        const r = a.map((v, j) => v + (b[j] - v) * Math.min(1, Math.max(0, k)));
        live.setAttribute("d", pathTo(i) + `L${x(r[0]).toFixed(1)},${y(r[1]).toFixed(1)}`);
        dot.setAttribute("cx", x(r[0])); dot.setAttribute("cy", y(r[1]));
        setRead(r);
        if (p < 1) raf = requestAnimationFrame(step); else played = true;
      };
      played = false;
      raf = requestAnimationFrame(step);
    };
    draw();
    if (!reduce) setRead(rows[0]); else { played = true; draw(); }
    new ResizeObserver(() => draw()).observe(plot);
    const tio = new IntersectionObserver((es) => { if (es[0].isIntersecting) { play(); tio.disconnect(); } }, { threshold: 0.4 });
    tio.observe(traj);
    $("[data-replay]", traj).addEventListener("click", play);
  }

  // ------------------------------------------------ copy email
  $$("[data-copy]").forEach((b) => b.addEventListener("click", async () => {
    const label = $("[data-copy-label]", b);
    try { await navigator.clipboard.writeText(b.dataset.copy); label.textContent = "Copied"; }
    catch { label.textContent = "Press Ctrl+C"; }
    setTimeout(() => (label.textContent = "Copy"), 2000);
  }));
})();
