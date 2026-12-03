import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { routes } from "@/content/pickld";

/**
 * Routes that exist in this build. The rest of the information architecture is
 * wired with its real Shopify URLs so the IA is correct, but Next would otherwise
 * prefetch pages that are not built yet and log 404s.
 */
const UNBUILT = new Set<string>([routes.whereToBuy, routes.partner, routes.learn]);
const BUILT_ROUTES = new Set<string>(Object.values(routes).filter((r) => !UNBUILT.has(r)));

export function SiteLink({ href, ...rest }: ComponentProps<typeof Link>) {
  const path = typeof href === "string" ? href.split(/[?#]/)[0] : "";
  return <Link href={href} prefetch={BUILT_ROUTES.has(path) ? undefined : false} {...rest} />;
}

/**
 * The system's nine type presets are each scoped to a wrapper class. Applying all
 * nine at the page root makes the whole scale available to every section below.
 */
export const TYPE_SCOPE =
  "framer-wqc7b framer-L7e8I framer-Dw5A0 framer-9FW2V framer-pquQr framer-kNePm framer-DgdCZ framer-G5IST framer-03g8h";

const PRESET = {
  displayXl: "framer-text framer-styles-preset-1r422lg pk-display-xl",
  display: "framer-text framer-styles-preset-v72n15 pk-display",
  heading: "framer-text framer-styles-preset-k718cb",
  lead: "framer-text framer-styles-preset-mhsdx8",
  body: "framer-text framer-styles-preset-x5rafm",
  small: "framer-text framer-styles-preset-67cp2o",
} as const;

type PresetName = keyof typeof PRESET;

export function Type({
  as: Tag = "p",
  preset,
  className = "",
  children,
  ...rest
}: {
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
  preset: PresetName;
  className?: string;
  children: ReactNode;
} & React.HTMLAttributes<HTMLElement>) {
  return (
    <Tag className={`${PRESET[preset]} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}

export function Button({
  href,
  variant = "primary",
  block = false,
  className = "",
  children,
  ...rest
}: {
  href?: string;
  variant?: "primary" | "ghost";
  block?: boolean;
  className?: string;
  children: ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const cls = `pk-btn pk-btn--${variant}${block ? " pk-btn--block" : ""} ${className}`.trim();
  if (href) {
    return (
      <SiteLink href={href} className={cls}>
        {children}
      </SiteLink>
    );
  }
  return (
    <button type="button" className={cls} {...rest}>
      {children}
    </button>
  );
}

/** Inline SVG icons — the system uses drawn marks, never emoji. */
export function Tick({ size = 18 }: { size?: number }) {
  return (
    <svg
      className="pk-proof__tick"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M20 6.5 9.5 17 4 11.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowRight({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M5 12h13M12.5 5.5 19 12l-6.5 6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Product-page glyphs: the assurance rows, the gallery arrows and the quantity stepper. */
export function Truck({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M2.8 6.5h10.4v9.8H2.8zM13.2 10h3.6l3.4 3.2v3.1h-7z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <circle cx="7.2" cy="17.8" r="1.9" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="16.6" cy="17.8" r="1.9" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

export function Shield({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M12 3.2 19 5.8v5.4c0 4.2-2.8 7.4-7 9.6-4.2-2.2-7-5.4-7-9.6V5.8Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="m8.8 11.9 2.2 2.2 4.2-4.4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Lock({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <rect x="4.6" y="10.4" width="14.8" height="9.6" rx="2.4" stroke="currentColor" strokeWidth="1.7" />
      <path d="M8.2 10.4V7.8a3.8 3.8 0 1 1 7.6 0v2.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

/** Icon map for the named assurance rows in content. */
export const ASSURANCE_ICON = { truck: Truck, shield: Shield, lock: Lock } as const;

export function ChevronLeft({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M14.5 5.5 8 12l6.5 6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronRight({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M9.5 5.5 16 12l-6.5 6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Minus({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M5.5 12h13" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function Plus({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M12 5.5v13M5.5 12h13" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/** 20px utility glyphs for the footer contact rows and the back-to-top control. */
export function Mail({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="m4 7.5 7.1 5a1.6 1.6 0 0 0 1.8 0l7.1-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function Phone({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M8.2 3.8 9.8 7 8.1 9a12.4 12.4 0 0 0 6.9 6.9l2-1.7 3.2 1.6v3.4c0 .6-.5 1.1-1.1 1A16.6 16.6 0 0 1 3.8 4.9c-.1-.6.4-1.1 1-1.1h3.4Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MapPin({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="2.6" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function ArrowUp({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M12 19V6M5.5 12.5 12 6l6.5 6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Social marks, drawn rather than loaded from an icon font. */
export function Instagram({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <rect x="3" y="3" width="18" height="18" rx="5.2" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4.1" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function Facebook({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M14.6 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5H17.7V4.3A20 20 0 0 0 15.4 4C13 4 11.4 5.5 11.4 8.2v2.2H8.8v3h2.6V21"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Icon map for the named social links in content. */
export const SOCIAL_ICON = { Instagram, Facebook } as const;

/* ------------------------------------------------------------------ */
/* Icons for the shared parts (A2 to A5) and the page kit              */
/* ------------------------------------------------------------------ */

type IconProps = { size?: number };
const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  "aria-hidden": true as const,
  focusable: "false" as const,
});

export function Bag({ size = 20 }: IconProps) {
  return (
    <svg {...base(size)}>
      <path d="M6 8h12l-1 12H7L6 8Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9 10V6.5a3 3 0 0 1 6 0V10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function User({ size = 20 }: IconProps) {
  return (
    <svg {...base(size)}>
      <circle cx="12" cy="8.5" r="3.8" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4.5 20c1.2-3.6 4-5.4 7.5-5.4s6.3 1.8 7.5 5.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function WhatsApp({ size = 24 }: IconProps) {
  return (
    <svg {...base(size)}>
      <path
        d="M4.2 19.8 5.3 16A8.3 8.3 0 1 1 8.4 19l-4.2.8Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9.2 8.6c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c.6 1.1 1.5 2 2.6 2.6l.6-.5c.2-.1.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.1.6-.5.8-.6.3-1.7.5-3.6-.6-1.8-1-3.1-2.6-3.6-3.9-.4-1.2-.2-2.2 0-2.7Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Run({ size = 22 }: IconProps) {
  return (
    <svg {...base(size)}>
      <circle cx="14.5" cy="4.6" r="1.9" stroke="currentColor" strokeWidth="1.7" />
      <path d="m7 10.5 3.4-2.6 3.2 1.4 1.4 2.9 3 1M10.4 7.9 9.2 13.4l3.6 2.4-1.2 5M9.2 13.4l-2.9 5.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Sunrise({ size = 22 }: IconProps) {
  return (
    <svg {...base(size)}>
      <path d="M7.5 16a4.5 4.5 0 0 1 9 0M3 19.5h18M12 4v3M4.9 8.9l2 2M19.1 8.9l-2 2M2.5 15.5h2M19.5 15.5h2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function NoSugar({ size = 22 }: IconProps) {
  return (
    <svg {...base(size)}>
      <circle cx="12" cy="12" r="8.2" stroke="currentColor" strokeWidth="1.8" />
      <path d="m6.4 17.6 11.2-11.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function NoCaffeine({ size = 22 }: IconProps) {
  return (
    <svg {...base(size)}>
      <path d="M5 9h11v4.5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V9ZM16 10.5h1.5a2.5 2.5 0 0 1 0 5H16" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M3.5 4 20 20.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function Card({ size = 20 }: IconProps) {
  return (
    <svg {...base(size)}>
      <rect x="3" y="5.5" width="18" height="13" rx="2.4" stroke="currentColor" strokeWidth="1.7" />
      <path d="M3 10h18M7 14.5h4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function Heart({ size = 20 }: IconProps) {
  return (
    <svg {...base(size)}>
      <path d="M12 19.5s-7.5-4.4-7.5-9.6A4.2 4.2 0 0 1 12 7.4a4.2 4.2 0 0 1 7.5 2.5c0 5.2-7.5 9.6-7.5 9.6Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}

export function Bottle({ size = 22 }: IconProps) {
  return (
    <svg {...base(size)}>
      <path d="M9.5 3h5v3l1.5 2.2V20a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V8.2L9.5 6V3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M8 12h8" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

export function Package({ size = 22 }: IconProps) {
  return (
    <svg {...base(size)}>
      <path d="m12 3 8 4.2v9.6L12 21l-8-4.2V7.2L12 3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="m4 7.2 8 4.3 8-4.3M12 11.5V21" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}

export function Refresh({ size = 22 }: IconProps) {
  return (
    <svg {...base(size)}>
      <path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3M19.5 4v4h-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Close({ size = 20 }: IconProps) {
  return (
    <svg {...base(size)}>
      <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Named icon map for content-driven lists (trust strip, kit cards, contact rows). */
export const ICONS = {
  nosugar: NoSugar,
  nocaffeine: NoCaffeine,
  shield: Shield,
  truck: Truck,
  lock: Lock,
  run: Run,
  sunrise: Sunrise,
  card: Card,
  heart: Heart,
  bottle: Bottle,
  package: Package,
  refresh: Refresh,
  mail: Mail,
  phone: Phone,
  pin: MapPin,
  whatsapp: WhatsApp,
  bag: Bag,
  user: User,
} as const;
export type IconName = keyof typeof ICONS;

export function Icon({ name, size }: { name: IconName; size?: number }) {
  const C = ICONS[name];
  return <C size={size} />;
}
