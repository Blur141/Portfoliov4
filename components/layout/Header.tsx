"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useApp } from "@/components/providers/AppProvider";
import { Roll } from "@/components/ui/Roll";
import { Clock } from "@/components/ui/Clock";
import { navItems, site } from "@/data/content";

/**
 * Navigation
 *  • top bar (scrolls away with the hero): name, links, CV
 *  • floating black pill (fixed, appears after the hero): name, clock, Menu
 *  • full-screen menu: big numbered links + contact, focus-trapped, Esc closes
 */
export function Header() {
  const { tier, scrollToId, lockScroll } = useApp();
  const pillRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  /* Pill: hidden over the hero, slides in once you scroll past it. */
  useGSAP(
    () => {
      const pill = pillRef.current;
      if (!tier || !pill) return;
      const dur = tier === "minimal" ? 0 : 0.55;
      gsap.set(pill, { yPercent: -160, autoAlpha: 0 });
      ScrollTrigger.create({
        trigger: "#top",
        start: "bottom 70%",
        end: "max",
        onToggle: (self) =>
          gsap.to(pill, {
            yPercent: self.isActive ? 0 : -160,
            autoAlpha: self.isActive ? 1 : 0,
            duration: dur,
            ease: "expo.out",
            overwrite: true,
          }),
      });
    },
    { dependencies: [tier] },
  );

  /* Menu open animation (transform + opacity only). */
  useGSAP(
    () => {
      const menu = menuRef.current;
      if (!open || !menu || !tier || tier === "minimal") return;
      const tl = gsap.timeline();
      tl.fromTo(menu, { yPercent: -100 }, { yPercent: 0, duration: 0.7, ease: "expo.inOut" }).fromTo(
        menu.querySelectorAll("[data-menu-item]"),
        { yPercent: 110 },
        { yPercent: 0, duration: 0.8, stagger: 0.05, ease: "expo.out" },
        "-=0.35",
      );
    },
    { dependencies: [open, tier] },
  );

  const close = useCallback(() => setOpen(false), []);

  const returnFocus = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (open) {
      returnFocus.current = document.activeElement as HTMLElement | null;
      lockScroll(true);
      requestAnimationFrame(() => menuRef.current?.querySelector<HTMLElement>("a, button")?.focus());
    } else if (returnFocus.current) {
      lockScroll(false);
      returnFocus.current.focus?.({ preventScroll: true });
      returnFocus.current = null;
    }
  }, [open, lockScroll]);

  const go = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setOpen(false);
    // let the menu unlock scrolling first
    requestAnimationFrame(() => scrollToId(id));
  };

  const onMenuKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
      return;
    }
    if (e.key !== "Tab" || !menuRef.current) return;
    const f = Array.from(menuRef.current.querySelectorAll<HTMLElement>("a, button"));
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) {
      e.preventDefault();
      f[f.length - 1].focus();
    } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) {
      e.preventDefault();
      f[0].focus();
    }
  };

  return (
    <>
      {/* ── Top bar ─────────────────────────────────────────────────── */}
      <header className="absolute inset-x-0 top-0 z-40">
        <div className="wrap flex items-start justify-between gap-6 pt-6 md:pt-8">
          <a
            href="#top"
            onClick={(e) => go(e, "top")}
            className="text-[15px] leading-[1.15] font-semibold tracking-[-0.01em] uppercase"
            aria-label={`${site.name}, back to top`}
          >
            {site.nameLines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {navItems.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} onClick={(e) => go(e, id)} className="roll-host label text-ink">
                    <Roll text={label} />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.cv}
              download={site.cvFileName}
              className="roll-host label hidden h-10 items-center rounded-full bg-ink px-5 text-paper sm:inline-flex"
            >
              <Roll text="Download CV" />
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="label inline-flex h-10 items-center rounded-full border border-ink/25 px-5 text-ink lg:hidden"
              aria-haspopup="dialog"
              aria-expanded={open}
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      {/* ── Floating pill ───────────────────────────────────────────── */}
      <div className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <div
          ref={pillRef}
          className="pointer-events-auto flex h-14 w-full max-w-[420px] items-center justify-between gap-4 rounded-full border border-paper/15 bg-ink pr-2 pl-6 text-paper shadow-[0_18px_40px_-18px_rgba(0,0,0,0.55)]"
          style={{ visibility: "hidden" }}
        >
          <a href="#top" onClick={(e) => go(e, "top")} className="text-[15px] font-semibold uppercase">
            {site.shortName}
          </a>
          <span className="label flex items-center gap-2 text-muted-dark">
            <span className="dot loop" aria-hidden />
            <span className="hidden sm:inline">Dubai</span> <Clock />
          </span>
          <button
            ref={menuBtnRef}
            type="button"
            onClick={() => setOpen(true)}
            className="roll-host label inline-flex h-10 items-center rounded-full bg-paper px-5 text-ink"
            aria-haspopup="dialog"
            aria-expanded={open}
          >
            <Roll text="Menu" />
          </button>
        </div>
      </div>

      {/* ── Full-screen menu ────────────────────────────────────────── */}
      {open ? (
        <div
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          onKeyDown={onMenuKey}
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-ink text-paper"
          data-lenis-prevent
        >
          <div className="wrap flex items-start justify-between pt-6 md:pt-8">
            <p className="text-[15px] leading-[1.15] font-semibold uppercase">
              {site.nameLines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </p>
            <button
              type="button"
              onClick={close}
              className="roll-host label inline-flex h-10 items-center rounded-full bg-paper px-5 text-ink"
            >
              <Roll text="Close" />
            </button>
          </div>

          <nav aria-label="Menu" className="wrap flex-1 py-10">
            <ul className="border-t border-line-dark">
              {navItems.map(({ id, label, n }) => (
                <li key={id} className="overflow-hidden border-b border-line-dark">
                  <a
                    href={`#${id}`}
                    onClick={(e) => go(e, id)}
                    className="group flex items-baseline gap-5 py-3 md:py-4"
                    data-menu-item
                  >
                    <span className="label text-muted-dark">{n}</span>
                    <span className="font-wide text-[clamp(1.6rem,min(6.5vw,7.2vh),5rem)] leading-none font-extrabold tracking-[-0.03em] uppercase transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3">
                      {label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="wrap grid gap-4 pb-8 sm:grid-cols-3">
            <a href={`mailto:${site.email}`} className="roll-host label text-paper">
              <Roll text={site.email} />
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="roll-host label text-paper">
              <Roll text="LinkedIn ↗" />
            </a>
            <a href={site.cv} download={site.cvFileName} className="roll-host label text-paper sm:text-right">
              <Roll text="Download CV ↓" />
            </a>
          </div>
        </div>
      ) : null}
    </>
  );
}
