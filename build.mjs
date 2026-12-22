// Superior Ballistics website: node build.mjs  ->  docs/  (plain static HTML, no dependencies)
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as C from "./src/content.mjs";
import { pages } from "./src/pages.mjs";

const ROOT = dirname(fileURLToPath(import.meta.url));
const SRC = join(ROOT, "src");
const OUT = join(ROOT, "docs");
const { site } = C;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const read = (p) => readFileSync(join(SRC, p), "utf8");
const VERSION = createHash("sha1").update(read("assets/site.css") + read("assets/site.js") + read("content.mjs") + read("pages.mjs")).digest("hex").slice(0, 8);
const SIZES = JSON.parse(read("assets/img/sizes.json"));
const TRAJ = JSON.parse(read("data/trajectory.json"));

// ------------------------------------------------------------------ icons (line drawings, 24 grid)
const ICONS = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  ext: '<path d="M8 16 16 8M9 8h7v7"/>',
  check: '<path d="m5 12.5 4.2 4L19 7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
  box: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
  angle: '<path d="M4 19h16M4 19 16 6"/><path d="M10 19a6 6 0 0 0-1.6-4.1"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
  offline: '<path d="M4 9.5a12 12 0 0 1 16 0M7 13a7.5 7.5 0 0 1 10 0M10 16.5a3 3 0 0 1 4 0"/><path d="m4 4 16 16"/>',
  share: '<path d="M12 3v12M7.5 7.5 12 3l4.5 4.5"/><path d="M5 12.5V19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6.5"/>',
  play: '<path d="m9 6.5 9 5.5-9 5.5z"/>',
  mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4 7 8 6 8-6"/>',
};
const ico = (k, cls = "ico") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]}</svg>`;
const extLink = (href, label) => `<a href="${href}" target="_blank" rel="noopener">${label}<span class="sr"> (opens in a new tab)</span></a>`;

function shot(name, { alt = "", eager = false, sizes = "300px" } = {}) {
  const [w, h] = SIZES[name];
  return `<img src="assets/img/${name}-640.webp" srcset="assets/img/${name}-360.webp 360w, assets/img/${name}-640.webp 640w" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
}
const phone = (inner, cls = "") => `<div class="phone${cls ? " " + cls : ""}"><div class="screen">${inner}</div></div>`;

// ------------------------------------------------------------------ store buttons
// Neutral buttons, no Apple or Google logos. With a URL and an official badge file in
// src/assets/img/ (app-store-badge.svg, google-play-badge.svg), the badge is used instead.
const STORES = [
  { key: "app", url: C.APP_STORE_URL, small: "Download on the", big: "App Store", badge: "app-store-badge.svg", alt: "Download on the App Store" },
  { key: "play", url: C.GOOGLE_PLAY_URL, small: "Get it on", big: "Google Play", badge: "google-play-badge.svg", alt: "Get it on Google Play" },
];
function storeBtn(s) {
  if (s.url && existsSync(join(SRC, "assets/img", s.badge))) {
    return `<a class="store-badge" href="${esc(s.url)}" target="_blank" rel="noopener"><img src="assets/img/${s.badge}" alt="${s.alt}" height="48"></a>`;
  }
  const inner = `${ico("phone", "store-ico")}<span class="store-txt"><small>${s.url ? s.small : "Coming soon on"}</small><b>${s.big}</b></span>`;
  return s.url
    ? `<a class="store" href="${esc(s.url)}" target="_blank" rel="noopener">${inner}</a>`
    : `<span class="store is-soon" role="img" aria-label="${s.big}: coming soon">${inner}</span>`;
}
const stores = (cls = "") => `<div class="stores${cls ? " " + cls : ""}">${STORES.map(storeBtn).join("")}</div>`;

const head2 = (eyebrow, title, lede = "") => `<header class="sec-head" data-reveal>
      <p class="eyebrow">${eyebrow}</p>
      <h2>${title}</h2>${lede ? `\n      <p class="lede">${lede}</p>` : ""}
    </header>`;

// ------------------------------------------------------------------ sections
// base: "" on the home page, "../" on the pages one folder down (privacy/, support/ ...)
const nav = (base = "") => `<a class="skip" href="#main">Skip to content</a>
<header class="nav" data-nav>
  <div class="wrap nav-in">
    <a class="brand" href="${base ? base : "#top"}" aria-label="${base ? `${site.name}, home` : `${site.name}, back to top`}"><img src="${base}assets/img/icon-64.png" width="30" height="30" alt=""><span>${site.name}</span></a>
    <nav class="nav-links" id="nav-links" aria-label="Sections">
      ${C.nav.map((n) => `<a href="${base}#${n.id}">${n.label}</a>`).join("\n      ")}
    </nav>
    <a class="nav-cta" href="${base}#get">Get the app</a>
    <button class="nav-toggle" type="button" aria-label="Menu" aria-expanded="false" aria-controls="nav-links"><span></span><span></span></button>
  </div>
</header>`;

const heroHtml = `<section class="hero" id="top">
  <div class="wrap hero-in">
    <img class="hero-icon" src="assets/img/icon-180.png" width="88" height="88" alt="">
    <h1>${esc(C.hero.title).replace("solved", "<span class=\"hl\">solved</span>")}</h1>
    <p class="hero-lede">${esc(C.hero.lede)}</p>
    ${stores()}
    <p class="hero-note">Free download · Pro coming soon · iPhone and iPad, Android coming soon</p>
  </div>
  <div class="hero-phones" aria-label="App screens">
    ${C.hero.phones.map((p, i) => phone(shot(p.img, { alt: p.alt, eager: i === 1, sizes: "(max-width: 700px) 52vw, 300px" }), `p${i}`)).join("\n    ")}
  </div>
</section>
<section class="facts" aria-label="At a glance">
  <div class="wrap facts-in">
    ${C.facts.map((f) => `<div class="fact"><b>${esc(f.n)}</b><span>${esc(f.t)}</span></div>`).join("")}
  </div>
</section>`;

const tabsHtml = `<section class="section" id="features">
  <div class="wrap">
    ${head2("Features", "Everything in one place.", "From the rifle on the bench to the number you read on the range card.")}
    <div class="showcase" data-tabs data-reveal>
      <div class="seg" role="tablist" aria-label="Features">
        ${C.tabs.map((t, i) => `<button type="button" role="tab" id="tab-${t.id}" aria-controls="panel-${t.id}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ""}>${t.label}</button>`).join("")}
      </div>
      <div class="show-body">
        <div class="show-copy">
          ${C.tabs.map((t, i) => `<div class="panel" role="tabpanel" id="panel-${t.id}" aria-labelledby="tab-${t.id}"${i ? " hidden" : ""}><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p></div>`).join("\n          ")}
        </div>
        <div class="show-phone">
          ${phone(C.tabs.map((t, i) => `<figure class="slide${i === 0 ? " is-on" : ""}" data-slide="${t.id}">${shot(t.img, { alt: t.alt, sizes: "(max-width: 700px) 62vw, 300px" })}</figure>`).join(""))}
        </div>
      </div>
    </div>
  </div>
</section>`;

const last = TRAJ.rows[TRAJ.rows.length - 1];
const bentoHtml = `<section class="section section--tight">
  <div class="wrap">
    ${head2("Built for precision", "See <span class=\"hl\">why</span> it drops and drifts.")}
    <div class="bento">
      <article class="tile tile--forces" data-reveal>
        <div class="tile-copy">
          <h3>Force breakdown</h3>
          <p>Every drop and drift split into its causes, with velocity, energy, Mach and time of flight at any distance.</p>
          <ul class="chips">${C.forces.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
        </div>
        <figure class="traj" data-traj>
          <div class="traj-plot"><svg role="img" aria-label="Drop against range from the app's engine: from zero at the 100 m zero to ${Math.abs(last[1]).toFixed(0)} cm at 1000 m"></svg></div>
          <figcaption class="traj-read"><span>Range <b data-k="r">${last[0]}</b> m</span><span>Time <b data-k="t">${last[4].toFixed(2)}</b> s</span><span>Mach <b data-k="m">${last[3].toFixed(2)}</b></span><span>Drop <b data-k="d">${last[1].toFixed(0).replace("-", "−")}</b> cm</span></figcaption>
          <script type="application/json" id="traj-data">${JSON.stringify({ sonic: TRAJ.sonic_m, rows: TRAJ.rows })}</script>
        </figure>
      </article>
      <article class="tile tile--rc" data-reveal>
        <div class="tile-copy">
          <h3>Range card presets</h3>
          <p>Save the distances you shoot once. Every row is solved at once, and a logged hit keeps its correction on the row.</p>
        </div>
        <div class="rc-img">${shot("rangecard", { alt: "A range card preset, Club range: drop and drift for 100, 200, 300 and 400 m", sizes: "(max-width: 700px) 80vw, 420px" })}</div>
      </article>
      ${C.bento.map((b) => `<article class="tile tile--sm" data-reveal>${ico(b.icon, "tile-ico")}<h3>${esc(b.title)}</h3><p>${esc(b.text)}</p></article>`).join("\n      ")}
    </div>
  </div>
</section>`;

const galleryHtml = `<section class="section section--tight gallery-sec" aria-label="Screens">
  <div class="wrap">${head2("Screens", "Designed for the field.")}</div>
  <div class="gallery" data-gallery tabindex="0" aria-label="App screens, scroll sideways">
    ${C.gallery.map((g) => `<figure class="g-item">${phone(shot(g.img, { alt: g.alt, sizes: "240px" }))}<figcaption>${esc(g.cap)}</figcaption></figure>`).join("\n    ")}
  </div>
  <div class="wrap g-nav"><button type="button" data-g="-1" aria-label="Previous screens">${ico("arrow", "ico flip")}</button><button type="button" data-g="1" aria-label="Next screens">${ico("arrow")}</button></div>
</section>`;

const proHtml = `<section class="section" id="pro">
  <div class="wrap">
    ${head2("Free & Pro", "Free to start. Pro when you need it.", "The app is free. Pro, an optional upgrade inside the app, comes in a later update.")}
    <div class="tiers">
      ${C.tiers.map((t) => `<article class="tier${t.featured ? " tier--pro" : ""}" data-reveal>
        <p class="tier-tag">${esc(t.tag)}</p>
        <h3>${esc(t.name)}</h3>
        ${t.prices ? `<ul class="prices">${t.prices.map((x) => `<li><b>${esc(x.price)}</b><span>${esc(x.per)}</span></li>`).join("")}</ul>` : ""}
        ${t.note ? `<p class="tier-note">${esc(t.note)}</p>` : ""}
        <ul class="tier-list">${t.list.map((l) => `<li>${ico("check")}<span>${esc(l)}</span></li>`).join("")}</ul>
      </article>`).join("\n      ")}
    </div>
    <p class="prices-note">${esc(C.pricesNote)}</p>
  </div>
</section>`;

const tutHtml = `<section class="section section--tight" id="tutorials">
  <div class="wrap">
    ${head2("Tutorials", "Up and running in minutes.")}
    <div class="tuts">
      ${C.tutorials.map((t) => `<a class="tut" href="${site.pages.tutorials}#${t.id}" data-reveal>
        <span class="tut-img" aria-hidden="true">${shot(t.img, { alt: "", sizes: "200px" })}<span class="tut-play">${ico("play")}</span></span>
        <span class="tut-txt"><b>${esc(t.title)}</b><span>${t.time} video</span></span>
      </a>`).join("\n      ")}
    </div>
  </div>
</section>`;

const faqHtml = `<section class="section" id="faq">
  <div class="wrap narrow">
    ${head2("FAQ", "Questions.")}
    <div class="faq">
      ${C.faq.map((f) => `<details data-reveal><summary>${esc(f.q)}${ico("plus", "ico faq-ico")}</summary><p>${f.a}</p></details>`).join("\n      ")}
    </div>
    <p class="faq-more">More answers on the <a href="${site.pages.support}">support page</a>.</p>
  </div>
</section>`;

const getHtml = `<section class="section" id="get">
  <div class="wrap">
    <div class="get" data-reveal>
      <img src="assets/img/icon-180.png" width="96" height="96" alt="" loading="lazy">
      <h2>Get Superior Ballistics.</h2>
      <p>Free on iPhone and iPad. Android coming soon.</p>
      ${stores("stores--center")}
    </div>
  </div>
</section>
<section class="section section--tight" id="support">
  <div class="wrap support">
    <div>
      <h2>Need help?</h2>
      <p>Write to us. We usually answer within a few working days.</p>
    </div>
    <div class="support-links">
      <a class="mail" href="mailto:${site.email}">${ico("mail")}<span>${site.email}</span></a>
      <a href="${site.pages.support}">Support page</a>
      <a href="${site.pages.privacy}">Privacy policy</a>
    </div>
  </div>
</section>`;

const year = new Date().getFullYear();
const foot = (base = "") => `<footer class="foot">
  <div class="wrap">
    <div class="foot-top">
      <a class="brand" href="${base || "#top"}"><img src="${base}assets/img/icon-64.png" width="30" height="30" alt="" loading="lazy"><span>${site.name}</span></a>
      <nav aria-label="Footer">
        ${C.nav.filter((n) => n.id !== "support").map((n) => `<a href="${base}#${n.id}">${n.label}</a>`).join("")}
        <a href="${base}${site.pages.tutorials}">Tutorials</a>
        <a href="${base}${site.pages.support}">Support</a>
        <a href="${base}${site.pages.privacy}">Privacy</a>
        <a href="${base}${site.pages.terms}">Terms</a>
        ${extLink(site.links.web, "Web calculator")}
      </nav>
    </div>
    <div class="foot-notes">
      <p>Weather data in the iPhone and iPad app: Apple Weather. The web calculator uses weather data by ${extLink(site.links.openMeteo, "Open-Meteo.com")} (${extLink(site.links.ccby, "CC BY 4.0")}).</p>
      <p>Superior Ballistics is a calculator for sport shooting and study. Always confirm your data on the range, and follow the safety rules and the laws where you shoot.</p>
      <p>Apple, iPhone, iPad and App Store are trademarks of Apple Inc. Google Play is a trademark of Google LLC.</p>
      <p>© ${year} ${site.maker}. On the App Store, ${site.name} is published by ${site.publisher}.</p>
    </div>
  </div>
</footer>`;

// ------------------------------------------------------------------ page shell
// With a domain, every page names its one public address (canonical, og:url, sitemap);
// links and assets stay relative, so the github.io address keeps working until the switch.
const ORIGIN = C.CUSTOM_DOMAIN ? `https://${C.CUSTOM_DOMAIN}/` : "";
const PATHS = ["", ...pages.map((p) => p.slug + "/"), "tutorials/"];
const FONTS = "https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..800&display=swap";
// path: the page's address under the site root ("" for home, "privacy/" ...); null = no canonical
const head = (title, desc, base = "", path = "") => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#000000" media="(prefers-color-scheme: dark)">
<meta name="color-scheme" content="light dark">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${ORIGIN || base}assets/img/og.png">${ORIGIN && path !== null ? `
<link rel="canonical" href="${ORIGIN}${path}">
<meta property="og:url" content="${ORIGIN}${path}">` : ""}${path === null ? `
<meta name="robots" content="noindex">` : ""}
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${base}assets/img/icon-64.png" type="image/png">
<link rel="apple-touch-icon" href="${base}assets/img/icon-180.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" as="style" href="${FONTS}" onload="this.onload=null;this.rel='stylesheet'">
<noscript><link rel="stylesheet" href="${FONTS}"></noscript>
<link rel="stylesheet" href="${base}assets/site.css?v=${VERSION}">
<script>document.documentElement.classList.add("js")</script>
</head>`;

const ld = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: site.name,
  operatingSystem: "iOS 16 or later",
  applicationCategory: "UtilitiesApplication",
  description: site.description,
  publisher: { "@type": "Organization", name: site.maker },
  ...(ORIGIN ? { url: ORIGIN } : {}),
};

const index = `${head(site.title, site.description)}
<body>
${nav()}
<main id="main">
${heroHtml}
${tabsHtml}
${bentoHtml}
${galleryHtml}
${proHtml}
${tutHtml}
${faqHtml}
${getHtml}
</main>
${foot()}
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<script src="assets/site.js?v=${VERSION}" defer></script>
</body>
</html>
`;

// ------------------------------------------------------------------ pages one folder down
const B = "../";
const subpage = ({ slug, title, description, eyebrow, h1, updated, lede, body }) => `${head(title, description, B, slug + "/")}
<body class="sub">
${nav(B)}
<main id="main">
  <header class="page-head">
    <div class="wrap narrow">
      <p class="eyebrow">${eyebrow}</p>
      <h1>${esc(h1)}</h1>
      ${lede ? `<p class="lede">${esc(lede)}</p>` : ""}
      ${updated ? `<p class="updated">Last updated: ${updated}</p>` : ""}
    </div>
  </header>
  <article class="wrap narrow doc">
${body}
  </article>
</main>
${foot(B)}
<script src="${B}assets/site.js?v=${VERSION}" defer></script>
</body>
</html>
`;

const V = site.videoBase;
const tutorialsBody = `
<p>Each video shows where to tap. In the app, <b>Settings › Tutorials</b> also has interactive tutorials that take you through the app itself, with no connection needed. Questions: see <a href="../${site.pages.support}">Support</a>.</p>
<div class="videos">
  ${C.tutorials.map((t) => `<section class="video" id="${t.id}" aria-labelledby="${t.id}-h">
    <video controls playsinline preload="none" poster="${V}${t.file}.jpg" width="585" height="1266" aria-describedby="${t.id}-d">
      <source src="${V}${t.file}.mp4" type="video/mp4">
    </video>
    <div class="video-copy">
      <p class="video-time">${ico("play", "ico")}${t.time}</p>
      <h2 id="${t.id}-h">${esc(t.long)}</h2>
      <p id="${t.id}-d">${esc(t.text)}</p>
      <p class="video-open">${extLink(`${V}${t.file}.mp4`, "Open the video file")}</p>
    </div>
  </section>`).join("\n  ")}
</div>`;
const tutorialsPage = {
  slug: "tutorials",
  title: `Tutorials · ${site.name}`,
  description: `Short videos of ${site.name} for iPhone and iPad: getting started, Group analysis and the BC Calculator.`,
  eyebrow: "Tutorials",
  h1: "Up and running in minutes.",
  lede: "Three short videos of the iPhone app.",
  body: tutorialsBody,
};

// GitHub Pages serves 404.html for a missing path at any depth, so on the custom domain
// (site at the root) it uses root-absolute paths; on github.io it stays relative.
const NF = C.CUSTOM_DOMAIN ? "/" : "";
const notFound = `${head(`Page not found · ${site.name}`, site.description, NF, null)}
<body>
<main id="main" class="wrap nf">
  <img src="${NF}assets/img/icon-180.png" width="88" height="88" alt="">
  <h1>Page not found.</h1>
  <a class="btn" href="${NF || "./"}">Back to ${site.name}</a>
</main>
</body>
</html>
`;

// ------------------------------------------------------------------ write
// empty docs/ but keep the folder itself (a server or editor may hold it open)
mkdirSync(OUT, { recursive: true });
for (const f of readdirSync(OUT)) rmSync(join(OUT, f), { recursive: true, force: true });
mkdirSync(join(OUT, "assets/img"), { recursive: true });
cpSync(join(SRC, "assets/site.css"), join(OUT, "assets/site.css"));
cpSync(join(SRC, "assets/site.js"), join(OUT, "assets/site.js"));
cpSync(join(SRC, "assets/img"), join(OUT, "assets/img"), { recursive: true, filter: (p) => !p.endsWith("sizes.json") });
writeFileSync(join(OUT, "index.html"), index);
writeFileSync(join(OUT, "404.html"), notFound);
for (const p of [...pages, tutorialsPage]) {
  mkdirSync(join(OUT, p.slug), { recursive: true });
  writeFileSync(join(OUT, p.slug, "index.html"), subpage(p));
}
writeFileSync(join(OUT, "robots.txt"), `User-agent: *\nAllow: /\n${ORIGIN ? `\nSitemap: ${ORIGIN}sitemap.xml\n` : ""}`);
if (ORIGIN) writeFileSync(join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PATHS.map((p) => `  <url><loc>${ORIGIN}${p}</loc></url>`).join("\n")}
</urlset>
`);
writeFileSync(join(OUT, ".nojekyll"), "");
if (C.CUSTOM_DOMAIN) writeFileSync(join(OUT, "CNAME"), C.CUSTOM_DOMAIN + "\n");
console.log(`built docs/ (v${VERSION}) · domain: ${C.CUSTOM_DOMAIN || "github.io"} · App Store: ${C.APP_STORE_URL || "coming soon"} · Google Play: ${C.GOOGLE_PLAY_URL || "coming soon"}`);
