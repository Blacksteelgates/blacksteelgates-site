/*
  SITE SETTINGS — the only file you need to change for a new client.
  Everything on the website (all pages) is built from these settings.
  Text inside quotes can be edited safely. Keep the commas and brackets.
*/
window.SITE = {
  // Business basics
  name: "Black Steel Gates",
  nameParts: ["BLACK STEEL", "GATES"],          // header wordmark: first part light, second part in the accent color
  owner: "Jorge Segoviano",
  tagline: "Custom steel & wood gates",
  phone: "(707) 688-9894",
  phoneLink: "+17076889894",                    // digits only, with +1
  email: "info@blacksteelgates.com",            // public address shown on the site
  hours: "24 hrs for emergency calls",
  city: "Vacaville, CA",
  areas: ["Vacaville", "Solano County", "Yolo County", "Bay Area", "Northern California"],
  domain: "blacksteelgates.com",
  socials: [
    { label: "Instagram @jorges_gates", url: "https://www.instagram.com/jorges_gates/" },
    { label: "Facebook: Jorge gates", url: "https://www.facebook.com/search/top?q=Jorge%20gates" } // TODO: replace with his real page link
  ],

  // Brand colors (from the logo)
  colors: {
    bg: "#060606", card: "#1B1A1A", line: "#474646", mute: "#A6A6A5",
    ink: "#E4E4E4", accent: "#C47F4D", accentHover: "#D18D5B", wood: "#7E4724"
  },
  font: "Montserrat",                           // any Google Font name

  // Images (put files in the img folder)
  logo: "img/logo-full.jpg",
  monogram: "img/monogram.png",
  heroImage: "img/double-gate-redwood.jpg",
  heroAlt: "Black steel double gate with redwood panels",
  areaImage: "img/logo-gate.jpg",

  // Home page text
  heroTitle: "Custom steel and wood gates, built to last.",
  heroText: "Iron and aluminum gates, fences and automatic openers for homes and businesses across Northern California. Call or text for a free quote.",
  textButton: "Text a photo of your project",
  aboutTitle: "Custom built, not from a catalog.",
  aboutText: "Every gate is designed and welded to fit your opening, your style and your budget. Black steel frames, warm redwood or low-maintenance composite, and hardware that holds up to California sun.",
  facts: [
    { big: "5 yrs", small: "building custom gates" },
    { big: "15 yrs", small: "refurbishing stores" },
    { big: "5 yrs", small: "home remodeling" }
  ],
  homeStrip: ["arched-gate-stained", "side-gate-redwood", "scroll-top-gate", "aluminum-slat-fence"],
  ctaTitle: "Ready for a new gate?",
  contactIntro: "The fastest way to reach us is a text. Send a photo of your opening and a rough width and we will get back to you with ideas and a price. Or fill out the form and we will reach out.",

  // Services (each one gets a card on Home and a section on the Services page)
  servicesIntro: "Residential and commercial gates, fencing and openers. Every job is custom built and installed.",
  services: [
    { title: "Iron gates with wood", img: "double-gate-redwood", text: "Steel and iron frames filled with redwood or composite wood. Single walk gates, double driveway gates, arched or flat tops.", points: ["Redwood or composite wood infill", "Decorative scroll or lattice tops", "Matching side gates and fence panels"] },
    { title: "Aluminum gates", img: "aluminum-slat-fence", text: "Lightweight, rust-free aluminum gates in slat, picket and privacy styles.", points: ["No rust, low maintenance", "Horizontal slat and picket styles", "Pool, side yard and driveway gates"] },
    { title: "Aluminum fencing with composite wood", img: "composite-double-gate", text: "Aluminum post and frame fencing with composite boards for the warm look of wood without the upkeep.", points: ["Won't rot, warp or need staining", "Clean modern lines", "Residential and commercial runs"] },
    { title: "Automatic gates", img: "driveway-gate", text: "Motorized swing and slide gates with remotes, keypads and safety sensors.", points: ["New automatic gates", "Converting existing gates to automatic", "Remotes, keypads and safety eyes"] },
    { title: "Commercial openers", img: "equipment-enclosure", text: "Heavy-duty openers and gates for businesses, storefronts, lots and equipment enclosures.", points: ["Commercial gate operators", "Equipment and trash enclosures", "Repairs and refurbishing"] }
  ],

  // Gallery: [image file name in img folder without .jpg, caption]
  galleryIntro: "A selection of gates, fences and custom steel work. Tap any photo to view it larger.",
  gallery: [
    ["double-gate-redwood", "Double gate, black steel and redwood"],
    ["arched-gate-stained", "Arched-top gate, stained wood"],
    ["composite-double-gate", "Double gate with composite panels"],
    ["side-gate-redwood", "Side gate with lattice top"],
    ["aluminum-slat-fence", "Aluminum slat fence and gate"],
    ["scroll-top-fence", "Fence run with scroll-top trim"],
    ["arched-gate", "Arched-top gate, natural redwood"],
    ["equipment-enclosure", "Pool equipment enclosure"],
    ["driveway-gate", "Wide driveway gate"],
    ["scroll-top-gate", "Walk gate with scroll top"],
    ["privacy-screen", "Decorative steel privacy screen"],
    ["side-gate-lattice", "Side gate with matching fence"],
    ["iron-pedestrian-gate", "Iron walk gate"],
    ["two-tone-gate", "Side yard gate and fence"],
    ["picket-gate", "Picket-style garden gate"],
    ["courtyard-gate", "Courtyard double gate"],
    ["enclosure-gate-open", "Enclosure with swing gate"],
    ["privacy-screen-yard", "Privacy screen in a backyard"],
    ["custom-spa-shelf", "Custom steel and wood spa shelf"],
    ["steel-planter", "Steel-framed raised planter"]
  ],

  // Contact form: the "What do you need?" choices
  formServices: ["Iron gate with wood", "Aluminum gate", "Aluminum fence", "Automatic gate", "Commercial opener", "Repair", "Something else"],

  // Footer credit for the web designer (set to null to hide)
  credit: { label: "Lissabuilds.com", url: "https://lissabuilds.com" },

  // Lead logbook (public values from Supabase > Project Settings > API; safe to be public)
  supabaseUrl: "https://fhskwrbhknharrvotysx.supabase.co",
  supabaseAnonKey: "sb_publishable_w0Pin2PXH6F9SunBsZGr9g_TQYATJok"
};
