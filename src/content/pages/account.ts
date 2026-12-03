/**
 * Account page copy. Source: Pickld_16_Account_Page_Content, Part B (v2.0).
 *
 * In production this is Shopify's customer account; Shopify supplies the
 * customer's name, orders and subscription. This build has no customer data,
 * so the page renders the empty state: no greeting name, no order rows and
 * no subscription block. Nothing here is invented order data.
 */
import { features, routes, whatsapp } from "../pickld";

export const accountMeta = {
  title: "Your Account. Pickl.d",
  description: "Your Pickl.d account.",
  canonical: routes.account,
};

/* Section 1. Welcome. Doc: "Hi [first name]. Track orders, buy again and manage your details here." */
export const accountWelcome = {
  h1: "Your account",
  /** "Hi {first name}. " is prefixed when Shopify gives a first name. */
  greeting: (firstName: string | null) => (firstName ? `Hi ${firstName}. ` : ""),
  text: "Track orders, buy again and manage your details here.",
};

/* Section 2. Orders */
export const accountOrders = {
  h2: "Your orders",
  columns: ["Order number", "Date", "Pack", "Total", "Status"],
  buyAgain: "Buy again",
  track: "Track order",
  empty: "No orders yet.",
  emptyLink: { label: "Start with 7 shots for ₹350", href: routes.product },
};

/* Section 3. Subscription. Show rule: only when the app is live and the buyer has one. */
export const accountSubscription = {
  enabled: features.subscriptionLive,
  h2: "Your subscription",
  line: (date: string, pack: string) => `Next order on ${date}. ${pack} every 4 weeks.`,
  buttons: ["Skip next order", "Pause", "Change pack", "Cancel"],
};

/**
 * Section 4. Details. Shopify serves these customer account routes in
 * production (default address and profile fields, and log out).
 */
export const accountDetails = {
  h2: "Your details",
  links: [
    { label: "Addresses", href: `${routes.account}/addresses` },
    { label: "Contact details", href: `${routes.account}/profile` },
    { label: "Log out", href: `${routes.account}/logout` },
  ],
};

/* Section 5. Help */
export const accountHelp = {
  h2: "Need help?",
  links: [
    { label: "Read the FAQs", href: routes.faqs },
    { label: "Returns and refunds", href: routes.returns },
    { label: "WhatsApp us", href: whatsapp.href },
  ],
};
