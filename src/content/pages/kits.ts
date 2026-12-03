/**
 * Kits page copy. Source: Pickld_06_Kits_Content v2.0 (1 Dec 2026), Part B.
 * Every string below is word for word from the doc's "Website copy" tables.
 * Bracketed client inputs are never published; each one is marked with a
 * CLIENT INPUT comment and either read from clientInputs or left out.
 *
 * What a kit is (doc, Page setup): every kit is a pack of 28 Pickl.d 80 ml
 * shots, themed for one moment. So "Add kit to cart" adds the pack of 28 until
 * each kit is its own Shopify product (doc: link its stock to the pack of 28).
 */
import { athletes, clientInputs, images, routes, site } from "../pickld";

const KIT_SHOTS = 28;

/**
 * CLIENT INPUT: "[Client confirms the kit price. The pack of 28 is ₹1,099 today,
 * about ₹39 a shot]". Price per shot is worked out only from the final kit
 * price divided by 28 (doc rule), so price, price per shot and the table's
 * price column render only once clientInputs.kitPrice is set.
 */
const kitPrice = clientInputs.kitPrice;
const money = (n: number) => `₹${n.toLocaleString("en-IN")}`;
export const kitPricePerShot = kitPrice ? `About ${money(Math.round(kitPrice / KIT_SHOTS))} a shot` : null;
export const kitPriceLabel = kitPrice ? money(kitPrice) : null;

export const kitsMeta = {
  title: "Hangover Kits and Race Day Kits by Pickl.d. Website Only",
  description:
    "Pickl.d kits are only on our website. Each kit holds 28 zero sugar shots. A wedding hangover kit, a race day kit, a gym month kit and a squad box.",
  canonical: routes.kits,
};

/* Section 1. Hero */
export const kitsHero = {
  badge: "Only on our website",
  h1: "Race day kits and hangover kits, only on our website",
  intro:
    "Pickl.d kits are packs of 28 Pickl.d 80 ml shots, each made for one moment. A race day kit for runners, a gym month kit, a squad box for teams and a hangover kit for weddings and parties.",
  button: { label: "Pick your kit", href: "#kits" },
  trustLine: "Zero sugar. No caffeine. Tested at NFSU. Ships across India.",
  // CLIENT INPUT: photo of all 4 kit boxes together (no alcohol). Until it
  // arrives the hero uses the closest product photo with an honest alt; the
  // doc's alt is used once clientInputs.kitPhotos.all is set.
  image: clientInputs.kitPhotos.all ?? images.pour,
  imageAlt: clientInputs.kitPhotos.all
    ? "Pickl.d race day kit, gym month kit, squad box and wedding hangover kit"
    : "Pickl.d 80 ml shots with gherkins on a green background",
};

/* Section 2. What is a Pickl.d kit */
export const kitsWhat = {
  h2: "What is a Pickl.d kit?",
  answer:
    "A Pickl.d kit is a pack of 28 Pickl.d 80 ml recovery shots, made for one moment such as race season, a month at the gym, match day or the morning after a wedding.",
  facts: [
    { icon: "package" as const, text: "Every kit holds 28 shots. Blinkit sells only the pack of 7." },
    { icon: "nosugar" as const, text: "Every shot has zero sugar, zero calories and no caffeine." },
    { icon: "shield" as const, text: "Tested at NFSU for substances banned in sport." },
    { icon: "bag" as const, text: "Kits are sold only on pickld.co.in. Not on Blinkit or Amazon." },
    { icon: "truck" as const, text: "Orders ship in 24 to 48 hours and reach you in 4 to 7 business days." },
  ],
};

/* Section 3. Pick your kit */
export type Kit = {
  id: "race" | "gym" | "squad" | "wedding";
  name: string;
  forLine: string;
  moment: string;
  image: string;
  alt: string;
};

/** Alt text pattern from the doc: "Pickl.d [kit name] with 28 shots". */
const kitAlt = (name: string) => `Pickl.d ${name} with 28 shots`;

/**
 * CLIENT INPUT: one photo per kit box with the shots inside (no alcohol in the
 * Wedding and Party Pack photo). Until each arrives, the card shows the
 * matching moment photo with that photo's own honest alt text.
 */
const kitPhoto = (id: Kit["id"], name: string, fallback: string, fallbackAlt: string) => {
  const photo = clientInputs.kitPhotos[id];
  return { image: photo ?? fallback, alt: photo ? kitAlt(name) : fallbackAlt };
};

export const kitsList: Kit[] = [
  {
    id: "race",
    name: "Race Day Kit",
    forLine: "For runners and cyclists in race season. A marathon survival kit for your bag.",
    moment: "28 shots for your race season.",
    ...kitPhoto("race", "Race Day Kit", images.running, "Runner carrying a Pickl.d shot on a long road run"),
  },
  {
    id: "gym",
    name: "Gym Month",
    forLine: "For people who train 4 or more times a week.",
    moment: "One shot a session. 28 shots last about 7 weeks at 4 sessions a week.",
    ...kitPhoto("gym", "Gym Month", images.gym, "Gym goer holding a Pickl.d shot after a strength session"),
  },
  {
    id: "squad",
    name: "Squad Box",
    forLine: "For a team or a group that trains together.",
    moment: "Keep one in your kit bag for the last 20 minutes.",
    ...kitPhoto("squad", "Squad Box", images.match, "Two players with Pickl.d shots and kit bags at a match"),
  },
  {
    id: "wedding",
    name: "Wedding and Party Pack",
    forLine: "A wedding hangover kit for you and your guests. For adults of legal drinking age.",
    moment: "28 shots for the morning after the big night.",
    ...kitPhoto("wedding", "Wedding and Party Pack", images.morning, "Person starting the next morning with a Pickl.d shot"),
  },
];

export const kitsPick = {
  h2: "Pick your kit",
  // CLIENT INPUT: "[Client adds any extras in the box]" is appended once clientInputs.kitExtras is set.
  inside: `28 Pickl.d 80 ml shots.${clientInputs.kitExtras ? ` ${clientInputs.kitExtras}` : ""}`,
  price: kitPriceLabel,
  perShot: kitPricePerShot,
  badge: "Free delivery",
  button: "Add kit to cart",
  /** Every kit is a pack of 28 (see the file note). */
  packId: "28" as const,
};

/* Section 4. A hangover kit for weddings and parties */
export const kitsWedding = {
  h2: "A hangover kit for weddings and parties",
  // CLIENT INPUT (approval): the ICP says the wedding story needs the family's consent before it is used.
  paras: [
    "Indian weddings often run for days, with sangeet, mehendi and the reception back to back. After one wedding night, the guests ordered about 50 bottles the next morning, before the next day's ceremonies.",
    "Our Wedding and Party Pack is a party recovery kit you can plan ahead. Keep it in your room, or add a shot to each guest's welcome bag or your wedding party emergency kit.",
    "Order a week before the wedding, as delivery takes 4 to 7 business days. Need shots for every guest? Send us a bulk enquiry.",
  ],
  ageLine: "For adults of legal drinking age.",
  button1: "Add the Wedding and Party Pack",
  button2: { label: "Bulk orders for weddings", href: routes.partner },
  image: kitsList[3].image,
  imageAlt: kitsList[3].alt,
};

/* Section 5. Which kit is right for you */
export const kitsWhich = {
  h2: "Which kit is right for you?",
  columns: ["Kit", "Made for", "When to drink", "Shots", "Price per shot"],
  rows: [
    { label: "Race Day Kit", cells: ["Runners and cyclists", "Before or after a race", "28"] },
    { label: "Gym Month", cells: ["People who train 4 or more times a week", "Before or after a session", "28"] },
    { label: "Squad Box", cells: ["Teams that train together", "Match day", "28"] },
    { label: "Wedding and Party Pack", cells: ["Wedding and party guests", "Before bed or the next morning", "28"] },
  ],
  // CLIENT INPUT: "[Client price per shot]". The column renders only once clientInputs.kitPrice is set.
  perShot: kitPricePerShot,
};

/* Section 6. Why buy kits here */
export const kitsWhy = {
  h2: "Why buy kits on our website",
  points: [
    { icon: "package" as const, text: "Kits of 28 are only here. Blinkit has the pack of 7 only, and Amazon does not sell kits." },
    // Note in the doc: "[Update if the kit price changes]". Internal, not printed.
    { icon: "card" as const, text: "About ₹39 a shot, the lowest price per shot." },
    { icon: "truck" as const, text: "Every kit ships free." },
  ],
  small: { label: "Need one shot today in Bengaluru? Pickl.d is also on Blinkit.", href: routes.whereToBuy },
};

/* Section 7. Proof */
const nisha = athletes[0];
export const kitsProof = {
  h2: "Carried by athletes. Tested at NFSU.",
  // CLIENT INPUT (approval): Nisha's written OK to print "Pickl.d" in her quote. The bracket note is internal.
  quote: nisha.quote,
  name: "Nisha Millet, Olympian swimmer",
  image: nisha.image,
  imageAlt: nisha.alt,
  nfsuLine: "NFSU checked Pickl.d for substances on the WADA prohibited list and for heavy metals.",
  link: { label: "See our test results", href: routes.tested },
};

/* Section 8. Or subscribe (only while the subscription app is live) */
export const kitsSubscribe = {
  h2: "Need shots every month?",
  // CLIENT INPUT: "[client discount up to 10%]" comes from clientInputs.subscriptionDiscount.
  text: `Get 28 shots every 4 weeks and save ${clientInputs.subscriptionDiscount}. Skip, pause or cancel any time.`,
  button: { label: "See Subscribe and Save", href: routes.subscribe },
};

/* Section 9. Kit questions */
export const kitsFaq = {
  h2: "Kit questions",
  items: [
    {
      q: "What is a hangover kit?",
      a: "A hangover kit is a small pack people keep ready for the morning after a big night. The Pickl.d Wedding and Party Pack holds 28 Pickl.d 80 ml shots with zero sugar and no caffeine.",
    },
    {
      q: "What is in the Pickl.d wedding hangover kit?",
      // CLIENT INPUT: "[Client adds any extras in the box]" goes after the first sentence.
      a: `28 Pickl.d 80 ml shots.${clientInputs.kitExtras ? ` ${clientInputs.kitExtras}` : ""} It is for adults of legal drinking age.`,
      /** Doc, Part C: add to FAQPage schema only after the bracket answer is filled. */
      schema: Boolean(clientInputs.kitExtras),
    },
    {
      q: "Can I order kits for all my wedding guests?",
      a: "Yes. Send us a bulk enquiry on our Partner with Us page. Order at least a week before the wedding.",
    },
    { q: "Are Pickl.d kits sold anywhere else?", a: "No. Kits are only on our website." },
    {
      q: "How long does delivery take?",
      a: "Orders ship in 24 to 48 hours and reach you in 4 to 7 business days anywhere in India. Every kit ships free.",
    },
    { q: "Can I send a kit to someone else?", a: "Yes. Enter their address at checkout and we will ship it to them." },
    { q: "Who should not drink Pickl.d?", a: "Pickl.d is salty. If you have high blood pressure, speak to your doctor first." },
    {
      q: "Can I return a kit?",
      // CLIENT INPUT: "[Client confirms how the returns policy treats kits, because it excludes promotional bundles]".
      a: `If it arrives damaged or wrong, tell us within 24 hours of delivery with photos.${clientInputs.kitReturns ? ` ${clientInputs.kitReturns}` : ""}`,
      schema: Boolean(clientInputs.kitReturns),
    },
  ] as { q: string; a: string; schema?: boolean }[],
};

/* Section 10. Final call to action */
export const kitsFinal = {
  h2: "Keep one in your kit bag",
  text: "Not sure which kit? Start with 7 shots for ₹350.",
  button1: { label: "Pick your kit", href: "#kits" },
  button2: "Shop the pack of 7",
};

/* Part C. Structured data */
export const kitsSchema = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: "Kits", item: `${site.url}${routes.kits}` },
    ],
  },
  // CLIENT INPUT: ItemList of the kits needs each kit's own product URL
  // ("[Race Day Kit product URL]" ...). Doc: list only the kits that are live,
  // so it is added once clientInputs.kitProductUrls has entries.
  ...(Object.keys(clientInputs.kitProductUrls).length
    ? [
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Pickl.d kits",
          itemListElement: kitsList
            .filter((k) => clientInputs.kitProductUrls[k.id])
            .map((k, i) => ({ "@type": "ListItem", position: i + 1, name: k.name, url: clientInputs.kitProductUrls[k.id] })),
        },
      ]
    : []),
];
