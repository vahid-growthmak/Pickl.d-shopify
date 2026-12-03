import Image from "next/image";
import { footer, site, whatsapp } from "@/content/pickld";
import { ArrowRight, SiteLink, SOCIAL_ICON } from "./primitives";

/**
 * A6. Footer.
 *
 * Brand block (logo, the brand sentence used word for word in the hero,
 * llms.txt and the listings, then the newsletter with a real label and the
 * WhatsApp opt in), four link columns, then the legal and contact lines with
 * the social icons.
 */
export function Footer() {
  return (
    <footer className="pk-foot">
      <div className="pk-foot__inner">
        <div className="pk-foot__top">
          <div className="pk-foot__brand">
            <SiteLink href="/" className="pk-foot__logo" aria-label={`${site.brand} home`}>
              <Image src={site.logo} alt={site.brand} width={144} height={54} />
            </SiteLink>
            <p className="pk-foot__sentence">{footer.brandSentence}</p>

            <form className="pk-foot__form" action="/pages/contact" method="get">
              <label htmlFor="pk-news-email" className="pk-foot__label">
                {footer.newsletterLabel}
              </label>
              <div className="pk-foot__row">
                <input
                  id="pk-news-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@email.com"
                  className="pk-foot__input"
                />
                <button type="submit" className="pk-btn pk-btn--primary pk-foot__submit">
                  {footer.newsletterButton}
                </button>
              </div>
              <a className="pk-foot__wa" href={whatsapp.href} target="_blank" rel="noreferrer noopener">
                {footer.whatsappOptIn}
                <ArrowRight size={14} />
              </a>
            </form>
          </div>

          {footer.columns.map((col) => {
            const id = `pk-foot-${col.heading.toLowerCase()}`;
            return (
              <nav key={col.heading} className="pk-foot__col" aria-labelledby={id}>
                <h2 id={id}>{col.heading}</h2>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.href + l.label}>
                      <SiteLink href={l.href}>{l.label}</SiteLink>
                    </li>
                  ))}
                </ul>
              </nav>
            );
          })}
        </div>

        <div className="pk-foot__bottom">
          <p className="pk-foot__legal">{footer.legalLine}</p>
          <p className="pk-foot__contact">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            {". "}
            <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
          </p>
        </div>
        <ul className="pk-foot__social">
          {footer.social.map((s) => {
            const SocialIcon = SOCIAL_ICON[s.label as keyof typeof SOCIAL_ICON];
            return (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer noopener" aria-label={`${site.brand} on ${s.label}`}>
                  <SocialIcon size={18} />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </footer>
  );
}
