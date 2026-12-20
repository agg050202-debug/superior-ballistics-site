// Every word on the site. Facts come from the app's App Store texts, PRO-TIER.md,
// SUBSCRIPTION-SETUP.md and the published support and privacy pages on emafd.com.

// ---------------------------------------------------------------------------
// THE ONE LINE TO FILL IN when the app is live on the App Store:
// paste the app's App Store URL, e.g. "https://apps.apple.com/app/id0000000000".
// While it is empty, every store button reads "Coming soon" and links nowhere.
export const APP_STORE_URL = "";
// ---------------------------------------------------------------------------

export const site = {
  name: "Superior Ballistics",
  maker: "emafd",
  title: "Superior Ballistics · Precision ballistics for iPhone and iPad",
  description:
    "Superior Ballistics is precision ballistics software for iPhone and iPad: a full six-degree-of-freedom solver, range cards, rifle and ammunition data, weather and analysis tools. Works offline, no account, your data stays on your device.",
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
  paidFrom: "1 January 2027",
};

export const nav = [
  { id: "features", label: "Features" },
  { id: "how", label: "How it works" },
  { id: "tutorials", label: "Tutorials" },
  { id: "pricing", label: "Pricing" },
  { id: "faq", label: "FAQ" },
];

// hero carousel: screenshot name (src/assets/img/<name>-640.webp) and its caption
export const heroSlides = [
  { img: "solution", caption: "Drop and drift for every distance", alt: "Solution screen: drop and drift at 500 m, with the range card below it" },
  { img: "bc", caption: "Work out your bullet's real BC", alt: "BC Calculator screen with two measured drops and the BC each one gives" },
  { img: "group", caption: "Measure a group from a photo", alt: "Group analysis screen: five shots marked on a photo of a paper target" },
  { img: "weather", caption: "Wind and weather, accounted for", alt: "Weather screen with the one-tap weather button and the wind dial" },
];

export const hero = {
  kicker: "Precision ballistics software",
  lede: "A full six-degree-of-freedom solver in your pocket. Superior Ballistics turns your rifle, your load and the day's conditions into the drop and drift for every distance on your range card.",
  points: ["Free until 1 January 2027", "No account", "Works offline"],
};

export const stats = [
  { n: "6", unit: "DOF", text: "a full six-degree-of-freedom solver, running on the device" },
  { n: "2,500", unit: "+", text: "factory loads built in, and thousands of bullets, G1 and G7" },
  { n: "8", unit: "languages", text: "English, Spanish, French, Italian, German, Portuguese, Russian, Hebrew" },
  { n: "0", unit: "trackers", text: "no account, no ads, no analytics; your data stays on your device" },
];

export const featureRows = [
  {
    code: "A",
    kicker: "Firing solutions",
    title: "Drop and drift for <em>every distance</em> on your range card.",
    text: "Each row of the range card gets its solution, in MRAD or MOA or in clicks of your turret. Open any distance for the full picture.",
    points: [
      "Drop and drift in MRAD, MOA or turret clicks",
      "Full detail: velocity, energy, Mach, time of flight, angle of fall, spin",
      "Drift and drop split into wind, spin drift, Coriolis, gravity, drag and lift",
      "The trajectory from the side, from above and in 3D",
    ],
    imgs: ["solution"],
    alt: ["Solution screen of Superior Ballistics with drop, drift and the range card"],
  },
  {
    code: "B",
    kicker: "Rifles and ammunition",
    title: "Your equipment, <em>card by card</em>.",
    text: "Each rifle is saved with its barrel, zero, bullet and sight together, set up in six short cards.",
    points: [
      "More than 2,500 factory loads and thousands of bullets built in, G1 and G7",
      "Or create your own bullet from scratch",
      "Point the camera at a box of ammunition to find it in the lists",
      "Export a rifle or a range card to keep it or share it",
    ],
    imgs: ["rifle"],
    alt: ["New rifle screen, barrel card with twist rate, twist direction and barrel length"],
  },
  {
    code: "C",
    kicker: "Wind and weather",
    title: "The air the projectile <em>actually flies</em> through.",
    text: "Type the conditions or fetch today's weather where you are in one tap. Zero in one set of conditions, shoot in another: the app corrects for it.",
    points: [
      "Temperature, station pressure, humidity, altitude and shot angle",
      "A wind dial you drag to the clock direction, or wind by segments along the flight",
      "Latitude and azimuth of fire for Coriolis, with the phone's compass",
      "The shot angle measured with the camera and the tilt sensor",
    ],
    imgs: ["weather"],
    alt: ["Weather screen with the position and weather button, azimuth of fire and the wind dial"],
  },
  {
    code: "D",
    kicker: "Analysis tools",
    title: "Check the model <em>against your own data</em>.",
    text: "Two tools for the bench and the range, both working from what you measured.",
    points: [
      "Group analysis: mark your shots on a photo of the target and measure the group",
      "BC Calculator: work out a bullet's BC from its muzzle velocity and measured drops",
    ],
    imgs: ["group", "bc"],
    alt: ["Group analysis screen measuring a five-shot group", "BC Calculator screen with two drops typed in"],
  },
];

// small cards under the feature rows; icon = key in ICONS (build.mjs)
export const cards = [
  { icon: "card", title: "Range cards and hits", text: "Save range cards with the distances you shoot. Log a hit in one tap, with what was dialled; the correction that worked stays on that row of the card." },
  { icon: "layers", title: "Holds on your reticle", text: "Holdover marks drawn on your scope's reticle. Hold the drift yourself or dial it, and the reticle shows the rest." },
  { icon: "lock", title: "Private by design", text: "No account, no ads, no tracking. Your rifles, range cards and hits stay on your device and are never uploaded." },
  { icon: "offline", title: "Works offline", text: "Every calculation runs on the device. The app goes online only when you ask it for the weather." },
  { icon: "play", title: "Interactive tutorials", text: "Settings › Tutorials walks you through the app itself, step by step, with no connection needed." },
  { icon: "globe", title: "Eight languages", text: "English, Spanish, French, Italian, German, Portuguese, Russian and Hebrew, on iPhone and iPad." },
];

export const steps = [
  { n: "01", title: "Set up the rifle", text: "Six short cards: name, barrel, zero, bullet, its details and the scope. Pick a factory load or a bullet from the library, or make your own." },
  { n: "02", title: "Enter the day", text: "Temperature, pressure, humidity, altitude, wind and shot angle. Or tap once to fetch the weather where you are." },
  { n: "03", title: "Read the range card", text: "Drop and drift for each distance you shoot, in the unit of your turret. Log a hit and the correction stays on the card." },
];

export const tutorials = [
  { id: "setup", img: "rifle", time: "1:48", title: "Set up Equipment, Weather, the Range Card and the Solution", text: "A new rifle in six cards, then the weather, a Range Card and the solution." },
  { id: "group-analysis", img: "group", time: "0:41", title: "Group analysis", text: "Mark the shots on a photo of the target and measure the group." },
  { id: "bc-calculator", img: "bc", time: "0:38", title: "BC Calculator", text: "Work out a bullet's BC from its muzzle velocity and measured drops." },
];

export const plans = [
  {
    id: "free", name: "Free", price: "0", per: "forever", note: "The solver and one complete setup.",
    list: ["Firing solutions for every distance", "One rifle and one range", "Three saved bullets", "Three generic scopes", "Weather in one tap"],
  },
  {
    id: "monthly", name: "Pro Monthly", price: "4.99", per: "a month", note: "Every Pro feature, renews monthly.",
    list: ["Everything in Free", "Unlimited rifles, ranges and bullets", "Full detail and wind by segments", "Full scope library", "Group analysis and BC Calculator"],
  },
  {
    id: "yearly", name: "Pro Yearly", price: "49.99", per: "a year", note: "About $4.17 a month, renews yearly.", badge: "Save 16%", featured: true,
    list: ["Everything in Free", "Unlimited rifles, ranges and bullets", "Full detail and wind by segments", "Full scope library", "Group analysis and BC Calculator"],
  },
  {
    id: "lifetime", name: "Pro Lifetime", price: "99.99", per: "once", note: "Pay once, Pro for good. Does not renew.",
    list: ["Everything in Pro", "One payment, no subscription", "Restored on a new device with your Apple Account"],
  },
];

// comparison table: [feature, free, pro]; true = included, false = not included, string = detail
export const compare = [
  ["Firing solutions for every distance on the range card", true, true],
  ["Six-degree-of-freedom solver, offline on the device", true, true],
  ["Factory loads and bullet library, G1 and G7", true, true],
  ["Rifles", "1", "Unlimited"],
  ["Ranges (range card presets)", "1", "Unlimited"],
  ["Saved bullets", "3", "Unlimited"],
  ["Scopes", "3 generic scopes", "Full scope library"],
  ["Full detail of any distance", false, true],
  ["Wind by segments along the flight", false, true],
  ["One-tap position and weather", "Weather", "Weather, position, altitude and azimuth"],
  ["Group analysis and BC Calculator", false, true],
  ["Logged hits, exports and interactive tutorials", true, true],
  ["No account, no ads, no tracking", true, true],
];

export const faq = [
  {
    q: "Is Superior Ballistics free?",
    a: `Until ${site.paidFrom} the app is free, with every feature open. From then on, Free keeps the solver and one complete setup, and Pro adds the rest: by the month (US$4.99), by the year (US$49.99) or once for good (US$99.99). The App Store shows the price in your currency.`,
  },
  {
    q: "Does the app need an internet connection?",
    a: "No. Every calculation is done on your device. The only feature that goes online is <b>Get my position and weather</b>, which asks a weather service for the current conditions where you are. Without a connection, type the temperature, pressure, humidity and wind yourself.",
  },
  {
    q: "Where is my data?",
    a: "Your rifles, bullets, range cards, logged hits and photos are stored only on your device; we have no copy. They are included in your device's iCloud or computer backup if you use one. Export Rifle and the range card's own menu let you keep a copy or move it to another device.",
  },
  {
    q: "How do I get started?",
    a: `Open <b>Settings › Tutorials</b> in the app. The interactive tutorials take you through setting up your rifle, bullet and scope, the weather, the range card and the reticle. There are also <a href="${site.links.tutorials}" target="_blank" rel="noopener">short videos</a>.`,
  },
  {
    q: "The numbers do not match what I see at the range.",
    a: "A calculator is only as good as its inputs. Check the muzzle velocity measured with your rifle, the bullet's ballistic coefficient, the zero distance, the scope height and the click value of your turret, and use the conditions of the day. When you log a hit from the range card, the correction that worked is kept on that row. Always confirm your data on the range.",
  },
  {
    q: "How do I restore, manage or cancel Pro?",
    a: "Pro is bought through the App Store with your Apple Account. On a new device, or after reinstalling, open <b>Settings › Superior Ballistics Pro</b> and tap <b>Restore purchases</b>. To change or cancel a subscription, open the device's Settings, tap your name, then Subscriptions. Payments and refunds are handled by Apple.",
  },
  {
    q: "Which devices does it run on?",
    a: "iPhone and iPad with iOS 16 or later. The app is available in English, Spanish, French, Italian, German, Portuguese, Russian and Hebrew.",
  },
  {
    q: "Is there a version for the web?",
    a: `Yes: a web calculator runs in any browser at <a href="https://ballistics.emafd.com/" target="_blank" rel="noopener">ballistics.emafd.com</a>, by the same team.`,
  },
];
