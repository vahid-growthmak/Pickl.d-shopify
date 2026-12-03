import type { Metadata } from "next";
import { Manrope } from "next/font/google";
/*
 * Manrope replaces Boldonse as the display face. It is self-hosted by next/font,
 * so there is no third-party request and no swap flash. 800 is the display
 * weight; 500/600 carry the smaller headings.
 */
const manrope = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

import "@/styles/framer.css";
import "@/styles/framer-extracted.css";
import "@/styles/pickld-theme.css";
import "@/styles/pickld.css";
import "@/styles/pickld-kit.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://pickld.co.in"),
  title: {
    default: "Pickle Juice Recovery Shot 80 ml with Zero Sugar by Pickl.d",
    template: "%s",
  },
  description:
    "Pickl.d is an 80 ml pickle juice shot for cramp, muscle and hangover recovery. Zero sugar and no caffeine. NFSU tested. Ships across India.",
  icons: { icon: [{ url: "/assets/pickld/pickld.webp" }] },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={manrope.variable}>
      <head>
        {/* Reveal animations start hidden; without JS there is nothing to play them. */}
        <noscript>
          <style>{`[data-reveal],[data-hero-el],[data-hero-line]>span{opacity:1!important;transform:none!important}.pk-loader{display:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a href="#content" className="pk-skip">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
