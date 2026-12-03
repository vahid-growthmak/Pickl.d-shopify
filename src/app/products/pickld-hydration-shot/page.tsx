import Image from "next/image";
import type { Metadata } from "next";
import { SiteShell } from "@/components/pickld/SiteShell";
import { BuyBoxPanel } from "@/components/pickld/BuyBox";
import { ProductGallery } from "@/components/pickld/ProductGallery";
import { TrustStrip } from "@/components/pickld/TrustStrip";
import { BuyBoxPreset } from "@/components/pickld/pages/BuyBoxPreset";
import { FaqTabs } from "@/components/pickld/pages/FaqTabs";
import { Breadcrumb, LogoRow, NutritionTable, RelatedLinks } from "@/components/pickld/pages/CommerceParts";
import { Cards, CompareTable, Head, JsonLd, Note, ProofBand, Section, TextLink, faqSchema } from "@/components/pickld/kit";
import { Type } from "@/components/pickld/primitives";
import { features, product, routes, whatsapp } from "@/content/pickld";
import {
  productCompare,
  productFaq,
  productInside,
  productKits,
  productMeta,
  productProof,
  productRelated,
  productSchema,
  productStory,
  productTaste,
  productTested,
  productTop,
  productWhen,
} from "@/content/pages/product";
import "@/styles/pages/commerce.css";

export const metadata: Metadata = {
  title: productMeta.title,
  description: productMeta.description,
  alternates: { canonical: productMeta.canonical },
  openGraph: {
    title: productMeta.title,
    description: productMeta.description,
    url: productMeta.canonical,
    type: "website",
    images: [{ url: product.gallery[0].src, alt: product.gallery[0].alt }],
  },
};

/** FAQPage lists every question from section 9 once, across all tabs. */
function allQuestions() {
  const seen = new Set<string>();
  return productFaq.tabs.flatMap((t) => t.items).filter((f) => (seen.has(f.q) ? false : (seen.add(f.q), true)));
}

const answerLinks = [
  { text: "Tested and Certified page", href: routes.tested },
  { text: "Partner with Us page", href: routes.partner },
];

/**
 * Product page. Every word comes from Pickld_02_Product_Page_Content (v2.0):
 *
 *   1 First screen buy box · 2 Trust strip · 3 When to drink it · 4 Why a
 *   pickle juice shot · 5 What is inside · 6 Tested and certified · 7 Honest
 *   taste note · 8 Athletes and reviews · 9 Questions by moment · 10 Website
 *   only kits · 11 Our story strip · 12 Related pages
 */
export default function ProductPage() {
  return (
    <SiteShell>
      <JsonLd data={productSchema} />
      <JsonLd data={faqSchema(allQuestions())} />
      {/* Pack of 14 for everyone; retargeting ads deep link with ?pack=28, which wins. */}
      <BuyBoxPreset pack="14" />

      {/* 1. First screen buy box */}
      <section className="pk-section pk-pdp-top" aria-labelledby="pk-h1">
        <div className="pk-container">
          <Breadcrumb items={productTop.breadcrumb} />
          <div className="pk-pdp">
            <ProductGallery />
            <div className="pk-pdp__buy" id="shop">
              <header className="pk-pdp__head">
                <h1 id="pk-h1" className="framer-text framer-styles-preset-v72n15 pk-display pk-ink-dark pk-pdp__title">
                  {productTop.h1}
                </h1>
                {/* CLIENT INPUT: star rating, only from a reviews app with real reviews. */}
                <Type preset="body" className="pk-ink-muted">
                  {productTop.description}
                </Type>
              </header>
              <BuyBoxPanel />
              <figure className="pk-pdp-review">
                <blockquote>“{productTop.review.quote}”</blockquote>
                <figcaption>
                  <strong>{productTop.review.name}</strong>, {productTop.review.context}.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust strip */}
      <TrustStrip />

      {/* 3. When to drink it */}
      <Section tone="paper" label="when-title" className="pk-section--after-trust">
        <Head align="split" eyebrow={productWhen.eyebrow} title={productWhen.h2} id="when-title" />
        <Cards
          cols={4}
          items={productWhen.cards.map((c) => ({
            icon: c.icon,
            title: c.title,
            text: c.text,
            link: { label: productWhen.linkText, href: `${routes.product}?for=${c.for}#questions` },
          }))}
        />
      </Section>

      {/* 4. Why a pickle juice shot */}
      <Section tone="white" label="compare-title" narrow>
        <Head align="center" eyebrow={productCompare.eyebrow} title={productCompare.h2} id="compare-title" />
        <CompareTable
          caption="Pickl.d shot compared with many energy drinks and many electrolyte powders"
          columns={productCompare.columns}
          rows={productCompare.rows}
          note={productCompare.note}
        />
      </Section>

      {/* 5. What is inside */}
      <Section tone="paper" label="inside-title">
        <div className="pk-inside">
          <div className="pk-inside__copy">
            <Head eyebrow={productInside.eyebrow} title={productInside.h2} intro={productInside.intro} id="inside-title" />
            <p className="pk-inside__ingredients">{productInside.ingredients}</p>
            <NutritionTable title={productInside.tableTitle} rows={productInside.rows} />
            <p className="pk-inside__serving">{productInside.serving}</p>
            <Note icon="heart" text={productInside.caution} />
          </div>
          <div className="pk-inside__media">
            <Image src={productInside.image} alt={productInside.imageAlt} width={649} height={837} sizes="(max-width: 1023px) 100vw, 40vw" />
          </div>
        </div>
      </Section>

      {/* 6. Tested and certified */}
      <Section tone="white" label="tested-title">
        <div className="pk-tested">
          <div className="pk-tested__badge">
            <Image src={productTested.badge} alt={productTested.badgeAlt} width={494} height={700} sizes="220px" />
          </div>
          <div className="pk-tested__copy">
            <Head eyebrow={productTested.eyebrow} title={productTested.h2} intro={productTested.text} id="tested-title" />
            <p>
              <TextLink href={productTested.link.href}>{productTested.link.label}</TextLink>
            </p>
            <LogoRow logos={productTested.logos} />
          </div>
        </div>
      </Section>

      {/* 7. Honest taste note */}
      <Section tone="paper" label="taste-title" narrow>
        <div className="pk-taste">
          <Type as="h2" preset="display" id="taste-title" className="pk-ink-dark pk-kit-title">
            {productTaste.h2}
          </Type>
          <Note text={productTaste.text} />
        </div>
      </Section>

      {/* 8. Athletes and reviews. The homepage links here as #reviews. */}
      <ProofBand
        id="reviews"
        eyebrow={productProof.eyebrow}
        h2={productProof.h2}
        link={{ label: productProof.emptyState, href: whatsapp.href }}
        sep=", "
      />

      {/* 9. Questions by moment */}
      <Section tone="white" id="questions" label="questions-title">
        <Head align="split" eyebrow={productFaq.eyebrow} title={productFaq.h2} id="questions-title" />
        <FaqTabs tabs={productFaq.tabs} defaultTab={productFaq.defaultTab} links={answerLinks} />
      </Section>

      {/* 10. Website only kits */}
      {features.kitsLive ? (
        <Section tone="paper" label="kits-title">
          <Head
            align="split"
            eyebrow={productKits.eyebrow}
            title={productKits.h2}
            id="kits-title"
            aside={<TextLink href={productKits.link.href}>{productKits.link.label}</TextLink>}
          />
          <Cards cols={4} items={productKits.kits.map((k) => ({ icon: "package" as const, title: k, text: productKits.kitLine }))} />
        </Section>
      ) : null}

      {/* 11. Our story strip */}
      <Section tone="white" label="story-title">
        <div className="pk-storystrip">
          <div>
            <p className="pk-eyebrow">{productStory.eyebrow}</p>
            <h2 className="pk-storystrip__title" id="story-title">
              {productStory.h2}
            </h2>
          </div>
          <div className="pk-storystrip__body">
            <p>{productStory.text}</p>
            <TextLink href={productStory.link.href} dark>
              {productStory.link.label}
            </TextLink>
          </div>
        </div>
      </Section>

      {/* 12. Related pages */}
      <RelatedLinks h2={productRelated.h2} links={productRelated.links} tone="paper" />
    </SiteShell>
  );
}
