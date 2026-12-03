"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * The page's motion layer.
 *
 * Everything is driven from one place and targets structure rather than sprinkled
 * marker classes, so sections stay plain markup and new ones animate for free:
 *
 *   1. load      — brand curtain lifts, then the hero plays in
 *   2. progress  — a lime rule across the top tracking scroll
 *   3. reveal    — section heads, grid children and media rise into view
 *   4. parallax  — hero product and section imagery drift against the scroll
 *   5. scrub     — the comparison rows and the closing panel are scroll-linked
 *   6. header    — condenses once you leave the hero
 *
 * Reduced motion is a hard stop: nothing animates, everything renders at rest.
 */

const EASE = "power3.out";

export function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;

    if (reduce) {
      root.setAttribute("data-motion", "off");
      return;
    }
    root.setAttribute("data-motion", "on");

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      /* ---------------------------------------------------------------- */
      /* 1. Load                                                           */
      /* ---------------------------------------------------------------- */

      const curtain = document.querySelector<HTMLElement>(".pk-loader");
      const isFirstVisit = !sessionStorage.getItem("pk-seen");
      const intro = gsap.timeline();

      if (curtain && isFirstVisit) {
        sessionStorage.setItem("pk-seen", "1");
        intro
          .to(curtain.querySelector(".pk-loader__mark"), {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: EASE,
          })
          .to(curtain.querySelector(".pk-loader__rule i"), {
            scaleX: 1,
            duration: 0.5,
            ease: "power2.inOut",
          }, "-=0.2")
          .to(curtain, {
            yPercent: -100,
            duration: 0.7,
            ease: "power3.inOut",
          }, "+=0.05")
          .set(curtain, { display: "none" });
      } else if (curtain) {
        curtain.style.display = "none";
      }

      /* Hero entrance — headline lines rise out of their own overflow masks. */
      const heroLines = gsap.utils.toArray<HTMLElement>("[data-hero-line]");
      heroLines.forEach((line) => {
        if (!line.querySelector("span")) {
          const inner = document.createElement("span");
          inner.append(...Array.from(line.childNodes));
          line.append(inner);
        }
      });

      intro
        .from("[data-hero-media]", { scale: 1.06, yPercent: 6, opacity: 0, duration: 1, ease: EASE }, 0)
        .from("[data-hero-line] > span", { yPercent: 115, duration: 0.85, stagger: 0.09, ease: EASE }, 0.05)
        .from("[data-hero-el]", { y: 22, opacity: 0, duration: 0.6, stagger: 0.09, ease: EASE }, 0.3)
        ;

      /* ---------------------------------------------------------------- */
      /* 2. Scroll progress                                                */
      /* ---------------------------------------------------------------- */

      const bar = document.querySelector<HTMLElement>(".pk-progress i");
      if (bar) {
        gsap.to(bar, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { start: 0, end: "max", scrub: 0.25 },
        });
      }

      /* ---------------------------------------------------------------- */
      /* 3. Reveals                                                        */
      /* ---------------------------------------------------------------- */

      const revealIn = (targets: Element[] | Element, opts: gsap.TweenVars = {}) =>
        gsap.from(targets, {
          y: 30,
          opacity: 0,
          duration: 0.75,
          ease: EASE,
          ...opts,
        });

      // Section heads: eyebrow then heading then supporting copy.
      gsap.utils.toArray<HTMLElement>(".pk-head").forEach((head) => {
        const kids = Array.from(head.children);
        if (!kids.length) return;
        revealIn(kids, {
          stagger: 0.08,
          scrollTrigger: { trigger: head, start: "top 86%", once: true },
        });
      });

      // Grids, tables and panels: children come in one after another.
      const groups: Array<[string, string]> = [
        [".pk-grid", ":scope > *"],
        [".pk-compare tbody", ":scope > tr"],
        [".pk-packs", ":scope > .pk-pack"],
        [".pk-proof__points", ":scope > li"],
        [".pk-faq", ":scope > *"],
        [".pk-footer__grid", ":scope > *"],
        [".pk-trustrow", ":scope > figure"],
      ];
      groups.forEach(([parentSel, childSel]) => {
        gsap.utils.toArray<HTMLElement>(parentSel).forEach((parent) => {
          const kids = Array.from(parent.querySelectorAll<HTMLElement>(childSel));
          if (!kids.length) return;
          revealIn(kids, {
            y: 26,
            duration: 0.6,
            stagger: 0.07,
            scrollTrigger: { trigger: parent, start: "top 88%", once: true },
          });
        });
      });

      // Standalone media panels and anything opted in explicitly.
      gsap.utils
        .toArray<HTMLElement>(".pk-buy__media, .pk-teams__media, [data-reveal]")
        .forEach((el) => {
          revealIn(el, {
            y: 34,
            duration: 0.8,
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });

      /* ---------------------------------------------------------------- */
      /* 4. Parallax                                                       */
      /* ---------------------------------------------------------------- */

      // Hero product drifts up slightly slower than the page.
      gsap.to("[data-hero-media] .pk-hero__media-frame img", {
        yPercent: -9,
        ease: "none",
        scrollTrigger: { trigger: ".pk-hero", start: "top top", end: "bottom top", scrub: true },
      });

      // Feature imagery: the frame holds still, the photo inside moves.
      // Grid thumbnails are left alone — the Learn artwork carries baked-in text
      // that a parallax scale would crop, and the movement reads as noise at that size.
      gsap.utils
        .toArray<HTMLElement>(".pk-buy__media, .pk-teams__media, .pk-athlete__media")
        .forEach((frame) => {
          const img = frame.querySelector("img");
          if (!img) return;
          gsap.fromTo(
            img,
            { yPercent: -4.5, scale: 1.1 },
            {
              yPercent: 4.5,
              ease: "none",
              scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

      // The lime bloom behind the hero lags the scroll a touch.
      gsap.to(".pk-hero", {
        "--pk-bloom-shift": "120px",
        ease: "none",
        scrollTrigger: { trigger: ".pk-hero", start: "top top", end: "bottom top", scrub: true },
      });

      /* ---------------------------------------------------------------- */
      /* 5. Scroll-linked panels                                           */
      /* ---------------------------------------------------------------- */

      // Closing CTA grows into place as it enters — the "screen" moment.
      gsap.utils.toArray<HTMLElement>(".pk-final").forEach((panel) => {
        gsap.fromTo(
          panel,
          { scale: 0.92, borderRadius: 48 },
          {
            scale: 1,
            borderRadius: 24,
            ease: "none",
            scrollTrigger: { trigger: panel, start: "top 92%", end: "top 42%", scrub: 0.4 },
          },
        );
      });

      // Highlight column of the comparison table fills as you read down it.
      gsap.utils.toArray<HTMLElement>(".pk-compare").forEach((table) => {
        gsap.fromTo(
          table,
          { "--pk-compare-fill": "0%" },
          {
            "--pk-compare-fill": "100%",
            ease: "none",
            scrollTrigger: { trigger: table, start: "top 78%", end: "bottom 62%", scrub: 0.5 },
          },
        );
      });

      /* ---------------------------------------------------------------- */
      /* 6. Header state                                                   */
      /* ---------------------------------------------------------------- */

      const header = document.querySelector<HTMLElement>(".pk-header");
      if (header) {
        ScrollTrigger.create({
          start: 80,
          end: "max",
          onToggle: (self) => header.setAttribute("data-condensed", String(self.isActive)),
        });
      }

      ScrollTrigger.refresh();
    });

    // Late-loading imagery changes section heights; re-measure once settled.
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    return () => {
      window.removeEventListener("load", onLoad);
      ctx.revert();
    };
  }, []);

  return null;
}

/** Curtain + progress rule. Rendered in the shell so it exists before Motion runs. */
export function MotionChrome() {
  return (
    <>
      <div className="pk-loader" aria-hidden="true">
        <div className="pk-loader__mark">pickl.d</div>
        <div className="pk-loader__rule">
          <i />
        </div>
      </div>
      <div className="pk-progress" aria-hidden="true">
        <i />
      </div>
    </>
  );
}
