/**
 * Cramp and Muscle Recovery page copy.
 * Source: Pickld_03_Cramp_and_Muscle_Recovery_Content.docx, Part B.
 * Every value is word for word from the doc. Bracketed client inputs are
 * never published; each is marked CLIENT INPUT.
 */
import { athletes, clientInputs, images, reviews, routes, site } from "../pickld";

/** The Learn articles are not live in this build. Related links to them show only once they are. */
export const learnArticlesLive = false;

export const crampMeta = {
  title: "Pickle Juice for Cramps and Muscle Recovery by Pickl.d",
  description:
    "Pickl.d is an 80 ml pickle juice shot for cramp and muscle recovery. Zero sugar, no caffeine and NFSU tested for athletes. Packs from ₹350.",
  canonical: routes.cramp,
};

/* Section 1. Hero. ?for= changes only the line under the H1. */
export const crampHero = {
  eyebrow: "Cramp recovery",
  h1: "Pickle juice for cramps and muscle recovery",
  lines: {
    default:
      "An 80 ml shot inspired by pickle brine. Carry it for the cramp moment on runs, in the gym and on match day. Zero sugar. No caffeine. Nothing to mix.",
    cramp: "An 80 ml shot for long runs, rides and race day. Zero sugar. No caffeine. Fits in your pocket.",
    gym: "An 80 ml shot for before or after a heavy session. Zero sugar. No caffeine. Nothing to mix.",
    match: "An 80 ml shot for your kit bag. Zero sugar. No caffeine. Tested at NFSU for substances banned in sport.",
  },
  button: { label: "Shop now from ₹350", href: "#shop" },
  buttonLine: "About ₹39 a shot in the pack of 28",
  // CLIENT INPUT: high resolution photo of a runner or footballer with the shot, label visible.
  image: images.running,
  imageAlt: "Runner holding a Pickl.d pickle juice shot during a long run",
};

/* Section 3. What cramp and muscle recovery mean */
export const crampExplain = {
  eyebrow: "In plain words",
  h2: "What is a cramp and what is muscle recovery?",
  cramp: {
    title: "A muscle cramp",
    text: "A muscle cramp is a sudden, tight pull in a muscle that you cannot control. It often hits the calf, the back of the thigh or the foot.",
    lines: [
      "The calf that locks up late in a long run.",
      "The hamstring that goes in the last part of a match.",
      "The cramp that hits during or after a hard workout.",
    ],
  },
  recovery: {
    title: "Muscle recovery",
    text: "Muscle recovery is the time your body needs after hard training, so you can train well again. Rest, food, water and sleep all play a part.",
  },
  doctor: "Cramps that keep coming back, or come at night, can have a medical cause. Please speak to a doctor.",
};

/* Section 4. Where pickle juice fits in */
export const crampFit = {
  eyebrow: "The fix athletes carry",
  h2: "Where pickle juice fits in for cramps",
  paras: [
    "Most people who buy Pickl.d are athletes. They carry it for the cramp moment, and nobody wants to carry a jar of pickles to a race.",
    "Pickl.d puts it in one 80 ml shot. It is made from fermented vinegar, salt and water. It has zero sugar, zero calories and no caffeine. Open it and drink it in one go.",
  ],
  points: [
    { icon: "bag" as const, text: "80 ml. Fits in a pocket or a kit bag" },
    { icon: "bottle" as const, text: "Nothing to mix. No shaker, no water needed" },
    { icon: "nosugar" as const, text: "0 kcal. 0 g sugar. 0.47 g sodium per 100 g" },
  ],
  // CLIENT INPUT: photo of the shot next to running shoes. The closest existing photo stands in.
  image: images.match,
  imageAlt: "Pickl.d pickle juice shot next to running shoes",
};

/* Section 5. How athletes use it. The card matching ?for= shows first on phones. */
export const crampUse = {
  eyebrow: "When to take it",
  h2: "How runners, gym goers and players use pickle juice",
  cards: [
    {
      icon: "run" as const,
      title: "Training and races",
      text: "Have one before or after a long run, ride or race. Keep one in your pocket for race day.",
    },
    {
      icon: "heart" as const,
      title: "Gym",
      text: "Have one before or after a heavy session. A post workout recovery drink with zero sugar and no caffeine.",
    },
    {
      icon: "bag" as const,
      title: "Match day",
      text: "Football, cricket, badminton. Keep one in your kit bag and have it before or after the game.",
    },
  ],
};

/* Section 6. Safe for tested athletes */
export const crampTested = {
  eyebrow: "Tested at NFSU",
  h2: "Safe for athletes who get tested",
  text: "Pickl.d was tested at NFSU, the National Forensic Sciences University. It was checked for substances on the WADA prohibited list and for heavy metals.",
  // CLIENT INPUT: NFSU certificate PDF. Until it arrives the link goes to the Tested page.
  link: { label: "See the certificate", href: clientInputs.nfsuCertificateUrl ?? routes.tested },
  badge: images.nfsuBadge,
  badgeAlt: "NFSU certified badge for Pickl.d",
};

/* Section 7. Athletes and customers. Order from the doc: Nisha, Sunil, Wanitha; Priyal and Shivpratap. */
const byName = (n: string) => athletes.find((a) => a.name === n)!;
export const crampProof = {
  eyebrow: "Real athletes",
  h2: "Carried by people who train hard",
  athletes: [byName("Nisha Millet"), byName("Sunil S"), byName("Wanitha Ashok")],
  reviews: [reviews[0], reviews[2]],
};

/* Section 8. Why not a sports drink or a powder */
export const crampCompare = {
  eyebrow: "Already carry something?",
  h2: "Pickle juice or a sports drink for cramps?",
  columns: ["Pickl.d shot", "Many sports drinks", "Many electrolyte powders"],
  rows: [
    { label: "Sugar", cells: ["Zero", "Often added", "Varies by brand"] },
    { label: "Prep", cells: ["None", "None", "Mix with water"] },
    { label: "Size", cells: ["One 80 ml shot", "A full bottle", "A sachet plus water"] },
    { label: "Made for", cells: ["The cramp moment", "Drinking through a session", "Everyday hydration"] },
  ],
  note: "This compares typical product types, not brands. Check each label. Carry Pickl.d along with your usual drink.",
};

/* Section 9. Choose your pack. Pack of 28 pre selected for everyone. */
export const crampPack = {
  eyebrow: "Pickle juice shots for cramps",
  h2: "One for every session",
  intro: "Training 4 times a week? The pack of 28 lasts about 7 weeks at one shot a session.",
  // Card 3 badge on this page. Needs a badge override prop on the shared buy box (A4) to render.
  card3Badge: "Race season",
  image: images.bottlesTable,
  imageAlt: "Pickl.d pack of 28 recovery shots in four boxes",
};

/* Section 10. Website only kits (features.kitsLive) */
export const crampKits = {
  eyebrow: "Only on our website",
  h2: "Kits for race day, the gym and your team",
  // CLIENT INPUT: "[Client confirms the kit price]" goes after the line. Every kit holds 28 shots.
  kits: ["Race Day Kit", "Gym Month", "Squad Box"],
  kitLine: "28 Pickl.d shots.",
  link: { label: "View all kits", href: routes.kits },
};

/* Section 11. Questions about cramps and pickle juice */
export const crampFaq = {
  eyebrow: "Questions",
  h2: "Pickle juice for cramps questions",
  items: [
    {
      q: "Is pickle juice good for cramps?",
      a: "Pickl.d is a cramp recovery shot. Most people who buy it are athletes, and they carry it for the cramp moment. It is one 80 ml shot with zero sugar and no caffeine. For cramps that keep coming back, speak to a doctor.",
    },
    // CLIENT INPUT: the most shots to have in one day, after the first sentence.
    { q: "How much pickle juice should I drink for cramps?", a: "One serving is one 80 ml bottle." },
    { q: "When should I take pickle juice for cramps?", a: "Have one before or after your run, ride, workout or match." },
    {
      q: "Is pickle juice good for leg cramps at night?",
      a: "Cramps at night can have a medical cause. Please speak to a doctor about cramps that keep waking you up.",
    },
    {
      q: "Is Pickl.d safe for athletes who get tested?",
      a: "Pickl.d was tested at NFSU. It was checked for substances on the WADA prohibited list and for heavy metals. You can see the certificate on our Tested and Certified page.",
    },
    { q: "Does it have sugar or caffeine?", a: "No. The label shows 0 g sugar and 0 kcal, and Pickl.d has no caffeine." },
    {
      q: "Who should check with a doctor first?",
      a: "If you have high blood pressure, speak to your doctor before drinking Pickl.d. It has 0.47 g of sodium in every 100 g.",
    },
    { q: "Can my team or academy order in bulk?", a: "Yes. Send us a bulk enquiry on our Partner with Us page." },
  ],
};

/* Section 12. Final call to action. Adds the pack of 28 and opens the cart drawer. */
export const crampFinal = {
  h2: "Keep one in your kit bag",
  text: "28 shots for ₹1,099. That is about ₹39 a shot.",
  button: "Add the pack of 28",
  small: "Free delivery above ₹500. Ships in 24 to 48 hours.",
};

/* Section 13. Related pages */
export const crampRelated = {
  h2: "Find out more",
  links: [
    { label: "See the pickle juice shot", href: routes.product },
    { label: "Why athletes drink pickle juice", href: routes.why },
    ...(learnArticlesLive ? [{ label: "How to stop a muscle cramp fast", href: `${routes.learn}/how-to-stop-a-muscle-cramp-fast` }] : []),
  ],
};

/* Part C. Structured data (no Product schema on this page) */
export const crampBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
    { "@type": "ListItem", position: 2, name: "Cramp and Muscle Recovery", item: `${site.url}${routes.cramp}` },
  ],
};
