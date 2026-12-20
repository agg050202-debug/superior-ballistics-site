// Superior Ballistics website: node build.mjs  ->  docs/  (plain static HTML, no dependencies)
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as C from "./src/content.mjs";

const ROOT = dirname(fileURLToPath(import.meta.url));
const SRC = join(ROOT, "src");
const OUT = join(ROOT, "docs");
const { site } = C;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const strip = (s) => String(s).replace(/<[^>]+>/g, "");
const read = (p) => readFileSync(join(SRC, p), "utf8");
const VERSION = createHash("sha1").update(read("assets/site.css") + read("assets/site.js") + read("content.mjs")).digest("hex").slice(0, 8);
const SIZES = JSON.parse(read("assets/img/sizes.json"));
const TRAJ = JSON.parse(read("data/trajectory.json"));

// ------------------------------------------------------------------ icons (line drawings, 24 grid)
const ICONS = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  ext: '<path d="M8 16 16 8M9 8h7v7"/>',
  check: '<path d="m5 12.5 4.2 4L19 7"/>',
  dash: '<path d="M7 12h10"/>',
  card: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M9.5 9.5v10M3.5 14.5h17"/>',
  layers: '<path d="m12 4 8.5 4.5L12 13 3.5 8.5z"/><path d="m3.5 12.5 8.5 4.5 8.5-4.5M3.5 16.5 12 21l8.5-4.5"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.5v2"/>',
  offline: '<path d="M4 9.5a12 12 0 0 1 16 0M7 13a7.5 7.5 0 0 1 10 0M10 16.5a3 3 0 0 1 4 0"/><circle cx="12" cy="19.5" r=".6" fill="currentColor"/><path d="m4 4 16 16"/>',
  play: '<circle cx="12" cy="12" r="8.5"/><path d="m10 8.8 5.2 3.2-5.2 3.2z"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.6 3.6 5.6 3.6 8.5s-1 5.9-3.6 8.5c-2.6-2.6-3.6-5.6-3.6-8.5s1-5.9 3.6-8.5z"/>',
  mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4 7 8 6 8-6"/>',
  copy: '<rect x="8.5" y="8.5" width="11" height="11" rx="2"/><path d="M15.5 8.5v-2a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2"/>',
  pause: '<path d="M9 6.5v11M15 6.5v11"/>',
};
const ico = (k, cls = "ico") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]}</svg>`;
const extLink = (href, label, cls = "") => `<a class="${cls}" href="${href}" target="_blank" rel="noopener">${label} ${ico("ext")}<span class="sr"> (opens in a new tab)</span></a>`;

// ------------------------------------------------------------------ pieces
function shot(name, { alt = "", eager = false, sizes = "(max-width: 700px) 60vw, 320px" } = {}) {
  const [w, h] = SIZES[name];
  return `<img src="assets/img/${name}-640.webp" srcset="assets/img/${name}-360.webp 360w, assets/img/${name}-640.webp 640w" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
}
const phone = (inner, cls = "") => `<div class="phone${cls ? " " + cls : ""}"><div class="phone-screen">${inner}</div></div>`;

const BADGE = existsSync(join(SRC, "assets/img/app-store-badge.svg"));
function storeButton(size = "lg") {
  if (C.APP_STORE_URL && BADGE) {
    return `<a class="store-badge store-badge--${size}" href="${esc(C.APP_STORE_URL)}" target="_blank" rel="noopener"><img src="assets/img/app-store-badge.svg" alt="Download on the App Store" width="120" height="40"></a>`;
  }
  if (C.APP_STORE_URL) {
    return `<a class="btn btn--solid btn--${size}" href="${esc(C.APP_STORE_URL)}" target="_blank" rel="noopener">Download on the App Store ${ico("arrow")}</a>`;
  }
  // placeholder until the app is live: fill APP_STORE_URL in src/content.mjs
  return `<span class="btn btn--solid btn--${size} is-soon" role="link" aria-disabled="true" data-store-placeholder>Download on the App Store <span class="soon mono">Coming soon</span></span>`;
}
const LIVE = Boolean(C.APP_STORE_URL);

const secHead = (idx, label, title, extra = "") => `<header class="sec-head" data-reveal>
      <p class="sec-idx mono"><span>${idx}</span>${label}</p>
      <div><h2 class="sec-title">${title}</h2>${extra}</div>
    </header>`;

// ------------------------------------------------------------------ sections
const navHtml = `<a class="skip" href="#main">Skip to content</a>
<header class="nav" data-nav>
  <div class="wrap nav-in">
    <a class="brand" href="#top" aria-label="${site.name}, back to top">
      <img src="assets/img/icon-64.png" width="32" height="32" alt="">
      <span class="brand-name">${site.name}<span class="brand-by mono">by ${site.maker}</span></span>
    </a>
    <nav class="nav-links" id="nav-links" aria-label="Sections">
      ${C.nav.map((n, i) => `<a href="#${n.id}" data-spy="${n.id}"><span>${String(i + 1).padStart(2, "0")}</span>${n.label}</a>`).join("\n      ")}
      <a class="nav-menu-only" href="#support" data-spy="support"><span>06</span>Support</a>
    </nav>
    <div class="nav-cta">
      <a class="btn btn--ghost" href="#support">Support</a>
      <a class="btn btn--solid" href="#pricing">${LIVE ? "Get the app" : "See plans"}</a>
    </div>
    <button class="nav-toggle" type="button" aria-label="Menu" aria-expanded="false" aria-controls="nav-links"><span></span><span></span></button>
  </div>
</header>`;

const heroHtml = `<section class="hero" id="top">
  <div class="hero-grid" aria-hidden="true"></div>
  <div class="hero-glow" aria-hidden="true"></div>
  <div class="wrap">
    <div class="hero-meta mono">
      <span>${esc(C.hero.kicker)}</span>
      <span>iPhone &amp; iPad · iOS 16 or later</span>
      <span class="status"><i></i>${LIVE ? "Available on the App Store" : "Coming soon to the App Store"}</span>
    </div>
    <div class="hero-main">
      <div class="hero-copy">
        <h1 class="hero-name"><span class="ln"><span>Superior</span></span><span class="ln"><span>Ballistics</span></span></h1>
        <p class="hero-lede">${C.hero.lede}</p>
        <div class="hero-actions">
          ${storeButton("lg")}
          <a class="btn btn--ghost btn--lg" href="#features">What it does ${ico("arrow")}</a>
        </div>
        <ul class="hero-points mono">${C.hero.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
      </div>
      <div class="hero-device" data-carousel aria-roledescription="carousel" aria-label="App screens">
        <div class="hero-ring" aria-hidden="true"></div>
        ${phone(C.heroSlides.map((s, i) => `<figure class="slide${i === 0 ? " is-on" : ""}" aria-roledescription="slide" aria-label="${i + 1} of ${C.heroSlides.length}: ${esc(s.caption)}"${i ? ' aria-hidden="true"' : ""}>${shot(s.img, { alt: s.alt, eager: i === 0, sizes: "(max-width: 700px) 62vw, 330px" })}</figure>`).join(""), "phone--hero")}
        <div class="hero-caption">
          <p class="mono" aria-live="polite"><span data-slide-n>01</span> / ${String(C.heroSlides.length).padStart(2, "0")} <b data-slide-caption>${esc(C.heroSlides[0].caption)}</b></p>
          <div class="dots">
            ${C.heroSlides.map((s, i) => `<button type="button" class="dot${i === 0 ? " is-on" : ""}" aria-label="Show screen ${i + 1}: ${esc(s.caption)}" data-slide="${i}"></button>`).join("")}
            <button type="button" class="dot-pause" aria-label="Pause the slideshow" aria-pressed="false" data-pause>${ico("pause")}</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`;

const statsHtml = `<section class="stats-band" aria-label="In numbers">
  <div class="wrap stats">
    ${C.stats.map((s) => `<div class="stat" data-reveal><p class="stat-n">${s.n}<span class="mono">${s.unit}</span></p><p class="stat-t">${esc(s.text)}</p></div>`).join("\n    ")}
  </div>
</section>`;

const featuresHtml = `<section class="section" id="features">
  <div class="wrap">
    ${secHead("01", "Features", "One solver, from your <em>equipment</em> to the range card.")}
    <div class="frows">
      ${C.featureRows.map((f, i) => `<article class="frow${i % 2 ? " frow--flip" : ""}" data-reveal>
        <div class="frow-copy">
          <p class="kicker mono"><span>${f.code}</span>${esc(f.kicker)}</p>
          <h3 class="frow-title">${f.title}</h3>
          <p class="frow-text">${esc(f.text)}</p>
          <ul class="ticks">${f.points.map((p) => `<li>${ico("check")}<span>${esc(p)}</span></li>`).join("")}</ul>
        </div>
        <div class="frow-media plate${f.imgs.length > 1 ? " plate--duo" : ""}">
          <span class="plate-tag mono" aria-hidden="true">Fig. ${f.code}</span>
          ${f.imgs.map((n, k) => phone(shot(n, { alt: f.alt[k], sizes: "(max-width: 700px) 55vw, 280px" }))).join("")}
        </div>
      </article>`).join("\n      ")}
    </div>
    <ul class="cards">
      ${C.cards.map((c) => `<li class="card" data-reveal>${ico(c.icon, "card-ico")}<h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></li>`).join("\n      ")}
    </ul>
  </div>
</section>`;

const last = TRAJ.rows[TRAJ.rows.length - 1];
const howHtml = `<section class="section" id="how">
  <div class="wrap">
    ${secHead("02", "How it works", "Three inputs, <em>one solution</em>.", `<p class="sec-lede">Every number comes from a full six-degree-of-freedom solver running on the phone, not from a server. Set up the rifle once, enter the day, read the card.</p>`)}
    <ol class="steps">
      ${C.steps.map((s) => `<li class="step" data-reveal><span class="step-n mono">${s.n}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join("\n      ")}
    </ol>
    <figure class="traj" data-traj data-reveal>
      <figcaption class="traj-head mono"><span class="accent">Fig. 01</span> Drop against range, 0 to 1000 m · computed by the Superior Ballistics engine
        <button class="btn btn--ghost btn--sm" type="button" data-replay>Replay</button></figcaption>
      <div class="traj-plot"><svg role="img" aria-label="Trajectory: the drop grows from zero at the 100 m zero to ${Math.abs(last[1]).toFixed(1)} cm at 1000 m, reached after ${last[4].toFixed(2)} s"></svg></div>
      <dl class="traj-read">
        <div><dt class="mono">Range</dt><dd><b data-k="r">${last[0]}</b><span class="mono">m</span></dd></div>
        <div><dt class="mono">Time</dt><dd><b data-k="t">${last[4].toFixed(3)}</b><span class="mono">s</span></dd></div>
        <div><dt class="mono">Velocity</dt><dd><b data-k="v">${last[2].toFixed(1)}</b><span class="mono">m/s</span></dd></div>
        <div><dt class="mono">Mach</dt><dd><b data-k="m">${last[3].toFixed(3)}</b></dd></div>
        <div><dt class="mono">Drop</dt><dd><b data-k="d">${last[1].toFixed(1).replace("-", "−")}</b><span class="mono">cm</span></dd></div>
      </dl>
      <p class="traj-foot mono">Reference projectile · G7 BC 0.267 · 783 m/s · 100 m zero · vertical scale exaggerated</p>
      <script type="application/json" id="traj-data">${JSON.stringify({ sonic: TRAJ.sonic_m, rows: TRAJ.rows })}</script>
    </figure>
  </div>
</section>`;

const tutorialsHtml = `<section class="section" id="tutorials">
  <div class="wrap">
    ${secHead("03", "Tutorials", "Learn it in <em>minutes</em>.", `<p class="sec-lede">Short videos of the app, each showing where to tap. They play on emafd.com.</p>`)}
    <div class="tuts">
      ${C.tutorials.map((t) => `<a class="tut" href="${site.links.tutorials}#${t.id}" target="_blank" rel="noopener" data-reveal>
        <span class="tut-media" aria-hidden="true">${shot(t.img, { alt: "", sizes: "(max-width: 700px) 90vw, 420px" })}<span class="tut-play">${ico("play")}</span><span class="tut-time mono">${t.time}</span></span>
        <span class="tut-body"><b>${esc(t.title)}</b><span>${esc(t.text)}</span><span class="tut-link mono">Watch the video ${ico("ext")}<span class="sr"> (opens emafd.com in a new tab)</span></span></span>
      </a>`).join("\n      ")}
    </div>
    <p class="tut-note" data-reveal>${ico("play", "ico ico--lg")}<span>Inside the app, <b>Settings › Tutorials</b> has interactive tutorials that take you through the app itself, with no connection needed.</span></p>
  </div>
</section>`;

const cell = (v) => (v === true ? `${ico("check", "ico yes")}<span class="sr">Included</span>` : v === false ? `${ico("dash", "ico no")}<span class="sr">Not included</span>` : esc(v));
const pricingHtml = `<section class="section" id="pricing">
  <div class="wrap">
    ${secHead("04", "Pricing", "Free to start. <em>Pro</em> when you need more.")}
    <p class="launch" data-reveal><i aria-hidden="true"></i><span><b>Free for everyone until ${site.paidFrom}.</b> Every feature is open while the app launches. The plans below start on ${site.paidFrom}.</span></p>
    <div class="plans">
      ${C.plans.map((p) => `<article class="plan${p.featured ? " plan--featured" : ""}" data-reveal>
        <header><h3 class="mono">${esc(p.name)}</h3>${p.badge ? `<span class="plan-badge mono">${esc(p.badge)}</span>` : ""}</header>
        <p class="plan-price"><span class="cur">$</span>${p.price}<span class="per">${esc(p.per)}</span></p>
        <p class="plan-note">${esc(p.note)}</p>
        <ul class="ticks ticks--sm">${p.list.map((l) => `<li>${ico("check")}<span>${esc(l)}</span></li>`).join("")}</ul>
      </article>`).join("\n      ")}
    </div>
    <div class="compare" data-reveal>
      <table>
        <caption class="sr">Free and Pro compared</caption>
        <thead><tr><th scope="col">Feature</th><th scope="col">Free</th><th scope="col">Pro</th></tr></thead>
        <tbody>
          ${C.compare.map(([f, a, b]) => `<tr><th scope="row">${esc(f)}</th><td>${cell(a)}</td><td>${cell(b)}</td></tr>`).join("\n          ")}
        </tbody>
      </table>
    </div>
    <p class="fine">Prices in US dollars; the App Store shows the price in your currency. Pro is bought in the app through the App Store and charged to your Apple Account. Monthly and yearly plans renew automatically unless cancelled at least 24 hours before the end of the period; manage or cancel them in your Apple Account settings. Lifetime is a one-time purchase and does not renew. A Free user who goes above a limit keeps everything already saved. ${extLink(site.links.eula, "Terms of Use (Apple standard EULA)")} · ${extLink(site.links.privacy, "Privacy policy")}</p>
  </div>
</section>`;

const faqHtml = `<section class="section" id="faq">
  <div class="wrap faq-wrap">
    ${secHead("05", "FAQ", "Questions, <em>answered</em>.", `<p class="sec-lede">More on the ${extLink(site.links.support, "support page")}.</p>`)}
    <div class="faq">
      ${C.faq.map((f) => `<details data-reveal><summary><span>${esc(f.q)}</span><i aria-hidden="true"></i></summary><div class="faq-a"><p>${f.a}</p></div></details>`).join("\n      ")}
    </div>
  </div>
</section>`;

const supportHtml = `<section class="section contact" id="support">
  <div class="wrap">
    <div class="contact-box" data-reveal>
      <p class="sec-idx mono"><span>06</span>Support</p>
      <h2 class="contact-title">Questions, ideas or a bug? <em>Write to us.</em></h2>
      <div class="contact-mail">
        <a class="mail" href="mailto:${site.email}">${ico("mail", "ico ico--lg")}<span>${site.email}</span></a>
        <button class="btn btn--ghost" type="button" data-copy="${site.email}">${ico("copy")}<span data-copy-label>Copy</span></button>
      </div>
      <p class="contact-text">Please tell us your device model, the iOS version and what you did just before the problem. In the app, <b>Settings › Contact support</b> adds the app version for you. We usually answer within a few working days.</p>
      <ul class="contact-links">
        <li>${extLink(site.links.support, "Support page")}</li>
        <li>${extLink(site.links.tutorials, "Video tutorials")}</li>
        <li>${extLink(site.links.privacy, "Privacy policy")}</li>
        <li>${extLink(site.links.web, "Web calculator")}</li>
      </ul>
    </div>
    <div class="cta" data-reveal>
      <img src="assets/img/icon-128.webp" width="88" height="88" alt="" loading="lazy">
      <div>
        <h2>Superior Ballistics for iPhone and iPad</h2>
        <p>${LIVE ? "Free to download. Pro when you need more." : `Coming soon to the App Store. Free for everyone until ${site.paidFrom}.`}</p>
      </div>
      ${storeButton("lg")}
    </div>
  </div>
</section>`;

const year = new Date().getFullYear();
const footHtml = `<footer class="foot">
  <div class="wrap">
    <div class="foot-top">
      <div class="foot-brand">
        <a class="brand" href="#top"><img src="assets/img/icon-64.png" width="32" height="32" alt="" loading="lazy"><span class="brand-name">${site.name}<span class="brand-by mono">by ${site.maker}</span></span></a>
        <p>Precision ballistics software for iPhone and iPad.</p>
      </div>
      <nav class="foot-cols" aria-label="Footer">
        <div><p class="mono">Product</p><ul>${C.nav.map((n) => `<li><a href="#${n.id}">${n.label}</a></li>`).join("")}</ul></div>
        <div><p class="mono">Support</p><ul><li><a href="mailto:${site.email}">${site.email}</a></li><li>${extLink(site.links.support, "Support page")}</li><li>${extLink(site.links.tutorials, "Video tutorials")}</li><li>${extLink(site.links.web, "Web calculator")}</li></ul></div>
        <div><p class="mono">Legal</p><ul><li>${extLink(site.links.privacy, "Privacy policy")}</li><li>${extLink(site.links.eula, "Terms of Use (EULA)")}</li></ul></div>
      </nav>
    </div>
    <div class="foot-notes">
      <p><b>Credits.</b> Weather data in the iPhone and iPad app: Apple Weather. The web calculator at ballistics.emafd.com uses weather data by ${extLink(site.links.openMeteo, "Open-Meteo.com")} under ${extLink(site.links.ccby, "CC BY 4.0")}.</p>
      <p><b>Safety.</b> Superior Ballistics is a calculator for sport shooting and study. Always confirm your data on the range, and follow the safety rules and the laws where you shoot.</p>
      <p>Apple, iPhone, iPad and App Store are trademarks of Apple Inc., registered in the U.S. and other countries and regions.</p>
    </div>
    <div class="foot-bottom mono"><span>© ${year} ${site.maker}</span><a href="#top">Back to top ↑</a></div>
  </div>
</footer>`;

// ------------------------------------------------------------------ page shell
const FONTS = "https://fonts.googleapis.com/css2?family=Geist:wght@300..700&family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap";
const head = (title, desc) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#0a0c0f">
<meta name="color-scheme" content="dark">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="assets/img/og.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/img/icon-64.png" type="image/png">
<link rel="apple-touch-icon" href="assets/img/icon-180.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" as="style" href="${FONTS}" onload="this.onload=null;this.rel='stylesheet'">
<noscript><link rel="stylesheet" href="${FONTS}"></noscript>
<link rel="stylesheet" href="assets/site.css?v=${VERSION}">
<script>document.documentElement.classList.add("js")</script>
</head>`;

const ld = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: site.name,
  operatingSystem: "iOS 16 or later",
  applicationCategory: "UtilitiesApplication",
  description: strip(site.description),
  publisher: { "@type": "Organization", name: site.maker },
  offers: C.plans.map((p) => ({ "@type": "Offer", name: p.name, price: p.price, priceCurrency: "USD" })),
};

const index = `${head(site.title, site.description)}
<body>
${navHtml}
<main id="main">
${heroHtml}
${statsHtml}
${featuresHtml}
${howHtml}
${tutorialsHtml}
${pricingHtml}
${faqHtml}
${supportHtml}
</main>
${footHtml}
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<script src="assets/site.js?v=${VERSION}" defer></script>
</body>
</html>
`;

const notFound = `${head(`Page not found · ${site.name}`, site.description)}
<body class="nf">
<main id="main" class="wrap nf-main">
  <p class="mono accent">404</p>
  <h1>This page is <em>out of range</em>.</h1>
  <p>The page you asked for is not here.</p>
  <a class="btn btn--solid btn--lg" href="./">Back to ${site.name} ${ico("arrow")}</a>
</main>
</body>
</html>
`;

// ------------------------------------------------------------------ write
rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, "assets/img"), { recursive: true });
cpSync(join(SRC, "assets/site.css"), join(OUT, "assets/site.css"));
cpSync(join(SRC, "assets/site.js"), join(OUT, "assets/site.js"));
cpSync(join(SRC, "assets/img"), join(OUT, "assets/img"), { recursive: true, filter: (p) => !p.endsWith("sizes.json") });
writeFileSync(join(OUT, "index.html"), index);
writeFileSync(join(OUT, "404.html"), notFound);
writeFileSync(join(OUT, "robots.txt"), "User-agent: *\nAllow: /\n");
writeFileSync(join(OUT, ".nojekyll"), "");
console.log(`built docs/ (v${VERSION}) · App Store link: ${C.APP_STORE_URL || "not set, placeholder shown"}${C.APP_STORE_URL && !BADGE ? " · no official badge file, text button used" : ""}`);
