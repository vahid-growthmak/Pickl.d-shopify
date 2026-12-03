import { SiteShell } from "@/components/pickld/SiteShell";
import { Button, Type } from "@/components/pickld/primitives";

/** Custom 404 with Shop and Learn routes out, per the sitemap's edge-case rule. */
export default function NotFound() {
  return (
    <SiteShell>
      <section className="pk-section" style={{ paddingTop: 200, paddingBottom: 160 }}>
        <div className="pk-container pk-container--narrow">
          <div className="pk-head">
            <p className="pk-eyebrow">404</p>
            <Type as="h1" preset="display" className="pk-ink-dark">
              That page has
              <br />
              gone flat
            </Type>
            <Type preset="body" className="pk-ink-muted">
              The link you followed does not exist any more. The shot, happily, still does.
            </Type>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center", marginTop: 8 }}>
              <Button href="/products/pickld-hydration-shot" variant="primary">
                Shop the Shot
              </Button>
              <Button href="/blogs/learn" variant="ghost">
                Read the Learn hub
              </Button>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
