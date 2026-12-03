import type { Metadata } from "next";
import { PolicyPage } from "@/components/pickld/pages/PolicyPage";
import { policyMetadata } from "@/content/pages/policies/shared";
import { termsHead, termsMeta, termsOverview, termsSections } from "@/content/pages/policies/terms";

export const metadata: Metadata = policyMetadata(termsMeta);

/** Terms of Service. Copy: Pickld_22_Terms_of_Service_Content, Part B, overview and sections 1 to 20. */
export default function TermsPage() {
  return (
    <PolicyPage
      meta={termsMeta}
      h1={termsHead.h1}
      intro={termsHead.intro}
      bodyIntro={termsOverview}
      sections={termsSections}
      variant="numbered"
    />
  );
}
