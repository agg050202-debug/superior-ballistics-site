// The site's own pages besides the home page: privacy, support, terms (tutorials is built
// from `tutorials` in content.mjs). Every word is here; build.mjs wraps each in the site's
// nav and footer and writes docs/<slug>/index.html.
//
// The privacy policy describes the PAID iPhone and iPad build (branch claude/paid-release
// of the app repo, checked on 805145f, 21 Dec 2026). What was checked, and where:
//  - weather: src/app/online.js, fetchWeather() -> fetchAppleWeather() in the iPhone app
//    (WEATHER_KIT = IN_APP && !IN_ANDROID), SBWeather plugin in SceneDelegate.swift
//    (WeatherService.shared), coordinates toFixed(2) (PLACES = 2 in the app); no fallback
//    to Open-Meteo in the iPhone app. Location only on the button, getCurrentPosition.
//  - purchases: src/app/pro.js + SBStore plugin (StoreKit 2, Product / Transaction /
//    AppTransaction on the phone); PRO_FOR_ALL = false; no third-party purchase SDK.
//  - text on an ammunition box: SBTextReader plugin, VNRecognizeTextRequest (on device);
//    reticle from a photo: src/app/reticlephoto.js, on device, no network.
//  - emails: app.js SUPPORT_EMAIL = support@emafd.com, SB_DATA_EMAIL = data@emafd.com,
//    mailto: through the user's mail app; the card leaves the latitude out.
//  - shot log / shared presets: the Supabase endpoints in src/index.html are cleared
//    inside Capacitor before any app script runs.
//  - no analytics, crash or ad SDK: mobile/package.json and the Swift files.
//  - PrivacyInfo.xcprivacy: Coarse Location, not linked, no tracking, App Functionality.
// If any of that changes, change the policy and its date before that build goes to review.
import { site } from "./content.mjs";

const mail = (a = site.email) => `<a href="mailto:${a}">${a}</a>`;
const ext = (href, label) => `<a href="${href}" target="_blank" rel="noopener">${label}<span class="sr"> (opens in a new tab)</span></a>`;
// links between the site's own pages; every page sits one folder down, so "../"
const page = (k, label) => `<a href="../${site.pages[k]}">${label}</a>`;

export const pages = [
  // ------------------------------------------------------------------ privacy
  {
    slug: "privacy",
    title: `Privacy Policy · ${site.name}`,
    description: `How ${site.name} for iPhone and iPad handles your data: no account, no ads, no tracking; your data stays on your device.`,
    eyebrow: "Privacy",
    h1: "Privacy Policy",
    updated: "21 December 2026",
    lede: "No account, no advertising, no analytics, no tracking. Everything you enter stays on your device.",
    body: `
<p>Superior Ballistics is a ballistics calculator. The app never sends anything to us, and it talks to Apple only for three things: when you tap <b>Get my position and weather</b>, a rounded position goes to Apple's weather service; once you have used it, the app loads the Apple Weather mark from Apple to show next to the weather; and when you buy Superior Ballistics Pro, Apple handles the purchase. If you choose to email us, your own mail app sends what you approve. This page explains exactly what that means.</p>
<p>This policy covers the Superior Ballistics app for iPhone and iPad (bundle <code>com.emafd.ballistics</code>), developed by ${site.maker} and published on the App Store by ${site.publisher} (${site.publisherNote}), "we" on this page. It also covers this website.</p>

<h2 id="summary">Summary</h2>
<div class="table"><table>
  <thead><tr><th scope="col">What</th><th scope="col">Where it goes</th></tr></thead>
  <tbody>
    <tr><td>Rifles, bullets, scopes, reticles, range cards, logged shots, settings</td><td>Stored only on your device. Never uploaded.</td></tr>
    <tr><td>Photos (rifle, target, ammunition box, reticle)</td><td>Analysed only on your device. Rifle photos are stored on your device; target, box and reticle photos are not kept. Never uploaded.</td></tr>
    <tr><td>Text read from an ammunition box</td><td>Read on your device by Apple's built-in text recognition. Never uploaded.</td></tr>
    <tr><td>Compass, tilt sensor and camera viewfinder</td><td>Used live on your device. Nothing is sent.</td></tr>
    <tr><td>Readings from a Bluetooth wind or weather meter</td><td>Used on your device. Never uploaded.</td></tr>
    <tr><td>Your position, only when you tap Get my position and weather</td><td>Sent, rounded to about 1 km, to Apple Weather to fetch the current conditions.</td></tr>
    <tr><td>Purchases of Superior Ballistics Pro</td><td>Handled by Apple through the App Store. We never see your payment details.</td></tr>
    <tr><td>An email you choose to send us (support, or a range card)</td><td>Sent by your own mail app when you press Send.</td></tr>
  </tbody>
</table></div>

<h2 id="weather">Location and weather (Apple Weather)</h2>
<p>The app asks for permission to use your location only the first time you tap <b>Get my position and weather</b>, and reads it only when you tap that button. It never reads your location in the background.</p>
<p>When you tap the button, the app:</p>
<ul>
  <li>reads your position from the device (or, if you refused location access, uses the latitude and longitude you typed yourself);</li>
  <li>sends the latitude and longitude, rounded to 2 decimal places (about 1 kilometre), to Apple's weather service (WeatherKit, operated by Apple Inc.) through the device's own system framework; your precise position is never sent;</li>
  <li>receives the current temperature, sea-level pressure, humidity and wind for that place, works out on the device the pressure at your altitude, and fills the values in.</li>
</ul>
<p>No name, account, device identifier, advertising identifier or other app data is sent with the request. As with any internet request, Apple also receives your device's IP address. Next to the weather the app shows the Apple Weather mark and a link to Apple's page of weather data sources, as Apple requires; once the app has fetched the weather once, it loads that mark from Apple each time the app starts, which sends Apple your IP address but no position.</p>
<p>According to Apple, location information sent to WeatherKit is used only to provide weather forecasts, is not associated with any personally identifiable information, and is never tracked between requests (${ext(site.links.weatherKit, "developer.apple.com/weatherkit")}). Apple's privacy policy applies to that request: ${ext(site.links.applePrivacy, "apple.com/legal/privacy")}.</p>
<p>The precise position stays on your device. In the free version it is used only for the weather request and is not saved. With Pro, it is also written into the app's latitude, longitude and altitude fields and saved with your other settings, so that the calculation (for example the Coriolis effect and the compass declination) can use it, and it is kept in your own logged shots on the device.</p>
<p>If you never tap the button, or you refuse location access, nothing is sent and the app works fully offline with the values you type.</p>

<h2 id="purchases">Purchases (Superior Ballistics Pro)</h2>
<p>Superior Ballistics Pro is sold through Apple's App Store, as an auto-renewing subscription (monthly or yearly) or as a one-time lifetime purchase. Apple handles the payment with your Apple Account: we never see your name, card or payment details. To know whether Pro is active, the app asks Apple's StoreKit on your device; it sends nothing to us, and no other company is involved. Apple gives developers sales reports that do not identify you. You can manage or cancel a subscription at any time in your device's Settings, under your name and then Subscriptions. Apple's privacy policy applies to the purchase: ${ext(site.links.applePrivacy, "apple.com/legal/privacy")}.</p>

<h2 id="device">Data stored on your device</h2>
<p>Your rifles (with their photos), bullets, scopes, reticles, range cards, logged shots, favourites and settings are stored in the app's own storage on your device. We cannot see them and we have no copy. They are included in your device's own backups (iCloud or computer backup) if you have turned those on, under Apple's terms. Settings › Reset Everything deletes your rifles and their photos, bullets, range cards and logged shots and puts the values back where they started; reticles you added from a photo, the language and a few display preferences stay. Deleting the app deletes all of it.</p>

<h2 id="email">Emails you send us</h2>
<p>The app never emails us by itself. Two options open your own mail app with a message already written, and nothing is sent until you press Send there:</p>
<ul>
  <li><b>Contact support</b> opens an email to ${mail()} with the app version in the subject.</li>
  <li><b>Share Range Card with SB</b> opens an email to ${mail("data@emafd.com")} containing that range card: its name, the rifle and bullet, the weather and zero conditions, the distances, the calculated drop and drift with their parts, the corrections you logged, the date and time, the app version, the altitude and the azimuth of fire. Your latitude and longitude are left out (the Coriolis part of the drop and drift depends on latitude, so a rough latitude could in principle be worked out from it). We use it only to build drag curves from real shooting data, we do not sell it or share it with third parties, and we delete it once it has been used.</li>
</ul>
<p>When you email us we receive your email address and whatever the message contains. We use them only to answer you or for the purpose above, and you can ask us at any time to delete them.</p>

<h2 id="sharing">Exports and sharing</h2>
<p>When you export or share something (for example a rifle or a range card), the app opens the system share sheet, and the file goes only where you choose to send it. The app does not send it anywhere by itself.</p>

<h2 id="permissions">Permissions</h2>
<ul>
  <li><b>Location:</b> only for Get my position and weather, as described above.</li>
  <li><b>Camera and photos:</b> to take or choose a photo of your rifle, a target, an ammunition box or a reticle, and to aim at the target when measuring the shot angle. Photos stay on your device. Adding to your photo library is asked for only to save a photo you choose to save; the app never saves to your library by itself.</li>
  <li><b>Motion:</b> the compass for the azimuth of fire, and the tilt sensor for the shot angle.</li>
  <li><b>Bluetooth:</b> only to find and connect to a wind or weather meter you choose, while you scan or a device is connected.</li>
</ul>
<p>You can change any of these at any time in your device's Settings. Refusing one only turns off the feature that needs it.</p>

<h2 id="not">What we do not do</h2>
<ul>
  <li>No account, sign-in or registration of ours (purchases use your Apple Account).</li>
  <li>No analytics, crash reporting or advertising software.</li>
  <li>No tracking across apps or websites, and no sale or sharing of personal data.</li>
  <li>No server of ours: the app never sends anything to us. Only an email you choose to send reaches us.</li>
</ul>

<h2 id="website">This website</h2>
<p>This website sets no cookies and uses no analytics. It is a set of static pages hosted on GitHub Pages; the tutorial videos are served from ballistics.emafd.com, also on GitHub Pages; the text font is loaded from Google Fonts. Like any web server, those services receive your IP address and browser details when a page loads, under their own privacy policies (GitHub and Google).</p>

<h2 id="links">Links to other sites</h2>
<p>Some screens of the app and some pages here link to other sites (for example Apple Weather's data sources or Apple's subscription pages). Those sites have their own privacy policies.</p>

<h2 id="children">Children</h2>
<p>The app is not directed at children, and we do not knowingly collect personal data from anyone.</p>

<h2 id="rights">Your rights</h2>
<p>Everything you keep in the app is on your device, under your control. The only personal data we can hold is an email you sent us: write to ${mail()} to see it, correct it or have it deleted. For the position sent to Apple Weather and for purchases, Apple's privacy policy explains how to contact Apple. If you live in the European Economic Area, the United Kingdom or Switzerland, you also have the right to complain to your data protection authority.</p>

<h2 id="changes">Changes to this policy</h2>
<p>If the app starts handling data differently (for example a new online feature), this page will be updated before that version is released, and the date at the top will change.</p>

<h2 id="contact">Contact</h2>
<p>Questions about privacy: ${mail()}.</p>`,
  },

  // ------------------------------------------------------------------ support
  {
    slug: "support",
    title: `Support · ${site.name}`,
    description: `Help for ${site.name} for iPhone and iPad: contact, requirements, Pro purchases and frequently asked questions.`,
    eyebrow: "Support",
    h1: "How can we help?",
    lede: "Answers to common questions, and how to reach us.",
    body: `
<div class="contact-card">
  <div>
    <h2 id="contact">Contact us</h2>
    <p>Email ${mail()}, or use <b>Settings › Contact support</b> in the app, which adds the app version to the subject. Please tell us your device model, the iOS version and what you did just before the problem. We usually answer within a few working days.</p>
  </div>
  <a class="btn" href="mailto:${site.email}">Email support</a>
</div>

<h2 id="requirements">Requirements</h2>
<ul>
  <li>iPhone or iPad with iOS 16 or later.</li>
  <li>No account, and no internet connection except to fetch the weather or buy Pro.</li>
  <li>In English, Spanish, French, Italian, German, Portuguese, Russian and Hebrew.</li>
</ul>

<h2 id="faq">Frequently asked questions</h2>
<div class="faq">
  <details><summary>How do I get started?</summary><p>Open <b>Settings › Tutorials</b>. The interactive tutorials take you through the app itself: your rifle, bullet and scope, the weather, the range card and the reticle. There are also ${page("tutorials", "short videos")}.</p></details>
  <details><summary>Does the app need an internet connection?</summary><p>No. Every calculation is done on your device. Only <b>Get my position and weather</b> goes online, to ask Apple Weather for the current conditions where you are, and buying or restoring Pro talks to the App Store. Without a connection, type the temperature, pressure, humidity and wind yourself.</p></details>
  <details><summary>Get my position and weather says location is off.</summary><p>Open the device's <b>Settings › Privacy &amp; Security › Location Services</b>, find Superior Ballistics and choose <b>While Using the App</b>. Then tap the button again. If you would rather not share your location, type your latitude and longitude in the app: the weather is then fetched for those coordinates.</p></details>
  <details><summary>What is in Free, and what does Pro add?</summary><p>Free has the full six-degree-of-freedom solver, one rifle and one range card preset, three generic scopes and the weather in one tap. Pro adds unlimited rifles, presets and bullets, the force breakdown and wind by segments, Group analysis, the BC Calculator, the full scope library, and filling in your position, altitude and azimuth from the phone. Open <b>Settings › Superior Ballistics Pro</b> in the app to see the plans and the prices for your country.</p></details>
  <details><summary>How do I restore Pro on a new device?</summary><p>Pro belongs to your Apple Account. On a new device, or after reinstalling, open <b>Settings › Superior Ballistics Pro</b> and tap <b>Restore purchases</b>, signed in with the same Apple Account you bought it with.</p></details>
  <details><summary>How do I change or cancel my subscription?</summary><p>Open the device's <b>Settings</b>, tap your name, then <b>Subscriptions</b>, and choose Superior Ballistics Pro; or tap <b>Manage subscription</b> on the Pro screen in the app. A subscription renews automatically unless you cancel it at least 24 hours before the end of the current period; after you cancel, Pro stays on until that period ends. The lifetime purchase is a single payment and never renews. Apple's help: ${ext(site.links.manageSubs, "cancel a subscription from Apple")}.</p></details>
  <details><summary>How do I ask for a refund?</summary><p>Payments are handled by Apple, not by us, so refunds are too: go to ${ext(site.links.reportProblem, "reportaproblem.apple.com")}, sign in with your Apple Account and choose the purchase.</p></details>
  <details><summary>Where is my data, and how do I keep a copy?</summary><p>Your rifles, bullets, range cards, logged hits and photos are stored only on your device; we have no copy. They are included in your device's iCloud or computer backup if you use one. To keep a copy of a rifle or move it to another device, use <b>Export Rifle</b> in the rifle's menu, and <b>Import Rifle</b> on the Equipment screen of the other device. Range cards can be exported from their own menu.</p></details>
  <details><summary>How do I delete my data?</summary><p><b>Settings › Reset Everything</b> deletes your saved range cards, logged shots, rifles (with their photos) and bullets, and puts the values back where they started; reticles you added from a photo and the language stay. Deleting the app deletes all its data. A Pro purchase is not data in the app: it stays with your Apple Account.</p></details>
  <details><summary>The numbers do not match what I see at the range.</summary><p>A calculator is only as good as its inputs. Check the muzzle velocity measured with your rifle, the bullet's ballistic coefficient, the zero distance, the scope height and the click value of your turret, and use the conditions of the day. When you log a hit from the range card, the correction that worked is kept on that row. Always confirm your data on the range.</p></details>
  <details><summary>The compass or the shot angle looks wrong.</summary><p>Keep the phone away from metal and magnets, and move it in a figure of eight to let iOS calibrate the compass. The app also corrects the compass for the magnetic declination at your position.</p></details>
  <details><summary>Can I suggest a feature or report a bug?</summary><p>Yes, please. Write to ${mail()}.</p></details>
</div>

<h2 id="privacy">Privacy</h2>
<p>No account, no ads, no tracking, and your data stays on your device. The details are in the ${page("privacy", "privacy policy")}.</p>

<h2 id="safety">Safety</h2>
<p>Superior Ballistics is a calculator for sport shooting and study. Always confirm your data on the range, and follow the safety rules and the laws where you shoot.</p>`,
  },

  // ------------------------------------------------------------------ terms
  {
    slug: "terms",
    title: `Terms of Use · ${site.name}`,
    description: `Terms of Use of ${site.name} for iPhone and iPad: Apple's Standard License Agreement, and how Pro subscriptions work.`,
    eyebrow: "Terms",
    h1: "Terms of Use",
    updated: "21 December 2026",
    lede: "Superior Ballistics is licensed under Apple's Standard License Agreement.",
    body: `
<h2 id="eula">License agreement (EULA)</h2>
<p>Your use of Superior Ballistics for iPhone and iPad is governed by Apple's ${ext(site.links.eula, "Licensed Application End User License Agreement")} (the standard EULA), between you and ${site.publisher}, the developer named on the App Store. There is no separate custom license. This page only summarises how purchases work and adds nothing that overrides that agreement.</p>

<h2 id="pro">Superior Ballistics Pro</h2>
<p>The app is free to download. Superior Ballistics Pro is an optional in-app purchase that unlocks more features, offered as:</p>
<ul>
  <li>a monthly subscription, which renews automatically every month;</li>
  <li>a yearly subscription, which renews automatically every year;</li>
  <li>a lifetime purchase, paid once, which never renews.</li>
</ul>
<p>The price for your country is shown in the app before you buy. Payment is charged to your Apple Account when you confirm the purchase. A subscription renews automatically, and your account is charged for the next period within 24 hours before the current one ends, unless you turn off auto-renewal at least 24 hours before the end of the period. You can manage and cancel subscriptions in your device's Settings, under your name and then Subscriptions; after you cancel, Pro stays on until the end of the period you paid for. Refunds are handled by Apple at ${ext(site.links.reportProblem, "reportaproblem.apple.com")}. Purchases can be restored on other devices signed in with the same Apple Account (Settings › Superior Ballistics Pro › Restore purchases).</p>

<h2 id="use">Using the results</h2>
<p>Superior Ballistics is a calculator for sport shooting and study. Its results are estimates that depend on the data you enter and on the model; they are not a guarantee of where a bullet will go. Always confirm your data on the range, and follow the safety rules and the laws where you shoot.</p>

<h2 id="privacy">Privacy</h2>
<p>How the app handles your data is described in the ${page("privacy", "privacy policy")}.</p>

<h2 id="contact">Contact</h2>
<p>Questions about these terms: ${mail()}.</p>`,
  },
];
