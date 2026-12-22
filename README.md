# Superior Ballistics: product website

The official one-page website of **Superior Ballistics**, precision ballistics
software for iPhone and iPad by emafd. Plain static HTML, CSS and JavaScript:
no framework, no npm packages, no tracking.

```
src/content.mjs     every word on the home page, the store URLs and the domain (see below)
src/pages.mjs       the privacy policy, support and terms pages (tutorials/ is built from content.mjs)
src/assets/         site.css, site.js, img/ (made by tools/images.py)
src/data/           trajectory.json, the drop curve in "How it works"
build.mjs           node build.mjs  ->  docs/   (the folder that gets published)
tools/images.py     remakes src/assets/img from the app's App Store screenshots and icon
previews/           screenshots of the site, for review only
RESEARCH.md         notes on how app websites look (not served by Pages)
LAUNCH-URLS.md      old emafd.com URLs, the new ones, and where the app and App Store Connect use them
```

## Build and preview

Needs Node 18 or later (no `npm install`).

```
node build.mjs
python -m http.server 8850 --directory docs     # then open http://localhost:8850
```

Add `?shot=1` to the URL to see every section without the entrance animations
(used for review screenshots).

## Filling in the store links

1. Open `src/content.mjs` and paste the store URLs into the two constants at
   the top:

   ```js
   export const APP_STORE_URL = "https://apps.apple.com/app/id0000000000";
   export const GOOGLE_PLAY_URL = "";   // when the Android version is out
   ```

2. Required once an app is live: put the official badges in `src/assets/img/` as
   `app-store-badge.svg` (Apple, https://toolbox.marketingtools.apple.com/app-store/)
   and `google-play-badge.svg` (Google's Partner Marketing Hub). When a URL is
   set and its badge file is there, the build uses the badge; otherwise it draws
   a neutral button with no logo. Apple and Google only allow their official
   badges to link to their stores: their logos may not go on a home-made button,
   and the badges may not be recoloured, redrawn or changed. The same rules are
   written next to the URLs in `src/content.mjs`.

3. `node build.mjs`, commit, push.

While a URL is empty, its button reads "Coming soon on App Store" or "Coming
soon on Google Play" and links nowhere. The build prints which state it is in.
The Pro prices are the US prices set in App Store Connect (see `site` and
`tiers` in `src/content.mjs`); Pro is shown as coming in a later update.

## Pages

`node build.mjs` writes `docs/index.html` plus one folder per page: `privacy/`, `support/`,
`terms/` and `tutorials/`, each an `index.html` with the same nav and footer. Their links
are relative (`../`), so the site works at the github.io address and on its own domain.
The app opens `tutorials/#setup`, `#group-analysis` and `#bc-calculator`: never rename
those ids (`tutorials` in `src/content.mjs`). The privacy policy must match the app build
that is on sale; `src/pages.mjs` lists, at the top, what was checked in the app's code.

The tutorial videos are not in this repo: they play from `site.videoBase`
(ballistics.emafd.com/tutorials/). Why, and how to move them here: LAUNCH-URLS.md, "Videos".

## Images

`python tools/images.py` reads the sibling `PyBallistics Simplified` checkout
(`SB_APP=<path>` if it lives elsewhere) and writes WebP copies of five App Store
screenshots (`mobile/app-store/screenshots/plain/1206x2622/`) plus the app icon.
Left out on purpose: the bullet screen (a maker's name on the bullet) and the
scope screen (a reticle drawing). On the weather screen the old one-line weather
credit is painted out, because the iPhone app credits Apple Weather from the
paid release on.

## Content rules

- English only; technical, neutral tone: precision ballistics software.
- No scope makers' names, logos or reticle images, no other third-party
  trademarks or logos; Apple's App Store badge only as Apple allows.
- Only `support@emafd.com` as contact; no personal data.
- Pro prices in US dollars, marked as coming in a later update.

## Publishing

`docs/` works on any static host. For GitHub Pages: Settings > Pages > Deploy
from a branch > `main` / `docs`. For a custom domain, set `CUSTOM_DOMAIN` in
`src/content.mjs` (the build writes `docs/CNAME`; a CNAME file committed by GitHub's
settings page would be deleted by the next build) and add the DNS record first. With a domain set, the build
also writes `sitemap.xml`, a `Sitemap:` line in `robots.txt`, a canonical link and `og:url`
on every page, and root-absolute paths in `404.html` (GitHub serves it at any depth).
Domain since 21 Dec 2026: superiorballistics.emafd.com; publish steps in LAUNCH-URLS.md. The font (Inter) is loaded from Google Fonts. The page is light by default
and dark when the visitor's system is in dark mode.
