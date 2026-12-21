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
RESEARCH.md         notes on how app websites look (not served by Pages)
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

2. Optional but recommended: put the official badges in `src/assets/img/` as
   `app-store-badge.svg` (Apple, https://developer.apple.com/app-store/marketing/guidelines/)
   and `google-play-badge.svg` (Google, https://partnermarketinghub.withgoogle.com/).
   When a URL is set and its badge file is there, the build uses the badge;
   otherwise it draws a neutral button with no logo. Do not recolour or redraw
   the badges.

3. `node build.mjs`, commit, push.

While a URL is empty, its button reads "Coming soon on App Store" or "Coming
soon on Google Play" and links nowhere. The build prints which state it is in.
The site shows no prices on purpose: Free, with an optional Pro.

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
- No prices on the site for now: Free, with an optional Pro in the app.

## Publishing

`docs/` works on any static host. For GitHub Pages: Settings > Pages > Deploy
from a branch > `main` / `docs`. The font (Inter) is loaded from Google Fonts. The page is light by default
and dark when the visitor's system is in dark mode.
