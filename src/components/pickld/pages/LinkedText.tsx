import type { ReactNode } from "react";
import { SiteLink } from "../primitives";

/**
 * Renders a plain string and turns exact phrases inside it into links, so the
 * words stay exactly as the doc wrote them. Each phrase links its first
 * occurrence only.
 */
export function LinkedText({ text, links = [] }: { text: string; links?: { text: string; href: string }[] }): ReactNode {
  if (!links.length) return text;
  const hits = links
    .map((l) => ({ ...l, at: text.indexOf(l.text) }))
    .filter((l) => l.at >= 0)
    .sort((a, b) => a.at - b.at);
  const out: ReactNode[] = [];
  let pos = 0;
  for (const h of hits) {
    if (h.at < pos) continue;
    out.push(text.slice(pos, h.at));
    const external = /^(https?:|mailto:|tel:)/.test(h.href);
    out.push(
      external ? (
        <a key={h.at} href={h.href} target={h.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer noopener">
          {h.text}
        </a>
      ) : (
        <SiteLink key={h.at} href={h.href}>
          {h.text}
        </SiteLink>
      ),
    );
    pos = h.at + h.text.length;
  }
  out.push(text.slice(pos));
  return <>{out}</>;
}
