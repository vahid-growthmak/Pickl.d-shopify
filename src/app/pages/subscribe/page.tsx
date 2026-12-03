import type { Metadata } from "next";
import { SiteShell } from "@/components/pickld/SiteShell";
import { PackSection } from "@/components/pickld/BuyBox";
import { Cards, FaqSplit, Head, JsonLd, MomentHero, Section, TextLink, faqSchema } from "@/components/pickld/kit";
import { BuyBoxPreset } from "@/components/pickld/pages/BuyBoxPreset";
import { DataTable } from "@/components/pickld/pages/DataTable";
import {
  subChoose,
  subFaq,
  subHero,
  subHow,
  subMeta,
  subPolicy,
  subSave,
  subSchema,
  subWho,
} from "@/content/pages/subscribe";
import "@/styles/pages/learn.css";

export const metadata: Metadata = {
  title: subMeta.title,
  description: subMeta.description,
  alternates: { canonical: subMeta.canonical },
  openGraph: {
    title: subMeta.title,
    description: subMeta.description,
    url: subMeta.canonical,
    type: "website",
    images: [{ url: subHero.image, alt: subHero.imageAlt }],
  },
};

/**
 * Subscribe and Save. Every word from Pickld_07_Subscribe_and_Save_Content, Part B:
 *   1 Hero · 2 How it works · 3 What you save · 4 Choose your subscription
 *   (buy box, Subscribe on, pack of 28) · 5 Who it suits · 6 Questions ·
 *   7 Policy link · 8 Footer (shared)
 */
export default function SubscribePage() {
  return (
    <SiteShell>
      <JsonLd data={subSchema} />
      <JsonLd data={faqSchema(subFaq.items)} />
      <BuyBoxPreset pack={subChoose.pack} mode={subChoose.mode} />

      {/* 1. Hero */}
      <MomentHero
        eyebrow={subHero.eyebrow}
        h1={subHero.h1}
        intro={subHero.intro}
        button={subHero.button}
        image={subHero.image}
        imageAlt={subHero.imageAlt}
      />

      {/* 2. How it works */}
      <Section tone="paper" label="how-title">
        <Head align="split" eyebrow={subHow.eyebrow} title={subHow.h2} id="how-title" />
        <Cards items={subHow.steps} cols={3} />
      </Section>

      {/* 3. What you save */}
      <Section tone="white" label="save-title" narrow>
        <Head align="center" eyebrow={subSave.eyebrow} title={subSave.h2} id="save-title" />
        <DataTable
          caption="Pack prices, one time and with a subscription"
          columns={subSave.columns}
          rows={subSave.rows}
          note={subSave.note}
          highlight={2}
        />
      </Section>

      {/* 4. Choose your subscription: shared buy box A4, Subscribe on, pack of 28 */}
      <PackSection
        id="choose"
        eyebrow={subChoose.eyebrow}
        heading={subChoose.h2}
        intro={subChoose.intro}
        image={subChoose.image}
        imageAlt={subChoose.imageAlt}
      />

      {/* 5. Who it suits */}
      <Section tone="white" label="who-title">
        <Head align="split" eyebrow={subWho.eyebrow} title={subWho.h2} id="who-title" />
        <Cards items={subWho.cards} cols={3} />
      </Section>

      {/* 6. Questions */}
      <FaqSplit tone="paper" h2={subFaq.h2} items={subFaq.items} button={null} />

      {/* 7. Policy link: one line, no heading */}
      <section className="pk-section pk-section--panel pk-lrn-oneline" aria-label="Subscription policy">
        <div className="pk-container">
          <p>
            <TextLink href={subPolicy.href}>{subPolicy.label}</TextLink>
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
