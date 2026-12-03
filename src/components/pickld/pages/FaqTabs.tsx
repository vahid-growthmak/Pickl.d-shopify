"use client";

import { Suspense, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { useSearchParams } from "next/navigation";
import { LinkedText } from "./LinkedText";

/**
 * FAQ by moment (Pickld_02 section 9).
 *
 * Tabs are buttons; each question is an H3 inside a button. A ?for= value
 * opens its tab (cramp, gym, match, hangover); no value opens the default
 * tab. Every question from every tab stays in the HTML: inactive tab panels
 * are `hidden`, and closed answers are hidden by CSS only.
 */

type Tab = { id: string; label: string; items: { q: string; a: string }[] };
type Props = { tabs: Tab[]; defaultTab: string; links?: { text: string; href: string }[] };

const SHELL_STYLE = {
  "--border-bottom-width": "1px",
  "--border-color": "var(--pickld-rule)",
  "--border-left-width": "1px",
  "--border-right-width": "1px",
  "--border-style": "solid",
  "--border-top-width": "1px",
} as CSSProperties;

function TabsView({ tabs, initial, links }: { tabs: Tab[]; initial: string; links?: Props["links"] }) {
  const uid = useId();
  const [active, setActive] = useState(initial);
  // One open answer per tab; the first question of each tab starts open.
  const [open, setOpen] = useState<Record<string, number | null>>({});
  const btns = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    if (next < 0) return;
    e.preventDefault();
    setActive(tabs[next].id);
    btns.current[next]?.focus();
  };

  return (
    <div className="pk-ftabs">
      <div className="pk-ftabs__list" role="tablist" aria-label="Questions by moment">
        {tabs.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              btns.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${uid}-tab-${t.id}`}
            aria-selected={active === t.id}
            aria-controls={`${uid}-panel-${t.id}`}
            tabIndex={active === t.id ? 0 : -1}
            className="pk-ftabs__tab"
            onClick={() => setActive(t.id)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tabs.map((t) => {
        const openIndex = t.id in open ? open[t.id] : 0;
        return (
          <div
            key={t.id}
            role="tabpanel"
            id={`${uid}-panel-${t.id}`}
            aria-labelledby={`${uid}-tab-${t.id}`}
            hidden={active !== t.id}
            className="pk-faq pk-faq--flat pk-ftabs__panel"
          >
            {t.items.map((f, i) => {
              const isOpen = openIndex === i;
              const panelId = `${uid}-${t.id}-a${i}`;
              return (
                <div key={f.q} className="pk-faqitem" data-open={isOpen} data-border="true" style={SHELL_STYLE}>
                  <h3 className="pk-faqitem__h">
                    <button
                      type="button"
                      className="pk-faqitem__btn"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen((o) => ({ ...o, [t.id]: isOpen ? null : i }))}
                    >
                      <span className="framer-text framer-styles-preset-k718cb pk-ink-dark">{f.q}</span>
                      <span className="pk-faqitem__icon" aria-hidden="true">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                          <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      </span>
                    </button>
                  </h3>
                  <div className="pk-faqitem__panel" id={panelId} role="region" aria-hidden={!isOpen} data-open={isOpen}>
                    <div className="pk-faqitem__inner">
                      <p className="framer-text framer-styles-preset-x5rafm pk-ink-muted">
                        <LinkedText text={f.a} links={links} />
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

function FromUrl({ tabs, defaultTab, links }: Props) {
  const v = useSearchParams().get("for");
  const initial = v && tabs.some((t) => t.id === v) ? v : defaultTab;
  // Re-mount when ?for= changes (a "See questions for this moment" link on the same page).
  return <TabsView key={initial} tabs={tabs} initial={initial} links={links} />;
}

export function FaqTabs(props: Props) {
  return (
    <Suspense fallback={<TabsView tabs={props.tabs} initial={props.defaultTab} links={props.links} />}>
      <FromUrl {...props} />
    </Suspense>
  );
}
