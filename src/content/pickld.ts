/**
 * Pickl.d shared site content.
 *
 * Source: "Pickl.d Website Content Doc" v2.0 (1 Dec 2026), Part A — shared parts
 * A1 to A6. Part A is identical in every page document, so it lives here once
 * and every page imports it. Page copy lives in src/content/pages/*.
 *
 * Writing rules from the doc: copy goes on the site word for word, and a
 * bracketed client input is never published. Every bracket in the doc is
 * collected in `clientInputs` below; anything still `null` there is simply not
 * rendered until the client supplies it.
 */

const IMG = "/assets/pickld";

/* ------------------------------------------------------------------ */
/* Client inputs (Part D of each doc). Fill these in; never publish [ ]. */
/* ------------------------------------------------------------------ */

export const clientInputs = {
  /** Footer legal line. "FSSAI licence number [client]". */
  fssaiLicence: null as string | null,
  /** Buy box payment line. "[Client confirms if cash on delivery is offered]". */
  cashOnDelivery: null as boolean | null,
  /** Subscription discount. "[client sets discount up to 10%]". */
  subscriptionDiscount: "up to 10%",
  /** Hangover SKU name for announcement message 4. */
  hangoverSkuName: null as string | null,
  /** WhatsApp number. Not on the live site yet; uses the published phone until confirmed. */
  whatsappNumber: "919448992890",
  /** Blinkit and Amazon listing URLs. */
  blinkitUrl: "https://blinkit.com/s/?q=pickl.d",
  amazonUrl: "https://www.amazon.in/s?k=pickl.d+pickle+juice",
  /** NFSU certificate PDF. Until it arrives the certificate link goes to the Tested page. */
  nfsuCertificateUrl: null as string | null,

  /* Kits (Pickld_06_Kits_Content, Part D). Every kit is a pack of 28 shots. */
  /** "[Client confirms the kit price]". Drives the kit price, price per shot and the table column. */
  kitPrice: null as number | null,
  /** "[Client adds any extras in the box]", e.g. "A themed box and a card." */
  kitExtras: null as string | null,
  /** "[Client confirms how the returns policy treats kits]". Added after the Q8 answer. */
  kitReturns: null as string | null,
  /** One photo per kit box, and one of all four together. No alcohol in any photo. */
  kitPhotos: { all: null, race: null, gym: null, squad: null, wedding: null } as Record<"all" | "race" | "gym" | "squad" | "wedding", string | null>,
  /** "[Race Day Kit product URL]" ... for the ItemList schema, once each kit is a Shopify product. */
  kitProductUrls: {} as Partial<Record<"race" | "gym" | "squad" | "wedding", string>>,

  /* Our Story (Pickld_09_Our_Story_Content, Part D). */
  /** "[client gives surname]" for Pranav. */
  pranavSurname: null as string | null,
  /** "[Client adds the founding year and where the gherkins are grown]". Appended to family text 1. */
  familyDetails: null as string | null,
  /** Founder photos and "[Client adds one line on what ... does at Pickl.d]". Meet the founders shows only when all four are set. */
  founders: {
    skanda: { photo: null as string | null, line: null as string | null },
    pranav: { photo: null as string | null, line: null as string | null },
  },
  /** Photo of Skanda and Pranav together (Our Story hero). */
  foundersPhoto: null as string | null,
  /** Gherkin farm or packing photo (Our Story section 2). */
  gherkinPhoto: null as string | null,
};

/**
 * Feature switches named in the doc's dev notes. This build shows the
 * subscription switch and Kits (both appear in the approved homepage design).
 */
export const features = {
  subscriptionLive: true,
  kitsLive: true,
  hangoverSkuLive: false,
};

export const site = {
  brand: "Pickl.d",
  legalEntity: "Vishaal Natural Food Products LLP",
  email: "info@pickld.co.in",
  phone: "+91 94489 92890",
  address: "147, 2nd Floor, Above Vasavi Glass and Plywood, 1st Main Road, Seshadripuram, Bangalore 560020",
  instagram: "https://www.instagram.com/getpickl.d/",
  facebook: "https://www.facebook.com/profile.php?id=61581184564013",
  logo: `${IMG}/pickld.webp`,
  url: "https://pickld.co.in",
};

/** Routes. Existing Shopify URLs are kept, per the doc. */
export const routes = {
  home: "/",
  product: "/products/pickld-hydration-shot",
  cramp: "/pages/cramp-recovery",
  hangover: "/pages/hangover-recovery",
  why: "/pages/why-pickle-juice",
  kits: "/collections/kits",
  subscribe: "/pages/subscribe",
  tested: "/pages/tested-and-certified",
  story: "/pages/our-story",
  faqs: "/pages/faqs",
  whereToBuy: "/pages/where-to-buy",
  partner: "/pages/partner-with-us",
  contact: "/pages/contact",
  account: "/account",
  learn: "/blogs/news",
  shipping: "/pages/shipping-policy",
  returns: "/pages/returns-exchanges",
  subscriptionPolicy: "/pages/subscription-policy",
  privacy: "/pages/privacy-policy",
  terms: "/pages/terms-of-service",
} as const;

/** WhatsApp deep link with the doc's pre filled message (A5). */
export const whatsapp = {
  label: "Chat with us on WhatsApp",
  message: "Hi, I have a question about Pickl.d",
  href: `https://wa.me/${clientInputs.whatsappNumber}?text=${encodeURIComponent("Hi, I have a question about Pickl.d")}`,
};

/* ------------------------------------------------------------------ */
/* A1. Announcement bar                                                */
/* ------------------------------------------------------------------ */

export const announcements: string[] = [
  "Free delivery on orders above ₹500",
  "Ships in 24 to 48 hours across India",
  ...(features.subscriptionLive ? [`Subscribe and save ${clientInputs.subscriptionDiscount}`] : []),
  ...(features.hangoverSkuLive && clientInputs.hangoverSkuName ? [`New ${clientInputs.hangoverSkuName}`] : []),
];

/* ------------------------------------------------------------------ */
/* A2. Header and menu                                                 */
/* ------------------------------------------------------------------ */

export const nav = [
  { label: "Shop", href: routes.product },
  { label: "Cramp and Muscle Recovery", href: routes.cramp },
  { label: "Hangover Recovery", href: routes.hangover },
  { label: "Why Pickle Juice", href: routes.why },
  ...(features.kitsLive ? [{ label: "Kits", href: routes.kits }] : []),
  { label: "Our Story", href: routes.story },
];

export const headerButton = { label: "Shop now", href: routes.product };

/* ------------------------------------------------------------------ */
/* A3. Trust strip                                                     */
/* ------------------------------------------------------------------ */

export type TrustIcon = "nosugar" | "nocaffeine" | "shield" | "truck";

export const trustStrip: { icon: TrustIcon; bold: string; small: string; href?: string }[] = [
  { icon: "nosugar", bold: "Zero sugar and zero calories", small: "0 g sugar and 0 kcal on the label" },
  { icon: "nocaffeine", bold: "No caffeine", small: "Take it any time of day" },
  { icon: "shield", bold: "NFSU tested", small: "Checked for substances banned in sport", href: routes.tested },
  { icon: "truck", bold: "Ships in 24 to 48 hours", small: "Free delivery above ₹500" },
];

/* ------------------------------------------------------------------ */
/* A4. Shared buy box                                                  */
/* ------------------------------------------------------------------ */

export type Pack = {
  id: "7" | "14" | "28";
  shots: number;
  /** Card title, e.g. "7 shots". */
  title: string;
  badge: string;
  price: number;
  compareAt: number | null;
  /** Card small line, word for word from the doc. */
  line: string;
  /** Legacy labels still read by product-page parts. */
  label: string;
  perShot: string;
  saving: number | null;
  freeDelivery: boolean;
  note: string;
};

export const packs: Pack[] = [
  {
    id: "7",
    shots: 7,
    title: "7 shots",
    badge: "Try it",
    price: 350,
    compareAt: null,
    line: "₹50 a shot. ₹150 away from free delivery",
    label: "Pack of 7",
    perShot: "₹50",
    saving: null,
    freeDelivery: false,
    note: "₹150 away from free delivery",
  },
  {
    id: "14",
    shots: 14,
    title: "14 shots",
    badge: "Free delivery",
    price: 600,
    compareAt: 700,
    line: "About ₹43 a shot. Save ₹100",
    label: "Pack of 14",
    perShot: "₹43",
    saving: 100,
    freeDelivery: true,
    note: "Free delivery",
  },
  {
    id: "28",
    shots: 28,
    title: "28 shots",
    badge: "Best value",
    price: 1099,
    compareAt: 1400,
    line: "About ₹39 a shot. Save ₹301. Four boxes of 7",
    label: "Pack of 28",
    perShot: "₹39",
    saving: 301,
    freeDelivery: true,
    note: "Four boxes of 7",
  },
];

/** Pack of 14 for new visitors, because it crosses the ₹500 free delivery line. */
export const defaultPackId: Pack["id"] = "14";

export const freeDeliveryThreshold = 500;

export const buyBox = {
  switchOneTime: "One time purchase",
  switchSubscribe: `Subscribe and save ${clientInputs.subscriptionDiscount}`,
  subscribeLine: "Delivered every 4 weeks. Skip, pause or cancel any time.",
  buttonOneTime: (p: Pack) => `Add ${p.shots} shots to cart for ₹${p.price.toLocaleString("en-IN")}`,
  buttonSubscribe: (p: Pack) => `Subscribe to ${p.shots} shots every 4 weeks`,
  deliveryLine: "Ships in 24 to 48 hours. Delivered in 4 to 7 business days. Free delivery above ₹500.",
  paymentLine:
    clientInputs.cashOnDelivery === true
      ? "Pay with UPI, card or cash on delivery."
      : "Pay with UPI or card.",
  damageLine: "Arrived damaged? Tell us within 24 hours of delivery.",
  blinkitLine: "Need it now in Bengaluru? Find us on Blinkit",
  blinkitHref: clientInputs.blinkitUrl,
};

/* ------------------------------------------------------------------ */
/* A5. Sticky add to cart bar and WhatsApp button                      */
/* ------------------------------------------------------------------ */

export const stickyBar = {
  line1: (p: Pack) => `${p.shots} shots for ₹${p.price.toLocaleString("en-IN")}`,
  line2: (p: Pack) => {
    const each = p.id === "7" ? "₹50 a shot" : `About ${p.perShot} a shot`;
    return p.freeDelivery ? `${each}. Free delivery` : each;
  },
  button: "Add to cart",
};

/* ------------------------------------------------------------------ */
/* A6. Footer                                                          */
/* ------------------------------------------------------------------ */

export const footer = {
  brandSentence:
    "Pickl.d is an 80 ml fermented recovery shot inspired by pickle brine, from Bengaluru, India. Zero sugar. Zero calories. No caffeine.",
  newsletterLabel: "Get training tips and restock reminders",
  newsletterButton: "Sign up",
  whatsappOptIn: "Or get them on WhatsApp",
  columns: [
    {
      heading: "Shop",
      links: [
        { label: "Shop", href: routes.product },
        { label: "Subscribe and Save", href: routes.subscribe },
        ...(features.kitsLive ? [{ label: "Kits", href: routes.kits }] : []),
        { label: "Where to Buy", href: routes.whereToBuy },
      ],
    },
    {
      heading: "Learn",
      links: [
        { label: "Why Pickle Juice", href: routes.why },
        { label: "Learn", href: routes.learn },
        { label: "Our Story", href: routes.story },
        { label: "Tested and Certified", href: routes.tested },
      ],
    },
    {
      heading: "Help",
      links: [
        { label: "FAQs", href: routes.faqs },
        { label: "Partner with Us", href: routes.partner },
        { label: "Contact", href: routes.contact },
      ],
    },
    {
      heading: "Policies",
      links: [
        { label: "Shipping Policy", href: routes.shipping },
        { label: "Returns and Exchanges", href: routes.returns },
        { label: "Subscription Policy", href: routes.subscriptionPolicy },
        { label: "Privacy Policy", href: routes.privacy },
        { label: "Terms of Service", href: routes.terms },
      ],
    },
  ],
  legalLine: `© 2026 Vishaal Natural Food Products LLP. 147, 2nd Floor, Above Vasavi Glass and Plywood, 1st Main Road, Seshadripuram, Bangalore 560020.${
    clientInputs.fssaiLicence ? ` FSSAI licence number ${clientInputs.fssaiLicence}.` : ""
  }`,
  contactLine: "info@pickld.co.in. +91 94489 92890",
  social: [
    { label: "Instagram", href: site.instagram },
    { label: "Facebook", href: site.facebook },
  ],
};

/* ------------------------------------------------------------------ */
/* Shared people and images                                            */
/* ------------------------------------------------------------------ */

export const images = {
  heroAthlete: `${IMG}/image_284x391_11.webp`,
  bottleInHand: `${IMG}/image_284x391_12.webp`,
  bottlesTable: `${IMG}/image_284x391_13.webp`,
  running: `${IMG}/sport_running_endurance.webp`,
  gym: `${IMG}/sport_gym_strength.webp`,
  match: `${IMG}/sport_team_sports.webp`,
  morning: `${IMG}/sport_everyday_recovery.webp`,
  nisha: `${IMG}/image_176x225_29.webp`,
  wanitha: `${IMG}/image_149x187_30.webp`,
  sunil: `${IMG}/image_190x285_28.webp`,
  lifter: `${IMG}/image_190x253_22.webp`,
  swimmer: `${IMG}/image_253x326_27.webp`,
  nfsuBadge: `${IMG}/image_607x860_26.webp`,
  brcgs: `${IMG}/image_100x100_7.webp`,
  fssai: `${IMG}/image_100x100_8.webp`,
  ifs: `${IMG}/image_100x100_9.webp`,
  orthodox: `${IMG}/image_100x100_10.webp`,
  pour: `${IMG}/image_1067x386_21.webp`,
  banner: `${IMG}/image_1067x386_20.webp`,
};

/** Food safety and certification marks, shown in the homepage hero. */
export const certMarks = [
  { name: "FSSAI", image: images.fssai, alt: "FSSAI mark" },
  { name: "BRCGS", image: images.brcgs, alt: "BRCGS mark" },
  { name: "IFS", image: images.ifs, alt: "IFS mark" },
  { name: "Orthodox", image: images.orthodox, alt: "Orthodox Union mark" },
];

/**
 * The three athletes, with the quotes the doc approves (homepage section 6).
 * Bracketed consent notes in the doc are internal; they are not printed.
 */
export const athletes = [
  {
    name: "Nisha Millet",
    role: "Olympic swimmer and Arjuna Awardee",
    quote: "I love sipping on Pickl.d during my long swim workouts or after running sessions.",
    image: images.nisha,
    alt: "Nisha Millet, Olympic swimmer and Arjuna Awardee, with Pickl.d",
  },
  {
    name: "Wanitha Ashok",
    role: "Fit India Movement Ambassador",
    quote: "I appreciated how transparent they are about the ingredients.",
    image: images.wanitha,
    alt: "Wanitha Ashok, Fit India Movement Ambassador, who drinks Pickl.d",
  },
  {
    name: "Sunil S",
    role: "State level sprinter, Karnataka",
    quote: "It has a unique taste.",
    image: images.sunil,
    alt: "Sunil S, state level sprinter from Karnataka, drinking Pickl.d",
  },
];

/** Customer reviews that make no medical claim (homepage section 6). */
export const reviews = [
  { quote: "This is the only thing that has given me actual relief.", name: "Priyal Kabra, 23", context: "Training for a half marathon" },
  { quote: "I'm never switching back now.", name: "Manjunath, 29", context: "Switched from energy drinks" },
  {
    quote: "I started carrying Pickl.d shots on my long runs, and it's honestly made staying hydrated way easier.",
    name: "Shivpratap, 20",
    context: "",
  },
];

/* ------------------------------------------------------------------ */
/* Product gallery (used by the product page buy box)                  */
/* ------------------------------------------------------------------ */

export const product = {
  handle: "pickld-hydration-shot",
  title: "Pickl.d Pickle Juice Recovery Shot 80 ml",
  href: routes.product,
  /*
   * Order and alt text from Pickld_02 section 1: shot and box, pack of 28,
   * label, then one per moment. CLIENT INPUT: the shot-with-box, pack of 28
   * and label photos are still to come from the client (Part D); the closest
   * existing photos stand in until then. The live page's product video goes
   * last once it is supplied.
   */
  gallery: [
    { src: images.bottleInHand, alt: "Pickl.d 80 ml recovery shot with a box of 7 shots" },
    { src: images.bottlesTable, alt: "Pickl.d pack of 28 recovery shots in four boxes" },
    { src: images.swimmer, alt: "Pickl.d label with ingredients and nutrition panel" },
    { src: images.running, alt: "Pickl.d shot on a run" },
    { src: images.gym, alt: "Pickl.d shot after the gym" },
    { src: images.match, alt: "Pickl.d shot in a kit bag on match day" },
    { src: images.morning, alt: "Pickl.d shot on a morning table" },
  ],
};
