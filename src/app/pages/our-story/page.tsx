import type { Metadata } from "next";
import Image from "next/image";
import { SiteShell } from "@/components/pickld/SiteShell";
import { Btn, Copy, CtaPanel, Head, JsonLd, KeyValue, MomentHero, Section, TextLink, type Tone } from "@/components/pickld/kit";
import { Icon, Type } from "@/components/pickld/primitives";
import {
  storyAthletes,
  storyCompany,
  storyFamily,
  storyFounders,
  storyHero,
  storyMake,
  storyMeta,
  storySchema,
  storyToday,
  storyTry,
  storyWhy,
} from "@/content/pages/our-story";
import "@/styles/pages/help.css";

export const metadata: Metadata = {
  title: storyMeta.title,
  description: storyMeta.description,
  alternates: { canonical: storyMeta.canonical },
  openGraph: {
    title: storyMeta.title,
    description: storyMeta.description,
    url: storyMeta.canonical,
    type: "website",
    images: [{ url: storyHero.image, alt: storyHero.imageAlt }],
  },
};

/**
 * Our Story. Copy: Pickld_09_Our_Story_Content, Part B (version 3).
 *
 *   1 Hero · 2 The family · 3 Meet the founders (shown once the client sends
 *   the photos and lines) · 4 Why we made it · 5 From our family to your kit
 *   bag · 6 Where you find us · 7 Athletes who use it · 8 Company details ·
 *   9 Try it · 10 Footer (shared, in SiteShell)
 */
export default function OurStoryPage() {
  // Light bands alternate white / paper whether or not the founders band shows.
  const tones: Tone[] = ["white", "paper"];
  let band = 0;
  const next = () => tones[band++ % 2];

  return (
    <SiteShell>
      {storySchema.map((s, i) => (
        <JsonLd key={i} data={s} />
      ))}

      {/* 1. Hero */}
      <MomentHero eyebrow={storyHero.eyebrow} h1={storyHero.h1} intro={storyHero.intro} image={storyHero.image} imageAlt={storyHero.imageAlt} />

      {/* 2. The family */}
      <Section tone={next()} label="family-title">
        <div className={`pk-story-row${storyFamily.image ? " pk-story-row--media" : ""}`}>
          <Head eyebrow={storyFamily.eyebrow} title={storyFamily.h2} id="family-title" />
          <div className="pk-story-row__body">
            <Type preset="body" className="pk-ink-dark pk-story-lead">
              {storyFamily.text}
            </Type>
            <Copy paras={[storyFamily.text2]} />
            {storyFamily.image ? (
              <div className="pk-story-row__media">
                <Image src={storyFamily.image} alt={storyFamily.imageAlt} width={900} height={640} sizes="(max-width: 1023px) 100vw, 50vw" />
              </div>
            ) : null}
          </div>
        </div>
      </Section>

      {/* 3. Meet the founders (doc show rule: only with both photos and both lines) */}
      {storyFounders.show ? (
        <Section tone={next()} label="founders-title">
          <Head align="center" title={storyFounders.h2} id="founders-title" />
          <ul className="pk-story-founders">
            {storyFounders.people.map((p) => (
              <li key={p.name} className="pk-story-founder">
                {p.photo ? (
                  <div className="pk-story-founder__media">
                    <Image src={p.photo} alt={p.alt} width={600} height={600} sizes="(max-width: 767px) 100vw, 40vw" />
                  </div>
                ) : null}
                <div className="pk-story-founder__body">
                  <h3 className="pk-story-founder__name">{p.name}</h3>
                  <p className="pk-story-founder__role">{p.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {/* 4. Why we made it */}
      <Section tone={next()} label="why-title">
        <div className="pk-story-row">
          <Head eyebrow={storyWhy.eyebrow} title={storyWhy.h2} id="why-title" />
          <div className="pk-story-row__body pk-story-why">
            <Copy paras={storyWhy.paras} />
          </div>
        </div>
      </Section>

      {/* 5. From our family to your kit bag: five steps in a row, a vertical line on mobile */}
      <Section tone={next()} label="make-title">
        <Head
          align="split"
          eyebrow={storyMake.eyebrow}
          title={storyMake.h2}
          id="make-title"
          aside={<TextLink href={storyMake.link.href}>{storyMake.link.label}</TextLink>}
        />
        <ol className="pk-story-steps">
          {storyMake.steps.map((st) => (
            <li key={st.title} className="pk-story-step">
              <span className="pk-story-step__icon">
                <Icon name={st.icon} size={24} />
              </span>
              <div className="pk-story-step__body">
                {st.year ? <p className="pk-story-step__year">{st.year}</p> : null}
                <h3 className="pk-story-step__title">{st.title}</h3>
                <p className="pk-story-step__text">{st.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* 6. Where you find us */}
      <Section tone={next()} label="today-title">
        <div className="pk-story-today">
          <div className="pk-story-today__head">
            <Head eyebrow={storyToday.eyebrow} title={storyToday.h2} id="today-title" />
            <div className="pk-story-today__actions">
              <Btn href={storyToday.button.href}>{storyToday.button.label}</Btn>
              <p className="pk-story-today__partner">
                {storyToday.partnerLine} <TextLink href={storyToday.partnerLink.href}>{storyToday.partnerLink.label}</TextLink>
              </p>
            </div>
          </div>
          <ol className="pk-story-facts">
            {storyToday.facts.map((f) => (
              <li key={f.n}>
                <span className="pk-story-facts__n" aria-hidden="true">
                  {f.n}
                </span>
                <p>{f.title}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* 7. Athletes who use it (proof band styling, names written as in the doc) */}
      <section className="pk-section pk-section--dark pk-proof2" aria-labelledby="athletes-title">
        <div className="pk-container">
          <Head eyebrow={storyAthletes.eyebrow} title={storyAthletes.h2} intro={storyAthletes.intro} id="athletes-title" dark />
          <ul className="pk-athletes2">
            {storyAthletes.athletes.map((a) => (
              <li key={a.name}>
                <figure className="pk-athlete2">
                  <div className="pk-athlete2__media">
                    <Image src={a.image} alt={a.alt} width={600} height={460} sizes="(max-width: 809px) 100vw, 33vw" />
                  </div>
                  <blockquote className="pk-athlete2__quote">“{a.quote}”</blockquote>
                  <figcaption className="pk-athlete2__who">
                    <strong>{a.name}</strong>, {a.role}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <p className="pk-proof2__more">
            <TextLink href={storyAthletes.link.href} dark>
              {storyAthletes.link.label}
            </TextLink>
          </p>
        </div>
      </section>

      {/* 8. Company details: a definition list */}
      <Section tone="white" label="company-title">
        <div className="pk-story-row">
          <Head title={storyCompany.h2} id="company-title" />
          <KeyValue
            caption={storyCompany.h2}
            rows={storyCompany.rows.map((r) => ({
              term: r.term,
              value: r.href ? (
                <a className="pk-help-link" href={r.href}>
                  {r.value}
                </a>
              ) : (
                r.value
              ),
            }))}
          />
        </div>
      </Section>

      {/* 9. Try it: small buy strip with the pack of 7 and a link to the product page */}
      <CtaPanel
        id="try"
        h2={storyTry.h2}
        text={
          <>
            {storyTry.text}{" "}
            <TextLink href={storyTry.link.href} dark>
              {storyTry.link.label}
            </TextLink>
          </>
        }
        addPack={{ packId: "7", label: storyTry.button }}
      />
    </SiteShell>
  );
}
