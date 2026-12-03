import type { Metadata } from "next";
import { PolicyPage } from "@/components/pickld/pages/PolicyPage";
import { policyMetadata } from "@/content/pages/policies/shared";
import { privacyHead, privacyMeta, privacySections } from "@/content/pages/policies/privacy";

export const metadata: Metadata = policyMetadata(privacyMeta);

/** Privacy Policy. Copy: Pickld_21_Privacy_Policy_Content, Part B, sections 1 to 11. */
export default function PrivacyPolicyPage() {
  return (
    <PolicyPage
      meta={privacyMeta}
      h1={privacyHead.h1}
      intro={privacyHead.intro}
      metaLine={privacyHead.meta}
      sections={privacySections}
    />
  );
}
