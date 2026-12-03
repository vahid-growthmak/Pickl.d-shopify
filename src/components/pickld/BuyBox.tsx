"use client";

import Image from "next/image";
import { useEffect, useId, useRef } from "react";
import { buyBox, features, packs, type Pack } from "@/content/pickld";
import { money, useCart, type PurchaseMode } from "./cart";
import { ArrowRight, Card, Heart, Truck, Type } from "./primitives";

/**
 * A4. Shared buy box.
 *
 * One component everywhere a pack can be bought (home section 5, product first
 * screen, cramp, hangover) so price and offer always match. Purchase type
 * switch, pack cards as a radio group (not a dropdown), price per shot on
 * every card, free delivery nudge on the pack of 7.
 *
 * The picked pack and purchase type live in the cart context, so the mobile
 * sticky bar (A5) always offers what the visitor chose here.
 */
export function BuyBoxPanel({
  main = true,
  badges,
}: {
  main?: boolean;
  /** Per-page badge overrides, e.g. { "28": "Race season" } on the Cramp page. */
  badges?: Partial<Record<Pack["id"], string>>;
}) {
  const { selected, setSelected, mode, setMode, add, setMainButtonVisible } = useCart();
  const pack = packs.find((p) => p.id === selected) ?? packs[1];
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const groupId = useId();

  // Honour a ?pack= deep link (ads, other pages).
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("pack");
    if (q === "7" || q === "14" || q === "28") setSelected(q);
  }, [setSelected]);

  // Tell the sticky bar when the main Add to cart button leaves the screen.
  useEffect(() => {
    if (!main) return;
    const el = btnRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setMainButtonVisible(e.isIntersecting || e.boundingClientRect.top > 0));
    io.observe(el);
    return () => {
      io.disconnect();
      setMainButtonVisible(null);
    };
  }, [main, setMainButtonVisible]);

  const label = mode === "subscribe" ? buyBox.buttonSubscribe(pack) : buyBox.buttonOneTime(pack);

  return (
    <div className="pk-bb">
      {features.subscriptionLive ? (
        <div className="pk-bb__switch" role="radiogroup" aria-label="Purchase type">
          {(
            [
              ["once", buyBox.switchOneTime],
              ["subscribe", buyBox.switchSubscribe],
            ] as [PurchaseMode, string][]
          ).map(([m, text]) => (
            <button
              key={m}
              type="button"
              role="radio"
              aria-checked={mode === m}
              className="pk-bb__mode"
              onClick={() => setMode(m)}
            >
              {text}
            </button>
          ))}
        </div>
      ) : null}
      {mode === "subscribe" ? <p className="pk-bb__subline">{buyBox.subscribeLine}</p> : null}

      <div className="pk-packs" role="radiogroup" aria-labelledby={`${groupId}-l`}>
        <span id={`${groupId}-l`} className="pk-sr-only">
          Choose your pack
        </span>
        {packs.map((p) => (
          <PackCard key={p.id} pack={p} badge={badges?.[p.id]} checked={p.id === pack.id} onSelect={() => setSelected(p.id)} />
        ))}
      </div>

      <button
        ref={btnRef}
        type="button"
        className="pk-btn pk-btn--primary pk-btn--block pk-bb__add"
        onClick={() => add(pack.id, mode)}
      >
        {label}
        <ArrowRight />
      </button>

      <ul className="pk-bb__lines">
        <li>
          <Truck size={18} />
          <span>{buyBox.deliveryLine}</span>
        </li>
        <li>
          <Card size={18} />
          <span>{buyBox.paymentLine}</span>
        </li>
        <li>
          <Heart size={18} />
          <span>{buyBox.damageLine}</span>
        </li>
      </ul>
      <a className="pk-bb__blinkit" href={buyBox.blinkitHref} target="_blank" rel="noreferrer noopener">
        {buyBox.blinkitLine}
        <ArrowRight size={16} />
      </a>
    </div>
  );
}

function PackCard({ pack, badge, checked, onSelect }: { pack: Pack; badge?: string; checked: boolean; onSelect: () => void }) {
  const badgeClass =
    pack.id === "28" ? "pk-badge pk-badge--sm pk-badge--dark" : "pk-badge pk-badge--sm pk-badge--quiet";
  return (
    <button type="button" role="radio" aria-checked={checked} className="pk-pack" onClick={onSelect} data-pack={pack.id}>
      <span className="pk-pack__dot" aria-hidden="true" />
      <span className="pk-pack__head">
        <span className="pk-pack__name">{pack.title}</span>
        <span className={badgeClass}>{badge ?? pack.badge}</span>
      </span>
      <span className="pk-pack__amount">{money(pack.price)}</span>
      <span className="pk-pack__meta">{pack.line}</span>
      {pack.compareAt ? (
        <span className="pk-pack__was">
          <span className="pk-sr-only">was </span>
          {money(pack.compareAt)}
        </span>
      ) : null}
    </button>
  );
}

/**
 * Home section 5 / product / moment pages: photo with badges on the left,
 * eyebrow + heading + buy box on the right.
 */
export function PackSection({
  id = "shop",
  eyebrow,
  heading,
  intro,
  image,
  imageAlt,
  badges = [],
  packBadges,
  tone = "panel",
}: {
  id?: string;
  eyebrow: string;
  heading: string;
  intro?: string;
  image: string;
  imageAlt: string;
  badges?: string[];
  /** Per-page pack card badge overrides, passed to the buy box. */
  packBadges?: Partial<Record<Pack["id"], string>>;
  tone?: "panel" | "surface";
}) {
  return (
    <section className={`pk-section pk-section--${tone}`} id={id} aria-labelledby={`${id}-title`}>
      <div className="pk-container">
        <div className="pk-packsec">
          <div className="pk-packsec__media">
            <Image src={image} alt={imageAlt} width={900} height={1080} sizes="(max-width: 809px) 100vw, 46vw" />
            {badges.length ? (
              <ul className="pk-packsec__badges">
                {badges.map((b, i) => (
                  <li key={b} className={i === 0 ? "is-dark" : undefined}>
                    {b}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <div className="pk-packsec__buy">
            <div className="pk-head pk-head--start">
              <p className="pk-eyebrow">{eyebrow}</p>
              <Type as="h2" preset="display" id={`${id}-title`} className="pk-ink-dark">
                {heading}
              </Type>
              {intro ? (
                <Type preset="body" className="pk-ink-muted">
                  {intro}
                </Type>
              ) : null}
            </div>
            <BuyBoxPanel badges={packBadges} />
          </div>
        </div>
      </div>
    </section>
  );
}
