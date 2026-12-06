"use client";

import { useRef } from "react";
import { useReveal } from "@/hooks/useReveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { certifications } from "@/data/content";

/** Certifications as a hairline table: index · name · issuer · date. */
export function Certifications() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  return (
    <section id="certifications" ref={root} aria-labelledby="certs-title" className="py-28 md:py-44">
      <div className="wrap">
        <SectionHead
          n="05"
          label={certifications.label}
          heading={certifications.heading}
          id="certs-title"
          count={certifications.items.length}
        />

        <div className="label mb-3 hidden grid-cols-12 gap-x-3 md:gap-x-6 text-muted md:grid" aria-hidden>
          <span className="col-span-1">No.</span>
          <span className="col-span-6">Certification</span>
          <span className="col-span-3">Issuer</span>
          <span className="col-span-2 text-right">Date</span>
        </div>
        <ul>
          {certifications.items.map((c, i) => (
            <li
              key={c.name}
              className="row-hover grid grid-cols-12 items-baseline gap-x-3 md:gap-x-6 gap-y-1 border-t border-line py-5 last:border-b md:py-6"
              data-reveal
              data-anim
            >
              <span className="label col-span-2 text-muted md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <span className="row-shift col-span-10 text-lg leading-snug font-semibold tracking-[-0.01em] md:col-span-6 md:text-xl">
                {c.name}
              </span>
              <span className="col-span-8 col-start-3 text-muted md:col-span-3 md:col-start-auto">{c.issuer}</span>
              <span className="label col-span-4 text-right text-muted md:col-span-2">{c.date ?? "—"}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
