import type { Metadata } from "next";
import { SiteShell } from "@/components/pickld/SiteShell";
import { FaqList, JsonLd, PageHeader, Section, TextLink, WhatsAppPill, faqSchema } from "@/components/pickld/kit";
import { LinkedText } from "@/components/pickld/pages/LinkedText";
import { faqsBox, faqsBreadcrumb, faqsHeader, faqsMeta, visibleFaqGroups } from "@/content/pages/faqs";
import "@/styles/pages/help.css";

export const metadata: Metadata = {
  title: faqsMeta.title,
  description: faqsMeta.description,
  alternates: { canonical: faqsMeta.canonical },
  openGraph: {
    title: faqsMeta.title,
    description: faqsMeta.description,
    url: faqsMeta.canonical,
    type: "website",
  },
};

/**
 * FAQs. Copy: Pickld_10_FAQs_Content, Part B (v2.0).
 *
 *   1 Header with jump links · 2 About Pickl.d · 3 Taste and use ·
 *   4 Ingredients and health · 5 Athletes and testing · 6 After the party ·
 *   7 Orders and delivery · 8 Returns · 9 Subscription (only while the app
 *   is live) · 10 Bulk orders and contact · 11 Footer (shared)
 *
 * One H1. Each group is an H2; each question is an H3 inside a button with
 * aria-expanded (FaqItem). Answers stay in the HTML when closed. The FAQPage
 * schema lists every question shown on the page, once, word for word.
 */
export default function FaqsPage() {
  const allQs = visibleFaqGroups.flatMap((g) => g.items.map((i) => ({ q: i.q, a: i.a })));

  return (
    <SiteShell>
      <JsonLd data={faqsBreadcrumb} />
      <JsonLd data={faqSchema(allQs)} />

      {/* 1. Header */}
      <PageHeader eyebrow={faqsHeader.eyebrow} h1={faqsHeader.h1} intro={faqsHeader.intro}>
        <nav className="pk-faqjump" aria-label={faqsHeader.jumpLabel}>
          <ul>
            {visibleFaqGroups.map((g) => (
              <li key={g.id}>
                <a href={`#${g.id}`}>{g.jump}</a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      {/* 2 to 10. Question groups */}
      <Section tone="white" className="pk-faqgroups-section">
        <div className="pk-faqgroups">
          {visibleFaqGroups.map((g) => (
            <section key={g.id} id={g.id} className="pk-faqgroup" aria-labelledby={`${g.id}-title`}>
              <div className="pk-faqgroup__head">
                <h2 className="pk-faqgroup__title" id={`${g.id}-title`}>
                  {g.h2}
                </h2>
                {g.link ? <TextLink href={g.link.href}>{g.link.label}</TextLink> : null}
              </div>
              <div className="pk-faqgroup__list">
                <FaqList items={g.items.map((i) => ({ q: i.q, a: i.links ? <p><LinkedText text={i.a} links={i.links} /></p> : i.a }))} />
                {g.id === "bulk-orders" ? (
                  <div className="pk-faqbox">
                    <p className="pk-faqbox__line">{faqsBox.line}</p>
                    <WhatsAppPill label={faqsBox.button} />
                  </div>
                ) : null}
              </div>
            </section>
          ))}
        </div>
      </Section>
    </SiteShell>
  );
}
