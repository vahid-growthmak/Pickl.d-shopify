import type { Metadata } from "next";
import { SiteShell } from "@/components/pickld/SiteShell";
import { JsonLd, LinkCards, PageHeader, Section } from "@/components/pickld/kit";
import { Icon } from "@/components/pickld/primitives";
import { ContactForm } from "@/components/pickld/pages/ContactForm";
import { contactForm, contactHeader, contactMeta, contactQuick, contactReach, contactSchema } from "@/content/pages/contact";
import "@/styles/pages/help.css";

export const metadata: Metadata = {
  title: contactMeta.title,
  description: contactMeta.description,
  alternates: { canonical: contactMeta.canonical },
  openGraph: {
    title: contactMeta.title,
    description: contactMeta.description,
    url: contactMeta.canonical,
    type: "website",
  },
};

/**
 * Contact. Copy: Pickld_17_Contact_Page_Content, Part B (v2.0).
 *
 *   1 Header · 2 Quick help · 3 Ways to reach us · 4 Contact form ·
 *   Footer (shared)
 */
export default function ContactPage() {
  return (
    <SiteShell>
      {contactSchema.map((s, i) => (
        <JsonLd key={i} data={s} />
      ))}

      {/* 1. Header */}
      <PageHeader h1={contactHeader.h1} intro={contactHeader.intro} />

      {/* 2. Quick help */}
      <Section tone="white" className="pk-contact-quick">
        <nav aria-label={contactQuick.label}>
          <LinkCards cards={contactQuick.cards} cols={3} />
        </nav>
      </Section>

      {/* 3. Ways to reach us + 4. Contact form */}
      <Section tone="paper">
        <div className="pk-contact">
          <section className="pk-contact__reach" aria-labelledby="reach-title">
            <h2 className="pk-contact__title" id="reach-title">
              {contactReach.h2}
            </h2>
            <dl className="pk-reach">
              {contactReach.rows.map((r) => (
                <div key={r.term}>
                  <dt>
                    <span className="pk-reach__icon" aria-hidden="true">
                      <Icon name={r.icon} size={20} />
                    </span>
                    {r.term}
                  </dt>
                  <dd>
                    {r.href ? (
                      <a
                        className="pk-help-link"
                        href={r.href}
                        target={r.href.startsWith("http") ? "_blank" : undefined}
                        rel={r.href.startsWith("http") ? "noreferrer noopener" : undefined}
                      >
                        {r.value}
                      </a>
                    ) : (
                      r.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="pk-contact__form" aria-labelledby="form-title">
            <h2 className="pk-contact__title" id="form-title">
              {contactForm.h2}
            </h2>
            <ContactForm to={contactForm.to} labels={contactForm.fields} button={contactForm.button} thanks={contactForm.thanks} titleId="form-title" />
          </section>
        </div>
      </Section>
    </SiteShell>
  );
}
