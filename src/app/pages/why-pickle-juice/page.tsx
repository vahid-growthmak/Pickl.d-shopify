import type { Metadata } from "next";
import Image from "next/image";
import { SiteShell } from "@/components/pickld/SiteShell";
import { PackSection } from "@/components/pickld/BuyBox";
import {
  Cards,
  CompareTable,
  FaqSplit,
  Head,
  JsonLd,
  MomentHero,
  Note,
  ProofBand,
  Section,
  TextLink,
  Tiles,
  faqSchema,
} from "@/components/pickld/kit";
import { SiteLink, Type } from "@/components/pickld/primitives";
import { BuyBoxPreset } from "@/components/pickld/pages/BuyBoxPreset";
import { athletes } from "@/content/pickld";
import {
  whyAthletes,
  whyBasics,
  whyCompare,
  whyFaq,
  whyHero,
  whyLabel,
  whyMade,
  whyMeta,
  whyProof,
  whyRelated,
  whySchema,
  whyTaste,
  whyTry,
} from "@/content/pages/why-pickle-juice";
import "@/styles/pages/learn.css";

export const metadata: Metadata = {
  title: whyMeta.title,
  description: whyMeta.description,
  alternates: { canonical: whyMeta.canonical },
  openGraph: {
    title: whyMeta.title,
    description: whyMeta.description,
    url: whyMeta.canonical,
    type: "article",
    images: [{ url: whyHero.image, alt: whyHero.imageAlt }],
  },
};

/**
 * Why Pickle Juice. Every word from Pickld_05_Why_Pickle_Juice_Content, Part B:
 *   1 Hero · 2 What pickle juice is · 3 How Pickl.d is made · 4 Why athletes
 *   drink it · 5 What is in it · 6 How it compares · 7 Taste · 8 Proof ·
 *   9 Try it (buy box, pack of 7) · 10 Questions · 11 Related · 12 Footer (shared)
 */
export default function WhyPickleJuicePage() {
  return (
    <SiteShell>
      <JsonLd data={whySchema} />
      <JsonLd data={faqSchema(whyFaq.items)} />
      <BuyBoxPreset pack={whyTry.pack} />

      {/* 1. Hero: short answer, scroll cue and a small Shop link only */}
      <MomentHero
        eyebrow={whyHero.eyebrow}
        h1={whyHero.h1}
        intro={whyHero.intro}
        button={whyHero.scrollCue}
        secondary={whyHero.shopLink}
        image={whyHero.image}
        imageAlt={whyHero.imageAlt}
      />

      {/* 2. What pickle juice is: three H3 questions with direct answers */}
      <Section tone="paper" id="basics" label="basics-title">
        <Head align="split" eyebrow={whyBasics.eyebrow} title={whyBasics.h2} id="basics-title" />
        <Cards items={whyBasics.items.map((i) => ({ title: i.q, text: i.a }))} cols={3} />
      </Section>

      {/* 3. How Pickl.d is made */}
      <Section tone="white" label="made-title">
        <Head align="split" eyebrow={whyMade.eyebrow} title={whyMade.h2} intro={whyMade.intro} id="made-title" />
        <div className="pk-lrn-banner">
          <Image src={whyMade.image} alt={whyMade.imageAlt} width={1400} height={508} sizes="(max-width: 1240px) 100vw, 1200px" />
        </div>
        <Cards items={whyMade.steps} cols={3} />
      </Section>

      {/* 4. Why athletes drink pickle juice: four moment cards */}
      <Section tone="paper" label="athletes-title">
        <Head align="split" eyebrow={whyAthletes.eyebrow} title={whyAthletes.h2} intro={whyAthletes.intro} id="athletes-title" />
        <Tiles tiles={whyAthletes.tiles} />
      </Section>

      {/* 5. What is in it and what is not */}
      <Section tone="white" label="label-title" narrow>
        <Head align="center" eyebrow={whyLabel.eyebrow} title={whyLabel.h2} id="label-title" />
        <div className="pk-lrn-inout">
          <div className="pk-lrn-inout__card">
            <h3>{whyLabel.inTitle}</h3>
            <ul>
              {whyLabel.inList.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div className="pk-lrn-inout__card is-out">
            <h3>{whyLabel.outTitle}</h3>
            <ul>
              {whyLabel.outList.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="pk-lrn-labelline">{whyLabel.labelLine}</p>
        <Note icon="heart" text={whyLabel.caution} />
      </Section>

      {/* 6. How it compares */}
      <Section tone="paper" label="compare-title">
        <Head align="center" eyebrow={whyCompare.eyebrow} title={whyCompare.h2} id="compare-title" />
        <CompareTable
          caption="Pickl.d shot compared with many energy drinks, sports drinks and electrolyte powders"
          columns={whyCompare.columns}
          rows={whyCompare.rows}
          note={whyCompare.note}
        />
      </Section>

      {/* 7. Honest taste note */}
      <Section tone="white" label="taste-title" narrow>
        <div className="pk-lrn-taste">
          <Type as="h2" preset="display" id="taste-title" className="pk-ink-dark pk-kit-title">
            {whyTaste.h2}
          </Type>
          <Type preset="body" className="pk-ink-dark pk-lrn-taste__text">
            {whyTaste.text}{" "}
            <SiteLink href={whyTaste.textLink.href} className="pk-lrn-inline">
              {whyTaste.textLink.label}
            </SiteLink>
          </Type>
        </div>
      </Section>

      {/* 8. Proof: NFSU and two athlete quotes */}
      <ProofBand
        id="why-proof"
        eyebrow={whyProof.eyebrow}
        h2={whyProof.h2}
        nfsu={{ title: whyProof.nfsuTitle, text: whyProof.nfsuText, link: whyProof.nfsuLink }}
        athletes={athletes.filter((a) => whyProof.athleteNames.includes(a.name))}
        reviews={[]}
      />

      {/* 9. Try it: shared buy box A4, pack of 7 pre selected */}
      <PackSection
        id="shop"
        eyebrow={whyTry.eyebrow}
        heading={whyTry.h2}
        intro={whyTry.intro}
        image={whyTry.image}
        imageAlt={whyTry.imageAlt}
      />

      {/* 10. Questions */}
      <FaqSplit eyebrow={whyFaq.eyebrow} h2={whyFaq.h2} items={whyFaq.items} button={null} />

      {/* 11. Related pages */}
      <Section tone="paper" label="related-title">
        <div className="pk-lrn-related">
          <Type as="h2" preset="display" id="related-title" className="pk-ink-dark pk-kit-title">
            {whyRelated.h2}
          </Type>
          <ul className="pk-lrn-related__links">
            {whyRelated.links.map((l) => (
              <li key={l.href}>
                <TextLink href={l.href}>{l.label}</TextLink>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </SiteShell>
  );
}
