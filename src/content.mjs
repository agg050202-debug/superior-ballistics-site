// Every word on the site. Facts come from the app's App Store texts, PRO-TIER.md,
// SUBSCRIPTION-SETUP.md (US prices) and the published support and privacy pages on emafd.com.

// ---------------------------------------------------------------------------
// THE LINES TO FILL IN when the app is live:
// paste the store URLs, e.g. "https://apps.apple.com/app/id0000000000".
// While a URL is empty, its button reads "Coming soon" and links nowhere.
//
// Store rules (checked Dec 2026), for when the apps are live:
// - Apple: link with the official "Download on the App Store" badge only. Apple does not
//   allow its logo on your own button, nor changes to the badge; the badge licence covers
//   apps available for download (a separate "Pre-order" badge exists for pre-orders).
//   Badges: https://toolbox.marketingtools.apple.com/app-store/
// - Google: link with the official "Get it on Google Play" badge only; the Play icon may not
//   be used on your own button ("Pre-register" badge for pre-registration). Badges come from
//   Google's Partner Marketing Hub.
// Save them as src/assets/img/app-store-badge.svg and google-play-badge.svg: once a URL is
// set and its file is there, the build shows the official badge instead of the neutral button.
export const APP_STORE_URL = "";
export const GOOGLE_PLAY_URL = "";
// ---------------------------------------------------------------------------

export const site = {
  name: "Superior Ballistics",
  maker: "emafd",
  title: "Superior Ballistics · Ballistics calculator for iPhone and iPad",
  description:
    "Superior Ballistics is a precision ballistics calculator for iPhone and iPad: a full six-degree-of-freedom solver, range card presets, weather, reticle holds and analysis tools. Works offline, no account.",
  email: "support@emafd.com",
  links: {
    privacy: "https://emafd.com/ballistics/privacy/",
    support: "https://emafd.com/ballistics/support/",
    tutorials: "https://emafd.com/ballistics/superior-ballistics/tutorials/",
    eula: "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
    web: "https://ballistics.emafd.com/",
    openMeteo: "https://open-meteo.com/",
    ccby: "https://creativecommons.org/licenses/by/4.0/",
  },
};

export const nav = [
  { id: "features", label: "Features" },
  { id: "pro", label: "Free & Pro" },
  { id: "faq", label: "FAQ" },
  { id: "support", label: "Support" },
];

export const hero = {
  title: "Ballistics, solved in seconds.",
  lede: "A precision ballistics calculator for iPhone and iPad. Drop and drift for every distance, from a full six-degree-of-freedom solver.",
  // left, centre, right phones
  phones: [
    { img: "weather", alt: "Weather screen with the one-tap weather button and the wind dial" },
    { img: "solution", alt: "Solution screen: drop and drift at 500 m, with the range card below it" },
    { img: "bc", alt: "BC Calculator screen with two measured drops and the BC each one gives" },
  ],
};

export const facts = [
  { n: "6-DOF", t: "Full solver" },
  { n: "2,500+", t: "Factory loads" },
  { n: "Offline", t: "No account" },
  { n: "8", t: "Languages" },
];

// segmented control: each tab swaps the phone screen
export const tabs = [
  {
    id: "solution", label: "Solution", img: "solution",
    title: "Every distance, solved.",
    text: "Drop and drift for each row of your range card, in MRAD, MOA or turret clicks.",
    alt: "Solution screen with drop and drift and the range card",
  },
  {
    id: "equipment", label: "Equipment", img: "rifle",
    title: "Set up a rifle in six cards.",
    text: "Barrel, zero, bullet and scope saved together. Thousands of bullets built in, G1 and G7.",
    alt: "New rifle screen, barrel card with twist rate, twist direction and barrel length",
  },
  {
    id: "weather", label: "Weather", img: "weather",
    title: "Today's air, in one tap.",
    text: "Fetch the weather where you are, or type it. A wind dial you drag to the clock direction.",
    alt: "Weather screen with the position and weather button, azimuth of fire and the wind dial",
  },
  {
    id: "tools", label: "Tools", img: "group",
    title: "Check it against your data.",
    text: "Measure a group from a photo of the target. Work out your bullet's real BC from measured drops.",
    alt: "Group analysis screen measuring a five-shot group",
  },
];

export const forces = ["Gravity", "Drag", "Lift", "Wind", "Spin drift", "Coriolis"];

// bento cards under the big two (force breakdown, range card presets); icon = key in ICONS (build.mjs)
export const bento = [
  { icon: "eye", title: "Holds on your reticle", text: "Holdover marks drawn on your scope's reticle." },
  { icon: "box", title: "Find a load fast", text: "Point the camera at a box of ammunition." },
  { icon: "angle", title: "Shot angle", text: "Measured with the camera and the tilt sensor." },
  { icon: "lock", title: "Private", text: "No account, no ads. Data stays on your phone." },
  { icon: "offline", title: "Works offline", text: "Online only when you ask for the weather." },
  { icon: "share", title: "Export and share", text: "Send a rifle or a range card to another device." },
];

export const gallery = [
  { img: "solution", cap: "Solution", alt: "Solution screen" },
  { img: "rifle", cap: "New rifle", alt: "New rifle screen, barrel card" },
  { img: "weather", cap: "Weather", alt: "Weather screen with the wind dial" },
  { img: "group", cap: "Group analysis", alt: "Group analysis screen" },
  { img: "bc", cap: "BC Calculator", alt: "BC Calculator screen" },
];

export const pricesNote = "Prices in US dollars; they may vary by country. Pro is not on sale yet.";

export const tiers = [
  {
    name: "Free", tag: "Free download",
    note: "Until Pro arrives, everything in the app is free.",
    list: ["The full 6-DOF solver", "One rifle and one range card preset", "Three generic scopes", "Weather in one tap"],
  },
  {
    name: "Pro", tag: "Coming in a later update", featured: true,
    prices: [
      { price: "$4.99", per: "a month" },
      { price: "$49.99", per: "a year" },
      { price: "$99.99", per: "once, yours for good" },
    ],
    list: ["Unlimited rifles, presets and bullets", "Force breakdown and wind by segments", "Group analysis and BC Calculator", "The full scope library"],
  },
];

export const tutorials = [
  { id: "setup", img: "rifle", time: "1:48", title: "Getting started" },
  { id: "group-analysis", img: "group", time: "0:41", title: "Group analysis" },
  { id: "bc-calculator", img: "bc", time: "0:38", title: "BC Calculator" },
];

export const faq = [
  { q: "Is it free?", a: "Yes, the app is free to download, and for now everything in it is free. Pro, an optional upgrade for more rifles, the force breakdown and the tools, comes in a later update: $4.99 a month, $49.99 a year or $99.99 once (US prices)." },
  { q: "Does it need a connection?", a: "No. Everything is calculated on the phone. Only the weather button goes online." },
  { q: "Where is my data?", a: "Only on your device. No account and no uploads. Export a rifle or a range card to keep a copy." },
  { q: "Which devices?", a: "iPhone and iPad with iOS 16 or later. An Android version is on the way." },
  { q: "How do I get started?", a: `Open <b>Settings › Tutorials</b> in the app, or watch the <a href="${site.links.tutorials}" target="_blank" rel="noopener">short videos</a>.` },
];
