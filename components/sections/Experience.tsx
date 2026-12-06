"use client";

import { useRef } from "react";
import { useReveal } from "@/hooks/useReveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { experience } from "@/data/content";

/** Experience — one hairline block per role: meta on the left, points on the right. */
export function Experience() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  return (
    <section id="experience" ref={root} aria-labelledby="experience-title" className="pb-28 md:pb-44">
      <div className="wrap">
        <SectionHead n="03" label={experience.label} heading={experience.heading} id="experience-title" />

        <ol className="grid">
          {experience.roles.map((r) => (
            <li key={r.title + r.company} className="grid grid-cols-12 gap-x-3 md:gap-x-6 gap-y-8 border-t border-line py-10 md:py-14">
              <div className="col-span-12 md:col-span-5" data-reveal data-anim>
                <p className="label text-muted">{r.period}</p>
                <h3 className="font-semiwide mt-4 text-[clamp(1.9rem,3.4vw,3.4rem)] leading-[0.95] font-bold tracking-[-0.03em]">
                  {r.title}
                </h3>
                <p className="mt-3 text-lg text-muted">
                  {r.company} · {r.place}
                </p>
              </div>
              <ul className="col-span-12 grid gap-4 md:col-span-7 md:pt-8">
                {r.points.map((p, i) => (
                  <li
                    key={i}
                    className="grid grid-cols-[2.25rem_1fr] gap-2 border-b border-line pb-4 text-[16px] leading-relaxed last:border-b-0 md:text-[17px]"
                    data-reveal
                    data-anim
                  >
                    <span aria-hidden className="label pt-[5px] text-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-pretty">{p}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
