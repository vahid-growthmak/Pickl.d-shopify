/**
 * Subscription Policy copy. Source: Pickld_20_Subscription_Policy_Content, Part B.
 * Show rule: publish only when the subscription app is live (features.subscriptionLive).
 */
import type { PolicySection } from "@/components/pickld/kit";
import { clientInputs, routes } from "../../pickld";
import { Email, PageLink, Phone, type PolicyMeta } from "./shared";

export const subscriptionMeta: PolicyMeta = {
  title: "Subscription Policy. Pickl.d Subscribe and Save",
  description:
    "How the Pickl.d subscription works. Delivery every 4 weeks, how you are charged and how to skip, pause or cancel from your account.",
  canonical: routes.subscriptionPolicy,
  name: "Subscription Policy",
};

/**
 * CLIENT INPUT: everything app specific on this page. Each value is null until
 * the client and the chosen subscription app confirm it; a section whose whole
 * text is a client input is left off the page until then.
 */
const subscriptionInputs = {
  /** Section 2. "[Client gives when the charge happens, which payment methods work and what happens if a payment fails]" */
  charging: null as string | null,
  /** Section 3. "[Client gives the cut off before the next order, for example how many days before shipping changes must be made]" */
  changeCutoff: null as string | null,
  /** Section 4. "[Client gives how much notice we give before a price change]" */
  priceNotice: null as string | null,
};

/* Section 1. How it works. "[client discount up to 10%]" uses clientInputs.subscriptionDiscount. */
export const subscriptionHead = {
  h1: "Subscription Policy",
  intro: `With a Pickl.d subscription you get your chosen pack every 4 weeks at a lower price${
    clientInputs.subscriptionDiscount ? `, saving ${clientInputs.subscriptionDiscount}` : ""
  }.`,
};

export const subscriptionSections: PolicySection[] = [
  ...(subscriptionInputs.charging ? [{ h2: "How you are charged", paras: [subscriptionInputs.charging] }] : []),
  {
    h2: "Skip, pause, change or cancel",
    paras: [
      <>
        Manage your subscription from <PageLink href={routes.account}>your account</PageLink>.
        {subscriptionInputs.changeCutoff ? ` ${subscriptionInputs.changeCutoff}` : null}
      </>,
    ],
  },
  ...(subscriptionInputs.priceNotice ? [{ h2: "Price changes", paras: [subscriptionInputs.priceNotice] }] : []),
  {
    h2: "Delivery and returns",
    paras: [
      <>
        Subscription orders follow our <PageLink href={routes.shipping}>Shipping Policy</PageLink> and our{" "}
        <PageLink href={routes.returns}>Returns and Exchanges policy</PageLink>.
      </>,
      <>
        Questions? Email <Email /> or call <Phone />.
      </>,
    ],
  },
];
