import type { Metadata } from "next";
import { SiteShell } from "@/components/pickld/SiteShell";
import { PackSection } from "@/components/pickld/BuyBox";
import { TrustStrip } from "@/components/pickld/TrustStrip";
import { BuyBoxPreset } from "@/components/pickld/pages/BuyBoxPreset";
import { IconLines, RelatedLinks } from "@/components/pickld/pages/CommerceParts";
import {
  Cards,
  Copy,
  CtaPanel,
  FaqSplit,
  Head,
  JsonLd,
  MomentHero,
  Section,
  SplitMedia,
  TextLink,
  faqSchema,
} from "@/components/pickld/kit";
import { features } from "@/content/pickld";
import {
  hangoverBreadcrumb,
  hangoverExplain,
  hangoverFaq,
  hangoverFinal,
  hangoverFit,
  hangoverHero,
  hangoverKit,
  hangoverMeta,
  hangoverNow,
  hangoverPack,
  hangoverRelated,
  hangoverSteps,
  hangoverStory,
  hangoverWhy,
} from "@/content/pages/hangover-recovery";
import "@/styles/pages/commerce.css";

export const metadata: Metadata = {
  title: hangoverMeta.title,
  description: hangoverMeta.description,
  alternates: { canonical: hangoverMeta.canonical },
  openGraph: {
    title: hangoverMeta.title,
    description: hangoverMeta.description,
    url: hangoverMeta.canonical,
    type: "website",
    images: [{ url: hangoverHero.image, alt: hangoverHero.imageAlt }],
  },
};

/**
 * Hangover Recovery. Every word comes from Pickld_04_Hangover_Recovery_Content (v2.0):
 *
 *   1 Hero · 2 Trust strip · 3 What hangover recovery means · 4 Where pickle
 *   juice fits in · 5 How to use it · 6 Why a hangover shot · 7 Choose your
 *   pack · 8 A real wedding story · 9 Need it now in Bengaluru · 10 Wedding and
 *   party kit · 11 Questions · 12 Final CTA · 13 Related pages · 14 Footer (shared)
 */
export default function HangoverRecoveryPage() {
  return (
    <SiteShell>
      <JsonLd data={hangoverBreadcrumb} />
      {/* CLIENT INPUT: "Does Pickl.d have alcohol?" joins the FAQ and this schema once the lab report answer arrives. */}
      <JsonLd data={faqSchema(hangoverFaq.items)} />
      {/* Pack of 7 pre selected on this page; a ?pack= link still wins. */}
      <BuyBoxPreset pack="7" />

      {/* 1. Hero */}
      <MomentHero
        eyebrow={hangoverHero.eyebrow}
        h1={hangoverHero.h1}
        intro={hangoverHero.intro}
        button={hangoverHero.button}
        buttonLine={hangoverHero.small}
        image={hangoverHero.image}
        imageAlt={hangoverHero.imageAlt}
        overlapNext
      />

      {/* 2. Trust strip */}
      <TrustStrip overlap />

      {/* 3. What hangover recovery means */}
      <Section tone="paper" label="explain-title" className="pk-section--after-trust">
        <div className="pk-explain">
          <Head eyebrow={hangoverExplain.eyebrow} title={hangoverExplain.h2} intro={hangoverExplain.text} id="explain-title" />
          <IconLines variant="lines" items={hangoverExplain.lines} />
        </div>
      </Section>

      {/* 4. Where pickle juice fits in */}
      <Section tone="white" label="fit-title">
        <SplitMedia image={hangoverFit.image} alt={hangoverFit.imageAlt} reverse>
          <Head eyebrow={hangoverFit.eyebrow} title={hangoverFit.h2} id="fit-title" />
          <Copy paras={hangoverFit.paras} />
        </SplitMedia>
      </Section>

      {/* 5. How to use it */}
      <Section tone="paper" label="steps-title">
        <Head align="split" eyebrow={hangoverSteps.eyebrow} title={hangoverSteps.h2} id="steps-title" />
        <Cards cols={3} items={hangoverSteps.steps} />
      </Section>

      {/* 6. Why a hangover shot */}
      <Section tone="white" label="why-title">
        <Head align="split" eyebrow={hangoverWhy.eyebrow} title={hangoverWhy.h2} id="why-title" />
        <IconLines variant="cards" items={hangoverWhy.cards} />
      </Section>

      {/* 7. Choose your pack (shared buy box A4) with this page's card badges. */}
      <PackSection
        packBadges={{ "7": hangoverPack.card1Badge, "28": hangoverPack.card3Badge }}
        id="shop"
        eyebrow={hangoverPack.eyebrow}
        heading={hangoverPack.h2}
        intro={hangoverPack.intro}
        image={hangoverPack.image}
        imageAlt={hangoverPack.imageAlt}
      />

      {/* 8. A real wedding story */}
      <Section tone="dark" label="story-title">
        <div className="pk-story8">
          <Head eyebrow={hangoverStory.eyebrow} title={hangoverStory.h2} id="story-title" dark />
          <p className="pk-story8__text">{hangoverStory.text}</p>
        </div>
      </Section>

      {/* 9. Need it now in Bengaluru: one line with a link, no heading */}
      <Section tone="white" className="pk-nowband">
        <p className="pk-nowline">
          <TextLink href={hangoverNow.href} external>
            {hangoverNow.line}
          </TextLink>
        </p>
      </Section>

      {/* 10. Wedding and party kit */}
      {features.kitsLive ? (
        <Section tone="paper" label="kit-title">
          <div className="pk-kitone">
            <Head
              eyebrow={hangoverKit.eyebrow}
              title={hangoverKit.h2}
              id="kit-title"
              aside={
                <p>
                  <TextLink href={hangoverKit.link.href}>{hangoverKit.link.label}</TextLink>
                </p>
              }
            />
            <Cards cols={2} items={[{ icon: "package", title: hangoverKit.kit, text: hangoverKit.kitLine }]} />
          </div>
        </Section>
      ) : null}

      {/* 11. Questions about hangovers and pickle juice */}
      <FaqSplit eyebrow={hangoverFaq.eyebrow} h2={hangoverFaq.h2} button={null} items={hangoverFaq.items} />

      {/* 12. Final call to action: adds the pack of 7 and opens the cart drawer. */}
      <CtaPanel h2={hangoverFinal.h2} text={hangoverFinal.text} addPack={{ packId: "7", label: hangoverFinal.button }} small={hangoverFinal.small} />

      {/* 13. Related pages */}
      <RelatedLinks h2={hangoverRelated.h2} links={hangoverRelated.links} tone="white" />
    </SiteShell>
  );
}
