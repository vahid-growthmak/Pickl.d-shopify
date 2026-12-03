"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { product } from "@/content/pickld";
import { ChevronLeft, ChevronRight } from "./primitives";

/**
 * Product gallery (MAP 3.3).
 *
 * One scroll-snap track drives every breakpoint, so the image the dots report is
 * always the image the user is looking at — the old version repainted a single
 * <img> from state, which meant the phone had dots but no swipe. Desktop gets a
 * vertical thumb rail beside the frame instead of a row beneath it: the rail
 * costs no vertical space, which is what keeps Add to Cart near the fold
 * (CRO §9 asked for a swipeable gallery for the same reason).
 */
export function ProductGallery() {
  const shots = product.gallery;
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [index, setIndex] = useState(0);

  // The track is the source of truth: read the index back off scroll position
  // rather than assuming a click or a swipe landed where it was aimed.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const i = Math.round(track.scrollLeft / track.clientWidth);
        setIndex((prev) => (prev === i ? prev : Math.min(Math.max(i, 0), shots.length - 1)));
      });
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener("scroll", onScroll);
    };
  }, [shots.length]);

  const goTo = useCallback((i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const next = Math.min(Math.max(i, 0), track.children.length - 1);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: next * track.clientWidth, behavior: reduced ? "auto" : "smooth" });
  }, []);

  return (
    <div className="pk-gallery">
      {/* Desktop thumb rail — vertical so it costs the buy column no height. */}
      <div className="pk-gallery__rail" role="group" aria-label="Choose product image">
        {shots.map((g, i) => (
          <button
            key={g.src}
            type="button"
            className="pk-gallery__thumb"
            aria-current={i === index}
            aria-label={`Show image ${i + 1}: ${g.alt}`}
            onClick={() => goTo(i)}
          >
            {/*
              sizes is what keeps these small. Without it next/image builds the
              srcset from the declared width alone, so a 76px box on a retina
              screen pulls the 640px variant — five of them, ~45 KB each, for
              thumbnails. Declaring the real box size asks for ~8 KB instead.
            */}
            <Image
              src={g.src}
              alt=""
              width={152}
              height={152}
              sizes="76px"
              aria-hidden="true"
            />
          </button>
        ))}
      </div>

      <div className="pk-gallery__frame">
        <div
          className="pk-gallery__track"
          ref={trackRef}
          tabIndex={0}
          role="group"
          aria-label="Product images"
        >
          {shots.map((g, i) => (
            <figure key={g.src} className="pk-gallery__slide">
              <Image
                src={g.src}
                alt={g.alt}
                width={1000}
                height={1000}
                priority={i === 0}
                loading={i === 0 ? undefined : "lazy"}
                sizes="(max-width: 809px) 100vw, 46vw"
              />
            </figure>
          ))}
        </div>

        <button
          type="button"
          className="pk-gallery__arrow pk-gallery__arrow--prev"
          onClick={() => goTo(index - 1)}
          disabled={index === 0}
          aria-label="Previous image"
        >
          <ChevronLeft />
        </button>
        <button
          type="button"
          className="pk-gallery__arrow pk-gallery__arrow--next"
          onClick={() => goTo(index + 1)}
          disabled={index === shots.length - 1}
          aria-label="Next image"
        >
          <ChevronRight />
        </button>

        {/* The one claim worth carrying on the photograph itself. */}
        <span className="pk-gallery__tag">80 ml · one shot</span>
      </div>

      <div className="pk-gallery__dots">
        {shots.map((g, i) => (
          <button
            key={g.src}
            type="button"
            className="pk-gallery__dot"
            aria-current={i === index}
            aria-label={`Image ${i + 1} of ${shots.length}`}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </div>
  );
}
