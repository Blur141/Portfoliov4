"use client";

import { useRef } from "react";
import { useReveal } from "@/hooks/useReveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { skills } from "@/data/content";

/** Skills as hairline rows: index · group name · tools (dot-separated). */
export function Skills() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  return (
    <section id="skills" ref={root} aria-labelledby="skills-title" className="pb-28 md:pb-44">
      <div className="wrap">
        <SectionHead n="02" label={skills.label} heading={skills.heading} id="skills-title" />

        <ul>
          {skills.groups.map((g, i) => (
            <li
              key={g.name}
              className="row-hover grid grid-cols-12 items-baseline gap-x-3 md:gap-x-6 gap-y-3 border-t border-line py-6 last:border-b md:py-9"
              data-reveal
              data-anim
            >
              <span className="label col-span-2 text-muted md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="row-shift font-semiwide col-span-10 text-[clamp(1.5rem,2.7vw,2.6rem)] leading-none font-bold tracking-[-0.025em] md:col-span-4">
                {g.name}
              </h3>
              {/* Real spaces between items so the line can wrap on narrow screens */}
              <p className="col-span-12 min-w-0 text-base leading-relaxed text-muted [overflow-wrap:anywhere] md:col-span-7 md:text-lg">
                {g.items.map((item, j) => (
                  <span key={item}>
                    {item}
                    {j < g.items.length - 1 ? (
                      <>
                        {" "}
                        <span aria-hidden className="mx-1 text-accent">
                          •
                        </span>{" "}
                      </>
                    ) : null}
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
