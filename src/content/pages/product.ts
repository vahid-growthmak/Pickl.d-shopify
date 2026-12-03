/**
 * Product page copy. Source: Pickld_02_Product_Page_Content.docx, Part B.
 * Every value below is word for word from the doc's "Website copy" tables.
 * Bracketed client inputs are never published; each is marked CLIENT INPUT.
 */
import { clientInputs, images, packs, product, routes, site } from "../pickld";

export const productMeta = {
  title: "Buy Pickle Juice Shots Online in India from ₹350 by Pickl.d",
  description:
    "Buy the Pickl.d pickle juice shot. 80 ml for cramp, muscle and hangover recovery. Zero sugar and no caffeine. Packs from ₹350. Ships in 24 to 48 hours.",
  canonical: routes.product,
};

/* Section 1. First screen buy box */
export const productTop = {
  breadcrumb: [
    { label: "Home", href: routes.home },
    { label: "Shop", href: routes.product },
    { label: "Pickle Juice Recovery Shot" },
  ],
  h1: "Pickl.d Pickle Juice Recovery Shot 80 ml",
  description:
    "A fermented recovery shot inspired by pickle brine, for cramp, muscle and hangover recovery. Zero sugar. No caffeine.",
  // CLIENT INPUT: star rating only once a reviews app returns real reviews.
  review: {
    quote: "This is the only thing that has given me actual relief.",
    name: "Priyal Kabra, 23",
    context: "training for a half marathon",
  },
};

/* Section 3. When to drink it. Each card opens its own FAQ tab in section 9. */
export const productWhen = {
  eyebrow: "Built for the moment",
  h2: "When should you drink pickle juice?",
  linkText: "See questions for this moment",
  cards: [
    { icon: "run" as const, title: "Training and races", text: "Have one before or after a long run or ride.", for: "cramp" },
    { icon: "heart" as const, title: "Gym", text: "Have one before or after your workout.", for: "gym" },
    { icon: "bag" as const, title: "Match day", text: "Keep one in your kit bag. Have it before or after the game.", for: "match" },
    {
      icon: "sunrise" as const,
      title: "After the party",
      text: "Have one before bed or the next morning. For adults of legal drinking age.",
      for: "hangover",
    },
  ],
};

/* Section 4. Why a pickle juice shot */
export const productCompare = {
  eyebrow: "Why a pickle juice shot",
  h2: "Why a pickle juice shot and not a powder or an energy drink",
  columns: ["Pickl.d shot", "Many energy drinks", "Many electrolyte powders"],
  rows: [
    { label: "Sugar", cells: ["Zero", "Often added", "Varies by brand"] },
    { label: "Caffeine", cells: ["None", "Usually yes", "Usually none"] },
    { label: "Prep", cells: ["None, 80 ml ready to drink", "None", "Mix with water"] },
    { label: "Made for", cells: ["The cramp and recovery moment", "An energy lift", "Everyday hydration"] },
  ],
  note: "This compares typical product types, not brands. Check each label. Carry Pickl.d along with your usual drink.",
};

/* Section 5. What is inside */
export const productInside = {
  eyebrow: "What is inside",
  h2: "What is in each Pickl.d shot",
  intro: "Five simple ingredients. Here is our label in plain words.",
  ingredients: "Natural vinegar, salt, water, natural flavouring and starch.",
  tableTitle: "Nutrition per 100 g",
  // The label gives values per 100 g. Add an 80 ml column only if the client adds per serving values.
  rows: [
    { term: "Energy", value: "0 kcal" },
    { term: "Protein", value: "0 g" },
    { term: "Total sugars", value: "0 g" },
    { term: "Sodium", value: "0.47 g" },
    { term: "Calcium", value: "Present" },
    { term: "Iron", value: "Present" },
  ],
  serving: "One serving is one 80 ml bottle.",
  caution: "If you have high blood pressure, speak to your doctor before drinking Pickl.d.",
  // CLIENT INPUT: label photo. The closest existing photo stands in.
  image: images.swimmer,
  imageAlt: "Pickl.d label with ingredients and nutrition panel",
};

/* Section 6. Tested and certified */
export const productTested = {
  eyebrow: "Tested and certified",
  h2: "Tested at NFSU. Made under food safety standards.",
  text: "NFSU checked Pickl.d for substances on the WADA prohibited list and for heavy metals.",
  // CLIENT INPUT: FSSAI licence number, and what BRCGS, IFS and Orthodox each cover.
  logos: [
    { label: clientInputs.fssaiLicence ? `FSSAI licence ${clientInputs.fssaiLicence}` : "FSSAI licence", image: images.fssai },
    { label: "BRCGS", image: images.brcgs },
    { label: "IFS", image: images.ifs },
    { label: "Orthodox", image: images.orthodox },
  ],
  badge: images.nfsuBadge,
  badgeAlt: "NFSU certified badge for Pickl.d",
  // CLIENT INPUT: NFSU certificate PDF. Until it arrives the link goes to the Tested page.
  link: { label: "See the certificate", href: clientInputs.nfsuCertificateUrl ?? routes.tested },
};

/* Section 7. Honest taste note */
export const productTaste = {
  h2: "What does pickle juice taste like?",
  text: "It tastes tangy and salty, like pani puri water or jaljeera. Most people drink it as one quick shot. Not sure yet? Start with the pack of 7.",
};

/* Section 8. Athletes and reviews (shared athletes and reviews from pickld.ts) */
export const productProof = {
  eyebrow: "Real people",
  h2: "What athletes and customers say",
  // CLIENT INPUT: live reviews once the reviews app is installed. Until then the empty state line shows.
  emptyState: "Tried Pickl.d? Tell us what you think.",
};

/* Section 9. Questions by moment */
export type FaqTab = { id: string; label: string; items: { q: string; a: string }[] };

export const productFaq = {
  eyebrow: "Questions",
  h2: "Pickle juice questions by moment",
  defaultTab: "general",
  tabs: [
    {
      id: "cramp",
      label: "Training and races",
      items: [
        {
          q: "Is Pickl.d safe for athletes who get tested?",
          a: "Pickl.d was tested at NFSU, the National Forensic Sciences University. It was checked for substances on the WADA prohibited list and for heavy metals. You can see the certificate on our Tested and Certified page.",
        },
        // CLIENT INPUT: the most shots to have in one day, after the first sentence.
        { q: "How much pickle juice should I drink for cramps?", a: "One serving is one 80 ml bottle." },
        { q: "When should I take it?", a: "Have one before or after your run, ride or race." },
        { q: "Does it replace my usual electrolyte drink?", a: "Carry it along with your usual drink, for the cramp moment." },
        {
          q: "Can it help with leg cramps at night?",
          a: "Cramps that keep coming back at night can have a medical cause. Please speak to a doctor.",
        },
      ],
    },
    {
      id: "gym",
      label: "Gym",
      items: [
        { q: "Does it have sugar or calories?", a: "No. The label shows 0 g sugar and 0 kcal." },
        { q: "Does it have caffeine?", a: "No. Pickl.d has no caffeine." },
        { q: "Should I drink pickle juice before or after a workout?", a: "Either works. Have one before or after your workout." },
        // CLIENT INPUT: the daily amount goes before this sentence.
        { q: "Can I drink it every day?", a: "If you have high blood pressure, speak to your doctor first." },
      ],
    },
    {
      id: "match",
      label: "Match day",
      items: [
        { q: "How do I carry it?", a: "The 80 ml bottle fits in a kit bag or a pocket." },
        {
          q: "Is pickle juice good for football and cricket players?",
          a: "Pickl.d is made for the cramp and recovery moment. Keep one in your kit bag and have it before or after play. It is tested at NFSU for substances banned in sport.",
        },
        { q: "Can my team or academy order in bulk?", a: "Yes. Send us a bulk enquiry on our Partner with Us page." },
        // CLIENT INPUT: "Do I need to keep it in the fridge?" The whole answer is the storage rule, so the question waits for it.
      ],
    },
    {
      id: "hangover",
      label: "After the party",
      items: [
        {
          q: "Is pickle juice good for a hangover?",
          a: "Pickl.d is a recovery shot for after a night out. It has zero sugar and no caffeine. It is for adults of legal drinking age.",
        },
        { q: "When should I take it?", a: "Have one before bed after a night out, or the next morning." },
        // CLIENT INPUT: "Does it have alcohol?" The whole answer comes from the lab report, so the question waits for it.
        {
          q: "Can I order before a wedding or a trip?",
          a: "Yes. Packs of 14 and 28 are good for groups. Orders ship in 24 to 48 hours and reach you in 4 to 7 business days, so order a week ahead.",
        },
      ],
    },
    {
      id: "general",
      label: "General",
      items: [
        {
          q: "What does pickle juice taste like?",
          a: "Tangy and salty, like pani puri water or jaljeera. Most people drink it as one quick shot.",
        },
        {
          q: "What is in it?",
          a: "Natural vinegar, salt, water, natural flavouring and starch. It has 0 kcal, 0 g sugar and 0.47 g sodium in every 100 g.",
        },
        { q: "Who should check with a doctor first?", a: "If you have high blood pressure, speak to your doctor before drinking Pickl.d." },
        {
          q: "How long does delivery take?",
          a: "Orders ship in 24 to 48 hours and reach you in 4 to 7 business days anywhere in India. Delivery is free on orders above ₹500.",
        },
        { q: "Where else can I buy Pickl.d?", a: "On Blinkit in Bengaluru and on Amazon. Packs of 14 and 28 are only on our website." },
        {
          q: "What if my order arrives damaged?",
          a: "Tell us within 24 hours of delivery with your order number and photos. Refunds are issued only after our quality team inspects the product and approves the claim. We cannot take returns of opened packs or for taste.",
        },
        // CLIENT INPUT: "How long does it last and how do I store it?" The whole answer is the shelf life and storage rule.
      ],
    },
  ] satisfies FaqTab[],
};

/* Section 10. Website only kits (features.kitsLive) */
export const productKits = {
  eyebrow: "Only on our website",
  h2: "Kits you will only find here",
  // CLIENT INPUT: "[Client confirms the kit price]" goes after the line. Every kit holds 28 shots.
  kits: ["Race Day Kit", "Gym Month", "Squad Box", "Wedding and Party Pack"],
  kitLine: "28 Pickl.d shots.",
  link: { label: "View all kits", href: routes.kits },
};

/* Section 11. Our story strip (story card only, no partner card) */
export const productStory = {
  eyebrow: "Our story",
  h2: "From a family that grows gherkins",
  text: "Pickl.d was started by brothers Skanda and Pranav. Their family has grown and exported gherkins for decades. In India, imported pickle juice was only sold through costly resellers. So they made their own, as an 80 ml recovery shot.",
  link: { label: "Read our story", href: routes.story },
};

/* Section 12. Related pages */
export const productRelated = {
  h2: "Find out more",
  links: [
    { label: "Pickle juice for cramps", href: routes.cramp },
    { label: "Hangover drink for after the party", href: routes.hangover },
    { label: "Why athletes drink pickle juice", href: routes.why },
  ],
};

/* Part C. Structured data */
const abs = (path: string) => `${site.url}${path}`;

export const productSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      name: "Pickl.d Pickle Juice Recovery Shot 80 ml",
      image: product.gallery.slice(0, 3).map((g) => abs(g.src)),
      description:
        "A fermented recovery shot inspired by pickle brine, for cramp, muscle and hangover recovery. Zero sugar. No caffeine.",
      brand: { "@type": "Brand", name: "Pickl.d" },
      // CLIENT INPUT: "sku" from Shopify and each Offer's variant "url".
      offers: packs.map((p) => ({
        "@type": "Offer",
        name: p.title,
        price: String(p.price),
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
        { "@type": "ListItem", position: 2, name: "Shop", item: abs(routes.product) },
        { "@type": "ListItem", position: 3, name: "Pickle Juice Recovery Shot", item: abs(routes.product) },
      ],
    },
  ],
};
