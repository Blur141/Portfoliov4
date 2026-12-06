"use client";

import type { RefObject } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { useApp } from "@/components/providers/AppProvider";

/**
 * Scroll reveals inside `scope` (full + lite tiers; nothing on minimal):
 *  • [data-split]  big headings: lines rise out of a mask, once
 *  • [data-reveal] blocks: fade up, batched and staggered, once
 * Both should also carry `data-anim` so CSS hides them before JS runs.
 * Only transform + opacity are animated.
 */
export function useReveal(scope: RefObject<HTMLElement | null>) {
  const { tier } = useApp();

  useGSAP(
    () => {
      if (!tier || tier === "minimal" || !scope.current) return;

      gsap.utils.toArray<HTMLElement>("[data-split]", scope.current).forEach((el) => {
        gsap.set(el, { opacity: 1 });
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 105,
              duration: 1,
              stagger: 0.08,
              ease: "expo.out",
              scrollTrigger: { trigger: el, start: "clamp(top 88%)", once: true },
            }),
        });
      });

      const blocks = gsap.utils.toArray<HTMLElement>("[data-reveal]", scope.current);
      if (blocks.length) {
        ScrollTrigger.batch(blocks, {
          start: "clamp(top 90%)",
          once: true,
          onEnter: (batch) =>
            gsap.fromTo(
              batch,
              { opacity: 0, y: 32 },
              { opacity: 1, y: 0, duration: 0.8, stagger: 0.07, ease: "power3.out", overwrite: true },
            ),
        });
      }
    },
    { scope, dependencies: [tier] },
  );
}
