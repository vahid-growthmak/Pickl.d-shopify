/**
 * Returns, Refunds and Cancellations copy.
 * Source: Pickld_19_Returns_Refunds_Cancellations_Content, Part B.
 */
import type { PolicySection } from "@/components/pickld/kit";
import { clientInputs, routes, site } from "../../pickld";
import { Email, Phone, type PolicyMeta } from "./shared";

export const returnsMeta: PolicyMeta = {
  title: "Returns, Refunds and Cancellations Policy. Pickl.d",
  description:
    "When you can return Pickl.d, how to cancel an order and how long refunds take. Tell us within 24 hours of delivery if an order arrives damaged.",
  canonical: routes.returns,
  name: "Returns and Exchanges",
};

/* Section 1. Summary */
export const returnsHead = {
  h1: "Returns, Refunds and Cancellations",
  intro: "Pickl.d is a food product, so returns are very limited. They apply only in the cases below.",
};

// CLIENT INPUT: return window, 24 or 48 hours (sections 1 and 4). Copy uses 24 hours.
export const returnsSummary: string[] = [
  "Damaged, leaking, tampered or wrong order? Tell us within 24 hours of delivery.",
  "We cannot take returns for taste or for opened packs.",
  "You can cancel within 12 hours if the order has not been packed or shipped.",
];

export const returnsSections: PolicySection[] = [
  /* Section 2 */
  {
    h2: "When we accept a return",
    list: [
      "A manufacturing defect.",
      "A seal, label or pack that is broken or tampered with on arrival.",
      "A product that was damaged or leaking in transit.",
      "The wrong product, or an incomplete order.",
    ],
  },
  /* Section 3. CLIENT INPUT: whether damaged sale items and bundles can still be returned. */
  {
    h2: "When we cannot accept a return",
    list: [
      "You do not like the taste, changed your mind or ordered the wrong item.",
      "The pack has been opened, used or partly consumed.",
      "Damage from misuse after delivery.",
      "Sale items, discounted items, promotional bundles and gift cards.",
      "Products marked non returnable.",
      "International orders.",
    ],
  },
  /* Section 4. Steps, rendered as a numbered list. */
  {
    h2: "How to raise a request",
    list: [
      <>
        Contact us within 24 hours of delivery at <Email /> or <Phone />.
      </>,
      "Share your order number, the courier tracking number and the reason.",
      "Share clear photos. For a defect or leak, the product. For a wrong or incomplete order, the product, its label and the outer box. For a broken seal, the seal or label.",
      "Our quality team inspects the product. Refunds are issued only after they approve the claim.",
    ],
  },
  /* Section 5. CLIENT INPUT: refund timeline (uses the Returns page version) and cash on delivery yes or no. */
  {
    h2: "Refunds",
    paras: [
      "We refund an order when there is a verified manufacturing defect, a broken seal or leak on arrival, a wrong product when the right one is out of stock, or when we cannot fulfil your order.",
      "Refunds go to your original payment method. Cards and net banking take 10 to 14 working days. In busy periods it can take 15 to 18 business days.",
      ...(clientInputs.cashOnDelivery === false ? [] : ["Cash on delivery orders are refunded by NEFT once you share your bank details."]),
      "If a free gift came with your order, please return it with the item.",
      "Return shipping costs are refunded only if the mistake was ours. We may charge shipping in cases that need legal review.",
    ],
  },
  /* Section 6 */
  {
    h2: "Cancelling an order",
    paras: [
      "You can cancel within 12 hours of placing your order, as long as it has not been packed or shipped.",
      "Orders that have shipped, and orders placed during a sale or special offer, cannot be cancelled.",
      <>
        To cancel, email <Email /> with your order number. Your refund starts once we verify the cancellation.
      </>,
    ],
  },
  /* Section 7 */
  {
    h2: "Return address",
    paras: [`${site.legalEntity}, ${site.address}.`],
  },
];
