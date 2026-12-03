import Image from "next/image";
import { Fragment, type ReactNode } from "react";
import { Section, TextLink, type Tone } from "../kit";
import { Icon, type IconName, SiteLink, Type } from "../primitives";

/**
 * Small presentational pieces for the product, cramp and hangover pages.
 * Copy always comes in as props from src/content/pages/*.
 */

/** "Find out more": an H2 and a row of text links. */
export function RelatedLinks({ h2, links, tone = "white", id = "related" }: { h2: string; links: { label: string; href: string }[]; tone?: Tone; id?: string }) {
  return (
    <Section tone={tone} label={`${id}-title`} className="pk-related">
      <div className="pk-related__row">
        <Type as="h2" preset="display" id={`${id}-title`} className="pk-ink-dark pk-related__title">
          {h2}
        </Type>
        <ul className="pk-related__list">
          {links.map((l) => (
            <li key={l.href + l.label}>
              <TextLink href={l.href}>{l.label}</TextLink>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/** Nutrition panel as a real HTML table, so search and AI tools can read the values. */
export function NutritionTable({ title, rows }: { title: string; rows: { term: string; value: string }[] }) {
  return (
    <table className="pk-nutri">
      <caption>{title}</caption>
      <tbody>
        {rows.map((r) => (
          <tr key={r.term}>
            <th scope="row">{r.term}</th>
            <td>{r.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Certification logos with captions. */
export function LogoRow({ logos }: { logos: { label: string; image: string }[] }) {
  return (
    <ul className="pk-logos pk-certs">
      {logos.map((l) => (
        <li key={l.label}>
          <Image src={l.image} alt="" width={144} height={144} sizes="72px" />
          <span>{l.label}</span>
        </li>
      ))}
    </ul>
  );
}

/** A breadcrumb line. The last crumb has no link. */
export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className="pk-breadcrumb" aria-label="Breadcrumb">
      {items.map((c, i) => (
        <Fragment key={c.label}>
          {i > 0 ? <span aria-hidden="true">/</span> : null}
          {c.href && i < items.length - 1 ? <SiteLink href={c.href}>{c.label}</SiteLink> : <span aria-current="page">{c.label}</span>}
        </Fragment>
      ))}
    </nav>
  );
}

/* Line icons for statements the shared icon set does not cover. */
const LINE_ICONS = {
  drop: (
    <path d="M12 3.5c3.2 4 6 7.4 6 10.6a6 6 0 0 1-12 0c0-3.2 2.8-6.6 6-10.6Z" />
  ),
  head: (
    <>
      <path d="M7 20v-2.5A6.5 6.5 0 1 1 17.5 13l1.3 2.4-1.8.6V18a2 2 0 0 1-2 2h-1" />
      <path d="M9 6.5l1.5 2M12.5 5.5l-.2 2.4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  calf: (
    <>
      <path d="M9 3c.5 3 2.5 4.5 3 8s-1 6-1 8h4" />
      <path d="M15.5 6.5l1.5-1M17 10h2M15.5 13.5l1.5 1" />
    </>
  ),
  whistle: (
    <>
      <circle cx="9" cy="14" r="5" />
      <path d="M12.5 10.5 20 6v4l-5 2" />
    </>
  ),
  bolt: <path d="M13 3 5 14h6l-1 7 8-11h-6l1-7Z" />,
} as const;
export type LineIcon = keyof typeof LINE_ICONS;

export function LineIconSvg({ name, size = 22 }: { name: LineIcon; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {LINE_ICONS[name]}
    </svg>
  );
}

/** Short statements with a small icon each: as large type lines, or as a row of cards. */
export function IconLines({
  items,
  variant = "lines",
}: {
  items: { text: ReactNode; icon?: LineIcon; kitIcon?: IconName }[];
  variant?: "lines" | "cards" | "small";
}) {
  return (
    <ul className={`pk-ilines pk-ilines--${variant}`}>
      {items.map((it, i) => (
        <li key={i}>
          <span className="pk-ilines__icon">{it.kitIcon ? <Icon name={it.kitIcon} size={22} /> : it.icon ? <LineIconSvg name={it.icon} /> : null}</span>
          <span className="pk-ilines__text">{it.text}</span>
        </li>
      ))}
    </ul>
  );
}
