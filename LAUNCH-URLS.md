# Launch URLs: from the old emafd.com pages to this site

Written 21 December 2026 on branch `launch-pages`. Nothing here is published yet: the
branch is not pushed, no DNS has changed, and App Store Connect and the app still point
to the old pages.

The site's address is **`https://superiorballistics.emafd.com/`** (chosen by Ángel on 21 December 2026). `docs/CNAME`,
the canonical links, `sitemap.xml` and `robots.txt` already name it. Until it is live the
same pages answer at `https://agg050202-debug.github.io/superior-ballistics-site/` (every link
inside the site is relative); once the custom domain is set, GitHub redirects that address to
the new one. The steps to go live are in "Publish sequence" at the end.

## Old URL, new URL

| Page | Old URL (WordPress.com, emafd.com) | New URL |
|---|---|---|
| Privacy policy | `https://emafd.com/ballistics/privacy/` | `https://superiorballistics.emafd.com/privacy/` |
| Support | `https://emafd.com/ballistics/support/` | `https://superiorballistics.emafd.com/support/` |
| Tutorials, setup | `https://emafd.com/ballistics/superior-ballistics/tutorials/#setup` | `https://superiorballistics.emafd.com/tutorials/#setup` |
| Tutorials, group analysis | `https://emafd.com/ballistics/superior-ballistics/tutorials/#group-analysis` | `https://superiorballistics.emafd.com/tutorials/#group-analysis` |
| Tutorials, BC calculator | `https://emafd.com/ballistics/superior-ballistics/tutorials/#bc-calculator` | `https://superiorballistics.emafd.com/tutorials/#bc-calculator` |
| Product page (marketing) | none set (`https://emafd.com/ballistics/` was proposed) | `https://superiorballistics.emafd.com/` |
| Terms of Use (EULA) | `https://www.apple.com/legal/internet-services/itunes/dev/stdeula/` | **unchanged**: Apple's standard EULA. `https://superiorballistics.emafd.com/terms/` only summarises it (subscriptions, renewal, cancelling) and links to it. |
| Tutorial videos (.mp4) | `https://ballistics.emafd.com/tutorials/{setup,group-analysis,bc-calculator}.mp4` | **unchanged** (see "Videos" below) |

## Where each URL is used

### In the app (branch `claude/paid-release` of the app repo, checked on 805145f)

| File and line | What | Change to |
|---|---|---|
| `src/app/app.js:16435` | `var PRIVACY_URL = 'https://emafd.com/ballistics/privacy/';` (used by the Pro screen's Privacy policy row, line 19522, and Settings > About, line 19687) | `https://superiorballistics.emafd.com/privacy/` |
| `src/app/tutorials.js:41` | Settings > Tutorials, video "Set up Equipment, Weather, the Range Card and the Solution" | `https://superiorballistics.emafd.com/tutorials/#setup` |
| `src/app/tutorials.js:44` | video "Group analysis" | `https://superiorballistics.emafd.com/tutorials/#group-analysis` |
| `src/app/tutorials.js:47` | video "BC Calculator" | `https://superiorballistics.emafd.com/tutorials/#bc-calculator` |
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
| App Information > Privacy Policy URL | `https://emafd.com/ballistics/privacy/` | `https://superiorballistics.emafd.com/privacy/` | No, it can be edited at any time. |
| Version > Support URL | `https://emafd.com/ballistics/support/` | `https://superiorballistics.emafd.com/support/` | Yes: set it on the paid version. |
| Version > Marketing URL | empty | `https://superiorballistics.emafd.com/` | Yes: set it on the paid version. |
| App Information > License Agreement | Apple's Standard License Agreement | no change | |
| Version > Description, last line (every localisation, Guideline 3.1.2) | to add (SUBSCRIPTION-SETUP.md section 3) | `Terms of Use (EULA): https://www.apple.com/legal/internet-services/itunes/dev/stdeula/` and, optionally, `Privacy Policy: https://superiorballistics.emafd.com/privacy/` | Yes: on the paid version. |
| Subscriptions and the lifetime purchase: review notes, descriptions | no URLs | no change | |

Change the URLs in App Store Connect only after the new pages answer 200 at their final
address, and send the paid build with the same address in `PRIVACY_URL`.

## Should the old emafd.com pages redirect?

Not a redirect, and not yet. The free version (1.13.108 was in review on 19 December) links to
the old pages, and the old privacy page describes that version (weather from Open-Meteo), so it
must stay up and true while that version is in use. WordPress.com on the Personal plan cannot
send a real 301 redirect for one page anyway (that needs a plugin, Business plan or above).

1. **When the paid version is released:** add one line at the top of each old page:
   "This page has moved: see https://superiorballistics.emafd.com/privacy/ for the current version of the app." (support and
   tutorials the same). The text below it stays as the policy for the older version.
2. **A few months later**, once almost everyone has updated: replace each old page's text with
   that line and the link alone. Do not delete the pages: old installs and search results still
   open them.
3. `https://emafd.com/ballistics/superior-ballistics/` (draft, never published) does not need to
   be published: `https://superiorballistics.emafd.com/` is the product page.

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
- The domain: `CUSTOM_DOMAIN` is set; follow the publish sequence below, DNS record first.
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

`superiorballistics.emafd.com`, a subdomain of emafd.com (Ángel, 21 December 2026). emafd.com
is registered at IONOS and its DNS is at WordPress.com (nameservers ns1-3.wordpress.com). Today
that name answers through a wildcard record with emafd.com's WordPress site; a CNAME for this one
name overrides the wildcard. The web calculator's record (`ballistics` CNAME
`agg050202-debug.github.io`) is not touched: GitHub tells the two sites apart by name.

Other options considered: a domain of its own (e.g. `superiorballistics.app`, about 15 to 20 USD
a year) or staying on github.io (long, carries the GitHub user name, breaks if the repo or the
account is renamed).

## Publish sequence

Each step that changes something public needs Ángel's word: the DNS records (he adds them, or
says so), the push to `main` (publishes the site), and the Pages settings.

**Why DNS first.** As soon as `main` has `docs/CNAME`, GitHub redirects the github.io address to
`superiorballistics.emafd.com`; if the DNS record is not there yet, that name still shows the
WordPress site, so the product site would look gone. GitHub's own advice is the other way round
(domain in GitHub first, so nobody can claim the subdomain while it points at GitHub unclaimed);
step 1 removes that risk, so DNS can safely go first and there is no gap.

1. **Verify emafd.com in GitHub** (recommended, once, protects every subdomain including
   `ballistics`). GitHub, signed in as `agg050202-debug`: profile picture > Settings > Pages >
   Add a domain > `emafd.com`. GitHub shows a TXT record: host
   `_github-pages-challenge-agg050202-debug` (WordPress.com adds `.emafd.com` itself) and a
   value. Add it in WordPress.com > Upgrades > Domains > emafd.com > DNS records > Add record >
   TXT. Back in GitHub press Verify (it may take a few minutes to see the record).
   Check: `nslookup -type=TXT _github-pages-challenge-agg050202-debug.emafd.com 8.8.8.8` shows
   the value, and GitHub lists emafd.com as Verified. The TXT record must stay.
2. **Add the CNAME record** in the same WordPress.com DNS page: type CNAME, host
   `superiorballistics`, points to `agg050202-debug.github.io` (with or without the final dot,
   as the form asks). Leave every other record alone, especially `ballistics`.
   Check: `nslookup -type=CNAME superiorballistics.emafd.com 8.8.8.8` answers
   `agg050202-debug.github.io` (it answered `emafd.com`, the wildcard, before). A resolver that
   asked for the name recently may keep the old answer for up to the wildcard's TTL (an hour or
   so); that only delays the next steps.
3. **Publish the site**: in the repo, `git checkout main`, `git merge --ff-only launch-pages`
   (main is 811fd70, the branch sits directly on top of it), `git push origin main`. GitHub
   Pages rebuilds from `main` / `docs` in about a minute (Actions tab, "pages build and
   deployment"). Because `docs/CNAME` is in the publishing source, Settings > Pages > Custom
   domain should show `superiorballistics.emafd.com` by itself. If it is empty, type it there
   and Save: GitHub then commits its own `docs/CNAME` (same content) to `main`, so pull before
   the next local build.
4. **Wait for the DNS check and the certificate.** Settings > Pages shows "DNS check in
   progress", then "DNS check successful". GitHub then gets a Let's Encrypt certificate:
   usually a few minutes, at worst up to 24 hours. Meanwhile `http://` works and `https://` may
   show a certificate warning; do not change App Store Connect or the app yet.
5. **Enforce HTTPS**: when the "Enforce HTTPS" box can be ticked, tick it.
6. **Check** (all from any computer):
   - `curl -sI https://superiorballistics.emafd.com/` and the same for `privacy/`, `support/`, `terms/`, `tutorials/`,
     `sitemap.xml`: `HTTP/1.1 200` (or `HTTP/2 200`), `server: GitHub.com`, no certificate
     error.
   - `curl -sI http://superiorballistics.emafd.com/` answers 301 to `https://`.
   - `curl -sI https://agg050202-debug.github.io/superior-ballistics-site/privacy/` answers 301
     to `https://superiorballistics.emafd.com/privacy/`.
   - `curl -sI https://ballistics.emafd.com/` still 200 from GitHub, and
     `https://emafd.com/ballistics/privacy/` still 200 from WordPress.
   - In a browser (and on an iPhone): `https://superiorballistics.emafd.com/tutorials/#group-analysis` opens at that video and
     the video plays; a made-up path such as `https://superiorballistics.emafd.com/nope/deeper/` shows the styled
     "Page not found".
7. **Only then** point the rest at it, in this order: App Store Connect > App Information >
   Privacy Policy URL (can change at once); the paid version's Support URL and Marketing URL;
   the app's `PRIVACY_URL` and tutorial URLs on `claude/paid-release` (table above) before that
   build is sent to review; finally the one-line "moved" notes on the old emafd.com pages when the
   paid version is released.

**To undo**: remove `docs/CNAME` (set `CUSTOM_DOMAIN = ""`, build, push) and delete the
`superiorballistics` CNAME record; the github.io address works again. Nothing here touches the
`ballistics` record or the WordPress site.
