import type { Metadata } from "next";
import Image from "next/image";
import { SiteShell } from "@/components/pickld/SiteShell";
import { AddPackButton } from "@/components/pickld/AddPackButton";
import {
  Btn,
  Cards,
  FaqSplit,
  Head,
  JsonLd,
  Note,
  PageHeader,
  Section,
  SplitMedia,
  TextLink,
  faqSchema,
} from "@/components/pickld/kit";
import { Type } from "@/components/pickld/primitives";
import { DataTable } from "@/components/pickld/pages/DataTable";
import {
  certificate,
  testedAthletes,
  testedFaq,
  testedHero,
  testedLabel,
  testedMeta,
  testedNfsu,
  testedProcess,
  testedSafety,
  testedSchema,
  testedTry,
} from "@/content/pages/tested-and-certified";
import "@/styles/pages/learn.css";

export const metadata: Metadata = {
  title: testedMeta.title,
  description: testedMeta.description,
  alternates: { canonical: testedMeta.canonical },
  openGraph: {
    title: testedMeta.title,
    description: testedMeta.description,
    url: testedMeta.canonical,
    type: "website",
  },
};

/**
 * Tested and Certified. Every word from Pickld_08_Tested_and_Certified_Content, Part B:
 *   1 Hero · 2 The NFSU test · 3 What it means for athletes · 4 Food safety ·
 *   5 How it is made · 6 The label · 7 Questions · 8 Try it · 9 Footer (shared)
 */
export default function TestedPage() {
  return (
    <SiteShell>
      <JsonLd data={testedSchema} />
      <JsonLd data={faqSchema(testedFaq.items)} />

      {/* 1. Hero with the download button */}
      <PageHeader eyebrow={testedHero.eyebrow} h1={testedHero.h1} intro={testedHero.intro}>
        <div className="pk-lrn-headbtn">
          <Btn href={certificate.href}>{testedHero.button}</Btn>
        </div>
        {/* Food safety marks, the same four as section 4, as a quiet trust row */}
        <ul className="pk-herocerts" aria-label={testedSafety.h2}>
          {testedSafety.marks.map((m) => (
            <li key={m.name} className="pk-herocerts__item">
              <Image src={m.image} alt={m.alt} width={96} height={96} priority />
              <span>{m.name}</span>
            </li>
          ))}
        </ul>
      </PageHeader>

      {/* 2. The NFSU test */}
      <Section tone="white" id="nfsu-test" label="nfsu-title">
        <Head align="split" eyebrow={testedNfsu.eyebrow} title={testedNfsu.h2} id="nfsu-title" />
        <Cards items={testedNfsu.facts.map((f) => ({ icon: "shield" as const, ...f }))} cols={3} />
      </Section>

      {/* 3. What it means for athletes */}
      <Section tone="dark" label="athletes-title">
        <div className="pk-lrn-darkband">
          <div className="pk-lrn-darkband__copy">
            <p className="pk-eyebrow">{testedAthletes.eyebrow}</p>
            <Type as="h2" preset="display" id="athletes-title" className="pk-ink-light pk-kit-title">
              {testedAthletes.h2}
            </Type>
            <p>{testedAthletes.text}</p>
          </div>
          <div className="pk-lrn-darkband__action">
            <Btn href={certificate.href}>{testedAthletes.button}</Btn>
          </div>
        </div>
      </Section>

      {/* 4. Food safety marks */}
      <Section tone="paper" label="safety-title">
        <Head align="split" eyebrow={testedSafety.eyebrow} title={testedSafety.h2} id="safety-title" />
        <ul className="pk-logos pk-lrn-logos">
          {testedSafety.marks.map((m) => (
            <li key={m.name}>
              <Image src={m.image} alt={m.alt} width={144} height={144} />
              <h3>{m.name}</h3>
              {m.text ? <small>{m.text}</small> : null}
            </li>
          ))}
        </ul>
      </Section>

      {/* 5. How it is made */}
      <Section tone="white" label="process-title">
        <SplitMedia image={testedProcess.image} alt={testedProcess.imageAlt} reverse>
          <Head eyebrow={testedProcess.eyebrow} title={testedProcess.h2} intro={testedProcess.text} id="process-title" />
        </SplitMedia>
      </Section>

      {/* 6. The label */}
      <Section tone="paper" label="label-title">
        <div className="pk-cols pk-lrn-label">
          <div className="pk-stack">
            <Type as="h2" preset="display" id="label-title" className="pk-ink-dark pk-kit-title">
              {testedLabel.h2}
            </Type>
            <p className="pk-lrn-label__ingr">
              <strong>{testedLabel.ingredientsLabel}.</strong> {testedLabel.ingredients}
            </p>
            <p className="pk-lrn-small">{testedLabel.servingLine}</p>
            <Note icon="heart" text={testedLabel.caution} />
          </div>
          <DataTable
            caption="Nutrition per 100 g"
            columns={["Nutrition", "Per 100 g"]}
            rows={testedLabel.rows.map((r) => ({ label: r.label, cells: [r.value] }))}
          />
        </div>
      </Section>

      {/* 7. Questions */}
      <FaqSplit tone="white" h2={testedFaq.h2} items={testedFaq.items} button={null} />

      {/* 8. Try it: small buy strip, not the full buy box */}
      <Section tone="paper" label="try-title">
        <div className="pk-lrn-strip">
          <div className="pk-lrn-strip__copy">
            <h2 id="try-title">{testedTry.h2}</h2>
            <p>{testedTry.text}</p>
          </div>
          <div className="pk-lrn-strip__action">
            <AddPackButton packId="7" label={testedTry.button} />
            <TextLink href={testedTry.link.href}>{testedTry.link.label}</TextLink>
          </div>
        </div>
      </Section>
    </SiteShell>
  );
}
