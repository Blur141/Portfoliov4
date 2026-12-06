"use client";

import { useEffect, type RefObject } from "react";

/**
 * Sets `data-paused="true"` on the element while it is off-screen.
 * CSS pauses every `.loop` animation inside a paused element; JS loops can
 * read the same attribute. Hidden tabs stop rendering (and rAF), so CSS and
 * GSAP-ticker loops are paused there automatically.
 */
export function useLoopVisibility(ref: RefObject<HTMLElement | null>, rootMargin = "100px 0px") {
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    el.dataset.paused = "true";
    const io = new IntersectionObserver(
      ([entry]) => {
        el.dataset.paused = entry.isIntersecting ? "false" : "true";
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
}
