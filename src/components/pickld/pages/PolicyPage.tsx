import type { ReactNode } from "react";
import { SiteShell } from "@/components/pickld/SiteShell";
import { JsonLd, PageHeader, PolicyBody, type PolicySection } from "@/components/pickld/kit";
import { breadcrumb, type PolicyMeta } from "@/content/pages/policies/shared";
import "@/styles/pages/policies.css";

/**
 * Frame shared by the five policy pages: breadcrumb schema, the light page
 * header (the doc's H1 and intro) and the policy body with its contents rail.
 */
export function PolicyPage({
  meta,
  h1,
  intro,
  metaLine,
  summary,
  bodyIntro,
  sections,
  variant,
}: {
  meta: PolicyMeta;
  h1: string;
  intro?: ReactNode;
  /** Small line under the intro, e.g. an effective date. */
  metaLine?: string | null;
  /** Key points shown as a card at the top of the body. */
  summary?: string[];
  /** Plain paragraphs at the top of the body, before the first H2. */
  bodyIntro?: string[];
  sections: PolicySection[];
  /** "numbered" when the H2s already carry their own numbers. */
  variant?: "numbered";
}) {
  const top =
    summary?.length || bodyIntro?.length ? (
      <>
        {summary?.length ? (
          <div className="pk-pol-summary">
            <ul>
              {summary.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        ) : null}
        {bodyIntro?.map((p) => <p key={p}>{p}</p>)}
      </>
    ) : undefined;

  return (
    <SiteShell>
      <JsonLd data={breadcrumb(meta)} />
      <PageHeader h1={h1} intro={intro} meta={metaLine ?? undefined} />
      <div className={`pk-pol${variant ? ` pk-pol--${variant}` : ""}`}>
        <PolicyBody sections={sections} intro={top} />
      </div>
    </SiteShell>
  );
}
