"use client";

import type { Pack } from "@/content/pickld";
import { useCart } from "./cart";
import { ArrowRight } from "./primitives";

/** Adds a pack to the cart and opens the cart drawer (home section 11). */
export function AddPackButton({
  packId,
  label,
  variant = "primary",
  className = "",
}: {
  packId: Pack["id"];
  label: string;
  variant?: "primary" | "ghost";
  className?: string;
}) {
  const { add } = useCart();
  return (
    <button type="button" className={`pk-btn pk-btn--${variant} ${className}`.trim()} onClick={() => add(packId, "once")}>
      {label}
      <ArrowRight />
    </button>
  );
}
