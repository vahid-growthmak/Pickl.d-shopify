/**
 * Why Pickle Juice page copy. Source: Pickld_05_Why_Pickle_Juice_Content, Part B.
 * Every string below is word for word from the doc. Bracketed client inputs
 * are left out and marked with a CLIENT INPUT comment.
 */
import { images, routes, site } from "../pickld";

const pageUrl = `${site.url}${routes.why}`;

export const whyMeta = {
  title: "What Is Pickle Juice and Why Do Athletes Drink It? Pickl.d",
  description:
    "Pickle juice is the salty, sour brine pickles sit in. See how Pickl.d turns it into an 80 ml shot with zero sugar, and when athletes carry it.",
  canonical: routes.why,
};

/* Section 1. Hero */
export const whyHero = {
  eyebrow: "Pickle juice, explained",
  h1: "What is pickle juice, and why do athletes drink it?",
  intro:
    "Pickle juice is the salty, sour brine that pickles sit in. Pickl.d puts it in one 80 ml shot with zero sugar and no caffeine. Most people who buy it are athletes who carry it for the cramp moment.",
  /** Scroll cue to section 2. */
  scrollCue: { label: "Read the 2 minute guide", href: "#basics" },
  /** Small link that scrolls to the buy box in section 9. */
  shopLink: { label: "Or shop now", href: "#shop" },
  // CLIENT INPUT: photo of the Pickl.d shot next to a jar of gherkins. Closest existing photo until it arrives.
  image: images.bottlesTable,
  imageAlt: "Pickl.d pickle juice shot next to a jar of gherkins",
};

/* Section 2. What pickle juice is */
export const whyBasics = {
  eyebrow: "The basics",
  h2: "Pickle juice in plain words",
  items: [
    {
      q: "What is pickle juice?",
      a: "Pickle juice is the liquid that pickles are kept in. It is usually water, salt and vinegar, sometimes with spices. That is why it tastes salty and sour.",
    },
    {
      q: "What is dill pickle juice?",
      a: "Dill pickle juice is the brine from cucumbers pickled with dill, a leafy herb.",
    },
    {
      q: "Is it the same as Indian achar?",
      a: "No. Indian achar is usually made with oil and spices. Pickle juice is a thin, salty brine that you can drink.",
    },
  ],
};

/* Section 3. How Pickl.d is made */
export const whyMade = {
  eyebrow: "Where it comes from",
  h2: "How Pickl.d pickle juice is made",
  intro:
    "Pickl.d comes from a family that has grown and exported gherkins for decades. Brothers Skanda and Pranav started it to make a pickle brine you can drink.",
  steps: [
    { n: "01", title: "Fermented vinegar", text: "We start with fermented vinegar, the sour base of a pickle brine." },
    { n: "02", title: "Salt and water", text: "Salt and water make it a brine. We add natural flavouring and starch." },
    { n: "03", title: "One 80 ml shot", text: "We bottle it in batches as a ready to drink shot. No mixing needed." },
  ],
  // CLIENT INPUT: process photo of the brine being made. Closest existing photo until it arrives.
  image: images.pour,
  imageAlt: "Pickl.d brine being made in batches",
};

/* Section 4. Why athletes drink pickle juice */
export const whyAthletes = {
  eyebrow: "Who uses it",
  h2: "Why do athletes drink pickle juice?",
  intro:
    "Pickle juice is salty. Pickl.d puts it in a small 80 ml shot with no sugar, so it is easy to carry for the cramp moment. Most people who buy Pickl.d are athletes, and they use it at these moments.",
  tiles: [
    {
      title: "Training and races",
      line: "Before or after long runs, rides and race day.",
      link: "See how it is used",
      href: `${routes.cramp}?for=cramp`,
      image: images.running,
      alt: "Runner carrying a Pickl.d shot on a long road run",
    },
    {
      title: "Gym",
      line: "Before or after a heavy session.",
      link: "See how it is used",
      href: `${routes.cramp}?for=gym`,
      image: images.gym,
      alt: "Gym goer holding a Pickl.d shot after a strength session",
    },
    {
      title: "Match day",
      line: "Football, cricket and badminton. In the kit bag.",
      link: "See how it is used",
      href: `${routes.cramp}?for=match`,
      image: images.match,
      alt: "Two players with Pickl.d shots and kit bags at a match",
    },
    {
      title: "After the party",
      line: "Before bed or the next morning. For adults of legal drinking age.",
      link: "See how it is used",
      href: routes.hangover,
      image: images.morning,
      alt: "Person starting the next morning with a Pickl.d shot",
    },
  ],
};

/* Section 5. What is in it and what is not */
export const whyLabel = {
  eyebrow: "The label",
  h2: "What is in Pickl.d pickle juice",
  inTitle: "In it",
  inList: ["Natural vinegar", "Salt", "Water", "Natural flavouring", "Starch"],
  outTitle: "Not in it",
  outList: ["Sugar", "Calories", "Caffeine"],
  labelLine: "Per 100 g. 0 kcal. 0 g sugar. 0.47 g sodium.",
  caution: "If you have high blood pressure, speak to your doctor before drinking Pickl.d.",
};

/* Section 6. How it compares */
export const whyCompare = {
  eyebrow: "Side by side",
  h2: "Pickle juice vs energy drinks, sports drinks and powders",
  columns: ["Pickl.d shot", "Many energy drinks", "Many sports drinks", "Many electrolyte powders"],
  rows: [
    { label: "Sugar", cells: ["Zero", "Often added", "Often added", "Varies by brand"] },
    { label: "Caffeine", cells: ["None", "Usually yes", "Usually none", "Usually none"] },
    { label: "Prep", cells: ["None", "None", "None", "Mix with water"] },
    { label: "Size", cells: ["One 80 ml shot", "A can", "A full bottle", "A sachet plus water"] },
    {
      label: "Made for",
      cells: ["The cramp and recovery moment", "An energy lift", "Drinking through a session", "Everyday hydration"],
    },
  ],
  note: "This compares typical product types, not brands. Check each label. Carry Pickl.d along with your usual drink.",
};

/* Section 7. Honest taste note */
export const whyTaste = {
  h2: "What does pickle juice taste like?",
  text: "Tangy and salty, like pani puri water or jaljeera. Most people drink it as one quick shot.",
  /** Last sentence of the doc's text; links to the buy box. */
  textLink: { label: "Not sure yet? Start with the pack of 7.", href: "#shop" },
};

/* Section 8. Proof */
export const whyProof = {
  eyebrow: "Proof",
  h2: "Tested at NFSU. Trusted by athletes.",
  nfsuTitle: "NFSU tested",
  nfsuText: "NFSU checked Pickl.d for substances on the WADA prohibited list and for heavy metals.",
  nfsuLink: { label: "See the certificate", href: routes.tested },
  // CLIENT INPUT: written consent for both athlete quotes before launch. Nisha's quote on the
  // live site says "pickle.juice"; get her written OK to print "Pickl.d".
  athleteNames: ["Nisha Millet", "Wanitha Ashok"],
};

/* Section 9. Try it */
export const whyTry = {
  eyebrow: "Try it",
  h2: "Start with 7 shots for ₹350",
  intro: "Try one at your next run, workout or match. Move to 14 or 28 when you know you like it.",
  image: images.bottleInHand,
  imageAlt: "Pickl.d 80 ml recovery shot held in one hand",
  /** The doc pre selects the pack of 7 here: these visitors are new to the product. */
  pack: "7" as const,
};

/* Section 10. Questions */
export const whyFaq = {
  eyebrow: "Questions",
  h2: "Pickle juice questions",
  items: [
    {
      q: "Is pickle juice good for you?",
      a: "Pickl.d has zero sugar, zero calories and no caffeine. It does have salt, 0.47 g of sodium in every 100 g. If you have high blood pressure, speak to your doctor first.",
    },
    {
      q: "Is it safe to drink pickle juice?",
      a: "Pickl.d is made under food safety standards and tested at NFSU. One serving is one 80 ml shot. If you have high blood pressure, speak to your doctor first.",
    },
    {
      q: "Does pickle juice have electrolytes?",
      a: "Yes. Pickle juice is salty, so it has sodium, which is an electrolyte. Pickl.d has 0.47 g of sodium in every 100 g. Calcium and iron are also present.",
    },
    {
      q: "Why does Pickl.d use fermented vinegar?",
      a: "Fermented vinegar gives pickle brine its sour taste. It is the base of every Pickl.d shot.",
    },
    {
      q: "Is Pickl.d the same as the brine in a jar of pickles?",
      a: "It is pickle juice made to drink. Pickl.d tastes the same in every bottle, and there is nothing to scoop out of a jar.",
    },
    {
      q: "How much should I drink?",
      // CLIENT INPUT: the most shots to have in one day. Add it after this sentence.
      a: "One serving is one 80 ml bottle.",
    },
  ],
};

/**
 * Section 11. Related pages. The Learn article link shows only once that
 * article is live (doc rule).
 */
// CLIENT INPUT / BUILD: set to true when /blogs/news/pickle-juice-benefits is published.
export const benefitsArticleLive = false;

export const whyRelated = {
  h2: "Where to next",
  links: [
    { label: "Pickle juice for cramps", href: routes.cramp },
    { label: "Hangover drink for after the party", href: routes.hangover },
    { label: "See the Pickl.d shot", href: routes.product },
    ...(benefitsArticleLive
      ? [{ label: "Pickle juice benefits and what we know so far", href: `${routes.learn}/pickle-juice-benefits` }]
      : []),
  ],
};

/* Part C. Structured data */
export const whySchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://pickld.co.in/" },
    { "@type": "ListItem", position: 2, name: "Why Pickle Juice", item: pageUrl },
  ],
};
