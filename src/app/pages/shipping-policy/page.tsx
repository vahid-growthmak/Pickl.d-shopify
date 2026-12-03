import type { Metadata } from "next";
import { PolicyPage } from "@/components/pickld/pages/PolicyPage";
import { policyMetadata } from "@/content/pages/policies/shared";
import { shippingHead, shippingMeta, shippingSections, shippingSummary } from "@/content/pages/policies/shipping";

export const metadata: Metadata = policyMetadata(shippingMeta);

/** Shipping Policy. Copy: Pickld_18_Shipping_Policy_Content, Part B, sections 1 to 6. */
export default function ShippingPolicyPage() {
  return (
    <PolicyPage
      meta={shippingMeta}
      h1={shippingHead.h1}
      intro={shippingHead.intro}
      summary={shippingSummary}
      sections={shippingSections}
    />
  );
}
