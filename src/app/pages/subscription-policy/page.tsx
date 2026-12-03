import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PolicyPage } from "@/components/pickld/pages/PolicyPage";
import { features } from "@/content/pickld";
import { policyMetadata } from "@/content/pages/policies/shared";
import { subscriptionHead, subscriptionMeta, subscriptionSections } from "@/content/pages/policies/subscription";

export const metadata: Metadata = policyMetadata(subscriptionMeta);

/**
 * Subscription Policy. Copy: Pickld_20_Subscription_Policy_Content, Part B.
 * Show rule: publish only when the subscription app is live.
 */
export default function SubscriptionPolicyPage() {
  if (!features.subscriptionLive) notFound();
  return (
    <PolicyPage
      meta={subscriptionMeta}
      h1={subscriptionHead.h1}
      intro={subscriptionHead.intro}
      sections={subscriptionSections}
    />
  );
}
