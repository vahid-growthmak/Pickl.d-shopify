import type { Metadata } from "next";
import Image from "next/image";
import { SiteShell } from "@/components/pickld/SiteShell";
import { AddPackButton } from "@/components/pickld/AddPackButton";
import { Btn, Copy, CtaPanel, FaqSplit, Head, JsonLd, MomentHero, Section, TextLink, faqSchema } from "@/components/pickld/kit";
import { Icon, Shield, SiteLink, Type } from "@/components/pickld/primitives";
import { DataTable } from "@/components/pickld/pages/DataTable";
import { KitCards } from "@/components/pickld/pages/KitCards";
import { features, routes } from "@/content/pickld";
import {
  kitsFaq,
  kitsFinal,
  kitsHero,
  kitsList,
  kitsMeta,
  kitsPick,
  kitsProof,
  kitsSchema,
  kitsSubscribe,
  kitsWedding,
  kitsWhat,
  kitsWhich,
  kitsWhy,
} from "@/content/pages/kits";
import "@/styles/pages/learn.css";
import "@/styles/pages/kits.css";

export const metadata: Metadata = {
  title: kitsMeta.title,
  description: kitsMeta.description,
  alternates: { canonical: kitsMeta.canonical },
  openGraph: {
    title: kitsMeta.title,
    description: kitsMeta.description,
    url: kitsMeta.canonical,
    type: "website",
    images: [{ url: kitsHero.image, alt: kitsHero.imageAlt }],
  },
};

/** Link the words "Partner with Us page" in the bulk answer (Q3). */
const BULK = "Partner with Us page";
const faqItems = kitsFaq.items.map((f) =>
  f.a.includes(BULK)
    ? {
        ...f,
        a: (
          <>
            {f.a.split(BULK)[0]}
            <SiteLink href={routes.partner}>
              {BULK}
            </SiteLink>
            {f.a.split(BULK)[1]}
          </>
        ),
      }
    : f,
);

/* Doc, Part C: Q2 and Q8 join the FAQPage schema only once their bracket answers are filled. */
const faqForSchema = kitsFaq.items.filter((f) => f.schema !== false);

/* Section 5: the price per shot column shows only once the kit price is confirmed. */
const whichColumns = kitsWhich.perShot ? kitsWhich.columns : kitsWhich.columns.slice(0, -1);
const whichRows = kitsWhich.rows.map((r) => ({ label: r.label, cells: kitsWhich.perShot ? [...r.cells, kitsWhich.perShot] : r.cells }));

/**
 * Kits. Every word from Pickld_06_Kits_Content v2.0, Part B:
 *
 *   1 Hero · 2 What is a Pickl.d kit · 3 Pick your kit · 4 A hangover kit for
 *   weddings and parties · 5 Which kit is right for you · 6 Why buy kits here ·
 *   7 Proof · 8 Or subscribe (only while the subscription is live) ·
 *   9 Kit questions · 10 Final call to action · 11 Footer (shared, in SiteShell)
 *
 * `features.kitsLive` controls the menu and footer links (doc show rule).
 */
export default function KitsPage() {
  return (
    <SiteShell>
      {kitsSchema.map((s, i) => (
        <JsonLd key={i} data={s} />
      ))}
      <JsonLd data={faqSchema(faqForSchema)} />

      {/* 1. Hero, with the website only badge next to the H1 */}
      <div className="pk-kits-hero">
        <MomentHero
          eyebrow={kitsHero.badge}
          h1={kitsHero.h1}
          intro={kitsHero.intro}
          button={kitsHero.button}
          buttonLine={kitsHero.trustLine}
          image={kitsHero.image}
          imageAlt={kitsHero.imageAlt}
        />
      </div>

      {/* 2. What is a Pickl.d kit: answer first, then plain facts */}
      <Section tone="white" label="kitwhat-title">
        <div className="pk-answer">
          <div className="pk-answer__main">
            <Head title={kitsWhat.h2} id="kitwhat-title" />
            <Type preset="body" className="pk-ink-dark pk-answer__lead pk-kits-answer">
              {kitsWhat.answer}
            </Type>
          </div>
          <ul className="pk-kits-facts">
            {kitsWhat.facts.map((f) => (
              <li key={f.text}>
                <span className="pk-kits-facts__icon">
                  <Icon name={f.icon} size={20} />
                </span>
                <span>{f.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 3. Pick your kit */}
      <Section tone="paper" id="kits" label="kits-title" className="pk-kits-pick">
        <Head align="center" title={kitsPick.h2} id="kits-title" />
        <KitCards
          kits={kitsList}
          inside={kitsPick.inside}
          price={kitsPick.price}
          perShot={kitsPick.perShot}
          badge={kitsPick.badge}
          button={kitsPick.button}
          packId={kitsPick.packId}
        />
      </Section>

      {/* 4. A hangover kit for weddings and parties */}
      <Section tone="white" label="wedding-title">
        <div className="pk-split pk-split--reverse pk-kits-wedding">
          <div className="pk-split__copy">
            <Head title={kitsWedding.h2} id="wedding-title" />
            <Copy paras={kitsWedding.paras} />
            <p className="pk-kits-age">{kitsWedding.ageLine}</p>
            <div className="pk-kits-actions">
              <AddPackButton packId={kitsPick.packId} label={kitsWedding.button1} />
              <Btn href={kitsWedding.button2.href} variant="ghost">
                {kitsWedding.button2.label}
              </Btn>
            </div>
          </div>
          <div className="pk-split__media">
            <Image src={kitsWedding.image} alt={kitsWedding.imageAlt} width={900} height={1000} sizes="(max-width: 809px) 100vw, 46vw" />
          </div>
        </div>
      </Section>

      {/* 5. Which kit is right for you: a real HTML table */}
      <Section tone="paper" label="which-title" narrow>
        <Head align="center" title={kitsWhich.h2} id="which-title" />
        <DataTable caption={kitsWhich.h2} columns={whichColumns} rows={whichRows} />
      </Section>

      {/* 6. Why buy kits here */}
      <Section tone="white" label="whyhere-title">
        <Head align="center" title={kitsWhy.h2} id="whyhere-title" />
        <ul className="pk-kcards pk-kcards--3 pk-kits-points">
          {kitsWhy.points.map((p) => (
            <li key={p.text} className="pk-kcard">
              <span className="pk-kcard__icon">
                <Icon name={p.icon} size={22} />
              </span>
              <p className="pk-kits-points__text">{p.text}</p>
            </li>
          ))}
        </ul>
        <p className="pk-kits-small">
          <TextLink href={kitsWhy.small.href}>{kitsWhy.small.label}</TextLink>
        </p>
      </Section>

      {/* 7. Proof */}
      <Section tone="dark" label="kitproof-title">
        <div className="pk-kits-proof">
          <div className="pk-kits-proof__copy">
            <Type as="h2" preset="display" id="kitproof-title" className="pk-ink-light pk-kit-title">
              {kitsProof.h2}
            </Type>
            <p className="pk-kits-proof__nfsu">
              <span className="pk-kits-proof__shield">
                <Shield size={22} />
              </span>
              <span>{kitsProof.nfsuLine}</span>
            </p>
            <p>
              <TextLink href={kitsProof.link.href} dark>
                {kitsProof.link.label}
              </TextLink>
            </p>
          </div>
          <figure className="pk-athlete2 pk-kits-proof__quote">
            <div className="pk-athlete2__media">
              <Image src={kitsProof.image} alt={kitsProof.imageAlt} width={600} height={460} sizes="(max-width: 1023px) 100vw, 40vw" />
            </div>
            <blockquote className="pk-athlete2__quote">“{kitsProof.quote}”</blockquote>
            <figcaption className="pk-athlete2__who">
              <strong>{kitsProof.name}</strong>
            </figcaption>
          </figure>
        </div>
      </Section>

      {/* 8. Or subscribe */}
      {features.subscriptionLive ? (
        <CtaPanel id="kits-sub" tone="white" h2={kitsSubscribe.h2} text={kitsSubscribe.text} button={kitsSubscribe.button} />
      ) : null}

      {/* 9. Kit questions */}
      <FaqSplit tone="paper" h2={kitsFaq.h2} items={faqItems} button={null} />

      {/* 10. Final call to action */}
      <CtaPanel
        id="kits-final"
        tone="white"
        h2={kitsFinal.h2}
        text={kitsFinal.text}
        button={kitsFinal.button1}
        addPack={{ packId: "7", label: kitsFinal.button2 }}
      />
    </SiteShell>
  );
}
