import Image from "next/image";
import type { ReactNode } from "react";
import { FaqItem } from "@/components/framer/FaqItem";
import { athletes as allAthletes, reviews as allReviews, whatsapp } from "@/content/pickld";
import { AddPackButton } from "./AddPackButton";
import { ArrowRight, Icon, type IconName, Shield, SiteLink, Type, WhatsApp, Bottle } from "./primitives";

/**
 * Pickl.d page kit.
 *
 * Every page on the site is composed from these sections so the whole site
 * shares one design: the approved homepage (PDF) defines how each one looks,
 * and the page documents only change the words. Content always comes in as
 * props from src/content/pages/*; nothing here holds copy of its own.
 *
 * Tones: "paper" (#f8faf4), "white", "dark" (brand green). Alternate paper and
 * white, and keep dark for at most two bands per page plus the CTA panel.
 */

export type Tone = "paper" | "white" | "dark";
type LinkT = { label: string; href: string };

const toneClass: Record<Tone, string> = {
  paper: "pk-section--panel",
  white: "pk-section--surface",
  dark: "pk-section--dark",
};

export function Section({
  tone = "white",
  id,
  label,
  narrow = false,
  className = "",
  children,
}: {
  tone?: Tone;
  id?: string;
  /** id of the heading that names this section */
  label?: string;
  narrow?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section className={`pk-section ${toneClass[tone]} ${className}`.trim()} id={id} aria-labelledby={label}>
      <div className={`pk-container${narrow ? " pk-container--narrow" : ""}`}>{children}</div>
    </section>
  );
}

/**
 * Section heading. `align="split"` puts the heading left and the intro (and
 * any aside, e.g. a link) right, as in the PDF's Shop by moment and Learn rows.
 */
export function Head({
  eyebrow,
  title,
  intro,
  id,
  as = "h2",
  align = "start",
  dark = false,
  aside,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  as?: "h1" | "h2";
  align?: "start" | "center" | "split";
  dark?: boolean;
  aside?: ReactNode;
}) {
  const ink = dark ? "pk-ink-light" : "pk-ink-dark";
  const heading = (
    <Type as={as} preset="display" id={id} className={`${ink} pk-kit-title`}>
      {title}
    </Type>
  );
  if (align === "split") {
    return (
      <div className="pk-kit-head pk-kit-head--split">
        <div className="pk-kit-head__lead">
          {eyebrow ? <p className="pk-eyebrow">{eyebrow}</p> : null}
          {heading}
        </div>
        {intro || aside ? (
          <div className="pk-kit-head__aside">
            {intro ? (
              <Type preset="body" className={dark ? "pk-ink-light pk-soft" : "pk-ink-muted"}>
                {intro}
              </Type>
            ) : null}
            {aside}
          </div>
        ) : null}
      </div>
    );
  }
  return (
    <div className={`pk-kit-head${align === "center" ? " pk-kit-head--center" : ""}`}>
      {eyebrow ? <p className="pk-eyebrow">{eyebrow}</p> : null}
      {heading}
      {intro ? (
        <Type preset="body" className={dark ? "pk-ink-light pk-soft" : "pk-ink-muted"}>
          {intro}
        </Type>
      ) : null}
      {aside}
    </div>
  );
}

/** Underlined text link with an arrow, as used for every secondary link in the PDF. */
export function TextLink({ href, children, dark = false, external = false }: { href: string; children: ReactNode; dark?: boolean; external?: boolean }) {
  const cls = `pk-arrowlink${dark ? " pk-arrowlink--dark" : ""}`;
  if (external || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a className={cls} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer noopener">
        {children}
        <ArrowRight size={16} />
      </a>
    );
  }
  return (
    <SiteLink href={href} className={cls}>
      {children}
      <ArrowRight size={16} />
    </SiteLink>
  );
}

export function Btn({ href, children, variant = "primary" }: { href: string; children: ReactNode; variant?: "primary" | "ghost" }) {
  const cls = `pk-btn pk-btn--${variant}`;
  if (href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a className={cls} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer noopener">
        {children}
        <ArrowRight />
      </a>
    );
  }
  return (
    <SiteLink href={href} className={cls}>
      {children}
      <ArrowRight />
    </SiteLink>
  );
}

/* ------------------------------------------------------------------ */
/* Heroes                                                              */
/* ------------------------------------------------------------------ */

export type Door = { icon?: IconName; title: string; line: string; href: string };

/**
 * The dark split hero from the homepage design: copy, optional moment doors,
 * one button with a line beside it; photo with a fact chip and a floating
 * proof card. Used by Home, Cramp, Hangover, Why Pickle Juice and any page
 * whose doc asks for a photo hero.
 */
export function MomentHero({
  eyebrow,
  h1,
  intro,
  extra,
  doorsLabel,
  doors = [],
  button,
  secondary,
  buttonLine,
  chip,
  card,
  image,
  imageAlt,
  overlapNext = false,
  certs = [],
}: {
  eyebrow?: string;
  h1: string;
  intro?: ReactNode;
  /** Optional extra paragraphs or lines under the intro. */
  extra?: ReactNode;
  doorsLabel?: string;
  doors?: Door[];
  button?: LinkT;
  secondary?: LinkT;
  buttonLine?: string;
  chip?: string[];
  card?: { title: string; line: string };
  image: string;
  imageAlt: string;
  /** Leave room at the bottom for an overlapping trust strip. */
  overlapNext?: boolean;
  /** Certification marks shown as a row under the button. */
  certs?: { name: string; image: string; alt: string }[];
}) {
  return (
    <section className={`pk-mhero${overlapNext ? " pk-mhero--overlap" : ""}`} aria-labelledby="pk-h1">
      <div className="pk-mhero__inner">
        <div className="pk-mhero__copy">
          {eyebrow ? <p className="pk-eyebrow pk-mhero__eyebrow">{eyebrow}</p> : null}
          <h1 id="pk-h1" className="framer-text framer-styles-preset-1r422lg pk-display-xl pk-ink-light pk-mhero__title">
            {h1}
          </h1>
          {intro ? <p className="pk-mhero__intro">{intro}</p> : null}
          {extra}
          {doors.length ? (
            <div className="pk-doors">
              {doorsLabel ? <p className="pk-eyebrow pk-doors__label">{doorsLabel}</p> : null}
              <ul className="pk-doors__list">
                {doors.map((d, i) => (
                  <li key={d.href + d.title}>
                    <SiteLink href={d.href} className="pk-door">
                      <span className={`pk-door__icon${i === 0 ? " is-lime" : ""}`}>
                        <Icon name={d.icon ?? "run"} size={22} />
                      </span>
                      <span className="pk-door__text">
                        <strong>{d.title}</strong>
                        <span>{d.line}</span>
                      </span>
                      <ArrowRight size={18} />
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {button || buttonLine ? (
            <div className="pk-mhero__actions">
              {button ? <Btn href={button.href}>{button.label}</Btn> : null}
              {secondary ? (
                <SiteLink href={secondary.href} className="pk-textlink">
                  {secondary.label}
                </SiteLink>
              ) : null}
              {buttonLine ? <p className="pk-mhero__line">{buttonLine}</p> : null}
            </div>
          ) : null}
          {certs.length ? (
            <ul className="pk-mhero__certs" aria-label="Certifications">
              {certs.map((c) => (
                <li key={c.name} className="pk-mhero__cert">
                  <Image src={c.image} alt={c.alt} width={80} height={80} />
                  <span>{c.name}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="pk-mhero__media">
          <div className="pk-mhero__frame">
            <Image src={image} alt={imageAlt} width={900} height={1000} priority fetchPriority="high" sizes="(max-width: 809px) 100vw, 46vw" />
            {chip?.length ? (
              <p className="pk-mhero__chip">
                {chip.map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </p>
            ) : null}
          </div>
          {card ? (
            <div className="pk-mhero__card">
              <span className="pk-mhero__cardicon">
                <Shield size={22} />
              </span>
              <span>
                <strong>{card.title}</strong>
                <span>{card.line}</span>
              </span>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/**
 * Light page header for pages without a photo hero (FAQs, policies, contact,
 * account, kits). Clears the fixed header itself.
 */
export function PageHeader({
  eyebrow,
  h1,
  intro,
  meta,
  children,
  tone = "paper",
}: {
  eyebrow?: string;
  h1: string;
  intro?: ReactNode;
  /** Small line under the intro, e.g. "Last updated ..." */
  meta?: string;
  children?: ReactNode;
  tone?: "paper" | "white";
}) {
  return (
    <section className={`pk-section pk-pagehead ${toneClass[tone]}`} aria-labelledby="pk-h1">
      <div className="pk-container pk-container--narrow">
        <div className="pk-kit-head pk-kit-head--center">
          {eyebrow ? <p className="pk-eyebrow">{eyebrow}</p> : null}
          <Type as="h1" preset="display" id="pk-h1" className="pk-ink-dark pk-pagehead__title">
            {h1}
          </Type>
          {intro ? (
            <Type preset="body" className="pk-ink-muted pk-pagehead__intro">
              {intro}
            </Type>
          ) : null}
          {meta ? <p className="pk-pagehead__meta">{meta}</p> : null}
          {children}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Cards                                                               */
/* ------------------------------------------------------------------ */

export type CardItem = {
  n?: string;
  icon?: IconName;
  tag?: string;
  title: string;
  text?: ReactNode;
  /** Extra lines rendered as a small list under the text. */
  list?: string[];
  link?: LinkT;
  price?: string;
};

/** Numbered or icon cards (the PDF's 01 / 02 / 03 steps). */
export function Cards({ items, cols = 3, headingLevel = "h3" }: { items: CardItem[]; cols?: 2 | 3 | 4; headingLevel?: "h3" | "h4" }) {
  const H = headingLevel;
  return (
    <ul className={`pk-kcards pk-kcards--${cols}`}>
      {items.map((c) => (
        <li key={c.title} className="pk-kcard">
          {c.n ? <span className="pk-kcard__n">{c.n}</span> : null}
          {c.icon ? (
            <span className="pk-kcard__icon">
              <Icon name={c.icon} size={22} />
            </span>
          ) : null}
          {c.tag ? <span className="pk-tag">{c.tag}</span> : null}
          <H className="pk-kcard__title">{c.title}</H>
          {c.price ? <p className="pk-kcard__price">{c.price}</p> : null}
          {c.text ? <p className="pk-kcard__text">{c.text}</p> : null}
          {c.list?.length ? (
            <ul className="pk-kcard__list">
              {c.list.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          ) : null}
          {c.link ? (
            <span className="pk-kcard__link">
              <TextLink href={c.link.href}>{c.link.label}</TextLink>
            </span>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

export type Tile = { title: string; line: string; link: string; href: string; image: string; alt: string };

/** Photo tiles where the whole tile is one link (home section 3). Swipes on phones. */
export function Tiles({ tiles }: { tiles: Tile[] }) {
  return (
    <ul className="pk-tiles">
      {tiles.map((t) => (
        <li key={t.title}>
          <SiteLink href={t.href} className="pk-tile">
            <span className="pk-tile__media">
              <Image src={t.image} alt={t.alt} width={560} height={500} sizes="(max-width: 809px) 80vw, 25vw" />
            </span>
            <span className="pk-tile__body">
              <h3 className="pk-tile__title">{t.title}</h3>
              <span className="pk-tile__line">{t.line}</span>
              <span className="pk-tile__link">
                {t.link}
                <ArrowRight size={16} />
              </span>
            </span>
          </SiteLink>
        </li>
      ))}
    </ul>
  );
}

/** Link cards for Learn articles and Related pages. */
export function LinkCards({ cards, linkText, cols = 3 }: { cards: { tag?: string; title: string; line?: string; href: string; linkText?: string }[]; linkText?: string; cols?: 2 | 3 | 4 }) {
  return (
    <ul className={`pk-kcards pk-kcards--${cols}`}>
      {cards.map((c) => (
        <li key={c.href + c.title} className="pk-kcard pk-kcard--link">
          {c.tag ? <span className="pk-tag">{c.tag}</span> : null}
          <h3 className="pk-kcard__title pk-kcard__title--lg">{c.title}</h3>
          {c.line ? <p className="pk-kcard__text">{c.line}</p> : null}
          <span className="pk-kcard__link">
            <TextLink href={c.href}>{c.linkText ?? linkText ?? "Read more"}</TextLink>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function Chips({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <ul className={`pk-chips${dark ? " pk-chips--dark" : ""}`}>
      {items.map((c) => (
        <li key={c}>{c}</li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Facts, notes, callouts                                              */
/* ------------------------------------------------------------------ */

/** Dark definition-list card ("Pickl.d at a glance"). Real dl / dt / dd. */
export function FactCard({ title, facts, id }: { title: string; facts: { term: string; value: ReactNode }[]; id?: string }) {
  return (
    <aside className="pk-facts2" aria-labelledby={id}>
      <h3 className="pk-eyebrow pk-facts2__title" id={id}>
        {title}
      </h3>
      <dl>
        {facts.map((f) => (
          <div key={f.term}>
            <dt>{f.term}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

/** Light key / value table (policy summaries, company details). */
export function KeyValue({ rows, caption }: { rows: { term: string; value: ReactNode }[]; caption?: string }) {
  return (
    <dl className="pk-kv" aria-label={caption}>
      {rows.map((r) => (
        <div key={r.term}>
          <dt>{r.term}</dt>
          <dd>{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Soft callout with an icon ("Honest taste note"). */
export function Note({ title, text, icon = "bottle" }: { title?: string; text: ReactNode; icon?: IconName }) {
  return (
    <div className="pk-note">
      <span className="pk-note__icon">{icon === "bottle" ? <Bottle size={20} /> : <Icon name={icon} size={20} />}</span>
      <p>
        {title ? <strong>{title}. </strong> : null}
        {text}
      </p>
    </div>
  );
}

/** Shield callout (NFSU "Safe for tested athletes"). Works on dark or light. */
export function Callout({ title, text, link, dark = false, icon = "shield" }: { title: string; text: ReactNode; link?: LinkT; dark?: boolean; icon?: IconName }) {
  return (
    <div className={`pk-callout${dark ? " pk-callout--dark" : ""}`}>
      <span className="pk-callout__icon">
        <Icon name={icon} size={24} />
      </span>
      <div>
        <p className="pk-callout__title">{title}</p>
        <p className="pk-callout__text">
          {text}
          {link ? (
            <>
              {" "}
              <SiteLink href={link.href} className="pk-callout__link">
                {link.label} →
              </SiteLink>
            </>
          ) : null}
        </p>
      </div>
    </div>
  );
}

/** Two columns: text left, image right (or reversed). */
export function SplitMedia({ image, alt, reverse = false, children }: { image: string; alt: string; reverse?: boolean; children: ReactNode }) {
  return (
    <div className={`pk-split${reverse ? " pk-split--reverse" : ""}`}>
      <div className="pk-split__copy">{children}</div>
      <div className="pk-split__media">
        <Image src={image} alt={alt} width={900} height={1000} sizes="(max-width: 809px) 100vw, 46vw" />
      </div>
    </div>
  );
}

/** Body copy block: paragraphs and an optional list, with the site's text style. */
export function Copy({ paras = [], list, ordered = false, dark = false }: { paras?: ReactNode[]; list?: ReactNode[]; ordered?: boolean; dark?: boolean }) {
  const L = ordered ? "ol" : "ul";
  if (!paras.length && !list?.length) return null;
  return (
    <div className={`pk-copy${dark ? " pk-copy--dark" : ""}`}>
      {paras.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
      {list?.length ? (
        <L>
          {list.map((l, i) => (
            <li key={i}>{l}</li>
          ))}
        </L>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Proof                                                               */
/* ------------------------------------------------------------------ */

type Athlete = (typeof allAthletes)[number];
type Review = { quote: string; name: string; context?: string };

/**
 * Dark proof band (home section 6): heading with the NFSU callout beside it,
 * three athlete cards, three customer review cards, then a link.
 */
export function ProofBand({
  id = "proof",
  eyebrow,
  h2,
  nfsu,
  athletes = allAthletes,
  reviews = allReviews,
  reviewLabel = "Customer review",
  link,
  sep = " · ",
}: {
  id?: string;
  eyebrow?: string;
  h2: string;
  nfsu?: { title: string; text: string; link?: LinkT };
  athletes?: Athlete[];
  reviews?: Review[];
  reviewLabel?: string;
  link?: LinkT;
  /** Separator between a name and its role, " · " by default; some docs write "Name, role". */
  sep?: string;
}) {
  return (
    <section className="pk-section pk-section--dark pk-proof2" id={id} aria-labelledby={`${id}-title`}>
      <div className="pk-container">
        <div className="pk-proof2__head">
          <div className="pk-kit-head">
            {eyebrow ? <p className="pk-eyebrow">{eyebrow}</p> : null}
            <Type as="h2" preset="display" id={`${id}-title`} className="pk-ink-light pk-kit-title">
              {h2}
            </Type>
          </div>
          {nfsu ? <Callout dark title={nfsu.title} text={nfsu.text} link={nfsu.link} /> : null}
        </div>

        {athletes.length ? (
          <ul className="pk-athletes2">
            {athletes.map((a) => (
              <li key={a.name}>
                <figure className="pk-athlete2">
                  <div className="pk-athlete2__media">
                    <Image src={a.image} alt={a.alt} width={600} height={460} sizes="(max-width: 809px) 100vw, 33vw" />
                  </div>
                  <blockquote className="pk-athlete2__quote">“{a.quote}”</blockquote>
                  <figcaption className="pk-athlete2__who">
                    <strong>{a.name}</strong>{sep}{a.role}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        ) : null}

        {reviews.length ? (
          <ul className="pk-reviews2">
            {reviews.map((r) => (
              <li key={r.name}>
                <figure className="pk-review2">
                  <p className="pk-review2__label">{reviewLabel}</p>
                  <blockquote className="pk-review2__quote">“{r.quote}”</blockquote>
                  <figcaption className="pk-review2__who">
                    <strong>{r.name}</strong>
                    {r.context ? <>{sep}{r.context}</> : null}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        ) : null}

        {link ? (
          <p className="pk-proof2__more">
            <TextLink href={link.href} dark>
              {link.label}
            </TextLink>
          </p>
        ) : null}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Comparison table                                                    */
/* ------------------------------------------------------------------ */

/** A real HTML table, Pickl.d column highlighted, scrolls sideways on phones. */
export function CompareTable({
  caption,
  columns,
  rows,
  note,
  highlight = 0,
}: {
  caption: string;
  columns: string[];
  rows: { label: string; cells: ReactNode[] }[];
  note?: string;
  /** Index into `columns` of the highlighted (Pickl.d) column. */
  highlight?: number;
}) {
  return (
    <div className="pk-ctable">
      <div className="pk-ctable__scroll" tabIndex={0} role="region" aria-label={caption}>
        <table>
          <caption className="pk-sr-only">{caption}</caption>
          <thead>
            <tr>
              <td />
              {columns.map((c, i) => (
                <th key={c} scope="col" className={i === highlight ? "is-us" : undefined}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label}>
                <th scope="row">{r.label}</th>
                {r.cells.map((c, i) => (
                  <td key={i} className={i === highlight ? "is-us" : undefined}>
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note ? <p className="pk-ctable__note">{note}</p> : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Two cards (story + partner)                                         */
/* ------------------------------------------------------------------ */

export type DuoCard = {
  eyebrow?: string;
  h2: string;
  text: ReactNode;
  link?: LinkT;
  chips?: string[];
  button?: LinkT;
  dark?: boolean;
};

export function DuoCards({ cards }: { cards: DuoCard[] }) {
  return (
    <div className="pk-duo">
      {cards.map((c) => (
        <article key={c.h2} className={`pk-duo__card${c.dark ? " is-dark" : ""}`}>
          {c.eyebrow ? <p className="pk-eyebrow">{c.eyebrow}</p> : null}
          <h2 className="pk-duo__title">{c.h2}</h2>
          <div className="pk-duo__text">{typeof c.text === "string" ? <p>{c.text}</p> : c.text}</div>
          {c.chips?.length ? <Chips items={c.chips} dark={c.dark} /> : null}
          {c.button ? (
            <div className="pk-duo__btn">
              <Btn href={c.button.href}>{c.button.label}</Btn>
            </div>
          ) : null}
          {c.link ? (
            <p className="pk-duo__link">
              <TextLink href={c.link.href} dark={c.dark}>
                {c.link.label}
              </TextLink>
            </p>
          ) : null}
        </article>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export type QA = { q: string; a: ReactNode; text?: string };

/**
 * FAQ in the PDF's split layout: heading, side line and WhatsApp button on the
 * left; accordion on the right. Answers stay in the HTML when closed. Each
 * question is an H3 inside a button. First question open by default.
 */
export function FaqSplit({
  id = "faq",
  eyebrow,
  h2,
  side,
  button = "Still have a question? WhatsApp us",
  items,
  tone = "white",
  headingAs = "h2",
}: {
  id?: string;
  eyebrow?: string;
  h2: string;
  side?: string;
  button?: string | null;
  items: QA[];
  tone?: Tone;
  headingAs?: "h1" | "h2";
}) {
  return (
    <Section tone={tone} id={id} label={`${id}-title`}>
      <div className="pk-faqsplit">
        <div className="pk-faqsplit__aside">
          {eyebrow ? <p className="pk-eyebrow">{eyebrow}</p> : null}
          <Type as={headingAs} preset="display" id={`${id}-title`} className="pk-ink-dark pk-kit-title">
            {h2}
          </Type>
          {side ? (
            <Type preset="body" className="pk-ink-muted">
              {side}
            </Type>
          ) : null}
          {button ? <WhatsAppPill label={button} /> : null}
        </div>
        <FaqList items={items} openFirst />
      </div>
    </Section>
  );
}

export function FaqList({ items, openFirst = false }: { items: QA[]; openFirst?: boolean }) {
  return (
    <div className="pk-faq pk-faq--flat">
      {items.map((f, i) => (
        <FaqItem key={f.q} question={f.q} answer={f.a} defaultOpen={openFirst && i === 0} />
      ))}
    </div>
  );
}

export function WhatsAppPill({ label }: { label: string }) {
  return (
    <a className="pk-wapill" href={whatsapp.href} target="_blank" rel="noreferrer noopener">
      <WhatsApp size={18} />
      {label}
    </a>
  );
}

/** FAQPage JSON-LD from plain-text Q and A. */
export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/* ------------------------------------------------------------------ */
/* Final CTA                                                           */
/* ------------------------------------------------------------------ */

/**
 * Dark rounded panel with the lime arc (home section 11). Either a link
 * button or an add-to-cart button for a given pack.
 */
export function CtaPanel({
  h2,
  text,
  button,
  addPack,
  small,
  id = "cta",
  tone = "paper",
}: {
  h2: string;
  text?: ReactNode;
  button?: LinkT;
  /** With both a button and addPack, the button comes first and the add button is the quieter one. */
  addPack?: { packId: "7" | "14" | "28"; label: string };
  small?: string;
  id?: string;
  tone?: Tone;
}) {
  return (
    <Section tone={tone} label={`${id}-title`}>
      <div className="pk-ctapanel">
        <div className="pk-ctapanel__copy">
          <h2 className="pk-ctapanel__title" id={`${id}-title`}>
            {h2}
          </h2>
          {text ? <p className="pk-ctapanel__text">{text}</p> : null}
        </div>
        <div className="pk-ctapanel__action">
          {button ? <Btn href={button.href}>{button.label}</Btn> : null}
          {addPack ? <AddPackButton packId={addPack.packId} label={addPack.label} variant={button ? "ghost" : "primary"} /> : null}
          {small ? <p className="pk-ctapanel__small">{small}</p> : null}
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Policy / long-form                                                  */
/* ------------------------------------------------------------------ */

export type PolicySection = {
  h2: string;
  paras?: ReactNode[];
  list?: ReactNode[];
  /** Paragraphs after the list. */
  after?: ReactNode[];
  rows?: { term: string; value: ReactNode }[];
};

/**
 * Long-form page body: a sticky contents rail on desktop and numbered H2
 * sections. Used by the five policy pages.
 */
export function PolicyBody({ sections, intro }: { sections: PolicySection[]; intro?: ReactNode }) {
  const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  return (
    <Section tone="white">
      <div className="pk-policy">
        <nav className="pk-policy__toc" aria-label="On this page">
          <p className="pk-eyebrow">On this page</p>
          <ol>
            {sections.map((s) => (
              <li key={s.h2}>
                <a href={`#${slug(s.h2)}`}>{s.h2}</a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="pk-policy__body">
          {intro ? <div className="pk-copy pk-policy__intro">{intro}</div> : null}
          {sections.map((s) => (
            <section key={s.h2} id={slug(s.h2)} className="pk-policy__sec" aria-labelledby={`${slug(s.h2)}-h`}>
              <h2 id={`${slug(s.h2)}-h`}>{s.h2}</h2>
              {s.rows ? <KeyValue rows={s.rows} caption={s.h2} /> : null}
              <Copy paras={s.paras} list={s.list} />
              {s.after?.length ? <Copy paras={s.after} /> : null}
            </section>
          ))}
        </div>
      </div>
    </Section>
  );
}

/** JSON-LD script tag. */
export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
