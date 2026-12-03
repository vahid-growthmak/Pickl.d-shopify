/**
 * Subscribe and Save page copy. Source: Pickld_07_Subscribe_and_Save_Content, Part B.
 * Every string below is word for word from the doc. Bracketed client inputs
 * are left out and marked with a CLIENT INPUT comment.
 */
import { clientInputs, images, packs, routes, site } from "../pickld";

export const subMeta = {
  title: "Subscribe and Save on Pickl.d Pickle Juice Shots",
  description:
    "Get Pickl.d pickle juice shots every 4 weeks and save. Skip, pause or cancel any time from your account. Free delivery above ₹500.",
  canonical: routes.subscribe,
};

/* Section 1. Hero */
export const subHero = {
  eyebrow: "Subscribe and save",
  h1: "Never run out of Pickl.d",
  // CLIENT INPUT: "[client discount up to 10%]" comes from clientInputs.subscriptionDiscount.
  intro: `Get your shots every 4 weeks and save ${clientInputs.subscriptionDiscount}. Skip, pause or cancel any time.`,
  /** Scrolls to the buy box in section 4, where Subscribe is already switched on. */
  button: { label: "Start my subscription", href: "#choose" },
  // CLIENT INPUT: photo of the box of 28 on a doorstep or a kitchen shelf. Closest existing photo until it arrives.
  image: images.heroAthlete,
  imageAlt: "Pickl.d pack of 28 pickle juice shots delivered to a home",
};

/* Section 2. How it works */
export const subHow = {
  eyebrow: "How it works",
  h2: "Three simple steps",
  steps: [
    { n: "01", title: "Pick your pack", text: "Choose 7, 14 or 28 shots." },
    { n: "02", title: "Get it every 4 weeks", text: "We ship your pack every 4 weeks, right to your door." },
    { n: "03", title: "Change it any time", text: "Skip, pause, change your pack or cancel from your account." },
  ],
};

/**
 * Section 3. What you save.
 * CLIENT INPUT: "[Client price after discount]" for each pack. Fill
 * `subscriptionPrice` only from the final discount the client sets; do not
 * round in our favour. Until then the cell shows a dash.
 */
const subscriptionPrice: Record<"7" | "14" | "28", number | null> = { "7": null, "14": null, "28": null };
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const subSave = {
  eyebrow: "Your savings",
  h2: "What you pay with a subscription",
  columns: ["Pack", "One time", "Subscription"],
  rows: packs.map((p) => ({
    label: `${p.shots} shots`,
    cells: [inr(p.price), subscriptionPrice[p.id] == null ? null : inr(subscriptionPrice[p.id] as number)],
  })),
  note: "Free delivery on every order above ₹500.",
};

/* Section 4. Choose your subscription */
export const subChoose = {
  eyebrow: "Start now",
  h2: "Choose your pack",
  intro: "Training 4 times a week? 28 shots every 4 weeks means one shot a session.",
  image: images.gym,
  imageAlt: "Gym goer holding a Pickl.d shot after a strength session",
  /** Doc: Subscribe switched on and the pack of 28 pre selected. */
  pack: "28" as const,
  mode: "subscribe" as const,
};

/* Section 5. Who it suits */
export const subWho = {
  eyebrow: "Made for regulars",
  h2: "Who it is for",
  cards: [
    { icon: "run" as const, title: "Runners in race season", text: "Long runs every week, a race on the calendar." },
    { icon: "heart" as const, title: "Gym regulars", text: "Four or more sessions a week." },
    { icon: "bag" as const, title: "Weekly players", text: "Football, cricket or badminton every weekend." },
  ],
};

/* Section 6. Questions */
export const subFaq = {
  h2: "Subscription questions",
  items: [
    { q: "Can I cancel any time?", a: "Yes. Cancel from your account before your next order ships." },
    { q: "Can I skip a delivery?", a: "Yes. Skip or pause from your account." },
    { q: "Can I change my pack?", a: "Yes. Switch between 7, 14 and 28 shots from your account." },
    // CLIENT INPUT: Q4 "When am I charged?" The whole answer is a bracket
    // ("[Client confirms from the app. Draft: You pay each time your order ships.]").
    // Add { q: "When am I charged?", a: "..." } here once the client confirms.
    // CLIENT INPUT: Q5 "How do I pay?" The whole answer is a bracket
    // ("[Client confirms which payment methods the app supports]").
    // Add { q: "How do I pay?", a: "..." } here once the client confirms.
    {
      q: "How long does delivery take?",
      a: "Orders ship in 24 to 48 hours and reach you in 4 to 7 business days anywhere in India.",
    },
  ],
};

/* Section 7. Policy link */
export const subPolicy = { label: "Read the full subscription policy", href: routes.subscriptionPolicy };

/* Part C. Structured data */
export const subSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://pickld.co.in/" },
    { "@type": "ListItem", position: 2, name: "Subscribe and Save", item: `${site.url}${routes.subscribe}` },
  ],
};
