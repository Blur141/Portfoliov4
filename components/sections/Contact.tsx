"use client";

import { useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useApp } from "@/components/providers/AppProvider";
import { useReveal } from "@/hooks/useReveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { Roll } from "@/components/ui/Roll";
import { Clock } from "@/components/ui/Clock";
import { contact, site } from "@/data/content";

/** Contact on a dark band, then the footer with a giant name wordmark. */
export function Contact() {
  const root = useRef<HTMLElement>(null);
  const footer = useRef<HTMLElement>(null);
  const { tier, scrollToId } = useApp();
  const [copied, setCopied] = useState(false);
  useReveal(root);

  // Wordmark rises into place as the footer scrolls in.
  useGSAP(
    () => {
      const mark = footer.current?.querySelector("[data-wordmark]");
      if (!tier || tier === "minimal" || !mark) return;
      gsap.fromTo(
        mark,
        { yPercent: 45 },
        {
          yPercent: 0,
          ease: "none",
          scrollTrigger: { trigger: footer.current, start: "top bottom", end: "bottom bottom", scrub: true },
        },
      );
    },
    { dependencies: [tier] },
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  const toTop = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToId("top");
  };

  const links = [
    { label: "LinkedIn", value: "mohammedniyasnf", href: site.linkedin, external: true, arrow: "↗" },
    { label: "GitHub", value: "Blur141", href: site.github, external: true, arrow: "↗" },
    { label: "CV", value: "Download PDF", href: site.cv, download: site.cvFileName, arrow: "↓" },
  ];

  return (
    <>
      <section id="contact" ref={root} aria-labelledby="contact-title" className="bg-ink pt-28 pb-16 text-paper md:pt-44">
        <div className="wrap">
          <SectionHead n="07" label={contact.label} heading={contact.heading} id="contact-title" dark />

          <div className="grid grid-cols-12 gap-x-3 md:gap-x-6 gap-y-14">
            <div className="col-span-12 min-w-0 lg:col-span-7" data-reveal data-anim>
              <p className="label flex items-center gap-2 text-muted-dark">
                <span className="dot loop" aria-hidden /> {site.statusShort}
              </p>
              <p className="mt-5 max-w-2xl text-[clamp(1.3rem,2vw,1.8rem)] leading-[1.2] font-medium tracking-[-0.02em] text-balance">
                {site.status}
              </p>

              <div className="mt-12 flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${site.email}`}
                  className="roll-host font-semiwide text-[clamp(1.2rem,2.85vw,2.6rem)] leading-none font-bold tracking-[-0.03em] [overflow-wrap:anywhere]"
                >
                  <Roll text={site.email} />
                </a>
                <button
                  type="button"
                  onClick={copy}
                  className="label inline-flex h-10 items-center rounded-full border border-line-dark px-4 text-paper transition-colors hover:border-paper/50"
                >
                  {copied ? "Copied ✓" : "Copy"}
                </button>
                <span className="sr-only" aria-live="polite">
                  {copied ? "Email address copied" : ""}
                </span>
              </div>
            </div>

            <ul className="col-span-12 self-end border-t border-line-dark lg:col-span-5" data-reveal data-anim>
              {links.map((l) => (
                <li key={l.label} className="border-b border-line-dark">
                  <a
                    href={l.href}
                    {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    {...(l.download ? { download: l.download } : {})}
                    className="group flex items-center justify-between gap-4 py-5"
                  >
                    <span className="label text-muted-dark">{l.label}</span>
                    <span className="flex items-center gap-3 text-lg font-semibold md:text-xl">
                      {l.value}
                      <span aria-hidden className="nudge">
                        {l.arrow}
                      </span>
                      {l.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <footer ref={footer} className="overflow-hidden bg-ink text-paper">
        <div className="wrap label flex flex-col gap-3 border-t border-line-dark py-6 text-muted-dark md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p>
            {site.location} · <Clock />
          </p>
          <a href="#top" onClick={toTop} className="roll-host text-paper">
            <Roll text="Back to top ↑" />
          </a>
        </div>
        <p
          aria-hidden
          data-wordmark
          className="fit-bleed font-wide pb-[2vw] text-center leading-[0.78] font-extrabold tracking-[-0.05em] whitespace-nowrap uppercase"
          style={{ "--chars": site.wordmark.length } as CSSProperties}
        >
          {site.wordmark}
        </p>
      </footer>
    </>
  );
}
