/**
 * Home page copy. Source: Pickld_01_Home_Page_Content.docx, Part B.
 * Layout and section order: "Pickl.d Homepage – CRO, SEO, AEO and GEO Redesign" PDF.
 */
import { images, routes, site } from "../pickld";

export const homeMeta = {
  title: "Pickle Juice Recovery Shot 80 ml with Zero Sugar by Pickl.d",
  description:
    "Pickl.d is an 80 ml pickle juice shot for cramp, muscle and hangover recovery. Zero sugar and no caffeine. NFSU tested. Ships across India.",
  canonical: "/",
};

/* Section 1. Hero */
export const homeHero = {
  eyebrow: "Fermented recovery shot in 80 ml",
  h1: "The pickle juice recovery shot",
  intro:
    "Pickl.d is an 80 ml shot inspired by pickle brine, for cramp, muscle and hangover recovery. Zero sugar. Zero calories. No caffeine. Nothing to mix.",
  doorsLabel: "Choose your moment",
  doors: [
    {
      icon: "run" as const,
      title: "Cramp and muscle recovery",
      line: "Pickle juice for cramps on runs, in the gym and on match day",
      href: routes.cramp,
    },
    {
      icon: "sunrise" as const,
      title: "Hangover recovery",
      line: "A hangover drink for after the party. For adults of legal drinking age",
      href: routes.hangover,
    },
  ],
  button: { label: "Shop now from ₹350", href: "#shop" },
  buttonLine: "About ₹39 a shot in the pack of 28",
  chip: ["80 ml", "0 g sugar", "0 kcal"],
  card: { title: "NFSU tested", line: "Checked for substances banned in sport" },
  image: images.heroAthlete,
  imageAlt: "Athlete drinking a Pickl.d recovery shot after training",
};

/* Section 3. Shop by moment */
export const homeMoments = {
  eyebrow: "Shop by moment",
  h2: "When people reach for pickle juice",
  intro: "Pick the moment that sounds like your week. Each one opens a page made for it.",
  tiles: [
    {
      title: "Training and races",
      line: "Long runs, rides and race day. Have one before or after your session.",
      link: "Pickle juice for runners",
      href: `${routes.cramp}?for=cramp`,
      image: images.running,
      alt: "Runner carrying a Pickl.d shot on a long road run",
    },
    {
      title: "Gym",
      line: "Before or after a heavy session. Muscle recovery with zero sugar and no caffeine.",
      link: "Post workout recovery drink",
      href: `${routes.cramp}?for=gym`,
      image: images.gym,
      alt: "Gym goer holding a Pickl.d shot after a strength session",
    },
    {
      title: "Match day",
      line: "Football, cricket and badminton. Keep one in your kit bag.",
      link: "Pickle juice for sports",
      href: `${routes.cramp}?for=match`,
      image: images.match,
      alt: "Two players with Pickl.d shots and kit bags at a match",
    },
    {
      title: "After the party",
      line: "Weddings, weekends and New Year. Have one before bed or the next morning. For adults of legal drinking age.",
      link: "Hangover drink",
      href: routes.hangover,
      image: images.morning,
      alt: "Person starting the next morning with a Pickl.d shot",
    },
  ],
};

/* Section 4. What is a pickle juice recovery shot */
export const homeWhatIs = {
  eyebrow: "The short answer",
  h2: "What is a pickle juice recovery shot?",
  answer:
    "A pickle juice recovery shot is a small serving of salty, sour brine that you drink in one go. Pickl.d is inspired by traditional pickle brine. We make it from fermented vinegar, salt and water and bottle it as an 80 ml shot with zero sugar, zero calories and no caffeine.",
  steps: [
    { n: "01", title: "Fermented vinegar brine", line: "Inspired by traditional pickle brine." },
    { n: "02", title: "80 ml and ready to drink", line: "No powder. No shaker. No water needed." },
    { n: "03", title: "Take it when it counts", line: "Before or after a workout or a match, and after a night out." },
  ],
  tasteTitle: "Honest taste note",
  tasteText:
    "It tastes tangy and salty. Most people say it is like pani puri water or jaljeera. Most people drink it as one quick shot.",
  link: { label: "Why do athletes drink pickle juice", href: routes.why },
  factTitle: "Pickl.d at a glance",
  facts: [
    { term: "What it is", value: "Fermented recovery shot inspired by pickle brine" },
    { term: "Serving", value: "One 80 ml bottle, ready to drink" },
    { term: "Per 100 g", value: "0 kcal. 0 g sugar. 0.47 g sodium" },
    { term: "Caffeine", value: "None" },
    { term: "Ingredients", value: "Natural vinegar, salt, water, natural flavouring and starch" },
    { term: "Tested", value: "NFSU, for substances banned in sport and for heavy metals" },
    { term: "Packs", value: "7, 14 or 28 shots from ₹350 to ₹1,099" },
    { term: "Shipping", value: "Ships in 24 to 48 hours across India" },
    { term: "Also on", value: "Blinkit in Bengaluru and Amazon" },
    { term: "Made by", value: "Vishaal Natural Food Products LLP, Bengaluru" },
  ],
};

/* Section 5. Choose your pack */
export const homePack = {
  eyebrow: "Pickle juice shots",
  h2: "Start with 7. Save with 28.",
  badges: ["Subscription and kits only on our website", "Lowest price per shot"],
  image: images.bottleInHand,
  imageAlt: "Pickl.d 80 ml recovery shot next to a box of 7",
};

/* Section 6. Proof from athletes and customers */
export const homeProof = {
  eyebrow: "Pickle juice for athletes",
  h2: "Carried by athletes. Tested at NFSU.",
  nfsuTitle: "Safe for tested athletes",
  nfsuText: "NFSU checked Pickl.d for substances on the WADA prohibited list and for heavy metals.",
  nfsuLink: { label: "See the certificate", href: routes.tested },
  reviewLabel: "Customer review",
  link: { label: "Read all reviews", href: `${routes.product}#reviews` },
};

/* Section 7. How it compares */
export const homeCompare = {
  eyebrow: "Why a pickle juice shot",
  h2: "Pickle juice vs energy drinks and electrolyte powders",
  columns: ["Pickl.d shot", "Many energy drinks", "Many electrolyte powders"],
  rows: [
    { label: "Sugar", cells: ["Zero", "Often added", "Varies by brand"] },
    { label: "Caffeine", cells: ["None", "Usually yes", "Usually none"] },
    { label: "Prep", cells: ["None, 80 ml ready to drink", "None", "Mix with water"] },
    { label: "Made for", cells: ["The cramp and recovery moment", "An energy lift", "Everyday hydration"] },
  ],
  note: "This compares typical product types, not brands. Check each label. Carry Pickl.d along with your usual drink.",
};

/* Section 8. Our story and partners */
export const homeStory = {
  story: {
    eyebrow: "Our story",
    h2: "From a family that grows gherkins",
    text: "Pickl.d was started by brothers Skanda and Pranav. Their family has grown and exported gherkins for decades. In India, imported pickle juice was only sold through costly resellers. So they made their own, as an 80 ml recovery shot.",
    link: { label: "Read our story", href: routes.story },
  },
  partner: {
    eyebrow: "For gyms, teams and stores",
    h2: "Stock Pickl.d where people train",
    text: "A grab and go 80 ml shot with zero sugar. Tested at NFSU for substances banned in sport. Already sold at 35 gyms and centres in Bengaluru.",
    chips: ["Gyms and studios", "Teams and academies", "Race organisers", "Chemists and stores"],
    button: { label: "Send a bulk enquiry", href: routes.partner },
  },
};

/* Section 9. Questions and answers */
export const homeFaq = {
  eyebrow: "Questions",
  h2: "Pickle juice questions, answered",
  side: "Short and direct answers. More by moment on the product page.",
  button: "Still have a question? WhatsApp us",
  items: [
    {
      q: "What is pickle juice?",
      a: "Pickle juice is the salty, sour brine that pickles sit in. Pickl.d is inspired by that brine. We make it from fermented vinegar, salt and water and bottle it as an 80 ml shot with zero sugar, zero calories and no caffeine.",
    },
    {
      q: "What does pickle juice taste like?",
      a: "Tangy and salty. Most people say it tastes like pani puri water or jaljeera. Most people drink it as one quick shot.",
    },
    {
      q: "Is Pickl.d safe for athletes who get tested?",
      a: "Pickl.d was tested at NFSU, the National Forensic Sciences University. It was checked for substances on the WADA prohibited list and for heavy metals. You can see the certificate on our Tested and Certified page.",
    },
    {
      q: "When should I drink pickle juice?",
      a: "Have one before or after a workout or a match. After a night out, have one before bed or the next morning.",
    },
    {
      q: "Who should check with a doctor first?",
      a: "If you have high blood pressure, speak to your doctor before drinking Pickl.d. It has 0.47 g of sodium in every 100 g.",
    },
    {
      q: "Where can I buy pickle juice in India?",
      a: "Right here on our website. Orders ship in 24 to 48 hours and reach you in 4 to 7 business days. Packs of 14 and 28 are only here. You can also find Pickl.d on Blinkit in Bengaluru and on Amazon.",
    },
  ],
};

/* Section 10. Learn cards */
export const homeLearn = {
  eyebrow: "From the Learn page",
  h2: "Simple answers to common questions",
  link: { label: "Visit the Learn page", href: routes.learn },
  cardLink: "Read article",
  cards: [
    {
      tag: "Cramps",
      title: "How to stop a muscle cramp fast",
      line: "Simple steps for when a cramp hits during a run, a match or a workout.",
      href: `${routes.learn}/how-to-stop-a-muscle-cramp-fast`,
    },
    {
      tag: "Pickle juice",
      title: "Pickle juice benefits and what we know so far",
      line: "What pickle juice is, how it is made and what research does and does not say.",
      href: `${routes.learn}/pickle-juice-benefits`,
    },
    {
      tag: "After the party",
      title: "Is there a hangover cure? What helps the morning after",
      line: "How to plan ahead for a big night and feel more like yourself the next day.",
      href: `${routes.learn}/hangover-cure`,
    },
  ],
};

/* Section 11. Final call to action */
export const homeFinal = {
  h2: "Keep one in your kit bag",
  text: "Start with 7 shots for ₹350. Save with 28 at about ₹39 a shot.",
  button: "Add the pack of 7",
  small: "Free delivery above ₹500. Ships in 24 to 48 hours.",
};

/* Part C. Structured data */
export const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Pickl.d",
      legalName: "Vishaal Natural Food Products LLP",
      url: "https://pickld.co.in/",
      logo: `${site.url}${site.logo}`,
      email: "info@pickld.co.in",
      telephone: "+91 94489 92890",
      address: {
        "@type": "PostalAddress",
        streetAddress: "147, 2nd Floor, Above Vasavi Glass and Plywood, 1st Main Road, Seshadripuram",
        addressLocality: "Bengaluru",
        postalCode: "560020",
        addressCountry: "IN",
      },
      description:
        "Pickl.d is an 80 ml fermented recovery shot inspired by pickle brine, from Bengaluru, India. Zero sugar. Zero calories. No caffeine.",
      sameAs: [site.instagram, site.facebook],
    },
    { "@type": "WebSite", name: "Pickl.d", url: "https://pickld.co.in/" },
  ],
};
