/**
 * FAQs page copy. Source: Pickld_10_FAQs_Content, Part B (v2.0).
 * Every question and answer is word for word from the doc.
 *
 * Client inputs: a question whose answer is still wholly in brackets in the
 * doc is kept here with `pending: true` and is left off the page and out of
 * the FAQPage schema until the client fills it in (doc Part C). Where only part
 * of an answer is bracketed and the rest reads correctly, the rest is shown.
 */
import { clientInputs, features, routes, site } from "../pickld";

export const faqsMeta = {
  title: "Pickle Juice Questions and Answers from Pickl.d",
  description:
    "Answers on taste, ingredients, sodium, testing, hangovers, delivery and returns for Pickl.d, the 80 ml pickle juice shot with zero sugar.",
  canonical: routes.faqs,
};

/* Section 1. Header */
export const faqsHeader = {
  eyebrow: "FAQs",
  h1: "Pickle juice questions, answered",
  intro: "Short and direct answers about Pickl.d. Pick a topic below.",
  jumpLabel: "Topics",
};

/**
 * A question. `a` is the plain answer (used for the FAQPage schema and, unless
 * `links` are given, for the page). `links` turns exact phrases inside the
 * answer into links on the page without changing a word.
 */
export type FaqQ = {
  q: string;
  a: string;
  links?: { text: string; href: string }[];
  /** Answer still waiting on a client input: not shown, not in schema. */
  pending?: boolean;
};

export type FaqGroup = {
  id: string;
  /** Jump link label, word for word from the doc's Section 1 list. */
  jump: string;
  h2: string;
  items: FaqQ[];
  link?: { label: string; href: string };
  /** Group is hidden while this is false (doc show rules). */
  show?: boolean;
};

const tel = `tel:${site.phone.replace(/\s+/g, "")}`;

export const faqGroups: FaqGroup[] = [
  /* Section 2 */
  {
    id: "about",
    jump: "About Pickl.d",
    h2: "About Pickl.d",
    items: [
      {
        q: "What is Pickl.d?",
        a: "Pickl.d is an 80 ml recovery shot inspired by pickle brine, for cramp, muscle and hangover recovery. It has zero sugar, zero calories and no caffeine.",
      },
      {
        q: "Is Pickl.d the same as pickle juice?",
        a: "Yes. Pickl.d is pickle juice made to drink, in an 80 ml shot. It is made from fermented vinegar, salt and water, the same base as pickle brine. So it tastes salty and sour, and the same in every bottle.",
      },
      {
        q: "Who makes Pickl.d?",
        a: "Vishaal Natural Food Products LLP in Bengaluru. Pickl.d was started by brothers Skanda and Pranav, from a family that has grown and exported gherkins for decades.",
        links: [{ text: "Skanda and Pranav", href: routes.story }],
      },
    ],
  },
  /* Section 3 */
  {
    id: "taste-and-use",
    jump: "Taste and use",
    h2: "Taste and use",
    items: [
      { q: "What does pickle juice taste like?", a: "Tangy and salty, like pani puri water or jaljeera. Most people drink it as one quick shot." },
      { q: "When should I drink it?", a: "Before or after a workout, a run or a match. After a night out, have one before bed or the next morning." },
      {
        q: "How much pickle juice should I drink in a day?",
        // CLIENT INPUT: "[Client gives the most shots to have in one day]" appended after this sentence.
        a: "One serving is one 80 ml bottle.",
      },
      {
        q: "Can I drink it every day?",
        // CLIENT INPUT: "[Client gives the answer]. If you have high blood pressure, speak to your doctor first."
        // Without the client's answer the rest does not answer the question, so it stays hidden.
        a: "If you have high blood pressure, speak to your doctor first.",
        pending: true,
      },
      {
        q: "How do I store it and how long does it last?",
        // CLIENT INPUT: "[Client gives the storage rule and shelf life]"
        a: "",
        pending: true,
      },
    ],
  },
  /* Section 4 */
  {
    id: "ingredients-and-health",
    jump: "Ingredients and health",
    h2: "Ingredients and health",
    items: [
      { q: "What is in Pickl.d?", a: "Natural vinegar, salt, water, natural flavouring and starch." },
      { q: "Does it have sugar, calories or caffeine?", a: "No. The label shows 0 g sugar and 0 kcal, and there is no caffeine." },
      { q: "How much sodium is in pickle juice?", a: "Pickl.d has 0.47 g of sodium in every 100 g." },
      { q: "Who should check with a doctor first?", a: "If you have high blood pressure, speak to your doctor before drinking Pickl.d." },
      {
        q: "Does pickle juice have side effects?",
        // CLIENT INPUT: "[Client adds any other caution from the label]" appended after this answer.
        a: "Pickl.d is salty. If you have been told to cut down on salt, or you have high blood pressure, speak to your doctor first.",
      },
      {
        q: "Does Pickl.d have alcohol?",
        // CLIENT INPUT: "[Client answers from the lab report]"
        a: "",
        pending: true,
      },
    ],
  },
  /* Section 5 */
  {
    id: "athletes-and-testing",
    jump: "Athletes and testing",
    h2: "Athletes and testing",
    items: [
      {
        q: "Is Pickl.d safe for athletes who get tested?",
        a: "Pickl.d was tested at NFSU and checked for substances on the WADA prohibited list. No banned or doping substances were found. Show the certificate to your coach or team doctor before you use it.",
        links: [{ text: "the certificate", href: clientInputs.nfsuCertificateUrl ?? routes.tested }],
      },
      {
        q: "Is Pickl.d WADA approved?",
        a: "WADA does not approve products. Pickl.d was checked at NFSU against the WADA prohibited list.",
        links: [{ text: "checked at NFSU", href: routes.tested }],
      },
      {
        q: "Is pickle juice good for cramps?",
        a: "Pickl.d is a cramp recovery shot. Most people who buy it are athletes, and they carry it for the cramp moment. For cramps that keep coming back, speak to a doctor.",
        links: [{ text: "cramp recovery shot", href: routes.cramp }],
      },
    ],
  },
  /* Section 6 */
  {
    id: "after-the-party",
    jump: "After the party",
    h2: "After the party",
    items: [
      {
        q: "Is pickle juice good for a hangover?",
        a: "Pickl.d is a recovery shot for the morning after, inspired by pickle brine. It has zero sugar and no caffeine. It is for adults of legal drinking age.",
        links: [{ text: "recovery shot for the morning after", href: routes.hangover }],
      },
      {
        q: "Is Pickl.d a hangover cure?",
        a: "No. Pickl.d is not a cure or a medicine. It is a zero sugar recovery shot for the morning after. Drink water and rest too.",
      },
    ],
  },
  /* Section 7 */
  {
    id: "orders-and-delivery",
    jump: "Orders and delivery",
    h2: "Orders and delivery",
    items: [
      { q: "How long does delivery take?", a: "Orders ship in 24 to 48 hours and reach you in 4 to 7 business days anywhere in India." },
      { q: "Is delivery free?", a: "Yes, on orders above ₹500." },
      { q: "How do I track my order?", a: "We send you tracking details as soon as your order ships." },
      {
        q: "Do you offer cash on delivery?",
        // CLIENT INPUT: "[Client confirms]" (clientInputs.cashOnDelivery). Hidden until the client answers.
        a: "",
        pending: true,
      },
      {
        q: "Do you ship outside India?",
        a: "Yes. International orders take 7 to 14 business days. Customs duties and taxes are paid to the courier.",
      },
      {
        q: "Where else can I buy pickle juice in India?",
        a: "Pickl.d is on Blinkit in Bengaluru and on Amazon. Packs of 14 and 28 are only on our website.",
        links: [
          { text: "Blinkit", href: clientInputs.blinkitUrl },
          { text: "Amazon", href: clientInputs.amazonUrl },
          { text: "our website", href: routes.product },
        ],
      },
    ],
  },
  /* Section 8 */
  {
    id: "returns",
    jump: "Returns",
    h2: "Returns",
    items: [
      {
        q: "What if my order arrives damaged or wrong?",
        a: "Tell us within 24 hours of delivery. Share your order number, the courier tracking number and clear photos. Refunds are issued only after our quality team inspects the product and approves the claim.",
      },
      {
        q: "Can I return it if I do not like the taste?",
        a: "No. We cannot take returns for taste or for opened packs. Start with the pack of 7 if you are not sure.",
        links: [{ text: "the pack of 7", href: routes.product }],
      },
      {
        q: "How long do refunds take?",
        a: "Once approved, refunds to a card or net banking take 10 to 14 working days. In busy periods it can take up to 18 business days.",
      },
    ],
    link: { label: "Read the full returns policy", href: routes.returns },
  },
  /* Section 9. Show rule: hide until the subscription app is live. */
  {
    id: "subscription",
    jump: "Subscription",
    h2: "Subscription",
    show: features.subscriptionLive,
    items: [
      {
        q: "How does the subscription work?",
        a: "Pick a pack and get it every 4 weeks. Skip, pause, change your pack or cancel from your account.",
        links: [{ text: "your account", href: routes.account }],
      },
      { q: "Can I cancel any time?", a: "Yes. Cancel from your account before your next order ships." },
    ],
  },
  /* Section 10 */
  {
    id: "bulk-orders",
    jump: "Bulk orders",
    h2: "Bulk orders and contact",
    items: [
      {
        q: "Can my gym, team or store order in bulk?",
        a: "Yes. Send us a bulk enquiry on our Partner with Us page.",
        links: [{ text: "Partner with Us", href: routes.partner }],
      },
      {
        q: "How do I contact you?",
        a: "Email info@pickld.co.in or call +91 94489 92890.",
        links: [
          { text: site.email, href: `mailto:${site.email}` },
          { text: site.phone, href: tel },
        ],
      },
    ],
  },
];

/** Section 10 box. The button opens WhatsApp on the client number. */
export const faqsBox = {
  line: "Still have a question?",
  button: "WhatsApp us",
};

/** Groups and questions that are live on the page. */
export const visibleFaqGroups = faqGroups
  .filter((g) => g.show !== false)
  .map((g) => ({ ...g, items: g.items.filter((i) => !i.pending) }));

/* Part C. Structured data (FAQPage is built from visibleFaqGroups in the page). */
export const faqsBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
    { "@type": "ListItem", position: 2, name: "FAQs", item: `${site.url}${routes.faqs}` },
  ],
};
