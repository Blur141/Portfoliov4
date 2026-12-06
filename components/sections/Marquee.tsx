"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useApp } from "@/components/providers/AppProvider";
import { useLoopVisibility } from "@/hooks/useLoopVisibility";
import { marqueeRows } from "@/data/content";

/** Copies of each row inside one track (even: the track moves by -50%). */
const COPIES = 4;

/**
 * Two-row tech ticker in opposite directions. The motion is a CSS animation
 * (compositor-only transform); JS only slows it on hover via playbackRate.
 * Paused when off-screen.
 */
export function Marquee() {
  const root = useRef<HTMLElement>(null);
  const { tier } = useApp();
  useLoopVisibility(root);

  useGSAP(
    () => {
      const el = root.current;
      if (!tier || tier === "minimal" || !el) return;
      const anims = gsap.utils
        .toArray<HTMLElement>(".marquee-track", el)
        .flatMap((t) => (typeof t.getAnimations === "function" ? t.getAnimations() : []));
      if (!anims.length) return;

      let target = 1;
      let rate = 1;
      const tick = () => {
        if (el.dataset.paused === "true" || Math.abs(target - rate) < 0.003) return;
        rate += (target - rate) * 0.1;
        anims.forEach((a) => (typeof a.updatePlaybackRate === "function" ? a.updatePlaybackRate(rate) : (a.playbackRate = rate)));
      };
      gsap.ticker.add(tick);
      const enter = () => (target = 0.2);
      const leave = () => (target = 1);
      el.addEventListener("pointerenter", enter);
      el.addEventListener("pointerleave", leave);
      return () => {
        gsap.ticker.remove(tick);
        el.removeEventListener("pointerenter", enter);
        el.removeEventListener("pointerleave", leave);
      };
    },
    { dependencies: [tier] },
  );

  return (
    <section ref={root} aria-label="Technologies I work with" className="overflow-hidden bg-ink py-8 text-paper md:py-12">
      <div className="grid gap-2 md:gap-4">
        {marqueeRows.map((row, r) => (
          <div key={r} className="marquee">
            <ul className="marquee-track loop" data-dir={r % 2 === 0 ? "left" : "right"}>
              {Array.from({ length: COPIES }).flatMap((_, copy) =>
                row.map((item) => (
                  <li
                    key={`${copy}-${item}`}
                    aria-hidden={copy > 0 ? true : undefined}
                    className={`flex shrink-0 items-center ${copy > 0 ? "marquee-dup" : ""}`}
                  >
                    <span
                      className={`px-4 leading-none uppercase md:px-6 ${
                        r % 2 === 0
                          ? "font-wide text-[clamp(2.2rem,5.6vw,5rem)] font-extrabold tracking-[-0.03em]"
                          : "font-wide text-[clamp(2.2rem,5.6vw,5rem)] font-extralight tracking-[-0.02em] text-muted-dark"
                      }`}
                    >
                      {item}
                    </span>
                    <span aria-hidden className="h-2 w-2 rounded-full bg-accent md:h-3 md:w-3" />
                  </li>
                )),
              )}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
