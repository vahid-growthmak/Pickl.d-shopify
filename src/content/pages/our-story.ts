/**
 * Our Story page copy. Source: Pickld_09_Our_Story_Content, Part B (version 3).
 * Every string below is word for word from the doc's "Website copy" tables.
 * Bracketed client inputs are never published; see the CLIENT INPUT notes.
 */
import { athletes, clientInputs, images, routes, site } from "../pickld";

export const storyMeta = {
  title: "The Story Behind Pickl.d, From a Gherkin Growing Family",
  description:
    "Pickl.d was started by brothers Skanda and Pranav, from a family that has grown and exported gherkins for decades. Here is why they made it.",
  canonical: routes.story,
};

/**
 * CLIENT INPUT: photo of Skanda and Pranav together (Part D, Section 1). Until
 * it arrives the hero uses the gherkin and bottle photo the doc allows, with
 * an honest alt text; the doc's alt is used once clientInputs.foundersPhoto is set.
 */
const founderPhoto = clientInputs.foundersPhoto;
/** "Pranav [client gives surname]". The surname is added once clientInputs.pranavSurname is set. */
const pranav = clientInputs.pranavSurname ? `Pranav ${clientInputs.pranavSurname}` : "Pranav";

/* Section 1. Hero */
export const storyHero = {
  eyebrow: "Our story",
  h1: "The story behind Pickl.d",
  intro: "Two brothers, a family that grows gherkins and one simple idea. Make a pickle brine you can carry and drink.",
  image: founderPhoto ?? images.pour,
  imageAlt: founderPhoto ? "Pickl.d founders Skanda and Pranav" : "Pickl.d 80 ml shots with gherkins on a green background",
};

/* Section 2. The family */
export const storyFamily = {
  eyebrow: "Where we come from",
  h2: "A family that grows gherkins",
  // CLIENT INPUT: "[Client adds the founding year and where the gherkins are grown]" from clientInputs.familyDetails.
  text: `Our family has grown and exported gherkins for decades.${clientInputs.familyDetails ? ` ${clientInputs.familyDetails}` : ""}`,
  // CLIENT INPUT (approval): the CRO guide asks the client to approve this wording.
  text2:
    "Pickles have always been part of our work. Brothers Skanda and Pranav saw pickle juice shots sold abroad and decided to make one in India, from a family that knows pickles.",
  // CLIENT INPUT: gherkin farm or packing photo (Part D, Section 2). Rendered only when set.
  image: clientInputs.gherkinPhoto,
  imageAlt: "Gherkins grown by the family behind Pickl.d",
};

/**
 * Section 3. Meet the founders.
 * Doc show rule: show only when the client sends the founder photos and one
 * line for each founder. Never write lines for them. Role text is
 * "Co founder. [Client adds one line on what ... does at Pickl.d]".
 */
const f = clientInputs.founders;
export const storyFounders = {
  h2: "Meet the founders",
  show: Boolean(f.skanda.photo && f.skanda.line && f.pranav.photo && f.pranav.line),
  people: [
    { name: "Skanda Preetham", role: `Co founder. ${f.skanda.line ?? ""}`.trim(), photo: f.skanda.photo },
    { name: pranav, role: `Co founder. ${f.pranav.line ?? ""}`.trim(), photo: f.pranav.photo },
  ].map((p) => ({ ...p, alt: `${p.name}, co founder of Pickl.d` })),
};

/* Section 4. Why we made it */
export const storyWhy = {
  eyebrow: "Why Pickl.d",
  h2: "Why India needed its own",
  paras: [
    "In India, pickle juice shots were only available through costly resellers.",
    "At the same time, most drinks on the shelf were full of sugar or caffeine. Skanda and Pranav wanted something simple that people could rely on instead.",
    "They wanted to give back with something honest, with nothing to hide on the label.",
    "So they made Pickl.d. A pickle juice recovery shot, made for India.",
  ],
};

/**
 * Section 5. From our family to your kit bag. Five steps, icons on desktop,
 * a vertical line of steps on mobile. Doc: if the client gives a year for any
 * step, show it above the step title (`year`); otherwise no dates.
 */
export const storyMake = {
  eyebrow: "How it is made",
  h2: "From our family to your kit bag",
  steps: [
    { icon: "heart" as const, year: null as string | null, title: "The gherkins", text: "Our family grows and exports gherkins." },
    { icon: "bottle" as const, year: null as string | null, title: "The brine", text: "We make our brine in house from fermented vinegar, salt and water." },
    { icon: "nosugar" as const, year: null as string | null, title: "The shot", text: "We bottle it in batches as an 80 ml shot. Zero sugar, zero calories and no caffeine." },
    { icon: "shield" as const, year: null as string | null, title: "The test", text: "NFSU checked it for substances banned in sport and for heavy metals." },
    { icon: "run" as const, year: null as string | null, title: "The people", text: "Runners, gym regulars and players carry it for the cramp moment." },
  ],
  link: { label: "See the test certificate", href: clientInputs.nfsuCertificateUrl ?? routes.tested },
};

/* Section 6. Where you find us */
export const storyToday = {
  eyebrow: "Today",
  h2: "Where Pickl.d is today",
  facts: [
    { n: "01", title: "Sold at 35 gyms and centres in Bengaluru." },
    { n: "02", title: "On Blinkit in Bengaluru and on Amazon across India." },
    { n: "03", title: "On our website with packs of 14 and 28 that you will not find anywhere else." },
  ],
  button: { label: "Shop on our website", href: routes.product },
  partnerLine: "Run a gym, a team or a store?",
  partnerLink: { label: "Partner with us", href: routes.partner },
};

/* Section 7. Athletes who use it */
export const storyAthletes = {
  eyebrow: "Carried by athletes",
  h2: "Who drinks Pickl.d",
  // CLIENT INPUT (approval): confirm the client is happy to say the Ironman line in public.
  intro: "Most people who buy Pickl.d are athletes. Ironman level athletes carry it too.",
  link: { label: "Read all reviews", href: `${routes.product}#reviews` },
  // CLIENT INPUT: written consent for every quote before launch, incl. Nisha's OK
  // to print "Pickl.d" and Sunil's OK for the short quote. The doc's bracketed
  // consent notes are internal and never printed.
  athletes,
};

/* Section 8. Company details */
export const storyCompany = {
  h2: "Who we are",
  rows: [
    { term: "Brand", value: "Pickl.d" },
    { term: "Company", value: site.legalEntity },
    { term: "Founders", value: `Skanda Preetham and ${pranav}` },
    { term: "Based in", value: "Bengaluru, India" },
    { term: "Address", value: site.address },
    { term: "Email", value: site.email, href: `mailto:${site.email}` },
    { term: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s+/g, "")}` },
    // CLIENT INPUT: "FSSAI licence. [client gives number]". Row shows once clientInputs.fssaiLicence is set.
    ...(clientInputs.fssaiLicence ? [{ term: "FSSAI licence", value: clientInputs.fssaiLicence }] : []),
  ] as { term: string; value: string; href?: string }[],
};

/* Section 9. Try it */
export const storyTry = {
  h2: "Try what we make",
  text: "Start with 7 shots for ₹350.",
  button: "Add the pack of 7",
  link: { label: "See all packs", href: routes.product },
};

/* Part C. Structured data */
export const storySchema = [
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: `${site.url}${routes.story}`,
    mainEntity: {
      "@type": "Organization",
      name: "Pickl.d",
      legalName: site.legalEntity,
      url: `${site.url}/`,
      // CLIENT INPUT: "founder" with the founders' full names, only if the client wants them public.
      address: { "@type": "PostalAddress", addressLocality: "Bengaluru", postalCode: "560020", addressCountry: "IN" },
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: "Our Story", item: `${site.url}${routes.story}` },
    ],
  },
];
