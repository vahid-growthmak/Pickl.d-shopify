/**
 * Shipping Policy copy. Source: Pickld_18_Shipping_Policy_Content, Part B.
 */
import type { PolicySection } from "@/components/pickld/kit";
import { routes } from "../../pickld";
import { Email, PageLink, Phone, type PolicyMeta } from "./shared";

export const shippingMeta: PolicyMeta = {
  title: "Shipping Policy. Delivery Times and Charges. Pickl.d",
  description:
    "Pickl.d ships in 24 to 48 hours. Delivery takes 4 to 7 business days in India and 7 to 14 business days abroad. Free delivery above ₹500.",
  canonical: routes.shipping,
  name: "Shipping Policy",
};

/* Section 1. Summary */
export const shippingHead = {
  h1: "Shipping Policy",
  intro: "We aim to ship your order as quickly and safely as possible.",
};

// CLIENT INPUT: delivery charge below ₹500 ("Below ₹500 it costs [client gives charge].").
// Until it arrives, point 4 shows only its first sentence.
// CLIENT INPUT: delivery time decision, about 3 days or 4 to 7 business days. Copy uses 4 to 7.
const deliveryChargeBelow500: string | null = null;

export const shippingSummary: string[] = [
  "Orders ship in 24 to 48 hours.",
  "Delivery in India takes 4 to 7 business days.",
  "International delivery takes 7 to 14 business days.",
  `Delivery is free on orders above ₹500.${deliveryChargeBelow500 ? ` Below ₹500 it costs ${deliveryChargeBelow500}.` : ""}`,
  "All prices include GST.",
];

/* Sections 2 to 6 */
export const shippingSections: PolicySection[] = [
  {
    h2: "Your address",
    paras: [
      "Please give a full and correct address and pin code when you order. We are not responsible for delays caused by a wrong or incomplete address.",
    ],
  },
  {
    h2: "Tracking your order",
    paras: ["We send you tracking details as soon as your order ships."],
  },
  {
    h2: "International orders",
    paras: [
      "International orders take 7 to 14 business days. Customs duties and taxes are paid by you directly to the courier. International orders cannot be returned.",
    ],
  },
  {
    h2: "Delays",
    paras: [
      "We are not responsible for delays caused by things outside our control, such as weather, courier delays or a wrong or incomplete address.",
    ],
  },
  {
    h2: "Returns, cancellations and refunds",
    paras: [
      <>
        See our <PageLink href={routes.returns}>Returns and Exchanges page</PageLink>.
      </>,
      <>
        Questions about shipping? Email <Email /> or call <Phone />.
      </>,
    ],
  },
];
