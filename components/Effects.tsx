"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Site-wide behaviour, mounted once:
 *  - Lenis smooth scrolling (skipped when the visitor prefers reduced motion)
 *  - Scroll reveals: any element with [data-reveal] gets .is-in when it enters the viewport
 */
export default function Effects() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let lenis: Lenis | null = null;
    if (!reduce) {
      lenis = new Lenis({ autoRaf: true, anchors: { offset: -72 }, lerp: 0.11 });
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    }

    (window as unknown as { __revealReady?: boolean }).__revealReady = true;
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );
    targets.forEach((t) => io.observe(t));

    return () => {
      io.disconnect();
      lenis?.destroy();
    };
  }, []);

  return null;
}
