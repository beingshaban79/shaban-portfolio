/* ==========================================================================
 *  PROJECTS — this is the only file you need to edit to add your work.
 * ==========================================================================
 *
 *  HOW TO ADD A PROJECT
 *
 *  1. Drop screenshots in:  public/projects/<slug>/01.png, 02.png, ...
 *     Portrait Android screenshots (1080x2412) fit the frame exactly — they
 *     get wrapped in an Android device mockup automatically, so don't
 *     pre-frame them yourself.
 *
 *  2. Copy the TEMPLATE block below, paste it into the `projects` array,
 *     and fill it in.
 *
 *  3. Demo videos: leave `video` as null for now. When you have footage,
 *     set `video: "/projects/<slug>/demo.mp4"` — the player slot is already
 *     built into the card, so nothing else changes.
 *
 *  Anything you leave as "[ADD ...]" renders a visible amber "Needs content"
 *  badge on the card, so unfinished entries are obvious in the page itself.
 *
 *  Each project carries a `track` ("Product Work" / "Client Work" / "Personal").
 *  It isn't shown as a badge — it's there so the section can be split into
 *  headed groups later. See the note at the bottom of this file.
 * ------------------------------------------------------------------------- */

/**
 * Which body of work a project belongs to.
 *
 * Not rendered as a badge — it exists so the Projects section can be split into
 * separate groups ("Product Work", then "Client Work") once there's enough in
 * each to justify it. See the note at the bottom of this file.
 *
 *   "Product Work" — built as part of a company's product team (Astapor, Raytech)
 *   "Client Work"  — freelance, direct clients
 *   "Personal"     — own projects, open source
 *
 * Optional: a project with no `track` yet simply isn't assigned to a group.
 */
export type WorkTrack = "Product Work" | "Client Work" | "Personal";

export type Platform = "iOS" | "Android" | "Web" | "Tablet";

/**
 * How a screenshot is framed. "phone" (default) is the portrait phone mockup;
 * "browser" and "tablet" are landscape frames for websites, web admin panels
 * and tablet apps. Landscape captures should be 16:10 (1440×900 / 1280×800).
 */
export type ScreenFrame = "phone" | "browser" | "tablet";

/**
 * Which group a project is listed in on the page.
 *   "mobile"    — mobile apps and games (phone-card grid). The default.
 *   "fullstack" — web apps and multi-part systems (admin panels, APIs, POS),
 *                 shown in their own section with wide case-study cards.
 */
export type ProjectCategory = "mobile" | "fullstack";

export type Project = {
  slug: string;
  name: string;
  /** One line, shown on the card. Keep it under ~90 characters. */
  pitch: string;
  /** Full description, shown in the detail dialog. 1–3 short paragraphs. */
  description: string[];
  /** Be explicit about what you actually did — recruiters care about this. */
  role: string;
  /** Omit when the owning company isn't confirmed yet. */
  track?: WorkTrack;
  /** Section the project is listed in. Defaults to "mobile". */
  category?: ProjectCategory;
  platforms: Platform[];
  tech: string[];
  /** Company or "Freelance" / "Personal". */
  context: string;
  year: string;
  /**
   * Screenshot paths relative to /public. Rendered in Android device frames.
   * Leave empty and the card shows a "screenshots coming" placeholder.
   */
  screenshots: { src: string; alt: string; frame?: ScreenFrame }[];
  /** Default frame for this project's screenshots (each shot can override). */
  frame?: ScreenFrame;
  /** Text in the browser frame's address pill, e.g. "visaonecanada.com". */
  browserLabel?: string;
  /**
   * Shown on the empty phone frame when `screenshots` is empty. Use it when
   * capture is impossible rather than merely pending — a private messenger that
   * sets FLAG_SECURE will never have screenshots, and "coming soon" would be a
   * promise that can't be kept. Leave undefined for work that just hasn't been
   * captured yet; that falls back to "Screenshot coming soon".
   */
  screenshotNote?: string;
  /**
   * The screenshots are finished store graphics that already include their own
   * device frame and captions (taken from the Play Store / App Store listing).
   * They render as plain rounded 9:16 cards instead of inside the phone mockup.
   */
  storeGraphics?: boolean;
  /** Height ÷ width of those store graphics, when they aren't 9:16 (e.g. 2796 / 1290). */
  storeGraphicsAspect?: number;
  /** Set once you have footage — see step 3 above. */
  video: string | null;
  links: {
    appStore?: string;
    playStore?: string;
    live?: string;
    github?: string;
  };
  /** Optional: 1–3 outcome bullets. Use real numbers or leave it out. */
  highlights?: string[];
  /** Pins the project to the front of the grid. */
  featured?: boolean;
  /**
   * Marks the app as shipped and in customers' hands, which earns the "Live"
   * badge on the card.
   *
   * A store link implies this and is the better signal — a visitor can click
   * it. Set this flag only when the app really is public but the listing URL
   * isn't available to link, so "Live" doesn't depend on having a link.
   */
  live?: boolean;
};

/* --------------------------------------------------------------------------
 *  TEMPLATE — copy this, don't edit it in place.
 * --------------------------------------------------------------------------
 *
 *  {
 *    slug: "my-app",
 *    name: "My App",
 *    pitch: "A one-line description of what it does and who it's for.",
 *    description: [
 *      "What the product is and the problem it solves.",
 *      "The interesting technical part — what was hard and how you handled it.",
 *    ],
 *    role: "Built from scratch — architecture, all screens, Firebase integration, store release.",
 *    track: "Product Work",   // or "Client Work" / "Personal"
 *    platforms: ["iOS", "Android"],
 *    tech: ["React Native (Expo)", "Firebase", "RevenueCat"],
 *    context: "Astapor Technologies",
 *    year: "2025",
 *    screenshots: [
 *      { src: "/projects/my-app/01.png", alt: "Onboarding screen" },
 *      { src: "/projects/my-app/02.png", alt: "Home feed" },
 *    ],
 *    video: null,
 *    links: { playStore: "https://play.google.com/store/apps/details?id=..." },
 *    highlights: ["Cut cold-start time from 4.2s to 1.1s"],
 *    featured: true,
 *  },
 *
 * -------------------------------------------------------------------------- */

export const projects: Project[] = [
  {
    slug: "tapy-aman",
    name: "Tapy Aman",
    pitch:
      "Safety companion for a GPS smartwatch: live location, geofencing, SOS and wearable readings for caregivers.",
    description: [
      "A companion app for a GPS smartwatch worn by elderly users and people of determination, built for the family members and caregivers watching over them. The app is the caregiver's window onto the device: where the wearer is right now, whether the watch is online, its battery and GPS status, and the last reading it sent.",
      "The centre of the app is a live map with the watch's position and connection state, paired with a geofence manager — named zones with an adjustable radius from 1m to 5km, each set to fire on entry, exit or both. Crossings land in an alert log as plain statements a worried relative can read at a glance: the user has left the Home zone, at this time. Fall detection and SOS alerts come through the same path.",
      "It also fronts the watch's own controls — SOS and admin numbers, phone book, fall sensitivity, GPS upload interval, remote restart and power off, video call — which means the app is a control surface for a device rather than a self-contained product. And it surfaces what the watch reports: pulse, blood pressure, oxygen, steps, distance, calories, shown against reference ranges.",
      "That last part carried the strictest constraint on the whole build. Tapy Aman is explicitly not a medical device: it measures nothing, analyses nothing and diagnoses nothing. Every figure on screen is passed through from the wearable, and the app cannot function without one. Presenting health-adjacent numbers without implying diagnosis — and keeping that line intact through store review on both platforms — shaped how those screens are worded and framed.",
      "Live on both stores under Tapy Tech, a UAE hardware brand that sells the Aman smart safety watch the app pairs with. Ongoing engagement, over a year in: Arabic support with right-to-left layout shipped recently, and in-app purchases and further API integration are in progress.",
    ],
    role:
      "Sole frontend developer on an ongoing client engagement — I build and maintain the React Native application on my own: the live tracking map and device status, the geofence manager, the alert log, the wearable data screens, and the device control functions, shipped through App Store Connect and Play Console on both platforms. Recently delivered Arabic localisation with right-to-left layout. The wearable platform and its API are the client's; the app is mine.",
    track: "Client Work",
    platforms: ["iOS", "Android"],
    tech: [
      "React Native",
      "Google Maps",
      "Geofencing",
      "Real-time location tracking",
      "Wearable device API",
      "Push notifications",
      "Arabic / RTL localisation",
    ],
    context: "Tapy Tech",
    year: "2025 – Present",
    screenshots: [
      { src: "/projects/tapy-aman/01-splash.webp", alt: "Tapy Aman splash screen" },
      { src: "/projects/tapy-aman/02-sign-in.webp", alt: "Sign-in screen for Tapy Aman" },
      { src: "/projects/tapy-aman/03-live-map-and-device-status.webp", alt: "Home screen with the wearer's live position on a map and a device card showing online state, battery, GPS time and speed" },
      { src: "/projects/tapy-aman/04-device-functions.webp", alt: "Device functions including video chat, SOS and admin numbers, fall sensitivity, upload interval, remote restart and power off" },
      { src: "/projects/tapy-aman/05-wearable-readings.webp", alt: "Readings passed through from the wearable — heart rate and blood pressure — shown against reference ranges" },
      { src: "/projects/tapy-aman/06-activity.webp", alt: "Activity screen with a step ring against a daily goal plus distance and calories" },
      { src: "/projects/tapy-aman/07-geofences.webp", alt: "Geofence list showing named zones and their radius" },
      { src: "/projects/tapy-aman/08-add-geofence.webp", alt: "Add geofence form with entry, exit or both triggers, a radius slider from 1m to 5km, and map location picking" },
      { src: "/projects/tapy-aman/09-geofence-alerts.webp", alt: "Alert log of geofence crossings written in plain language with timestamps" },
    ],
    featured: true,
    video: null,
    links: {
      playStore: "https://play.google.com/store/apps/details?id=com.tapy.app",
      // Region-neutral: Apple redirects to the viewer's own storefront.
      appStore: "https://apps.apple.com/app/tapy-aman/id6747520147",
    },
  },
  {
    slug: "pixlush",
    name: "PixLush — AI Photo Editor",
    pitch:
      "A full photo editor that runs on your phone, plus AI tools, photo-to-video motion and collages. Live on the App Store.",
    description: [
      "PixLush started life as Lumo and has grown into a full product. It's two things in one app: a complete photo editor that works entirely on the phone, and a set of AI tools for the jobs a phone can't do by itself. You can open it and start editing with no account at all.",
      "The on-device editor covers filters and templates, light and colour adjustments, portrait retouching, crop with ready-made social sizes, stickers with blend modes, text, frames, drawing and double exposure. Background removal, blur and colour run on a model that lives on the device, and cut-outs export as transparent PNGs. Batch editing applies one look to up to 30 photos at once, collages lay out two to six photos in one picture, and Looks turn an edit into a short code someone else can paste to get the exact same result.",
      "The AI side lets you describe a change in plain words, erase or replace anything you paint over, create an image from a description, restyle a photo as film, watercolour or anime, turn one selfie into an avatar, change outfits, write captions and upscale small photos. Version 1.1 added Motion, which turns a photo into a six-second video. Video generation runs through a server-side function that also takes the payment, so the daily limits can't be bypassed from the phone. These are the only features that send anything off the phone, and only after the user agrees in an in-app consent step.",
      "Two smaller systems keep the app feeling alive without updates. Seasonal sticker packs for 34 festivals across many communities appear on their own, with moving dates such as Eid, Diwali and Lunar New Year calculated in the app for every year up to 2040. And an invite-a-friend link gives both people free AI edits, with the reward granted on the server.",
      "Keeping most of the work on the device was the core decision. Everyday edits are instant and free, and AI calls are saved for the edits that really need them, which keeps running costs under control on a weekly subscription.",
    ],
    role:
      "Built the app in React Native and Expo: the full editing UI and tools, the on-device background removal and batch pipeline, collages, the Looks share codes, the AI features and their consent flow, the Motion video pipeline and its Cloud Functions, the seasonal sticker engine, invite-a-friend referrals, the free and Pro tiers with subscriptions, and both App Store releases.",
    track: "Product Work",
    platforms: ["iOS"],
    tech: [
      "React Native",
      "Expo",
      "On-device ML (background removal)",
      "Generative AI image editing",
      "AI photo-to-video",
      "Firebase (Auth, Firestore, Cloud Functions)",
      "Batch processing",
      "Referral links",
      "Subscriptions (in-app purchases)",
      "App Store release",
    ],
    context: "Astapor Technologies",
    year: "2026",
    screenshots: [
      { src: "/projects/pixlush/00-splash.webp", alt: "PixLush splash screen with the app icon" },
      { src: "/projects/pixlush/01-studio-home.webp", alt: "Studio home with the Motion effects banner, the Just ask prompt and tools for creating images, erasing objects, editing and collages" },
      { src: "/projects/pixlush/02-motion-effects.webp", alt: "Editor AI panel with Motion selected, offering to turn the photo of a lakeside cabin into a six-second video" },
      { src: "/projects/pixlush/03-ai-avatars.webp", alt: "AI Avatars on a portrait, turning one selfie into a 3D character, anime, comic hero or oil portrait" },
      { src: "/projects/pixlush/04-background-blur.webp", alt: "On-device background blur on a portrait with a strength slider and colour and cut-out options" },
      { src: "/projects/pixlush/05-filter-templates.webp", alt: "Filter tab with meme, caption, poster, instant and other templates applied to a photo" },
      { src: "/projects/pixlush/06-seasonal-stickers.webp", alt: "Sticker tab showing the seasonal Thanksgiving pack first, plus a Double exposure option" },
      { src: "/projects/pixlush/07-collage.webp", alt: "Collage screen with three photos in a top-plus-two layout and choices for photo count, layout and canvas shape" },
      { src: "/projects/pixlush/08-batch.webp", alt: "Batch screen applying the Clean look to six selected photos, processed on the phone" },
      { src: "/projects/pixlush/09-create-an-image.webp", alt: "Create an image screen with a written prompt, recent prompts, ideas and shape choices" },
    ],
    video: null,
    links: {
      // Region-neutral: Apple redirects to the viewer's own storefront.
      appStore: "https://apps.apple.com/app/pixlush-ai-photo-editor/id6805793117",
    },
  },
  {
    slug: "waykin",
    name: "Waykin — Wake Up Alarm Clock",
    pitch:
      "A mission alarm clock that keeps ringing until you solve a quick wake-up task. Live on the App Store.",
    description: [
      "Waykin is an alarm clock for people who sleep through everything. When it rings, it won't stop until you finish a short wake-up mission: solve a few math problems, find and photograph an object, shake the phone, do push-ups in front of the camera or read a line out loud. Up to three missions can be stacked, each with its own difficulty, so by the time the alarm is off you're actually awake.",
      "The hard part was an alarm that rings on time when the app is closed, the phone is locked or on silent. I wrote a native Expo module for it. On iOS 26 it schedules through Apple's new AlarmKit, on iOS 17 to 25 it falls back to a chain of time-sensitive notifications, and on Android it uses AlarmManager with a foreground ring service. A wake-up check a few minutes after the mission, shown as a Live Activity on the lock screen, makes sure you don't fall back asleep.",
      "All 15 missions run on the phone. A second native module handles the camera missions, using Apple's Vision framework on iOS and Google ML Kit on Android for object labels, barcode scanning and pose-based rep counting, and Read Aloud uses on-device speech recognition. No photo, video or audio ever leaves the device, and the app has no ads and no tracking.",
      "Around the alarm sit Night mode with sleep sounds and sleep tracking, Insights with streaks, an on-time rate, a wake-up time chart, a weekly report and badges, custom recorded alarm sounds, and light and dark themes. Every install works with no sign-up; an optional email account backs progress up to Firebase. Pro is a weekly or monthly subscription, with a 7-day free trial on monthly.",
    ],
    role:
      "Built from scratch, starting with the product brief and a clickable prototype: all screens and animations, the two native Expo modules in Swift and Kotlin (alarm engine and on-device vision), the 15 missions, Night mode, Insights and badges, the guest-first Firebase account and backup, RevenueCat subscriptions with free-plan limits, and the App Store release.",
    track: "Product Work",
    platforms: ["iOS"],
    tech: [
      "React Native (Expo, bare workflow)",
      "TypeScript",
      "Custom native modules (Swift & Kotlin)",
      "AlarmKit & Live Activities",
      "On-device ML (Apple Vision, ML Kit)",
      "On-device speech recognition",
      "Firebase (Auth, Firestore, Cloud Messaging)",
      "RevenueCat",
      "Reanimated",
    ],
    context: "Astapor Technologies",
    year: "2026",
    screenshots: [
      { src: "/projects/waykin/00-splash.webp", alt: "Waykin splash screen with the sun-clock logo and wordmark" },
      { src: "/projects/waykin/01-alarms.webp", alt: "Alarms home with a countdown to the next alarm, a Night mode button and two alarms with their missions" },
      { src: "/projects/waykin/02-alarm-editor.webp", alt: "Alarm editor with a time wheel, weekday repeat, a label and three stacked wake-up missions" },
      { src: "/projects/waykin/03-choose-missions.webp", alt: "Choose missions screen with Math, Shake and Push-ups selected in order, among Object Hunt, Sky Snap, Make Your Bed and more" },
      { src: "/projects/waykin/04-alarm-ringing.webp", alt: "Ringing alarm with the mascot, the missions needed to turn it off, a Start mission button and a limited snooze" },
      { src: "/projects/waykin/05-math-mission.webp", alt: "Math mission with a multiplication problem, a number pad and a note that the alarm rings again if idle" },
      { src: "/projects/waykin/06-wake-up-success.webp", alt: "Wake-up success screen with a 22-day streak, missions done, time to get up and snoozes used" },
      { src: "/projects/waykin/07-insights.webp", alt: "Insights with day streak, best streak, on-time rate, a weekly report and a wake-up time chart" },
      { src: "/projects/waykin/08-night-mode.webp", alt: "Night mode with a large clock, the next alarm, sleep tracking and sleep sounds such as rain and brown noise" },
      { src: "/projects/waykin/09-paywall.webp", alt: "Waykin Pro paywall listing all 15 missions and unlimited alarms, with monthly and weekly plans and a 7-day free trial" },
    ],
    video: null,
    links: {
      // Region-neutral: Apple redirects to the viewer's own storefront.
      appStore: "https://apps.apple.com/app/waykin-wake-up-alarm-clock/id6831490585",
    },
  },
  {
    slug: "astafood-pos",
    category: "fullstack",
    name: "AstaFood POS — Restaurant Point of Sale",
    pitch:
      "A full restaurant POS: a React Native tablet app for staff, a web admin for owners, and a Laravel API, running on the restaurant's own PC.",
    description: [
      "A point-of-sale system for restaurants, built as three parts on one database: a React Native tablet app that cashiers and waiters take orders on, a web admin panel for owners and managers, and a Laravel API behind both. It runs on the restaurant's own PC over the local Wi-Fi, so orders, printing and payments keep working when the internet is down.",
      "On the tablet, staff sign in with a PIN, open the business day and take dine-in, takeaway or delivery orders with sizes, add-ons and deals. Orders can be held, sent to the kitchen and printed straight to thermal printers over the network (ESC/POS over raw TCP, no print server), then closed and paid with a receipt and a cash-drawer kick. The day ends with a Z-report.",
      "The admin panel covers the menu with a recipe editor, deals, inventory that is deducted automatically from recipes whenever an order is sent, edited or voided, the floor plan with live table status, customers, riders, staff roles and PINs, day close, and reports by order type, hour, category and staff with CSV export. It handles several restaurants and branches, and AI Predictions suggests what to push today from the restaurant's own sales: top sellers, best days, event favourites and rising items, worked out on the PC with nothing sent out.",
      "Getting it into real restaurants shaped the latest stretch of work: a Windows installer that sets up the whole server in one go and activates with a one-time licence key checked by a Cloudflare Worker, menu import from the restaurant's online-ordering platform, prepared language packs so the tablet can run in other languages such as Italian while offline, and a product website.",
    ],
    role:
      "Designed and built the system end to end: the MySQL schema, the Laravel API and its business rules (order states, stock deduction, totals, roles), the web admin, the React Native tablet app with direct printer support, AI Predictions, the Windows installer and licence activation, and the product website. A teammate contributed to the multi-language work.",
    track: "Product Work",
    platforms: ["Tablet", "Android", "Web"],
    tech: [
      "React Native (Expo)",
      "TypeScript",
      "PHP",
      "Laravel",
      "MySQL",
      "REST API design",
      "Blade, Tailwind & Alpine.js",
      "ESC/POS thermal printing",
      "Role-based auth",
      "Offline-first (local network)",
      "Windows installer & licensing",
      "Figma",
    ],
    context: "Astapor Technologies",
    year: "2025 – Present",
    frame: "browser",
    browserLabel: "AstaFood Admin",
    screenshots: [
      { src: "/projects/astafood-pos/01-admin-sign-in.webp", alt: "Admin panel sign-in for owners and managers, with a language switcher" },
      { src: "/projects/astafood-pos/02-admin-dashboard.webp", alt: "Admin dashboard with today's revenue, orders, average order value, items sold, a revenue-by-order-type chart and live floor status" },
      { src: "/projects/astafood-pos/03-admin-menu.webp", alt: "Menu manager with category tiles, deals and item cards with photos, prices and edit controls, plus menu import and ingredient sync" },
      { src: "/projects/astafood-pos/04-admin-inventory.webp", alt: "Inventory with stock counts, low and out-of-stock filters, unit, on-hand, par level, cost per unit and restock actions" },
      { src: "/projects/astafood-pos/05-admin-floor-plan.webp", alt: "Floor plan editor across three floors with free, occupied and reserved tables that can be added, moved and resized" },
      { src: "/projects/astafood-pos/06-admin-reports.webp", alt: "Reports with revenue, checks, service charge, VAT and discounts, revenue by order type and by hour, and CSV export" },
      { src: "/projects/astafood-pos/07-admin-ai-predictions.webp", alt: "AI Predictions listing top sellers and top items by revenue from the branch's own sales in the last 30 days" },
    ],
    video: null,
    links: {},
  },
  {
    slug: "visaone-canada",
    category: "fullstack",
    name: "VisaOne Canada — Immigration Website Redesign",
    pitch:
      "A redesign prototype for a Canadian immigration consultancy: guided pathways, a two-minute assessment and online booking.",
    description: [
      "A clickable redesign prototype for VisaOne Canada, a licensed immigration consultancy in Mississauga. The old WordPress site had 66 pages written years ago, a 172-field assessment form and no clear next step, so visitors left before getting in touch. The new design is built around one rule: every page ends in one of three actions, which are start the free assessment, book a consultation, or call and WhatsApp.",
      "The home page opens with a goal picker (\"What brings you to Canada?\") that sends people straight to the right pathway. The assessment is cut down to five short steps with only six required fields, and booking takes three steps with time slots shown in the visitor's own time zone. A services hub with search and goal filters links to 14 program pages, from Express Entry and provincial programs to study, work, family sponsorship and citizenship, all generated from one template.",
      "It is designed mobile-first at 375px, with a bottom bar for Call, WhatsApp and Book on phones, and built to be found by search engines and AI answers: static pages, schema and FAQ markup, short \"In short\" answer boxes, a sitemap, llms.txt, and a redirect map so the old site's 66 URLs keep their search value. Before designing, I audited the live site page by page, checked the consultant's licence on the official register, and updated the content for this year's immigration rule changes.",
    ],
    role:
      "Designed and built the prototype: the audit of the old site and the requirements checklist, the design system and every page, the assessment and booking flows, the 14 program pages, site search, the SEO and AI-search setup, the redirect map, and a scripted demo video for the client review.",
    track: "Client Work",
    platforms: ["Web"],
    tech: [
      "Astro",
      "TypeScript",
      "Custom CSS design system",
      "Mobile-first responsive design",
      "SEO & structured data",
      "AI search (llms.txt)",
      "Headless Chrome automation",
    ],
    context: "Astapor Technologies",
    year: "2026",
    frame: "browser",
    browserLabel: "visaonecanada.com",
    screenshots: [
      { src: "/projects/visaone-canada/01-home.webp", alt: "Home page hero, Find your best way to Canada, with a goal picker asking what brings you to Canada and a licensed consultant badge" },
      { src: "/projects/visaone-canada/02-services.webp", alt: "Pathways section with photo cards for study, work, permanent residence and visiting Canada" },
      { src: "/projects/visaone-canada/03-free-assessment.webp", alt: "Free assessment, step one of five, choosing a goal, with a live profile summary beside the form" },
      { src: "/projects/visaone-canada/04-book-consultation.webp", alt: "Book a consultation, step one of three, choosing a free discovery call or a full consultation" },
      { src: "/projects/visaone-canada/05-services-hub.webp", alt: "Services hub with a search box and goal filters over all immigration programs" },
      { src: "/projects/visaone-canada/06-express-entry.webp", alt: "Express Entry program page with an In short answer box, key facts and calls to action" },
      { src: "/projects/visaone-canada/07-contact.webp", alt: "Contact hub with call, WhatsApp, booking and email options and the office hours" },
      { src: "/projects/visaone-canada/08-mobile-home.webp", alt: "Home page on a phone with the bottom action bar for Call, WhatsApp and Book now", frame: "phone" },
    ],
    video: null,
    links: {},
  },
  {
    slug: "pay-it-forward",
    name: "Kindr — Pay It Forward",
    pitch:
      "Community donation app: list what you no longer need, and it reaches the people whose interests actually match it.",
    description: [
      "A give-away marketplace where nothing is for sale. Someone lists an item they're done with; it surfaces in the feeds of people whose chosen categories match it, ranked by how close they are. The point of the category matching is that a donation feed without it is just noise — you see everything and act on nothing.",
      "The full loop is handled in-app: a recipient requests a pickup, the two sides message each other, location gets them to the handover, and afterwards the recipient rates the giver while the lister marks the item completed. Listers get full CRUD over their own posts, and requests carry state (pending, completed) with an expiry so stale ones don't linger.",
      "Two recent additions changed how the app opens. Top Impacts of the Month puts the highest-rated, most active givers on a podium on the home screen — reputation made visible, which is what makes people come back and list again. And guest mode lets someone browse the feed and timeline with no account at all, so the app has something to show before it asks for anything.",
      "Profiles carry a verified badge, a star rating, and running counts of items given and received. Around that sit favourites, in-app messaging, category preferences, and user reporting for moderation.",
    ],
    role:
      "Built the app with one other developer and now own it solo. My work covers the category-matched feed and distance ranking, the request-to-handover flow, ratings and reputation, item CRUD with image upload, phone-based password reset, the Top Impacts of the Month screen, and the guest browsing mode.",
    track: "Product Work",
    platforms: ["iOS", "Android"],
    tech: [
      "React Native",
      "Category-matched feed",
      "Geolocation & distance ranking",
      "Ratings & reputation",
      "In-app messaging",
      "Image upload",
      "Guest mode",
      "Phone verification",
    ],
    context: "Astapor",
    year: "2025",
    screenshots: [
      { src: "/projects/pay-it-forward/01-splash.webp", alt: "Kindr splash screen with the Pay it forward tagline" },
      { src: "/projects/pay-it-forward/02-sign-in.webp", alt: "Sign-in screen with email or phone login and a Continue as Guest option" },
      { src: "/projects/pay-it-forward/03-create-account.webp", alt: "Account creation form with name, phone, password and location fields" },
      { src: "/projects/pay-it-forward/04-reset-password.webp", alt: "Password reset by phone number with an SMS reset code" },
      { src: "/projects/pay-it-forward/05-feed-and-top-impacts.webp", alt: "Home feed showing Top Impacts of the Month podium above nearby donated items with category and condition labels" },
      { src: "/projects/pay-it-forward/06-my-posts.webp", alt: "My Posts screen listing the items this user has offered, with location and time posted" },
      { src: "/projects/pay-it-forward/07-my-requests.webp", alt: "My Requests screen showing a pickup request marked Completed with its category and expiry date" },
      { src: "/projects/pay-it-forward/08-profile.webp", alt: "Profile screen with verified badge, star rating, items given and received, and menu for favourites, messages, categories and reported users" },
    ],
    video: null,
    links: {},
  },
  {
    slug: "lantis",
    name: "Lantis — Private Messenger",
    pitch:
      "Encrypted messaging, video calling and an off-device vault — in an app that disguises itself as a utility folder.",
    description: [
      "An encrypted communications and storage app for people who need a conversation to leave nothing behind. Texts are end-to-end encrypted with auto-delete timers the user sets themselves, video calls happen inside the app rather than through the phone's own call log, and reminders prompt the user to clear sensitive media before they forget it's there.",
      "The design decision that shapes the whole build is that nothing sensitive is kept on the device. Photos, videos and documents go to a cloud vault instead of the camera roll, so losing or unlocking the phone doesn't expose anything. That inverts the usual mobile assumption — the local filesystem is the one place the app deliberately does not use — and it puts real weight on the auth path, which is biometric: Face ID or fingerprint, or you don't get in.",
      "It also ships a disguise: the app presents itself as an ordinary tools-and-utilities folder, so its presence on a home screen doesn't announce what it is.",
      "Most recently I added Refer & Earn — a referral link that rewards the sender once the person they invited joins, which is the same install-attribution problem I'd solved before: the code has to survive the trip out to the store and back into a fresh install.",
      "Live on both stores under Silant Comms and in customers' hands. Core development is done; work now comes in as new features and fixes rather than as a build-out.",
    ],
    role:
      "On this from the UI phase through to functionality — I built the interface and then the behaviour behind it: the encrypted messaging and video calling screens, the auto-delete timers, the off-device vault, biometric login, the disguised utility-folder shell, the content reminders, the Refer & Earn referral flow, and in-app purchases.",
    track: "Product Work",
    platforms: ["iOS", "Android"],
    tech: [
      "React Native",
      "End-to-end encryption",
      "In-app video calling",
      "Auto-deleting messages",
      "Off-device cloud vault",
      "Biometric authentication",
      "Referral attribution",
      "In-App Purchases",
    ],
    context: "Astapor",
    year: "2025 – Present",
    screenshots: [
      { src: "/projects/lantis/00-splash.webp", alt: "Lantis launch screen with the logo and the line Keep your private information hidden" },
      { src: "/projects/lantis/01-secure-entry.webp", alt: "The To begin screen, where the user types their security command to enter Lantis" },
      { src: "/projects/lantis/02-subscription-plans.webp", alt: "Subscription plans for private audio calls, the media vault and video calls" },
      { src: "/projects/lantis/03-account.webp", alt: "Account screen with usage history, payment history, auth settings, message expiry, security command code and Refer and Earn" },
      { src: "/projects/lantis/04-vault.webp", alt: "Vault screen for media kept hidden and encrypted off the device" },
      { src: "/projects/lantis/05-message-expiry.webp", alt: "Message expiry setting choosing how many days until messages delete themselves" },
      { src: "/projects/lantis/06-security-command-code.webp", alt: "Security command code setup with six code boxes" },
      { src: "/projects/lantis/07-refer-and-earn.webp", alt: "Refer and Earn screen explaining free audio and video minutes per invited friend, with a personal invite link" },
      { src: "/projects/lantis/08-add-contact.webp", alt: "Add new contact form with first name, last name and phone number with country code" },
    ],
    video: null,
    /**
     * Region-neutral App Store URL (no country segment): Apple redirects each
     * visitor to their own storefront.
     */
    links: {
      playStore: "https://play.google.com/store/apps/details?id=lantis.silant.app",
      appStore: "https://apps.apple.com/app/lantis-private-messenger/id1544064910",
    },
  },
  {
    slug: "while-you-slept",
    name: "While You Slept",
    pitch:
      "An overnight tech-news briefing you can read in ninety seconds, narrated in one consistent voice.",
    description: [
      "A recap app for people who hate feeling out of the loop but have no time for the firehose. Overnight the world moves; by morning there's a short stack of cards waiting, written in the voice of a single recurring narrator — declarative, unhurried, faintly smug. Read it over a coffee and you're caught up.",
      "The engineering that matters is the content pipeline, and it runs on a schedule rather than on demand. Articles are pulled every twenty minutes from RSS feeds, the Hacker News API and a news API. A cheap model then clusters duplicate coverage of the same story, tags a category and scores significance — a high-volume pass over everything. Only the stories that survive that cut reach the stronger model, which writes the briefing. Two model tiers doing what each is good at, instead of one expensive model reading everything.",
      "The decision the whole architecture rests on: a briefing is generated once, server-side, and served to every reader. Audio is synthesised once per story and cached, so every listener streams the same file. Personalisation is a filter over the pre-generated pool rather than a separate generation per user — which means the cost of a briefing is the same whether a hundred people read it or a million. Because generation moved server-side into Supabase Edge Functions, the provider keys stopped shipping inside the app bundle too, where a determined user can extract them.",
      "For a news product, provenance is a correctness requirement rather than a nicety: the narration may only use facts from supplied sources, every story carries its source URL, and a story that loses its source doesn't ship. One invented headline would be the end of the product. Around that sit onboarding for interests and drop time, the swipeable card reader, per-story audio, an archive of past briefings, breaking alerts for subscribers, and branded share exports.",
    ],
    role:
      "Built from scratch — the Expo client and the Supabase Edge Function pipeline behind it: scheduled ingestion from RSS, Hacker News and a news API, the two-tier scoring and narration passes, cached audio, scheduled and breaking push delivery, onboarding, the card-stack reader, story detail with audio, the archive, share exports, and the subscription and ad tiers.",
    track: "Product Work",
    platforms: ["iOS", "Android"],
    tech: [
      "React Native (Expo)",
      "Supabase Edge Functions (Deno)",
      "Scheduled jobs (pg_cron)",
      "Anthropic Claude API",
      "RSS & Hacker News ingestion",
      "Text-to-speech with caching",
      "Expo Push Notifications",
      "RevenueCat",
      "Google AdMob",
    ],
    context: "Raytech Labs",
    year: "2026",
    screenshots: [
      { src: "/projects/while-you-slept/01-cold-open.webp", alt: "Cold open — the wordmark over a single line, You've been missing things" },
      { src: "/projects/while-you-slept/02-interests.webp", alt: "Onboarding step one, choosing interest categories with AI locked on by default" },
      { src: "/projects/while-you-slept/03-cadence.webp", alt: "Onboarding step two, picking daily or weekly cadence and the drop time" },
      { src: "/projects/while-you-slept/04-notifications.webp", alt: "Notification priming screen showing a sample push written in the narrator's voice" },
      { src: "/projects/while-you-slept/05-briefing.webp", alt: "The briefing cover card with the While you slept line typing on, over the card stack" },
      { src: "/projects/while-you-slept/06-story-card.webp", alt: "A story card in the stack with headline, narration, source and a listen action" },
      { src: "/projects/while-you-slept/07-story-detail.webp", alt: "Story detail with the fuller narration, the plain factual basis, an audio scrubber and the source link" },
      { src: "/projects/while-you-slept/08-share.webp", alt: "Share sheet offering story card, front page and video export formats" },
      { src: "/projects/while-you-slept/09-archive.webp", alt: "Archive of past briefings with older entries locked behind premium" },
      { src: "/projects/while-you-slept/10-settings.webp", alt: "Settings with plan, interest toggles, cadence, drop time and timezone" },
      { src: "/projects/while-you-slept/11-paywall.webp", alt: "Premium paywall listing breaking alerts, full archive and ad-free reading" },
    ],
    video: null,
    links: {},
  },
  {
    slug: "settle-it",
    name: "Settle It",
    pitch:
      "Two people submit their side of an argument and a courtroom persona returns a verdict — with a public feed where strangers vote first.",
    description: [
      "A social courtroom app. Two people type or dictate their side of a disagreement, and a recurring judge character delivers a ruling: a winner, an opening statement, the verdict itself, and a severity score for how harshly the case deserved to be treated. It's built to be watched as much as used — the reveal is staged, not just rendered.",
      "The character was the hard constraint. The judge has to read as a persona rather than an assistant: it always picks a side, it never says both parties have a point, and the word \"AI\" appears nowhere in the product. Holding a model to that reliably meant not accepting prose back from it — the verdict comes back as a strict JSON contract with named fields, so the app renders a structured ruling it can animate, score and lay out, instead of parsing a paragraph and hoping.",
      "The half that makes it a habit rather than a toy is the Courthouse: a public feed of submitted cases, sorted by heat, recency or severity. Voting is gated deliberately — you pick a side before the ruling is revealed, which turns a passive scroll into a guess you're invested in. Pull to refresh, paginated infinite scroll.",
      "Around that: speech-to-text so arguments can be dictated rather than typed, a generated voice reading the verdict aloud on reveal, a typewriter reveal and animated severity meter, and capture-to-image share cards styled as an official court document. Free tier is capped and ad-supported; unlimited verdicts and history sit behind a subscription.",
    ],
    role:
      "Built from scratch — the whole Expo app: the two-sided argument entry with speech-to-text, the verdict request and its JSON contract, the animated reveal with voice playback, the Courthouse feed with gated jury voting and pagination, the shareable verdict cards, the Supabase schema behind it all, and the subscription and ad tiers.",
    track: "Product Work",
    platforms: ["iOS", "Android"],
    tech: [
      "React Native (Expo)",
      "Expo Router",
      "NativeWind",
      "Supabase (Postgres, Auth, Realtime)",
      "Anthropic Claude API",
      "Structured JSON responses",
      "Speech-to-text",
      "Text-to-speech",
      "Reanimated",
      "RevenueCat",
      "Google AdMob",
    ],
    context: "Raytech Labs",
    year: "2026",
    screenshots: [
      { src: "/projects/settle-it/01-splash.webp", alt: "Settle It splash screen with the Let The Judge Decide line" },
      { src: "/projects/settle-it/02-submit-case.webp", alt: "Submit case screen with Side A and Side B argument fields, dictation buttons and the remaining daily verdict count" },
      { src: "/projects/settle-it/03-verdict.webp", alt: "The verdict screen with the winner, the ruling, an animated savage meter and a shareable court-document card" },
      { src: "/projects/settle-it/04-courthouse.webp", alt: "The Courthouse feed sorted by hottest, with vote buttons gating each ruling behind a vote" },
      { src: "/projects/settle-it/05-history.webp", alt: "History screen locked behind premium, listing unlimited verdicts and custom judge modes" },
    ],
    video: null,
    links: {},
  },
  {
    slug: "lightwake",
    name: "Lightwake — Laser Mirror Puzzle",
    pitch:
      "A calm logic puzzle: turn mirrors, bend the light, and wake every crystal. Each solve plays a little melody.",
    description: [
      "A minimalist puzzle game I designed and built under my own studio, Scorpius Labs. A light source fires a beam across the board, and you tap mirrors to turn them until the light reaches every crystal. Each crystal plays a note as it lights up, so every solve turns into a short tune. New pieces come in as you go: locked mirrors, prisms that split the beam, portals, and levels with two light sources.",
      "There are three ways to play. A 40-level campaign on a constellation map, a Daily Light puzzle with a streak, and an Endless mode. Before building it I looked at the top laser puzzle games on Play and read their reviews. The common complaints were running out of levels, confusing controls and an ad after every level, so Lightwake has one tap per turn, no lives or timers, capped ads and plenty of content.",
      "The part I'm most happy with is that every level is checked before it ships. The campaign, 730 daily puzzles and 300 endless puzzles are pre-built and verified by a Python solver and a Godot test suite, so no player ever gets an unsolvable board. The music is generated in the same key as the crystal notes, so the melody you make always fits the background track.",
    ],
    role:
      "Solo project, start to finish: game design, all gameplay and UI code in Godot, the level generator and solver, the audio, AdMob integration and the Android release build. Built with AI tools (Claude Code) as part of my workflow, with every part reviewed and tested by me.",
    track: "Personal",
    platforms: ["Android"],
    tech: [
      "Godot 4 (GDScript)",
      "Procedural level generation",
      "Python solver & level verification",
      "Automated tests",
      "Generated music & SFX",
      "Google AdMob",
    ],
    context: "Scorpius Labs (own studio)",
    year: "2026",
    screenshots: [
      { src: "/projects/lightwake/01-home.jpg", alt: "Lightwake home screen with the Play orb, glowing light beams and Daily, Map and Endless buttons" },
      { src: "/projects/lightwake/02-map.jpg", alt: "Nebula I constellation map showing completed levels with stars and the next level unlocked" },
      { src: "/projects/lightwake/03-level-progress.jpg", alt: "Level 15 mid-play: the beam bounces off mirrors and lights the first crystal, with the new prism piece introduced" },
      { src: "/projects/lightwake/04-win.jpg", alt: "Win screen with three stars: 2 moves, the fewest possible" },
      { src: "/projects/lightwake/05-later-level.jpg", alt: "Level 34 with two light sources, portals, prisms and locked mirrors" },
      { src: "/projects/lightwake/06-daily.jpg", alt: "Daily Light puzzle" },
    ],
    video: null,
    links: {},
  },
  {
    slug: "echolume",
    name: "Echolume — Maze by Sound",
    pitch:
      "A relaxing maze game you play by echo: every step lights the walls for a moment, and every echo plays a note.",
    description: [
      "The maze is dark. Each step sends out a soft sonar ring, and for a second the walls light up around you, like echolocation. You remember what you saw, take the next step and find the green door. In Calm mode every echo plays a note, so each maze you solve becomes a small piece of music.",
      "It has four modes. Calm has no timers and no losing, with 80 depths that grow as you go. Daily Maze is the same puzzle for everyone each day, with a step count and streak. Night Hunt makes your steps silent while something hunts you by the echoes you send. And Eyes Closed can be played with no picture at all: walls click from their side and the door chimes from its direction, using stereo sound and vibration.",
      "Getting the Eyes Closed mode right was the interesting challenge. The game has to give enough directional information through audio and haptics alone for a maze to be solvable without looking. It works offline, needs no account, and ads only show between mazes or when the player chooses one.",
    ],
    role:
      "Solo project: game design, Godot gameplay and UI, maze generation, stereo audio and haptics, AdMob integration, Play Store listing and release. Built with AI tools (Claude Code) as part of my workflow, reviewed and tested by me. Currently in closed testing on Google Play.",
    track: "Personal",
    platforms: ["Android"],
    tech: [
      "Godot 4 (GDScript)",
      "Procedural maze generation",
      "Stereo audio & haptics",
      "Accessibility (audio-only mode)",
      "Google AdMob",
      "Play Console release",
    ],
    context: "Scorpius Labs (own studio)",
    year: "2026",
    screenshots: [
      { src: "/projects/echolume/01-home.jpg", alt: "Echolume home screen" },
      { src: "/projects/echolume/02-modes.jpg", alt: "Mode select: Calm, Daily Maze, Night Hunt and Eyes Closed" },
      { src: "/projects/echolume/03-sonar.jpg", alt: "A sonar ring lighting up the maze walls around the player" },
      { src: "/projects/echolume/04-night-hunt.jpg", alt: "Night Hunt mode: steps are silent and every echo can give you away" },
      { src: "/projects/echolume/05-eyes-closed.jpg", alt: "Eyes Closed mode, played by sound and vibration" },
      { src: "/projects/echolume/06-settings.jpg", alt: "Echolume settings screen" },
    ],
    video: null,
    links: {},
  },
  {
    slug: "just-this",
    name: "Just This — Photo Guest Mode",
    pitch:
      "Show someone one photo without handing over your whole gallery. They can't swipe to anything else.",
    description: [
      "Everyone has handed their phone over to show one photo and watched the other person start swiping. Just This fixes that. You pick the photos you want to show, hand over the phone, and that's all they can see.",
      "Spotlight lets you show only part of a photo, like one chat message or a ticket QR code, with everything else blurred out. The app can pin the screen so Home and Back are blocked, mute notifications while you're showing, and lock itself after 15, 30 or 60 seconds. If someone tries to get out, a snoop counter tells you how many times they tried. You can also share a photo from any gallery straight into the app.",
      "Under the hood it uses a small native Android module I wrote for screen pinning (lock task mode) and Do Not Disturb, so the lock is real rather than just a full-screen view. It needs no gallery permission and no account, and photos never leave the phone.",
    ],
    role:
      "Solo project: product research against competitors, Expo app, the native screen-pin module, share-sheet integration, UI design, AdMob and the Play Store release kit. Built with AI tools (Claude Code) as part of my workflow, reviewed and tested by me.",
    track: "Personal",
    platforms: ["Android"],
    tech: [
      "React Native (Expo)",
      "Custom native module (Kotlin)",
      "Android screen pinning",
      "Share intent",
      "Google AdMob",
    ],
    context: "Scorpius Labs (own studio)",
    year: "2026",
    screenshots: [
      { src: "/projects/just-this/01-home.jpg", alt: "Just This home screen" },
      { src: "/projects/just-this/02-ready.jpg", alt: "Ready to show screen with the selected photos and lock options" },
      { src: "/projects/just-this/03-spotlight.jpg", alt: "Spotlight: boxing one chat message so only that part shows" },
      { src: "/projects/just-this/04-spotlight-view.jpg", alt: "The guest's view, showing only the spotlighted part" },
      { src: "/projects/just-this/05-nice-try.jpg", alt: "Nice try message after the guest tries to leave" },
    ],
    video: null,
    links: {},
  },
  {
    slug: "can-dogs-eat-it",
    name: "Can Dogs Eat It",
    pitch:
      "Look up whether a food is safe for your dog — and get the answer filtered through your own dog's breed, weight and allergies.",
    description: [
      "Every dog owner has stood in a kitchen wondering whether they can hand over the thing in their hand. This app answers that: search a food and get whether it's safe, what it does for a dog, and what to watch out for, drawn from a library of vet-oriented articles organised by category — fruit and vegetables, human food, meat and offal, diets and recipes.",
      "The content lives in WordPress and the app is a native client on top of it, pulling articles through the WordPress REST API rather than shipping a bundled database. That's what lets the editorial team publish without a release: new articles appear in the app the moment they go live on the site.",
      "What makes it more than a searchable article index is the dog profile. An owner enters their dog's name, breed, date of birth, weight, activity level and allergies, and the app filters and ranks its recommendations against that — so the answer for a small dog with a known allergy is not the same generic answer everyone else gets.",
      "The Care section turns the profile into something that reaches out rather than waiting to be opened: articles matched to that specific dog, seasonal advice keyed to local weather (cooling mats surfaced on a 38° day), and dated reminders including the dog's birthday. Notifications are opt-in, with the value spelled out on the request screen instead of a bare system prompt.",
    ],
    role:
      "Built the app: email authentication with password recovery, the onboarding carousel and dog-profile intake, the WordPress REST API content layer, food search with category filtering, the article reader with sharing, the dog-aware recommendation surfaces, the Care feed with weather-driven and date-driven notifications, multi-dog management, and account settings.",
    track: "Product Work",
    platforms: ["Android"],
    tech: [
      "React Native",
      "Headless WordPress (REST API)",
      "Email authentication",
      "Profile-based personalisation",
      "Push notifications",
      "Weather API",
      "Search & category filtering",
    ],
    context: "Balawal IT House",
    year: "2025",
    screenshots: [
      { src: "/projects/can-dogs-eat-it/01-splash.webp", alt: "Can Dogs Eat It splash screen" },
      { src: "/projects/can-dogs-eat-it/02-welcome.webp", alt: "Welcome screen with login and create account options" },
      { src: "/projects/can-dogs-eat-it/03-login.webp", alt: "Email and password login with password recovery and sign-up link" },
      { src: "/projects/can-dogs-eat-it/04-onboarding.webp", alt: "Onboarding carousel explaining that foods can be searched for safety" },
      { src: "/projects/can-dogs-eat-it/05-add-your-dog.webp", alt: "Dog profile intake form with photo, name, gender, date of birth, breed, weight and activity level" },
      { src: "/projects/can-dogs-eat-it/06-home.webp", alt: "Personalised home screen with food search, category tiles and the latest food articles" },
      { src: "/projects/can-dogs-eat-it/07-search.webp", alt: "Food search screen with category filter chips over the article library" },
      { src: "/projects/can-dogs-eat-it/08-article.webp", alt: "Article reader showing a vet-oriented piece on natural mosquito repellents with a share action" },
      { src: "/projects/can-dogs-eat-it/09-care-opt-in.webp", alt: "Notification opt-in screen listing profile-matched articles, care notifications and tailored deals" },
      { src: "/projects/can-dogs-eat-it/10-care.webp", alt: "Care feed with local weather, a seasonal recommendation and notifications including a new article and a dog birthday reminder" },
      { src: "/projects/can-dogs-eat-it/11-my-dogs.webp", alt: "My dogs screen prompting the owner to add a dog profile for tailored advice" },
      { src: "/projects/can-dogs-eat-it/12-profile.webp", alt: "Account settings with profile, password change, website, contact and FAQ links" },
    ],
    video: null,
    links: {},
  },
  {
    slug: "insucalc",
    name: "Insucalc",
    pitch:
      "Point a camera at a meal and get its carbohydrate load — food recognition and nutrition lookup chained into one tap.",
    description: [
      "A carbohydrate tracker for people managing blood sugar. The input is a photo: the user shoots or picks an image of a meal and the app returns what it is and what's in it, rather than asking them to search a food database and guess at a portion.",
      "That single tap is two services chained together. Google Cloud Vision identifies the item from the image, and its label is then sent to an OpenAI model that returns structured nutrition data for that food. Neither service does the job alone — Vision knows it's a boiled egg but not what's in one, and the language model can describe an egg but can't see the photo. The engineering is in the handoff: passing a recognition label into a prompt, getting reliably parseable nutrition back, and handling the cases where the first step returns something the second can't use.",
      "The results feed the rest of the app rather than just being displayed once. Recognised items land in a recently-scanned list and a food log with quantities, and the dashboard tracks blood sugar trends and an HbA1c indicator alongside them. Settings hold the user's weight and height and a carbohydrate-to-insulin ratio, so logged carbs are read against the ratio that person actually uses.",
    ],
    role:
      "Built the app: the camera and gallery input, the Cloud Vision recognition call, the OpenAI nutrition lookup and response parsing, the scan history and food log, the dashboard, and the settings for user data and carb-to-insulin ratio.",
    track: "Product Work",
    platforms: ["Android"],
    tech: [
      "React Native",
      "Google Cloud Vision API",
      "OpenAI API",
      "Image recognition pipeline",
      "Camera & gallery input",
      "Structured response parsing",
    ],
    context: "Balawal IT House",
    year: "2025",
    screenshots: [
      { src: "/projects/insucalc/01-splash.webp", alt: "Insucalc splash screen" },
      { src: "/projects/insucalc/02-image-input.webp", alt: "Image input screen with camera and gallery scan action" },
      { src: "/projects/insucalc/03-scanned-photo.webp", alt: "A photographed plate of boiled eggs submitted for recognition" },
      { src: "/projects/insucalc/04-dashboard.webp", alt: "Dashboard with recently scanned foods, a food log with quantities, blood sugar trends and an HbA1c indicator" },
      { src: "/projects/insucalc/05-settings.webp", alt: "Settings with sync and notification toggles, weight and height, and a carbohydrate to insulin ratio" },
    ],
    video: null,
    links: {},
  },
  {
    slug: "as-cqc",
    name: "A&S CQC — Exam Trainer",
    pitch:
      "Italian-language study app for the CQC professional driver qualification, built around a searchable question bank.",
    description: [
      "An exam preparation app for the Italian CQC (Certificato di Qualificazione del Conducente), the professional driver qualification, covering the freight transport syllabus. The whole interface is in Italian — not a translated shell, but the product's native language, including the question bank itself.",
      "Content is organised the way the syllabus is: chapters, each with stated learning objectives, then the true/false question bank belonging to that chapter. Answers are marked Vero or Falso so a learner can drill and self-check.",
      "The feature that shapes the app is search across the entire question bank rather than within one chapter — type a fragment and it returns every matching question with the matched substring highlighted in place and a live result count. For an exam where candidates half-remember a phrase and need to find the rule it belongs to, that's the difference between a usable trainer and a PDF.",
    ],
    role:
      "Built from scratch — the full application: Italian-language UI throughout, email authentication, the chapter and objectives structure, the true/false question bank, and the cross-chapter search with in-place match highlighting.",
    track: "Client Work",
    platforms: ["iOS", "Android"],
    tech: [
      "React Native",
      "Full-text search with highlighting",
      "Italian localisation",
      "Structured question bank",
      "Email authentication",
    ],
    context: "Freelance",
    year: "2025",
    screenshots: [
      { src: "/projects/as-cqc/01-splash.webp", alt: "A and S CQC splash screen" },
      { src: "/projects/as-cqc/02-login.webp", alt: "Italian-language login screen with an option to create an account" },
      { src: "/projects/as-cqc/03-register.webp", alt: "Italian-language registration screen with password confirmation" },
      { src: "/projects/as-cqc/04-chapter-list.webp", alt: "Chapter list for the freight transport syllabus with a search field across all chapters" },
      { src: "/projects/as-cqc/05-search-with-highlighting.webp", alt: "Search results across the whole question bank with matched text highlighted and a live result count" },
      { src: "/projects/as-cqc/06-chapter-objectives.webp", alt: "Chapter detail listing learning objectives and its true/false questions" },
      { src: "/projects/as-cqc/07-true-false-question-bank.webp", alt: "True/false question bank with each statement marked Vero or Falso" },
    ],
    video: null,
    links: {},
  },
  {
    slug: "gaazer",
    name: "Gaazer",
    pitch:
      "A marketplace where photographers list work for bidding, then track approvals, sales and payouts.",
    description: [
      "A two-sided marketplace for photography and digital artwork. Creators upload from camera or gallery, their work goes through an approval step, and listings run as timed auctions — each item shows the current or final bid and a countdown. Buyers bid; creators watch the outcome in a feed of approval, rejection and sale notifications.",
      "The money side is the substantial part. An Earnings screen splits the balance into approved, pending and paid, applies the platform's revenue split, and drives a withdrawal request flow with a full payout history. That means the app has to keep a client-side view of financial state that stays consistent with the backend across bid closures, approvals and withdrawals — the kind of thing where a stale cache turns into a support ticket about missing money.",
      "Also includes Google and Apple sign-in, a Pro membership upsell during onboarding, in-app chat between users, and an account area covering photo management, withdrawals, rewards and account settings.",
    ],
    role:
      "Built from scratch — the full client application: onboarding and Google/Apple sign-in, the upload and approval flow, the timed bidding listings, the earnings and withdrawal screens, in-app chat, notifications, and the account area.",
    track: "Product Work",
    platforms: ["iOS", "Android"],
    tech: [
      "React Native",
      "Timed bidding / auctions",
      "Payouts & withdrawals",
      "In-app chat",
      "Push notifications",
      "Google Sign-In",
      "Apple Sign-In",
    ],
    context: "Balawal IT House",
    year: "2024",
    screenshots: [
      { src: "/projects/gaazer/01-splash.webp", alt: "Gaazer splash screen" },
      { src: "/projects/gaazer/02-welcome-social-sign-in.webp", alt: "Welcome screen with account creation, login, and Google and Apple sign-in" },
      { src: "/projects/gaazer/03-onboarding.webp", alt: "Onboarding screen introducing the creator community" },
      { src: "/projects/gaazer/04-membership-welcome.webp", alt: "Post-signup screen offering Pro membership" },
      { src: "/projects/gaazer/05-marketplace-home.webp", alt: "Marketplace home with sold, upload and pending tabs over a grid of listings showing final bids" },
      { src: "/projects/gaazer/06-upload.webp", alt: "Upload sheet offering camera or gallery as the source" },
      { src: "/projects/gaazer/07-earnings-and-withdrawal.webp", alt: "Earnings screen splitting the balance into approved, pending and paid, with a payout list" },
      { src: "/projects/gaazer/08-creator-profile.webp", alt: "Creator profile with photo and video tabs and listings showing bids and countdown timers" },
      { src: "/projects/gaazer/09-account-menu.webp", alt: "Account menu covering photo management, money withdrawal, rewards and settings" },
      { src: "/projects/gaazer/10-notifications.webp", alt: "Notification feed of photo approvals, rejections and sales" },
    ],
    video: null,
    links: {},
  },
  {
    slug: "isfit",
    name: "IsFit",
    pitch:
      "Fitness app pairing AI-personalised workout routines with a community feed and video leaderboard.",
    description: [
      "A workout app built around two ideas that usually live in separate products: structured training and social competition. Users build or generate routines, run them with a live session timer, and can resume or discard a workout left in progress — a small piece of state that has to survive the app being backgrounded or killed mid-set.",
      "Routines are generated from a short preference questionnaire rather than picked off a static list, so the onboarding feeds an AI-assisted recommendation step that produces the initial plan.",
      "The social half is a feed of member-posted workout clips with up and down voting, and a leaderboard that ranks members by upvotes across Overall and per-Exercise views with weekly, monthly, yearly and all-time windows. Members enter by uploading a video — so the ranking is driven by peer voting on real submissions rather than self-reported numbers.",
      "Auth covers email signup with profile creation plus Google and Apple sign-in.",
    ],
    role:
      "Built from scratch — the full client application: onboarding and Google/Apple sign-in, account creation, the routine builder and live workout session with resumable state, the AI-assisted personalisation step, the community feed with voting, the video leaderboard, and profiles.",
    track: "Product Work",
    platforms: ["iOS", "Android"],
    tech: [
      "React Native",
      "AI-assisted routine generation",
      "Video upload",
      "Voting & leaderboards",
      "Session state persistence",
      "Google Sign-In",
      "Apple Sign-In",
    ],
    context: "Balawal IT House",
    year: "2024",
    screenshots: [
      { src: "/projects/isfit/01-splash.webp", alt: "IsFit splash screen" },
      { src: "/projects/isfit/02-welcome-social-sign-in.webp", alt: "Welcome screen with account creation, login, and Google and Apple sign-in" },
      { src: "/projects/isfit/03-onboarding-discover-workouts.webp", alt: "Onboarding carousel introducing the workout library" },
      { src: "/projects/isfit/04-create-account.webp", alt: "Account creation form with photo upload, name, email, phone and country" },
      { src: "/projects/isfit/05-secure-account-and-personalise.webp", alt: "Password step followed by the prompt to personalise the workout routine" },
      { src: "/projects/isfit/06-workout-routines.webp", alt: "Workout tab listing saved routines with a resume-or-discard prompt for a session in progress" },
      { src: "/projects/isfit/07-community-feed.webp", alt: "Community feed of member workout posts with up and down voting" },
      { src: "/projects/isfit/08-leaderboard.webp", alt: "Leaderboard ranking members by upvotes with overall and per-exercise views and time filters" },
      { src: "/projects/isfit/09-profile.webp", alt: "Member profile with workout count, followers, leaderboard placing and a media grid" },
    ],
    video: null,
    links: {},
  },
  {
    slug: "my-order",
    name: "My Order — Sales Staff App",
    pitch:
      "Field-sales companion app: reps sign restaurants onto the platform and track their commission.",
    description: [
      "The internal half of a restaurant ordering platform. Where the client app serves restaurants, this one serves the sales team that recruits them: a rep signs up a venue on the spot, capturing name, type, location, phone and email, and it appears in their roster immediately.",
      "Earnings are the centre of the app. A dashboard reports total commission, commission rate, lifetime commission count and restaurants recruited, with a weekly bar breakdown and a period selector — so a rep can see which days are actually converting rather than waiting for a monthly statement.",
      "A deliberately narrow app. Two tabs, one job: sign venues up and see what you earned. That constraint is the point — field staff use it standing in a restaurant doorway, not at a desk.",
    ],
    role:
      "Built from scratch — the full sales-rep application: authentication, the restaurant sign-up flow with location capture, the commission dashboard and its weekly breakdown chart, and the recruited-restaurant roster.",
    track: "Product Work",
    platforms: ["iOS", "Android"],
    tech: [
      "React Native",
      "Charts & data visualisation",
      "Location capture",
      "Commission tracking",
      "Form validation",
    ],
    context: "Balawal IT House",
    year: "2023",
    screenshots: [
      { src: "/projects/my-order/01-splash.webp", alt: "My Order sales staff app splash screen" },
      { src: "/projects/my-order/02-login.webp", alt: "Login screen with remember me and password recovery" },
      { src: "/projects/my-order/03-signup.webp", alt: "Signup screen with password confirmation and terms acceptance" },
      { src: "/projects/my-order/04-companion-client-app.webp", alt: "Onboarding screen introducing the companion client app used by restaurants" },
      { src: "/projects/my-order/05-commission-dashboard.webp", alt: "Commission dashboard with totals, commission rate, restaurants recruited and a weekly bar breakdown" },
      { src: "/projects/my-order/06-restaurant-list.webp", alt: "List of restaurants the rep has signed up, with dates" },
      { src: "/projects/my-order/07-add-restaurant.webp", alt: "Add restaurant form capturing name, type, location, phone and email" },
    ],
    video: null,
    links: {},
  },
];

/* --------------------------------------------------------------------------
 *  SPLITTING THE SECTION INTO GROUPS
 * --------------------------------------------------------------------------
 *  Right now every project renders in one grid. To break it into "Product Work"
 *  and "Client Work" headings, group by `track` in
 *  src/components/sections/projects.tsx — the data already carries it:
 *
 *    const tracks: WorkTrack[] = ["Product Work", "Client Work", "Personal"];
 *    tracks
 *      .map((tr) => ({ tr, items: projects.filter((p) => p.track === tr) }))
 *      .filter((g) => g.items.length > 0)
 *      .map((g) => ( <><h3>{g.tr}</h3><Grid items={g.items} /></> ));
 *
 *  Worth doing once there are two or three projects in each track — with one
 *  freelance project it just makes the page look thin.
 * ------------------------------------------------------------------------- */
