"use client";

import { useRef } from "react";
import { useReveal } from "@/hooks/useReveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { education } from "@/data/content";

/** Education rows + spoken languages. */
export function Education() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  return (
    <section id="education" ref={root} aria-labelledby="education-title" className="pb-28 md:pb-44">
      <div className="wrap">
        <SectionHead n="06" label={education.label} heading={education.heading} id="education-title" />

        <ul>
          {education.items.map((e) => (
            <li
              key={e.degree}
              className="grid grid-cols-12 items-baseline gap-x-3 md:gap-x-6 gap-y-3 border-t border-line py-8 md:py-10"
              data-reveal
              data-anim
            >
              <p className="label col-span-12 text-muted md:col-span-3">{e.period}</p>
              <div className="col-span-12 md:col-span-6">
                <h3 className="font-semiwide text-[clamp(1.6rem,2.8vw,2.7rem)] leading-[1] font-bold tracking-[-0.03em]">
                  {e.degree}
                </h3>
                <p className="mt-3 text-lg text-muted">{e.school}</p>
              </div>
              <p className="label col-span-12 flex items-center gap-2 md:col-span-3 md:justify-end">
                {e.status === "In progress" ? <span className="dot loop" aria-hidden /> : null}
                {e.status}
              </p>
            </li>
          ))}
        </ul>

        <div className="grid grid-cols-12 gap-x-3 md:gap-x-6 gap-y-6 border-t border-b border-line py-8 md:py-10" data-reveal data-anim>
          <h3 className="label col-span-12 text-muted md:col-span-3">Languages</h3>
          <ul className="col-span-12 grid grid-cols-2 gap-x-3 md:gap-x-6 gap-y-5 md:col-span-9 md:grid-cols-4">
            {education.languages.map((l) => (
              <li key={l.name}>
                <span className="block text-xl font-semibold tracking-[-0.01em]">{l.name}</span>
                <span className="label mt-1 block text-muted">{l.level}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
