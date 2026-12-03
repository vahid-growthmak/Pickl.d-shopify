import { trustStrip } from "@/content/pickld";
import { Icon, SiteLink } from "./primitives";

/**
 * A3. Trust strip. Four icons with a bold line and a small line; a 2 by 2
 * grid on phones. Built as a list, every icon has a text label. The NFSU item
 * links to Tested and Certified. `overlap` lifts it over the hero's bottom
 * edge on desktop (home section 2).
 */
export function TrustStrip({ overlap = false }: { overlap?: boolean }) {
  return (
    <section className={`pk-trust${overlap ? " pk-trust--overlap" : ""}`} aria-label="Why people trust Pickl.d">
      <ul className="pk-trust__list">
        {trustStrip.map((t) => {
          const inner = (
            <>
              <span className="pk-trust__icon">
                <Icon name={t.icon} size={22} />
              </span>
              <span className="pk-trust__text">
                <strong>{t.bold}</strong>
                <span>{t.small}</span>
              </span>
            </>
          );
          return (
            <li key={t.bold}>
              {t.href ? (
                <SiteLink href={t.href} className="pk-trust__item">
                  {inner}
                </SiteLink>
              ) : (
                <span className="pk-trust__item">{inner}</span>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
