"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { buyBox, defaultPackId, freeDeliveryThreshold, packs, type Pack } from "@/content/pickld";
import { Close, Minus, Plus } from "./primitives";

/**
 * A small client cart.
 *
 * The site is built ahead of the Shopify theme, so this stands in for the
 * Shopify cart: it gives the header its item count (A2), lets every buy box
 * add a pack (A4), lets the final CTA "add the pack of 7 and open the cart
 * drawer" (home section 11), and lets the mobile sticky bar (A5) know which
 * pack the visitor picked. Swap `add` for a /cart/add.js call once the
 * Shopify variant IDs exist.
 */

export type PurchaseMode = "once" | "subscribe";
type Line = { packId: Pack["id"]; mode: PurchaseMode; qty: number };

type CartState = {
  lines: Line[];
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (packId: Pack["id"], mode?: PurchaseMode, openDrawer?: boolean) => void;
  setQty: (i: number, qty: number) => void;
  /** The pack picked in the page's main buy box, shared with the sticky bar. */
  selected: Pack["id"];
  setSelected: (id: Pack["id"]) => void;
  mode: PurchaseMode;
  setMode: (m: PurchaseMode) => void;
  /** Whether the page's main Add to cart button is on screen. */
  mainButtonVisible: boolean | null;
  setMainButtonVisible: (v: boolean | null) => void;
};

const CartContext = createContext<CartState | null>(null);
const KEY = "pickld-cart-v1";

export const packById = (id: Pack["id"]) => packs.find((p) => p.id === id) ?? packs[1];
export const money = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Pack["id"]>(defaultPackId);
  const [mode, setMode] = useState<PurchaseMode>("once");
  const [mainButtonVisible, setMainButtonVisible] = useState<boolean | null>(null);

  // Restore after mount so the server render and the first client render agree.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate from storage once
      if (raw) setLines(JSON.parse(raw));
    } catch {
      /* storage blocked: start empty */
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {
      /* ignore */
    }
  }, [lines]);

  const add = useCallback((packId: Pack["id"], m: PurchaseMode = "once", openDrawer = true) => {
    setLines((prev) => {
      const i = prev.findIndex((l) => l.packId === packId && l.mode === m);
      if (i === -1) return [...prev, { packId, mode: m, qty: 1 }];
      return prev.map((l, j) => (j === i ? { ...l, qty: Math.min(l.qty + 1, 10) } : l));
    });
    if (openDrawer) setOpen(true);
  }, []);

  const setQty = useCallback((i: number, qty: number) => {
    setLines((prev) => (qty <= 0 ? prev.filter((_, j) => j !== i) : prev.map((l, j) => (j === i ? { ...l, qty: Math.min(qty, 10) } : l))));
  }, []);

  const value = useMemo<CartState>(() => {
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = lines.reduce((n, l) => n + packById(l.packId).price * l.qty, 0);
    return {
      lines,
      count,
      subtotal,
      open,
      setOpen,
      add,
      setQty,
      selected,
      setSelected,
      mode,
      setMode,
      mainButtonVisible,
      setMainButtonVisible,
    };
  }, [lines, open, add, setQty, selected, mode, mainButtonVisible]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}

/** Slide-in cart drawer. */
export function CartDrawer() {
  const { lines, subtotal, open, setOpen, setQty } = useCart();
  const short = Math.max(freeDeliveryThreshold - subtotal, 0);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  return (
    <>
      <button
        type="button"
        className="pk-cart__scrim"
        data-open={open}
        tabIndex={-1}
        aria-hidden="true"
        onClick={() => setOpen(false)}
      />
      <aside className="pk-cart" data-open={open} aria-label="Cart" inert={!open}>
        <div className="pk-cart__head">
          <p className="pk-cart__title">Your cart</p>
          <button type="button" className="pk-cart__close" onClick={() => setOpen(false)} aria-label="Close cart">
            <Close />
          </button>
        </div>

        {lines.length === 0 ? (
          <p className="pk-cart__empty">Your cart is empty.</p>
        ) : (
          <ul className="pk-cart__lines">
            {lines.map((l, i) => {
              const p = packById(l.packId);
              return (
                <li key={`${l.packId}-${l.mode}`} className="pk-cart__line">
                  <span className="pk-cart__name">
                    {p.title}
                    <small>{l.mode === "subscribe" ? buyBox.subscribeLine : p.line}</small>
                  </span>
                  <span className="pk-cart__qty" role="group" aria-label={`Quantity of ${p.title}`}>
                    <button type="button" onClick={() => setQty(i, l.qty - 1)} aria-label="Decrease quantity">
                      <Minus size={16} />
                    </button>
                    <span aria-live="polite">{l.qty}</span>
                    <button type="button" onClick={() => setQty(i, l.qty + 1)} aria-label="Increase quantity">
                      <Plus size={16} />
                    </button>
                  </span>
                  <span className="pk-cart__price">{money(p.price * l.qty)}</span>
                </li>
              );
            })}
          </ul>
        )}

        <div className="pk-cart__foot">
          <p className="pk-cart__total">
            <span>Subtotal</span>
            <strong>{money(subtotal)}</strong>
          </p>
          <p className="pk-cart__note">
            {subtotal === 0 ? buyBox.deliveryLine : short > 0 ? `${money(short)} away from free delivery` : "Free delivery"}
          </p>
          <button type="button" className="pk-btn pk-btn--primary pk-btn--block" disabled={lines.length === 0}>
            Checkout
          </button>
        </div>
      </aside>
    </>
  );
}
