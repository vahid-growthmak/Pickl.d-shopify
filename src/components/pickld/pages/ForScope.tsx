"use client";

import { Suspense, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";

/**
 * Message match for ads and the homepage moment tiles (?for=cramp|gym|match|hangover).
 *
 * Wraps server-rendered children in an element carrying `data-for`, so CSS in
 * the page stylesheet decides what changes (a highlighted line, card order).
 * Every variant stays in the HTML; the server render carries no value, which
 * shows the defaults. The page canonical stays the clean URL.
 */
const ALLOWED = new Set(["cramp", "gym", "match", "hangover"]);

function Scoped({ as: Tag = "div", className, children }: { as?: "div" | "span"; className?: string; children: ReactNode }) {
  const v = useSearchParams().get("for");
  return (
    <Tag className={className} data-for={v && ALLOWED.has(v) ? v : undefined}>
      {children}
    </Tag>
  );
}

export function ForScope({ as: Tag = "div", className, children }: { as?: "div" | "span"; className?: string; children: ReactNode }) {
  return (
    <Suspense fallback={<Tag className={className}>{children}</Tag>}>
      <Scoped as={Tag} className={className}>
        {children}
      </Scoped>
    </Suspense>
  );
}
