/**
 * Tested and Certified page copy. Source: Pickld_08_Tested_and_Certified_Content, Part B.
 * Every string below is word for word from the doc. Bracketed client inputs
 * are left out and marked with a CLIENT INPUT comment.
 */
import { clientInputs, images, routes, site } from "../pickld";

export const testedMeta = {
  title: "Pickl.d Is NFSU Tested for Substances Banned in Sport",
  description:
    "See the NFSU test for Pickl.d. Checked for substances on the WADA prohibited list and for heavy metals. FSSAI licensed. Download the certificate.",
  canonical: routes.tested,
};

/**
 * CLIENT INPUT: the NFSU certificate PDF, to be hosted on pickld.co.in as
 * e.g. /pickld-nfsu-test-certificate.pdf (clientInputs.nfsuCertificateUrl).
 * Until it arrives the download buttons scroll to "What NFSU checked".
 */
export const certificate = clientInputs.nfsuCertificateUrl
  ? { href: clientInputs.nfsuCertificateUrl, ready: true }
  : { href: "#nfsu-test", ready: false };

/* Section 1. Hero */
export const testedHero = {
  eyebrow: "Tested and certified",
  h1: "Tested at NFSU. Made under food safety standards.",
  intro:
    "We had Pickl.d tested so athletes do not have to guess. Here is what was checked and the certificate to prove it.",
  button: "Download the NFSU certificate",
};

/* Section 2. The NFSU test */
export const testedNfsu = {
  eyebrow: "The test",
  h2: "What NFSU checked",
  facts: [
    {
      title: "Who tested it",
      text: "NFSU, the National Forensic Sciences University, India's national university for forensic science.",
    },
    {
      title: "What was checked",
      text: "Substances on the WADA prohibited list, the list used in tested sport. Heavy metals too.",
    },
    {
      title: "What was found",
      // CLIENT INPUT: the heavy metal result wording from the certificate. Add it after this sentence.
      text: "No banned or doping substances.",
    },
    // CLIENT INPUT: Fact 4 "When and which batch". The text is a bracket
    // ("[Client gives the test date and the batch number from the certificate]"). Add the card once supplied.
    // CLIENT INPUT: Fact 5 "How often we test". The text is a bracket
    // ("[Client confirms how often batches are tested]"). Add the card once supplied.
  ],
};

/* Section 3. What it means for athletes */
export const testedAthletes = {
  eyebrow: "For tested athletes",
  h2: "Compete in tested sport?",
  text: "Download the certificate and show it to your coach or team doctor. You stay in charge of what you take, so always check with them first.",
  button: "Download the NFSU certificate",
};

/**
 * Section 4. Food safety.
 * CLIENT INPUT: a caption for BRCGS, IFS and Orthodox only after the client
 * confirms what each certificate covers ("[Client confirms what this
 * certificate covers]"). FSSAI shows "Licence number ..." once
 * clientInputs.fssaiLicence is set.
 */
export const testedSafety = {
  eyebrow: "Food safety",
  h2: "Made under food safety standards",
  marks: [
    {
      name: "FSSAI",
      text: clientInputs.fssaiLicence ? `Licence number ${clientInputs.fssaiLicence}.` : null,
      image: images.fssai,
      alt: "FSSAI mark",
    },
    { name: "BRCGS", text: null as string | null, image: images.brcgs, alt: "BRCGS mark" },
    { name: "IFS", text: null as string | null, image: images.ifs, alt: "IFS mark" },
    { name: "Orthodox", text: null as string | null, image: images.orthodox, alt: "Orthodox mark" },
  ],
};

/* Section 5. How it is made */
export const testedProcess = {
  eyebrow: "Our process",
  h2: "Made in batches, by us",
  text: "We make our brine in house from fermented vinegar, salt and water, then bottle it in batches as 80 ml shots.",
  // CLIENT INPUT: process photos of making and bottling. Closest existing photo until they arrive.
  image: images.pour,
  imageAlt: "Pickl.d shots being bottled in batches",
};

/* Section 6. The label */
export const testedLabel = {
  h2: "What is on our label",
  ingredientsLabel: "Ingredients",
  ingredients: "Natural vinegar, salt, water, natural flavouring and starch.",
  rows: [
    { label: "Energy", value: "0 kcal" },
    { label: "Protein", value: "0 g" },
    { label: "Total sugars", value: "0 g" },
    { label: "Sodium", value: "0.47 g" },
    { label: "Calcium", value: "Present" },
    { label: "Iron", value: "Present" },
  ],
  servingLine: "Values per 100 g. One serving is one 80 ml bottle.",
  caution: "If you have high blood pressure, speak to your doctor before drinking Pickl.d.",
};

/* Section 7. Questions */
export const testedFaq = {
  h2: "Testing questions",
  items: [
    {
      q: "Is Pickl.d safe for athletes who get tested?",
      a: "Pickl.d was tested at NFSU and checked for substances on the WADA prohibited list. No banned or doping substances were found. Show the certificate to your coach or team doctor before you use it.",
    },
    {
      q: "Is Pickl.d WADA approved?",
      a: "WADA does not approve products. Pickl.d was checked at NFSU against the WADA prohibited list, the list used in tested sport.",
    },
    { q: "Can I see the certificate?", a: "Yes. Download it from the top of this page." },
    // CLIENT INPUT: Q4 "Is every batch tested?" The answer is a bracket
    // ("[Client confirms how often batches are tested]"). Add it once confirmed.
    {
      q: "Is Pickl.d FSSAI licensed?",
      // CLIENT INPUT: "Our FSSAI licence number is [client gives number]." shows once clientInputs.fssaiLicence is set.
      a: clientInputs.fssaiLicence ? `Yes. Our FSSAI licence number is ${clientInputs.fssaiLicence}.` : "Yes.",
    },
  ],
};

/* Section 8. Try it */
export const testedTry = {
  h2: "Ready to try it?",
  text: "Start with 7 shots for ₹350.",
  button: "Add the pack of 7",
  link: { label: "See all packs", href: routes.product },
};

/* Part C. Structured data */
export const testedSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://pickld.co.in/" },
    { "@type": "ListItem", position: 2, name: "Tested and Certified", item: `${site.url}${routes.tested}` },
  ],
};
