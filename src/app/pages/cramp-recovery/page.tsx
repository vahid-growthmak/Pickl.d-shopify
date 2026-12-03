import Image from "next/image";
import type { Metadata } from "next";
import { SiteShell } from "@/components/pickld/SiteShell";
import { PackSection } from "@/components/pickld/BuyBox";
import { TrustStrip } from "@/components/pickld/TrustStrip";
import { BuyBoxPreset } from "@/components/pickld/pages/BuyBoxPreset";
import { ForScope } from "@/components/pickld/pages/ForScope";
import { LinkedText } from "@/components/pickld/pages/LinkedText";
import { IconLines, RelatedLinks } from "@/components/pickld/pages/CommerceParts";
import {
  Cards,
  CompareTable,
  Copy,
  CtaPanel,
  FaqSplit,
  Head,
  JsonLd,
  MomentHero,
  Note,
  ProofBand,
  Section,
  SplitMedia,
  TextLink,
  faqSchema,
} from "@/components/pickld/kit";
import { features, routes } from "@/content/pickld";
import {
  crampBreadcrumb,
  crampCompare,
  crampExplain,
  crampFaq,
  crampFinal,
  crampFit,
  crampHero,
  crampKits,
  crampMeta,
  crampPack,
  crampProof,
  crampRelated,
  crampTested,
  crampUse,
} from "@/content/pages/cramp-recovery";
import "@/styles/pages/commerce.css";

export const metadata: Metadata = {
  title: crampMeta.title,
  description: crampMeta.description,
  // URLs with ?for= point their canonical to this clean URL.
  alternates: { canonical: crampMeta.canonical },
  openGraph: {
    title: crampMeta.title,
    description: crampMeta.description,
    url: crampMeta.canonical,
    type: "website",
    images: [{ url: crampHero.image, alt: crampHero.imageAlt }],
  },
};

const answerLinks = [
  { text: "Tested and Certified page", href: routes.tested },
  { text: "Partner with Us page", href: routes.partner },
];

/**
 * Cramp and Muscle Recovery. Every word comes from
 * Pickld_03_Cramp_and_Muscle_Recovery_Content (v2.0):
 *
 *   1 Hero · 2 Trust strip · 3 What cramp and muscle recovery mean · 4 Where
 *   pickle juice fits in · 5 How athletes use it · 6 Safe for tested athletes ·
 *   7 Athletes and customers · 8 Why not a sports drink · 9 Choose your pack ·
 *   10 Kits · 11 Questions · 12 Final CTA · 13 Related pages · 14 Footer (shared)
 */
export default function CrampRecoveryPage() {
  const lines = crampHero.lines;
  return (
    <SiteShell>
      <JsonLd data={crampBreadcrumb} />
      {/* CLIENT INPUT: Q2's answer still waits for the most shots to have in one day. */}
      <JsonLd data={faqSchema(crampFaq.items)} />
      {/* Pack of 28 pre selected for everyone on this page; a ?pack= link still wins. */}
      <BuyBoxPreset pack="28" />

      {/* 1. Hero. ?for=cramp|gym|match swaps the line under the H1. */}
      <MomentHero
        eyebrow={crampHero.eyebrow}
        h1={crampHero.h1}
        intro={
          <ForScope as="span" className="pk-forline">
            <span data-line="default">{lines.default}</span>
            <span data-line="cramp">{lines.cramp}</span>
            <span data-line="gym">{lines.gym}</span>
            <span data-line="match">{lines.match}</span>
          </ForScope>
        }
        button={crampHero.button}
        buttonLine={crampHero.buttonLine}
        image={crampHero.image}
        imageAlt={crampHero.imageAlt}
        overlapNext
      />

      {/* 2. Trust strip */}
      <TrustStrip overlap />

      {/* 3. What cramp and muscle recovery mean */}
      <Section tone="paper" label="explain-title" className="pk-section--after-trust">
        <div className="pk-stack">
          <Head align="split" eyebrow={crampExplain.eyebrow} title={crampExplain.h2} id="explain-title" />
          <ul className="pk-kcards pk-kcards--2">
            <li className="pk-kcard">
              <h3 className="pk-kcard__title pk-kcard__title--lg">{crampExplain.cramp.title}</h3>
              <p className="pk-kcard__text">{crampExplain.cramp.text}</p>
              <IconLines
                variant="small"
                items={[
                  { icon: "calf", text: crampExplain.cramp.lines[0] },
                  { icon: "whistle", text: crampExplain.cramp.lines[1] },
                  { icon: "bolt", text: crampExplain.cramp.lines[2] },
                ]}
              />
            </li>
            <li className="pk-kcard">
              <h3 className="pk-kcard__title pk-kcard__title--lg">{crampExplain.recovery.title}</h3>
              <p className="pk-kcard__text">{crampExplain.recovery.text}</p>
            </li>
          </ul>
          <Note icon="heart" text={crampExplain.doctor} />
        </div>
      </Section>

      {/* 4. Where pickle juice fits in */}
      <Section tone="white" label="fit-title">
        <SplitMedia image={crampFit.image} alt={crampFit.imageAlt} reverse>
          <Head eyebrow={crampFit.eyebrow} title={crampFit.h2} id="fit-title" />
          <Copy paras={crampFit.paras} />
          <IconLines variant="small" items={crampFit.points.map((p) => ({ kitIcon: p.icon, text: p.text }))} />
        </SplitMedia>
      </Section>

      {/* 5. How athletes use it. The card matching ?for= shows first on phones. */}
      <Section tone="paper" label="use-title">
        <Head align="split" eyebrow={crampUse.eyebrow} title={crampUse.h2} id="use-title" />
        <ForScope className="pk-forcards">
          <Cards cols={3} items={crampUse.cards} />
        </ForScope>
      </Section>

      {/* 6. Safe for tested athletes */}
      <Section tone="white" label="nfsu-title">
        <div className="pk-nfsu">
          <div className="pk-nfsu__badge">
            <Image src={crampTested.badge} alt={crampTested.badgeAlt} width={494} height={700} sizes="180px" />
          </div>
          <div className="pk-nfsu__copy">
            <Head eyebrow={crampTested.eyebrow} title={crampTested.h2} intro={crampTested.text} id="nfsu-title" />
            <p>
              <TextLink href={crampTested.link.href}>{crampTested.link.label}</TextLink>
            </p>
          </div>
        </div>
      </Section>

      {/* 7. Athletes and customers */}
      <ProofBand
        id="athletes"
        eyebrow={crampProof.eyebrow}
        h2={crampProof.h2}
        athletes={crampProof.athletes}
        reviews={crampProof.reviews}
        sep=", "
      />

      {/* 8. Why not a sports drink or a powder */}
      <Section tone="white" label="compare-title" narrow>
        <Head align="center" eyebrow={crampCompare.eyebrow} title={crampCompare.h2} id="compare-title" />
        <CompareTable
          caption="Pickl.d shot compared with many sports drinks and many electrolyte powders"
          columns={crampCompare.columns}
          rows={crampCompare.rows}
          note={crampCompare.note}
        />
      </Section>

      {/* 9. Choose your pack (shared buy box A4) with this page's card 3 badge. */}
      <PackSection
        packBadges={{ "28": crampPack.card3Badge }}
        id="shop"
        eyebrow={crampPack.eyebrow}
        heading={crampPack.h2}
        intro={crampPack.intro}
        image={crampPack.image}
        imageAlt={crampPack.imageAlt}
      />

      {/* 10. Website only kits */}
      {features.kitsLive ? (
        <Section tone="white" label="kits-title">
          <Head
            align="split"
            eyebrow={crampKits.eyebrow}
            title={crampKits.h2}
            id="kits-title"
            aside={<TextLink href={crampKits.link.href}>{crampKits.link.label}</TextLink>}
          />
          <Cards cols={3} items={crampKits.kits.map((k) => ({ icon: "package" as const, title: k, text: crampKits.kitLine }))} />
        </Section>
      ) : null}

      {/* 11. Questions about cramps and pickle juice */}
      <FaqSplit
        eyebrow={crampFaq.eyebrow}
        h2={crampFaq.h2}
        button={null}
        tone="paper"
        items={crampFaq.items.map((f) => ({ q: f.q, a: <LinkedText text={f.a} links={answerLinks} /> }))}
      />

      {/* 12. Final call to action: adds the pack of 28 and opens the cart drawer. */}
      <CtaPanel h2={crampFinal.h2} text={crampFinal.text} addPack={{ packId: "28", label: crampFinal.button }} small={crampFinal.small} />

      {/* 13. Related pages */}
      <RelatedLinks h2={crampRelated.h2} links={crampRelated.links} />
    </SiteShell>
  );
}
