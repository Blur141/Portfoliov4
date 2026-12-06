"use client";

import { useRef, type CSSProperties, type MouseEvent } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useApp } from "@/components/providers/AppProvider";
import { Roll } from "@/components/ui/Roll";
import { Clock } from "@/components/ui/Clock";
import { site } from "@/data/content";

/**
 * Hero — two giant expanded lines ("LINUX" left, "ENGINEER" right), then a
 * hairline row with role, tagline, live status and the two calls to action.
 *  full: letters rise out of a mask (SplitText), the rest fades up
 *  lite: a CSS-only rise that needs no JavaScript (fast first paint)
 */
export function Hero() {
  const { tier, scrollToId } = useApp();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (tier !== "full" || !root.current) return;
      const q = gsap.utils.selector(root);

      q("[data-hero-line]").forEach((line, i) => {
        gsap.set(line, { opacity: 1 });
        SplitText.create(line, {
          type: "chars",
          mask: "chars",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.chars, {
              yPercent: 105,
              duration: 1.1,
              stagger: 0.04,
              delay: 0.1 + i * 0.12,
              ease: "expo.out",
            }),
        });
      });

      gsap.fromTo(
        q("[data-hero-fade]"),
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, delay: 0.55, ease: "power3.out" },
      );
    },
    { scope: root, dependencies: [tier] },
  );

  const toContact = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToId("contact");
  };

  const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

  return (
    <section
      id="top"
      ref={root}
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col justify-end pt-36 pb-6 md:pb-10"
    >
      <div className="wrap">
        <h1
          id="hero-title"
          className="fit font-wide leading-[0.8] font-extrabold tracking-[-0.045em] whitespace-nowrap uppercase"
          style={{ "--chars": Math.max(...site.heroLines.map((l) => l.length)), "--max": "13.5rem", "--ratio": 0.84 } as CSSProperties}
        >
          <span className="sr-only">{site.name}, </span>
          <span data-hero-line data-hero data-anim className="block" style={d(0)}>
            {site.heroLines[0]}
          </span>
          <span data-hero-line data-hero data-anim className="block text-right" style={d(0.08)}>
            {site.heroLines[1]}
          </span>
        </h1>

        <div className="mt-10 grid grid-cols-12 gap-x-3 md:gap-x-6 gap-y-8 border-t border-line pt-6 md:mt-16">
          <div className="col-span-12 md:col-span-3" data-hero-fade data-hero data-anim style={d(0.16)}>
            <p className="label text-muted">Focus</p>
            <p className="mt-2 text-[15px] leading-snug">{site.heroSub}</p>
          </div>

          <p
            className="col-span-12 text-[clamp(1.35rem,2.1vw,1.9rem)] leading-[1.15] font-medium tracking-[-0.02em] text-balance md:col-span-5"
            data-hero-fade
            data-hero
            data-anim
            style={d(0.22)}
          >
            {site.tagline}
          </p>

          <div
            className="col-span-12 flex flex-col gap-5 md:col-span-4 md:items-end"
            data-hero-fade
            data-hero
            data-anim
            style={d(0.28)}
          >
            <p className="label flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="dot loop" aria-hidden />
              <span>{site.statusShort}</span>
              <span className="text-muted">/</span>
              <span className="text-muted">
                {site.location} <Clock />
              </span>
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href={site.cv}
                download={site.cvFileName}
                className="roll-host label inline-flex h-12 items-center rounded-full bg-ink px-6 text-paper"
              >
                <Roll text="Download CV ↓" />
              </a>
              <a
                href="#contact"
                onClick={toContact}
                className="roll-host label inline-flex h-12 items-center rounded-full border border-ink/25 px-6"
              >
                <Roll text="Get in touch" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
