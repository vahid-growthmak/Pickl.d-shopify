/**
 * Terms of Service copy. Source: Pickld_22_Terms_of_Service_Content, Part B.
 * The 20 numbered sections and their order match the live page.
 */
import type { PolicySection } from "@/components/pickld/kit";
import { routes, site } from "../../pickld";
import { Email, PageLink, type PolicyMeta } from "./shared";

export const termsMeta: PolicyMeta = {
  title: "Terms of Service. Pickl.d",
  description:
    "The terms for using pickld.co.in and buying Pickl.d, the 80 ml pickle juice shot by Vishaal Natural Food Products LLP.",
  canonical: routes.terms,
  name: "Terms of Service",
};

/* Overview. Text 1 sits in the page header, Texts 2 to 4 open the body. */
export const termsHead = {
  h1: "Terms of Service",
  intro:
    "This website is run by Vishaal Natural Food Products LLP, the company behind Pickl.d. In these terms, we, us and our mean Vishaal Natural Food Products LLP and Pickl.d.",
};

export const termsOverview: string[] = [
  "When you visit our site or buy from us, you agree to these terms. They apply to everyone who uses the site, including people who browse, buy, sell or add content.",
  "New features or tools added to the store are also covered by these terms. We may update these terms by posting changes on this page. If you keep using the site after a change, you accept it.",
  "Our store is hosted on Shopify.",
];

export const termsSections: PolicySection[] = [
  {
    h2: "1. Online store terms",
    paras: [
      "You must be of legal age where you live, or have given consent for a minor in your care to use this site.",
      "You may not use our products for anything unlawful or unauthorised. You must not send worms, viruses or any harmful code.",
      "If you break any of these terms, your use of our services will end right away.",
    ],
  },
  {
    h2: "2. General conditions",
    paras: [
      "We may refuse service to anyone, for any reason, at any time.",
      "Your content, apart from card details, may travel across networks without encryption.",
      "You may not copy, sell, resell or use any part of our service without our written permission.",
    ],
  },
  {
    h2: "3. Accuracy of information",
    paras: [
      "Information on this site may not always be accurate, complete or up to date, and we are not responsible for that. It is for general information only and should not be the only thing you rely on to make decisions. We may update it, but we do not have to.",
    ],
  },
  {
    h2: "4. Changes to the service and prices",
    paras: [
      "Prices may change without notice. We may change or stop the service at any time without notice. We are not liable to you or anyone else for any change, pause or end of the service.",
    ],
  },
  {
    h2: "5. Products",
    paras: [
      <>
        Some products may be sold only online and in limited quantities. Returns follow our{" "}
        <PageLink href={routes.returns}>Returns and Exchanges policy</PageLink>.
      </>,
      "We show colours and images as accurately as we can, but your screen may show them differently.",
      "We may limit sales by person, region or quantity, and may stop selling any product at any time.",
      "We do not promise that a product will meet your expectations, or that every error in the service will be corrected.",
      // New line from the live product page caution. CLIENT INPUT: lawyer approves or removes it.
      "Pickl.d is a food product, not a medicine. If you have high blood pressure, speak to your doctor before drinking it.",
    ],
  },
  {
    h2: "6. Billing and account information",
    paras: [
      "We may refuse or limit any order. If we change or cancel an order, we may contact you using the details you gave. Please keep your account and purchase details correct and up to date.",
    ],
  },
  {
    h2: "7. Optional tools",
    paras: [
      "We may give you access to tools from other companies that we do not control. You use them entirely at your own risk. Any new tools we add are also covered by these terms.",
    ],
  },
  {
    h2: "8. Links to other websites",
    paras: [
      "Our site may include content or services from other companies. We do not review them and are not responsible for any loss that comes from their products or services. Please read their policies before you buy from them.",
    ],
  },
  {
    h2: "9. Your comments and submissions",
    paras: [
      "If you send us comments or ideas, we may edit, copy, publish and use them in any form at any time. We do not keep them private, do not pay for them and do not have to reply. Your comments must not break anyone's rights, be abusive or unlawful, or contain viruses or harmful code.",
    ],
  },
  {
    h2: "10. Personal information",
    paras: [
      <>
        Personal information you share through our store is handled under our <PageLink href={routes.privacy}>Privacy Policy</PageLink>.
      </>,
    ],
  },
  {
    h2: "11. Errors and omissions",
    paras: [
      "Our site may contain errors in prices, descriptions, offers, delivery charges or stock. We may correct them at any time without notice, even after you have placed an order.",
    ],
  },
  {
    h2: "12. Prohibited uses",
    paras: [
      "You must not use our site to break any law or rule, to infringe anyone's intellectual property, to harass, abuse, insult, defame or discriminate against anyone, to give false or misleading information, to upload viruses or harmful code, to collect other people's personal information, for any obscene or immoral purpose, or to get around our security.",
      "We may end your access if you break these rules.",
    ],
  },
  {
    h2: "13. Warranties and liability",
    paras: [
      "We do not promise that our service will always be available, on time or free of errors. You use the service at your own risk. Our products and service are provided as is and as available, without warranties. We are not liable for any direct or indirect damage, loss or claim that comes from using our website or products.",
    ],
  },
  {
    h2: "14. Indemnity",
    paras: [
      "You agree to protect us, our employees, officers, partners, affiliates and suppliers from any claim that comes from you breaking these terms, the law or someone else's rights.",
    ],
  },
  {
    h2: "15. Severability",
    paras: ["If any part of these terms is found unlawful or cannot be enforced, that part is removed and the rest still applies."],
  },
  {
    h2: "16. Termination",
    paras: [
      "These terms apply until you or we end them. You can end them by no longer using our site. We may end your access without notice if you break these terms.",
    ],
  },
  {
    h2: "17. Entire agreement",
    paras: ["These terms and our other policies are the full agreement between you and us. They replace any earlier agreement."],
  },
  {
    // CLIENT INPUT: "[Lawyer adds the city whose courts handle disputes]".
    h2: "18. Governing law",
    paras: ["These terms are governed by the laws of India."],
  },
  {
    h2: "19. Changes to these terms",
    paras: ["We may update these terms at any time. If you keep using our website after a change, you accept it."],
  },
  {
    h2: "20. Contact",
    paras: [
      <>
        Email <Email /> or write to {site.legalEntity}, {site.address}, India.
      </>,
    ],
  },
];
