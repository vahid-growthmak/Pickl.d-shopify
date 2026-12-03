import type { Metadata } from "next";
import { PolicyPage } from "@/components/pickld/pages/PolicyPage";
import { policyMetadata } from "@/content/pages/policies/shared";
import { returnsHead, returnsMeta, returnsSections, returnsSummary } from "@/content/pages/policies/returns";

export const metadata: Metadata = policyMetadata(returnsMeta);

/** Returns, Refunds and Cancellations. Copy: Pickld_19_Returns_Refunds_Cancellations_Content, Part B, sections 1 to 7. */
export default function ReturnsPage() {
  return (
    <PolicyPage
      meta={returnsMeta}
      h1={returnsHead.h1}
      intro={returnsHead.intro}
      summary={returnsSummary}
      sections={returnsSections}
    />
  );
}
