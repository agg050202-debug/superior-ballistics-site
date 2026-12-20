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
  { id: "easy", label: "Easy to use" },
  { id: "features", label: "Features" },
  { id: "tutorials", label: "Tutorials" },
  { id: "pricing", label: "Pricing" },
  { id: "faq", label: "FAQ" },
];

// hero carousel: screenshot name (src/assets/img/<name>-640.webp) and its caption
export const heroSlides = [
  { img: "solution", caption: "Every distance, solved", alt: "Solution screen: drop and drift at 500 m, with the range card below it" },
  { img: "bc", caption: "Your bullet's real BC", alt: "BC Calculator screen with two measured drops and the BC each one gives" },
  { img: "group", caption: "Groups measured from a photo", alt: "Group analysis screen: five shots marked on a photo of a paper target" },
  { img: "weather", caption: "Weather in one tap", alt: "Weather screen with the one-tap weather button and the wind dial" },
];

export const hero = {
  kicker: "Precision ballistics software",
  title: ["Precision,", "made simple."],
  lede: "A full six-degree-of-freedom solver that is easy to use. Drop and drift for every distance, in seconds.",
  points: ["Free until 1 January 2027", "No account", "Works offline"],
};

export const stats = [
  { n: "6", unit: "DOF", text: "Full solver, on the device" },
  { n: "2,500", unit: "+", text: "Factory loads built in" },
  { n: "6", unit: "effects", text: "Split out in every solution" },
  { n: "0", unit: "trackers", text: "No account, no ads" },
];

// "Easy to use": three steps
export const steps = [
  { n: "01", title: "Set up the rifle", text: "Six short cards. Pick a factory load or a bullet from the library." },
  { n: "02", title: "Enter the day", text: "Or tap once for the weather where you are." },
  { n: "03", title: "Read the card", text: "Drop and drift for every distance, in your turret's unit." },
];
export const easy = ["Interactive tutorials inside the app", "8 languages", "Works offline"];

// feature rows; media: list of screenshots, or "forces" for the drop curve and force breakdown
export const featureRows = [
  {
    code: "A",
    kicker: "Range card presets",
    title: "Save a range once. <em>Use it every time.</em>",
    points: ["The distances you shoot, saved as presets", "Every row solved at once", "Log a hit: the correction stays on the row"],
    imgs: ["rangecard"],
    alt: ["Close-up of a range card preset, Club range: drop and drift solved for 100, 200, 300 and 400 m"],
    media: "crop",
  },
  {
    code: "B",
    kicker: "Force breakdown",
    title: "See <em>why</em> it drops and drifts.",
    points: ["Every drop and drift split into its causes", "Velocity, energy, Mach and time of flight at any distance", "The trajectory from the side, from above and in 3D"],
    forces: ["Gravity", "Drag", "Lift", "Wind", "Spin drift", "Coriolis"],
    media: "forces",
  },
  {
    code: "C",
    kicker: "Tools",
    title: "Check it against <em>your own data</em>.",
    points: ["Group analysis: mark shots on a photo, get the group size", "BC Calculator: your bullet's real BC from measured drops"],
    imgs: ["group", "bc"],
    alt: ["Group analysis screen measuring a five-shot group", "BC Calculator screen with two drops typed in"],
  },
];

// small cards under the feature rows; icon = key in ICONS (build.mjs)
export const cards = [
  { icon: "layers", title: "Rifles, card by card", text: "Barrel, zero, bullet and scope saved together." },
  { icon: "card", title: "2,500+ loads", text: "Thousands of bullets, G1 and G7, or your own." },
  { icon: "cloud", title: "Weather in one tap", text: "Or type it. Wind dial or wind by segments." },
  { icon: "lock", title: "Private", text: "No account. Your data never leaves the phone." },
  { icon: "eye", title: "Holds on your reticle", text: "Holdover marks drawn on your scope's reticle." },
  { icon: "camera", title: "Camera tools", text: "Read an ammo box, measure the shot angle." },
];

export const tutorials = [
  { id: "setup", img: "rifle", time: "1:48", title: "Getting started" },
  { id: "group-analysis", img: "group", time: "0:41", title: "Group analysis" },
  { id: "bc-calculator", img: "bc", time: "0:38", title: "BC Calculator" },
];

export const plans = [
  { id: "free", name: "Free", price: "0", per: "forever", list: ["The full solver", "One rifle, one range card preset", "Three generic scopes"] },
  { id: "monthly", name: "Pro Monthly", price: "4.99", per: "a month", list: ["Unlimited rifles and presets", "Force breakdown and wind by segments", "Tools and the full scope library"] },
  { id: "yearly", name: "Pro Yearly", price: "49.99", per: "a year", badge: "Save 16%", featured: true, list: ["Everything in Pro", "About $4.17 a month"] },
  { id: "lifetime", name: "Pro Lifetime", price: "99.99", per: "once", list: ["Everything in Pro", "Pay once, no subscription"] },
];

// comparison table: [feature, free, pro]; true = included, false = not included, string = detail
export const compare = [
  ["Full 6-DOF solver, offline", true, true],
  ["Factory loads and bullet library", true, true],
  ["Rifles", "1", "Unlimited"],
  ["Range card presets", "1", "Unlimited"],
  ["Saved bullets", "3", "Unlimited"],
  ["Scopes", "3 generic", "Full library"],
  ["Force breakdown (Full detail)", false, true],
  ["Wind by segments", false, true],
  ["One-tap weather", "Weather", "Weather and position"],
  ["Group analysis and BC Calculator", false, true],
];

export const faq = [
  {
    q: "Is it free?",
    a: `Yes, with every feature, until ${site.paidFrom}. Then Free keeps the solver and one setup; Pro adds the rest.`,
  },
  {
    q: "Does it need a connection?",
    a: "No. Everything is calculated on the phone. Only the weather button goes online.",
  },
  {
    q: "Where is my data?",
    a: "Only on your device. No account, no uploads. Export a rifle or a range card to keep a copy.",
  },
  {
    q: "Which devices?",
    a: "iPhone and iPad with iOS 16 or later, in 8 languages.",
  },
  {
    q: "How do I restore or cancel Pro?",
    a: "Settings › Superior Ballistics Pro › Restore purchases. Cancel in your Apple Account subscriptions.",
  },
];
