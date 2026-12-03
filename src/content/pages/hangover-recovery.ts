/**
 * Hangover Recovery page copy.
 * Source: Pickld_04_Hangover_Recovery_Content.docx, Part B.
 * Every value is word for word from the doc. Bracketed client inputs are
 * never published; each is marked CLIENT INPUT.
 *
 * Image rule from the doc: no alcohol, glasses or bottles of alcohol in any image.
 * Hangover SKU: features.hangoverSkuLive is false, so this page sells the
 * regular shot. When the SKU launches it sells that SKU first and adds a
 * website only Recovery Duo bundle.
 */
import { buyBox, images, routes, site } from "../pickld";
import { learnArticlesLive } from "./cramp-recovery";

export const hangoverMeta = {
  title: "Hangover Drink in an 80 ml Shot with Zero Sugar by Pickl.d",
  description:
    "A hangover drink inspired by pickle brine. One 80 ml shot with zero sugar and no caffeine. Have it before bed or the next morning.",
  canonical: routes.hangover,
};

/* Section 1. Hero */
export const hangoverHero = {
  eyebrow: "Big night? Better morning.",
  h1: "The hangover drink to keep at home",
  intro:
    "Pickl.d is an 80 ml recovery shot inspired by pickle brine. Have one before bed after a night out, or the next morning. Zero sugar. No caffeine.",
  button: { label: "Shop the party pack from ₹350", href: "#shop" },
  small: "For adults of legal drinking age.",
  // CLIENT INPUT: high resolution morning table photo, no alcohol in the frame.
  image: images.morning,
  imageAlt: "Morning table with water, breakfast and a Pickl.d hangover recovery shot",
};

/* Section 3. What hangover recovery means */
export const hangoverExplain = {
  eyebrow: "In plain words",
  h2: "What is hangover recovery?",
  text: "A hangover is how you feel the morning after drinking. Hangover recovery is getting through that morning and back to your day.",
  lines: [
    { icon: "drop" as const, text: "Dry mouth." },
    { icon: "head" as const, text: "A heavy head." },
    { icon: "clock" as const, text: "A function or a meeting in three hours." },
  ],
};

/* Section 4. Where pickle juice fits in */
export const hangoverFit = {
  eyebrow: "The morning after drink",
  h2: "Where pickle juice fits in after a night out",
  paras: [
    "Pickle brine is salty and sour. Drinking it from a jar of pickles the morning after is no fun.",
    "Pickl.d puts it in one 80 ml hangover shot. It is made from fermented vinegar, salt and water. Zero sugar. Zero calories. No caffeine. Open it and drink it in one go.",
  ],
  // CLIENT INPUT: bedside table photo, no alcohol. The closest existing photo stands in.
  image: `/assets/pickld/image_190x337_17.webp`,
  imageAlt: "Pickl.d hangover shot on a bedside table",
};

/* Section 5. How to use it */
export const hangoverSteps = {
  eyebrow: "How to use it",
  h2: "Plan ahead for the big night",
  steps: [
    {
      n: "01",
      title: "Order a week ahead",
      text: "Orders ship in 24 to 48 hours and reach you in 4 to 7 business days. Order a week before the wedding or the trip.",
    },
    { n: "02", title: "Have one before bed", text: "After the party, have one shot before you sleep." },
    { n: "03", title: "Or have it the next morning", text: "Start the morning with one shot." },
  ],
};

/* Section 6. Why a hangover shot */
export const hangoverWhy = {
  eyebrow: "Why a shot",
  h2: "Why pick a hangover shot?",
  cards: [
    { kitIcon: "bottle" as const, text: "Nothing to swallow or mix. Open and drink." },
    { kitIcon: "nosugar" as const, text: "Zero sugar and no caffeine." },
    { kitIcon: "bag" as const, text: "80 ml. Fits in a bag for weddings and trips." },
  ],
};

/* Section 7. Choose your pack. Pack of 7 pre selected. */
export const hangoverPack = {
  eyebrow: "Hangover shots",
  h2: "Keep a pack at home",
  intro: "A hangover drink delivered across India. Start with the party pack. Pick 14 or 28 for weddings and trips.",
  // Card badges on this page. They need a badge override prop on the shared buy box (A4) to render.
  card1Badge: "Party pack",
  card3Badge: "For weddings",
  // No alcohol, glasses or party cups in frame (doc image rule).
  image: `/assets/pickld/image_190x337_19.webp`,
  imageAlt: "Person holding a Pickl.d 80 ml recovery shot",
};

/* Section 8. A real wedding story */
export const hangoverStory = {
  eyebrow: "It really happened",
  h2: "The morning after a wedding",
  text: "After one wedding night, the guests ordered about 50 bottles the next morning, before the next day's ceremonies.",
  // CLIENT INPUT: line under the text, family name or city only with the family's consent.
};

/* Section 9. Need it now in Bengaluru */
export const hangoverNow = {
  line: "Need it right now in Bengaluru? Find Pickl.d on Blinkit.",
  // CLIENT INPUT: Blinkit listing URL (clientInputs.blinkitUrl holds a search link until then).
  href: buyBox.blinkitHref,
};

/* Section 10. Wedding and party kit (features.kitsLive) */
export const hangoverKit = {
  eyebrow: "Only on our website",
  h2: "Planning a wedding or a party?",
  // CLIENT INPUT: "[Client confirms the kit price]" goes after the line. The kit holds 28 shots.
  kit: "Wedding and Party Pack",
  kitLine: "28 Pickl.d shots.",
  link: { label: "View all kits", href: routes.kits },
};

/* Section 11. Questions about hangovers and pickle juice */
export const hangoverFaq = {
  eyebrow: "Questions",
  h2: "Hangover drink questions",
  items: [
    {
      q: "Is pickle juice good for a hangover?",
      a: "Pickl.d is a recovery shot for the morning after, inspired by pickle brine. It has zero sugar and no caffeine. It is for adults of legal drinking age.",
    },
    {
      q: "Is Pickl.d a hangover cure?",
      a: "No. Pickl.d is not a cure or a medicine. It is a zero sugar recovery shot for the morning after. Drink water and rest too.",
    },
    { q: "When should I take it?", a: "Have one before bed after a night out, or the next morning." },
    // CLIENT INPUT: "Does Pickl.d have alcohol?" The whole answer comes from the lab report, so the question waits for it.
    {
      q: "Can I order before a wedding or a trip?",
      a: "Yes. Packs of 14 and 28 are good for groups. Orders ship in 24 to 48 hours and reach you in 4 to 7 business days, so order a week ahead.",
    },
    {
      q: "Who should check with a doctor first?",
      a: "If you have high blood pressure, speak to your doctor before drinking Pickl.d. It has 0.47 g of sodium in every 100 g.",
    },
    {
      q: "Who is Pickl.d for?",
      a: "Hangover recovery is for adults of legal drinking age. Pickl.d is also used by athletes for cramp and muscle recovery.",
    },
  ],
};

/* Section 12. Final call to action. Adds the pack of 7 and opens the cart drawer. */
export const hangoverFinal = {
  h2: "Stock up before the big night",
  text: "7 shots for ₹350. Keep them at home for the next big night.",
  button: "Add the party pack",
  small: "Free delivery above ₹500. Ships in 24 to 48 hours. For adults of legal drinking age.",
};

/* Section 13. Related pages */
export const hangoverRelated = {
  h2: "Find out more",
  links: [
    { label: "See the Pickl.d shot", href: routes.product },
    ...(learnArticlesLive
      ? [{ label: "Is there a hangover cure? What helps the morning after", href: `${routes.learn}/hangover-cure` }]
      : []),
    { label: "Our story", href: routes.story },
  ],
};

/* Part C. Structured data (no Product schema on this page) */
export const hangoverBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
    { "@type": "ListItem", position: 2, name: "Hangover Recovery", item: `${site.url}${routes.hangover}` },
  ],
};
