"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useApp } from "@/components/providers/AppProvider";
import { useReveal } from "@/hooks/useReveal";
import { about } from "@/data/content";

/**
 * About — one large statement whose words darken from grey to ink as you
 * scroll through it, plus a hairline row of key facts.
 */
export function About() {
  const root = useRef<HTMLElement>(null);
  const { tier } = useApp();
  useReveal(root);

  useGSAP(
    () => {
      const p = root.current?.querySelector<HTMLElement>("[data-words]");
      if (!tier || tier === "minimal" || !p) return;
      SplitText.create(p, {
        type: "words",
        aria: "none", // the words stay plain, readable text
        autoSplit: true,
        onSplit: (self) =>
          gsap.fromTo(
            self.words,
            // start grey (still ≥ 3:1 for this large text), end in ink
            { color: "#87827B" },
            {
              color: "#141312",
              stagger: 0.1,
              ease: "none",
              scrollTrigger: { trigger: p, start: "top 82%", end: "bottom 50%", scrub: true },
            },
          ),
      });
    },
    { scope: root, dependencies: [tier] },
  );

  return (
    <section id="about" ref={root} aria-labelledby="about-title" className="py-28 md:py-44">
      <div className="wrap">
        <div className="grid grid-cols-12 gap-x-3 md:gap-x-6 gap-y-8 border-t border-line pt-6">
          <h2 id="about-title" className="label col-span-12 text-muted md:col-span-3">
            (01) {about.label}
          </h2>
          <p
            data-words
            className="col-span-12 text-[clamp(1.65rem,3.3vw,3.4rem)] leading-[1.12] font-medium tracking-[-0.025em] md:col-span-9"
          >
            {about.body}
          </p>
        </div>

        <dl className="mt-20 grid grid-cols-2 gap-x-3 md:gap-x-6 gap-y-10 md:mt-28 md:grid-cols-4">
          {about.facts.map((f) => (
            <div key={f.key} className="border-t border-line pt-4" data-reveal data-anim>
              <dt className="label text-muted">{f.key}</dt>
              <dd className="mt-3 text-lg leading-snug font-medium md:text-xl">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
