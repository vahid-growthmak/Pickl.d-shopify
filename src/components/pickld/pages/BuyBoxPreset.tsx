"use client";

import { useEffect } from "react";
import type { Pack } from "@/content/pickld";
import { useCart, type PurchaseMode } from "../cart";

/**
 * Pre selects a pack and/or purchase type in the page's shared buy box (A4),
 * as a page doc asks ("pack of 7 pre selected", "Subscribe switched on").
 * A ?pack= deep link still wins over the page default. Renders nothing.
 */
export function BuyBoxPreset({ pack, mode }: { pack?: Pack["id"]; mode?: PurchaseMode }) {
  const { setSelected, setMode } = useCart();
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("pack");
    if (pack && q !== "7" && q !== "14" && q !== "28") setSelected(pack);
    if (mode) setMode(mode);
  }, [pack, mode, setSelected, setMode]);
  return null;
}
