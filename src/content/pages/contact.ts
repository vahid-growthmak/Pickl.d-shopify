/**
 * Contact page copy. Source: Pickld_17_Contact_Page_Content, Part B (v2.0).
 * Every string below is word for word from the doc's "Website copy" tables.
 */
import { clientInputs, routes, site, whatsapp } from "../pickld";

export const contactMeta = {
  title: "Contact Pickl.d. WhatsApp, Email, Phone and Address",
  description:
    "Contact Pickl.d by WhatsApp, email at info@pickld.co.in or phone. Vishaal Natural Food Products LLP, Seshadripuram, Bengaluru.",
  canonical: routes.contact,
};

/* Section 1. Header */
export const contactHeader = {
  h1: "Contact Pickl.d",
  intro: "Questions about an order, the product or bulk supply? We are happy to help.",
};

/* Section 2. Quick help. Doc: "Card 1 Questions about Pickl.d. Read the FAQs" etc. */
export const contactQuick = {
  label: "Quick help",
  cards: [
    { title: "Questions about Pickl.d", linkText: "Read the FAQs", href: routes.faqs },
    { title: "Damaged or wrong order", linkText: "See returns and refunds", href: routes.returns },
    { title: "Bulk orders for a gym, team or store", linkText: "Partner with us", href: routes.partner },
  ],
};

/** "919448992890" -> "+91 94489 92890" */
const formatIndian = (n: string) => {
  const d = n.replace(/\D/g, "");
  const local = d.startsWith("91") && d.length === 12 ? d.slice(2) : d;
  return local.length === 10 ? `+91 ${local.slice(0, 5)} ${local.slice(5)}` : `+${d}`;
};

/* Section 3. Ways to reach us */
export const contactReach = {
  h2: "Reach us",
  rows: [
    // CLIENT INPUT: "[Client gives WhatsApp number]". Uses clientInputs.whatsappNumber,
    // which is the published phone until the client confirms a WhatsApp number.
    { icon: "whatsapp" as const, term: "WhatsApp", value: formatIndian(clientInputs.whatsappNumber), href: whatsapp.href },
    { icon: "mail" as const, term: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: "phone" as const, term: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s+/g, "")}` },
    // CLIENT INPUT: "Hours. [Client gives the days and hours we reply]". Row added once given.
    // CLIENT INPUT: "Reply time. [Client gives how soon we reply]". Row added once given.
    {
      icon: "pin" as const,
      term: "Address",
      value: "Vishaal Natural Food Products LLP. 147, 2nd Floor, Above Vasavi Glass and Plywood, 1st Main Road, Seshadripuram, Bangalore 560020.",
    },
  ] as { icon: "whatsapp" | "mail" | "phone" | "pin"; term: string; value: string; href?: string }[],
};

/* Section 4. Contact form */
export const contactForm = {
  h2: "Send us a message",
  to: site.email,
  fields: {
    name: "Your name",
    email: "Email",
    phone: "Phone number",
    order: "Order number, if you have one",
    message: "Your message",
  },
  button: "Send message",
  // CLIENT INPUT: the doc's line continues "and will reply within [client gives reply time]."
  // The clause is added back once the reply time is known.
  thanks: "Thanks. We have your message.",
};

/* Part C. Structured data */
export const contactSchema = [
  {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    url: `${site.url}${routes.contact}`,
    mainEntity: {
      "@type": "Organization",
      name: "Pickl.d",
      legalName: site.legalEntity,
      email: site.email,
      telephone: site.phone,
      // CLIENT INPUT: add the WhatsApp number to contactPoint once the client gives it.
      contactPoint: { "@type": "ContactPoint", contactType: "customer service", email: site.email, telephone: site.phone, areaServed: "IN" },
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: "Contact", item: `${site.url}${routes.contact}` },
    ],
  },
];
