/**
 * Shared helpers for the five policy pages (docs 18 to 22): metadata,
 * breadcrumb schema and the inline links the copy uses (email, phone,
 * internal pages, outside sites).
 */
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteLink } from "@/components/pickld/primitives";
import { site } from "../../pickld";

export type PolicyMeta = { title: string; description: string; canonical: string; name: string };

export function policyMetadata(m: PolicyMeta): Metadata {
  return {
    title: m.title,
    description: m.description,
    alternates: { canonical: m.canonical },
    openGraph: { title: m.title, description: m.description, url: m.canonical, type: "website", siteName: site.brand },
  };
}

/** Part C. BreadcrumbList: Home then this page. */
export function breadcrumb(m: PolicyMeta) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: m.name, item: `${site.url}${m.canonical}` },
    ],
  };
}

const tel = `tel:${site.phone.replace(/\s+/g, "")}`;

export const Email = () => <a href={`mailto:${site.email}`}>{site.email}</a>;
export const Phone = () => <a href={tel}>{site.phone}</a>;

/** Internal link inside policy copy. */
export const PageLink = ({ href, children }: { href: string; children: ReactNode }) => <SiteLink href={href}>{children}</SiteLink>;

/** Outside link inside policy copy. Opens in a new tab. */
export const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer noopener">
    {children}
  </a>
);

/** Bold lead in for a labelled line, e.g. "Shopify." then the text. */
export const Lead = ({ label, children }: { label: string; children: ReactNode }) => (
  <>
    <strong>{label}.</strong> {children}
  </>
);
