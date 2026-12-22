# Launch URLs: from the old emafd.com pages to this site

Written 21 December 2026 on branch `launch-pages`. Nothing here is published yet: the
branch is not pushed, no DNS has changed, and App Store Connect and the app still point
to the old pages.

`SITE` below is this site's address. Recommended: `https://superiorballistics.emafd.com`
(a subdomain of emafd.com, see "Domain" at the end). Until the DNS record exists it is
`https://agg050202-debug.github.io/superior-ballistics-site`; every path below works the
same under either prefix, because the site uses relative links only.

## Old URL, new URL

| Page | Old URL (WordPress.com, emafd.com) | New URL |
|---|---|---|
| Privacy policy | `https://emafd.com/ballistics/privacy/` | `SITE/privacy/` |
| Support | `https://emafd.com/ballistics/support/` | `SITE/support/` |
| Tutorials, setup | `https://emafd.com/ballistics/superior-ballistics/tutorials/#setup` | `SITE/tutorials/#setup` |
| Tutorials, group analysis | `https://emafd.com/ballistics/superior-ballistics/tutorials/#group-analysis` | `SITE/tutorials/#group-analysis` |
| Tutorials, BC calculator | `https://emafd.com/ballistics/superior-ballistics/tutorials/#bc-calculator` | `SITE/tutorials/#bc-calculator` |
| Product page (marketing) | none set (`https://emafd.com/ballistics/` was proposed) | `SITE/` |
| Terms of Use (EULA) | `https://www.apple.com/legal/internet-services/itunes/dev/stdeula/` | **unchanged**: Apple's standard EULA. `SITE/terms/` only summarises it (subscriptions, renewal, cancelling) and links to it. |
| Tutorial videos (.mp4) | `https://ballistics.emafd.com/tutorials/{setup,group-analysis,bc-calculator}.mp4` | **unchanged** (see "Videos" below) |

## Where each URL is used

### In the app (branch `claude/paid-release` of the app repo, checked on 805145f)

| File and line | What | Change to |
|---|---|---|
| `src/app/app.js:16435` | `var PRIVACY_URL = 'https://emafd.com/ballistics/privacy/';` (used by the Pro screen's Privacy policy row, line 19522, and Settings > About, line 19687) | `SITE/privacy/` |
| `src/app/tutorials.js:41` | Settings > Tutorials, video "Set up Equipment, Weather, the Range Card and the Solution" | `SITE/tutorials/#setup` |
| `src/app/tutorials.js:44` | video "Group analysis" | `SITE/tutorials/#group-analysis` |
| `src/app/tutorials.js:47` | video "BC Calculator" | `SITE/tutorials/#bc-calculator` |
| `src/app/app.js:19517` | Pro screen, Terms of Use (EULA) row: Apple's standard EULA | no change |
| `dist/index.html` (lines 33465, 33468, 49888) | build output of the lines above | rebuilt, not edited by hand |

There is no support URL inside the app: Settings > Contact support is `mailto:support@emafd.com`
(`SUPPORT_EMAIL`, app.js:16431), and that address stays. The Share Range Card email stays
`data@emafd.com` (app.js:16438).

Notes in the app repo that name the old URLs and should follow (text only, no effect on the
build): `mobile/app-store/ASC-ANSWERS.md:13, 69, 70`, `ASC-STATUS.md:14, 18`, `README.md:185`,
`SUBSCRIPTION-SETUP.md:31, 101`, and the drafts in `mobile/app-store/pages/` (now superseded
by `src/pages.mjs` here).

### In App Store Connect (app "Superior Ballistics", Apple ID 6834114523)

| Field | Today | Change to | Needs a new version? |
|---|---|---|---|
| App Information > Privacy Policy URL | `https://emafd.com/ballistics/privacy/` | `SITE/privacy/` | No, it can be edited at any time. |
| Version > Support URL | `https://emafd.com/ballistics/support/` | `SITE/support/` | Yes: set it on the paid version. |
| Version > Marketing URL | empty | `SITE/` | Yes: set it on the paid version. |
| App Information > License Agreement | Apple's Standard License Agreement | no change | |
| Version > Description, last line (every localisation, Guideline 3.1.2) | to add (SUBSCRIPTION-SETUP.md section 3) | `Terms of Use (EULA): https://www.apple.com/legal/internet-services/itunes/dev/stdeula/` and, optionally, `Privacy Policy: SITE/privacy/` | Yes: on the paid version. |
| Subscriptions and the lifetime purchase: review notes, descriptions | no URLs | no change | |

Change the URLs in App Store Connect only after the new pages answer 200 at their final
address, and send the paid build with the same address in `PRIVACY_URL`.

## Should the old emafd.com pages redirect?

Not a redirect, and not yet. The free version (1.13.108 was in review on 19 December) links to
the old pages, and the old privacy page describes that version (weather from Open-Meteo), so it
must stay up and true while that version is in use. WordPress.com on the Personal plan cannot
send a real 301 redirect for one page anyway (that needs a plugin, Business plan or above).

1. **When the paid version is released:** add one line at the top of each old page:
   "This page has moved: see SITE/privacy/ for the current version of the app." (support and
   tutorials the same). The text below it stays as the policy for the older version.
2. **A few months later**, once almost everyone has updated: replace each old page's text with
   that line and the link alone. Do not delete the pages: old installs and search results still
   open them.
3. `https://emafd.com/ballistics/superior-ballistics/` (draft, never published) does not need to
   be published: `SITE/` is the product page.

## Videos

They stay where they are, on `https://ballistics.emafd.com/tutorials/` (repo `emafd-ballistics`,
files from 17 December 2026, 25.7 MB in all), and the tutorials page here plays them from there.
Reasons: they already work and are already what the app's tutorial rows show; a `<video>` from
another host needs nothing special; keeping 26 MB of video (and every re-recording) out of this
repo keeps it small; and the web calculator and this site are both GitHub Pages of the same
account, so neither is more reliable than the other. The cost is a dependency: if `tutorials/`
is ever removed from `emafd-ballistics`, this page breaks. If that repo is ever reorganised, copy
the six files (three `.mp4`, three `.jpg` posters) into `src/assets/video/`, point
`site.videoBase` in `src/content.mjs` there and rebuild.

## Before publishing (checklist)

- The home page still says Pro is "coming in a later update" and "not on sale yet"
  (`tiers`, `pricesNote`, the FAQ and the hero note in `src/content.mjs`). Change those words on
  the day the paid version goes on sale, not before.
- `APP_STORE_URL` and the official badge (README, "Filling in the store links").
- The domain: set `CUSTOM_DOMAIN` in `src/content.mjs` only together with the DNS record (below).
- The privacy policy names the publisher as Jean-Michel Dhainaut (individual account). If the
  account moves to EMAFD LLC, change `publisher` in `src/content.mjs` and the policy's date.
- `data@emafd.com` must receive mail (the policy and the app send range cards there).
- In the app, not here (found by an independent check of `claude/paid-release` on 805145f, and
  confirmed): `mobile/ios/App/App/Info.plist:72`, the location permission text iOS shows the
  user, still says the position "is sent to Open-Meteo"; on iPhone it goes to Apple WeatherKit.
  It must say Apple Weather before the paid build goes to review, or the prompt contradicts the
  policy. Same stale wording in the comment at `PrivacyInfo.xcprivacy:10` and in
  `mobile/app-store/ASC-ANSWERS.md`.
- Settings > Reset Everything does not clear the user's own reticles, the language or the BC
  Calculator inputs (`app.js:5298-5339`). The policy and the support page now say so; if the
  app is changed to clear them, change those two sentences back.

## Domain

The github.io address works for App Review, but it is long and carries the GitHub user name.
Options, with what each needs (details in Spanish in the summary for Ángel):

1. **Subdomain of emafd.com (recommended)**, e.g. `superiorballistics.emafd.com`. One CNAME
   record in WordPress.com (emafd.com's DNS is there; the domain is registered at IONOS): host
   `superiorballistics`, value `agg050202-debug.github.io`. Then `CUSTOM_DOMAIN` here, build,
   push, Settings > Pages > Custom domain, and Enforce HTTPS once GitHub has the certificate.
   Today that name answers through a wildcard to emafd.com itself; the new record overrides
   it for that one name. The web calculator's record (`ballistics` CNAME
   `agg050202-debug.github.io`) is not touched: GitHub tells the two sites apart by name.
   Optional but advisable: verify `emafd.com` in GitHub (a TXT record) so nobody else can claim
   one of its subdomains on GitHub Pages.
2. **A domain of its own**, e.g. `superiorballistics.app`: about 15 to 20 USD a year, bought by
   Ángel; then the same steps with A/AAAA records for the apex. Nothing changes on emafd.com.
3. **Keep github.io**: nothing to do. If the repo or the GitHub account is ever renamed, the
   store URLs break.
