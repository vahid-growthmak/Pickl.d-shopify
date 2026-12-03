"use client";

import { createContext, useContext, useState, type CSSProperties, type ReactNode } from "react";

/**
 * One panel at a time, like the source site. `null` means nothing has been clicked
 * yet, so whichever item ships open stays open; `""` means the reader closed them all.
 *
 * The open/close transition is pure CSS (grid-template-rows 0fr → 1fr), so the
 * accordion costs no JavaScript beyond the state itself.
 */
const FaqContext = createContext<{
  openId: string | null;
  setOpenId: (id: string) => void;
} | null>(null);

export function FaqProvider({ children }: { children: ReactNode }) {
  const [openId, setOpenId] = useState<string | null>(null);
  return <FaqContext.Provider value={{ openId, setOpenId }}>{children}</FaqContext.Provider>;
}

const SHELL_STYLE = {
  "--border-bottom-width": "1px",
  "--border-color": "var(--pickld-rule)",
  "--border-left-width": "1px",
  "--border-right-width": "1px",
  "--border-style": "solid",
  "--border-top-width": "1px",
} as CSSProperties;

export function FaqItem({
  question,
  answer,
  defaultOpen = false,
}: {
  question: string;
  answer: ReactNode;
  defaultOpen?: boolean;
}) {
  const ctx = useContext(FaqContext);
  const [localOpen, setLocalOpen] = useState(defaultOpen);
  const open = ctx ? (ctx.openId === null ? defaultOpen : ctx.openId === question) : localOpen;

  const toggle = () => {
    if (ctx) ctx.setOpenId(open ? "" : question);
    else setLocalOpen((v) => !v);
  };

  const panelId = `faq-${question.replace(/\W+/g, "-").toLowerCase()}`;

  return (
    <div className="pk-faqitem" data-open={open} data-border="true" style={SHELL_STYLE}>
      <h3 className="pk-faqitem__h">
        <button
          type="button"
          className="pk-faqitem__btn"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={toggle}
        >
          <span className="framer-text framer-styles-preset-k718cb pk-ink-dark">{question}</span>
          <span className="pk-faqitem__icon" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </span>
        </button>
      </h3>
      {/* Answers stay in the HTML when closed (for Google and AI crawlers); CSS hides them. */}
      <div className="pk-faqitem__panel" id={panelId} role="region" aria-hidden={!open} data-open={open}>
        <div className="pk-faqitem__inner">
          {typeof answer === "string" ? (
            <p className="framer-text framer-styles-preset-x5rafm pk-ink-muted">{answer}</p>
          ) : (
            <div className="framer-text framer-styles-preset-x5rafm pk-ink-muted pk-faq-answer">{answer}</div>
          )}
        </div>
      </div>
    </div>
  );
}
