"use client";

import { stickyBar, whatsapp } from "@/content/pickld";
import { packById, useCart } from "./cart";
import { WhatsApp } from "./primitives";

/**
 * A5. Sticky add to cart bar (mobile only) and the WhatsApp button.
 *
 * The bar appears only after the page's main Add to cart button has scrolled
 * out of view, and shows the pack chosen in that buy box. The WhatsApp button
 * floats bottom right, at least 52 px, and lifts above the bar so it never
 * covers it.
 */
export function FloatingActions() {
  const { selected, mode, add, mainButtonVisible } = useCart();
  const pack = packById(selected);
  const showBar = mainButtonVisible === false;

  return (
    <>
      <div className="pk-sticky" data-show={showBar} aria-hidden={!showBar} inert={!showBar}>
        <span className="pk-sticky__meta">
          <span className="pk-sticky__l1">{stickyBar.line1(pack)}</span>
          <span className="pk-sticky__l2">{stickyBar.line2(pack)}</span>
        </span>
        <button type="button" className="pk-btn pk-btn--primary pk-sticky__btn" onClick={() => add(pack.id, mode)}>
          {stickyBar.button}
        </button>
      </div>

      <a
        className="pk-wa"
        data-lift={showBar}
        href={whatsapp.href}
        target="_blank"
        rel="noreferrer noopener"
        aria-label={whatsapp.label}
      >
        <WhatsApp size={28} />
      </a>
    </>
  );
}
