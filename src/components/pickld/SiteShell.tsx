import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Motion, MotionChrome } from "./Motion";
import { FaqProvider } from "@/components/framer/FaqItem";
import { CartDrawer, CartProvider } from "./cart";
import { FloatingActions } from "./Floating";
import { TYPE_SCOPE } from "./primitives";

/**
 * The frame every page sits in: A1 announcement and A2 header, the page, the
 * A6 footer, and the A5 sticky bar and WhatsApp button. The cart provider sits
 * at the root so the header count, every buy box and the sticky bar share it.
 */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      <div className={TYPE_SCOPE}>
        <MotionChrome />
        <Header />
        <main id="content">
          <FaqProvider>{children}</FaqProvider>
        </main>
        <Footer />
        <FloatingActions />
        <CartDrawer />
        <Motion />
      </div>
    </CartProvider>
  );
}
