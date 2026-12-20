# Superior Ballistics: product website

The official one-page website of **Superior Ballistics**, precision ballistics
software for iPhone and iPad by emafd. Plain static HTML, CSS and JavaScript:
no framework, no npm packages, no tracking.

```
src/content.mjs     every word on the site, and APP_STORE_URL (see below)
src/assets/         site.css, site.js, img/ (made by tools/images.py)
src/data/           trajectory.json, the drop curve in "How it works"
build.mjs           node build.mjs  ->  docs/   (the folder that gets published)
tools/images.py     remakes src/assets/img from the app's App Store screenshots and icon
previews/           screenshots of the site, for review only
```

## Build and preview

Needs Node 18 or later (no `npm install`).

```
node build.mjs
python -m http.server 8850 --directory docs     # then open http://localhost:8850
```

Add `?shot=1` to the URL to see every section without the entrance animations
(used for review screenshots).

## Filling in the App Store link

1. Open `src/content.mjs` and paste the app's App Store URL into the one
   constant at the top:

   ```js
   export const APP_STORE_URL = "https://apps.apple.com/app/id0000000000";
   ```

2. Optional but recommended: put Apple's official **Download on the App Store**
   badge (black SVG, from https://developer.apple.com/app-store/marketing/guidelines/)
   at `src/assets/img/app-store-badge.svg`. When the file is there, the build uses
   it; without it, the buttons are plain text buttons. Do not recolour or redraw
   the badge.

3. `node build.mjs`, commit, push.

While `APP_STORE_URL` is empty, every store button reads "Download on the App
Store · Coming soon", links nowhere, and the hero says "Coming soon to the App
Store". The build prints which state it is in.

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
- Prices come from the App Store setup (4.99 / 49.99 / 99.99 USD); paid plans
  start on 1 January 2027 (`site.paidFrom` in `src/content.mjs`).

## Publishing

`docs/` works on any static host. For GitHub Pages: Settings > Pages > Deploy
from a branch > `main` / `docs`. Fonts are loaded from Google Fonts, as on the
portfolio site.
