import type { Metadata } from "next";
import { SiteShell } from "@/components/pickld/SiteShell";
import { PackSection } from "@/components/pickld/BuyBox";
import { TrustStrip } from "@/components/pickld/TrustStrip";
import {
  Cards,
  CompareTable,
  CtaPanel,
  DuoCards,
  FactCard,
  FaqSplit,
  Head,
  JsonLd,
  LinkCards,
  MomentHero,
  Note,
  ProofBand,
  Section,
  TextLink,
  Tiles,
  faqSchema,
} from "@/components/pickld/kit";
import { Type } from "@/components/pickld/primitives";
import {
  homeCompare,
  homeFaq,
  homeFinal,
  homeHero,
  homeLearn,
  homeMeta,
  homeMoments,
  homePack,
  homeProof,
  homeSchema,
  homeStory,
  homeWhatIs,
} from "@/content/pages/home";
import { certMarks } from "@/content/pickld";

export const metadata: Metadata = {
  title: homeMeta.title,
  description: homeMeta.description,
  alternates: { canonical: homeMeta.canonical },
  openGraph: {
    title: homeMeta.title,
    description: homeMeta.description,
    url: "/",
    type: "website",
    images: [{ url: homeHero.image, alt: homeHero.imageAlt }],
  },
};

/**
 * Home page.
 *
 * Section order and layout follow the approved redesign PDF ("Pickl.d Homepage
 * – CRO, SEO, AEO and GEO Redesign"); every word comes from
 * Pickld_01_Home_Page_Content (v2.0, 1 Dec 2026):
 *
 *   1 Hero · 2 Trust strip · 3 Shop by moment · 4 What is a pickle juice
 *   recovery shot · 5 Choose your pack · 6 Proof · 7 How it compares ·
 *   8 Our story and partners · 9 Questions · 10 Learn cards · 11 Final CTA ·
 *   12 Footer (shared, in SiteShell)
 */
export default function HomePage() {
  return (
    <SiteShell>
      <JsonLd data={homeSchema} />
      <JsonLd data={faqSchema(homeFaq.items)} />

      {/* 1. Hero */}
      <MomentHero
        eyebrow={homeHero.eyebrow}
        h1={homeHero.h1}
        intro={homeHero.intro}
        doorsLabel={homeHero.doorsLabel}
        doors={homeHero.doors}
        button={homeHero.button}
        buttonLine={homeHero.buttonLine}
        chip={homeHero.chip}
        card={homeHero.card}
        certs={certMarks}
        image={homeHero.image}
        imageAlt={homeHero.imageAlt}
        overlapNext
      />

      {/* 2. Trust strip, overlapping the hero's bottom edge */}
      <TrustStrip overlap />

      {/* 3. Shop by moment */}
      <Section tone="paper" label="moments-title" className="pk-section--after-trust">
        <Head align="split" eyebrow={homeMoments.eyebrow} title={homeMoments.h2} intro={homeMoments.intro} id="moments-title" />
        <Tiles tiles={homeMoments.tiles} />
      </Section>

      {/* 4. What is a pickle juice recovery shot */}
      <Section tone="white" label="whatis-title">
        <div className="pk-answer">
          <div className="pk-answer__main">
            <Head eyebrow={homeWhatIs.eyebrow} title={homeWhatIs.h2} id="whatis-title" />
            <Type preset="body" className="pk-ink-dark pk-answer__lead">
              {homeWhatIs.answer}
            </Type>
            <Cards items={homeWhatIs.steps.map((s) => ({ n: s.n, title: s.title, text: s.line }))} cols={3} />
            <Note title={homeWhatIs.tasteTitle} text={homeWhatIs.tasteText} />
            <p>
              <TextLink href={homeWhatIs.link.href}>{homeWhatIs.link.label}</TextLink>
            </p>
          </div>
          <FactCard title={homeWhatIs.factTitle} facts={homeWhatIs.facts} id="glance-title" />
        </div>
      </Section>

      {/* 5. Choose your pack */}
      <PackSection
        id="shop"
        eyebrow={homePack.eyebrow}
        heading={homePack.h2}
        image={homePack.image}
        imageAlt={homePack.imageAlt}
        badges={homePack.badges}
      />

      {/* 6. Proof from athletes and customers */}
      <ProofBand
        eyebrow={homeProof.eyebrow}
        h2={homeProof.h2}
        nfsu={{ title: homeProof.nfsuTitle, text: homeProof.nfsuText, link: homeProof.nfsuLink }}
        reviewLabel={homeProof.reviewLabel}
        link={homeProof.link}
      />

      {/* 7. How it compares */}
      <Section tone="white" label="compare-title" narrow>
        <Head align="center" eyebrow={homeCompare.eyebrow} title={homeCompare.h2} id="compare-title" />
        <CompareTable
          caption="Pickl.d shot compared with many energy drinks and many electrolyte powders"
          columns={homeCompare.columns}
          rows={homeCompare.rows}
          note={homeCompare.note}
        />
      </Section>

      {/* 8. Our story and partners */}
      <Section tone="paper">
        <DuoCards
          cards={[
            { ...homeStory.story, dark: true },
            {
              eyebrow: homeStory.partner.eyebrow,
              h2: homeStory.partner.h2,
              text: homeStory.partner.text,
              chips: homeStory.partner.chips,
              button: homeStory.partner.button,
            },
          ]}
        />
      </Section>

      {/* 9. Questions and answers */}
      <FaqSplit eyebrow={homeFaq.eyebrow} h2={homeFaq.h2} side={homeFaq.side} button={homeFaq.button} items={homeFaq.items} />

      {/* 10. Learn cards */}
      <Section tone="paper" label="learn-title">
        <Head
          align="split"
          eyebrow={homeLearn.eyebrow}
          title={homeLearn.h2}
          id="learn-title"
          aside={<TextLink href={homeLearn.link.href}>{homeLearn.link.label}</TextLink>}
        />
        <LinkCards cards={homeLearn.cards} linkText={homeLearn.cardLink} />
      </Section>

      {/* 11. Final call to action */}
      <CtaPanel
        h2={homeFinal.h2}
        text={homeFinal.text}
        addPack={{ packId: "7", label: homeFinal.button }}
        small={homeFinal.small}
      />
    </SiteShell>
  );
}
