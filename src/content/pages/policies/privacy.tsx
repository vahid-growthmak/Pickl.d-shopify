/**
 * Privacy Policy copy. Source: Pickld_21_Privacy_Policy_Content, Part B.
 * Opt out links are the ones on the live Privacy Policy, shown as link text.
 */
import type { PolicySection } from "@/components/pickld/kit";
import { routes, site } from "../../pickld";
import { Email, Ext, Lead, Phone, type PolicyMeta } from "./shared";

export const privacyMeta: PolicyMeta = {
  title: "Privacy Policy. Pickl.d",
  description: "How Pickl.d collects, uses and shares your information when you visit our website or place an order.",
  canonical: routes.privacy,
  name: "Privacy Policy",
};

/** Outside links kept from the live page. */
const links = {
  cookies: "https://www.allaboutcookies.org",
  shopifyPrivacy: "https://www.shopify.com/legal/privacy",
  googlePrivacy: "https://policies.google.com/privacy",
  gaOptOut: "https://tools.google.com/dlpage/gaoptout",
  howAdsWork: "https://thenai.org/about-online-advertising/",
  facebookAds: "https://www.facebook.com/settings/?tab=ads",
  googleAds: "https://www.google.com/settings/ads/anonymous",
  bingAds: "https://about.ads.microsoft.com/en-us/resources/policies/personalized-ads",
  otherAds: "https://optout.aboutads.info/",
};

/* Section 1. Who we are */
export const privacyHead = {
  h1: "Privacy Policy",
  intro:
    "This policy explains how Vishaal Natural Food Products LLP, the company behind Pickl.d, handles your information when you use pickld.co.in or buy from us.",
  // CLIENT INPUT: "[New. Lawyer gives the effective date]". Pass as PageHeader meta once known.
  meta: null as string | null,
};

export const privacySections: PolicySection[] = [
  /* Section 2 */
  {
    h2: "What we collect",
    rows: [
      {
        term: "Device information",
        value:
          "When you visit, we collect details about your device. This includes your browser, IP address, time zone, some cookies, the pages and products you view, the site or search that brought you here and how you use the site.",
      },
      {
        term: "Order information",
        value:
          "When you buy or try to buy, we collect your name, billing and delivery address, payment details such as card or UPI details, email address and phone number.",
      },
    ],
  },
  /* Section 3 */
  {
    h2: "How we collect it",
    rows: [
      {
        term: "Cookies",
        value: (
          <>
            Small data files placed on your device, often with an anonymous ID. <Ext href={links.cookies}>Learn more about cookies</Ext>.
          </>
        ),
      },
      {
        term: "Log files",
        value: "Records of your IP address, browser, internet provider, the pages you came from and left to, and the date and time.",
      },
      { term: "Tags and pixels", value: "Small files that record how you browse the site." },
    ],
  },
  /* Section 4 */
  {
    h2: "How we use it",
    rows: [
      {
        term: "Order information",
        value:
          "To process payments, ship your order, send invoices and order confirmations, talk to you, check orders for risk or fraud and show you information or ads based on what you have shared with us.",
      },
      {
        term: "Device information",
        value:
          "To check for risk or fraud, mainly through your IP address, and to improve the site, for example by studying how people use it and how our ads perform.",
      },
    ],
  },
  /* Section 5. CLIENT INPUT: "[New. Client confirms the other tools in use, such as Meta ads, the WhatsApp message tool, the reviews app and the subscription app]". */
  {
    h2: "Who we share it with",
    paras: ["We share your information with other companies to do the things above."],
    list: [
      <Lead key="shopify" label="Shopify">
        Shopify runs our online store. Read <Ext href={links.shopifyPrivacy}>Shopify&apos;s privacy policy</Ext>.
      </Lead>,
      <Lead key="ga" label="Google Analytics">
        We use Google Analytics to understand how people use our site. Read <Ext href={links.googlePrivacy}>Google&apos;s privacy policy</Ext> or{" "}
        <Ext href={links.gaOptOut}>opt out of Google Analytics</Ext>.
      </Lead>,
    ],
    after: ["We may also share information to follow the law, respond to a lawful request or protect our rights."],
  },
  /* Section 6 */
  {
    h2: "Ads based on your interests",
    paras: ["We use your information to show you ads we think you may like. You can turn these off with the links below."],
    list: [
      <Ext key="how" href={links.howAdsWork}>How online ads work</Ext>,
      <Ext key="fb" href={links.facebookAds}>Facebook ad settings</Ext>,
      <Ext key="g" href={links.googleAds}>Google ad settings</Ext>,
      <Ext key="bing" href={links.bingAds}>Bing personalised ads</Ext>,
      <Ext key="other" href={links.otherAds}>Other ad services</Ext>,
    ],
  },
  /* Section 7 */
  {
    h2: "Do Not Track",
    paras: ["We do not change how we collect or use data when your browser sends a Do Not Track signal."],
  },
  /* Section 8. CLIENT INPUT: "[Lawyer adds rights for people in India]". */
  {
    h2: "Your rights",
    paras: [
      "If you live in Europe, you can ask to see, correct, update or delete your information. Contact us to do this. We process it to fulfil your orders or for our legitimate business needs. Your information may be moved outside Europe, including to India, Canada and the United States.",
    ],
  },
  /* Section 9. CLIENT INPUT: "[Lawyer adds how long device information is kept]". */
  {
    h2: "How long we keep it",
    paras: ["We keep your order information for our records unless you ask us to delete it."],
  },
  /* Section 10 */
  {
    h2: "Age",
    paras: ["Our site is not meant for anyone under 18."],
  },
  /* Section 11 */
  {
    h2: "Changes to this policy",
    paras: [
      "We may update this policy from time to time, for example when our practices change or for operational, legal or regulatory reasons.",
    ],
  },
  /* CLIENT INPUT: "[Lawyer adds the grievance contact if required]". */
  {
    h2: "Contact us",
    paras: [
      <>
        Email <Email />, call <Phone /> or write to {site.legalEntity}, {site.address}, India.
      </>,
    ],
  },
];
