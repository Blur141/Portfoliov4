"use client";

import Lenis from "lenis";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { readTier, type Tier } from "@/lib/tier";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

type AppState = {
  /** null until animations may be set up (just after hydration). */
  tier: Tier | null;
  /** Smooth-scroll to a section id (Lenis when active). */
  scrollToId: (id: string) => void;
  /** Stop / start page scrolling (used by the full-screen menu). */
  lockScroll: (locked: boolean) => void;
};

const AppContext = createContext<AppState | null>(null);

export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [tier, setTier] = useState<Tier | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  /* 1. Read the tier in a separate task after hydration, so building the
        ScrollTriggers never lengthens the hydration task (TBT / INP). */
  useIsoLayoutEffect(() => {
    (window as unknown as { __motionReady?: boolean }).__motionReady = true;
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let idleId: number | undefined;
    let timeoutId: number | undefined;
    const apply = () => setTier(readTier());
    if (w.requestIdleCallback) idleId = w.requestIdleCallback(apply, { timeout: 250 });
    else timeoutId = window.setTimeout(apply, 1);

    // Follow a live change of the OS "reduce motion" setting.
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => {
      if (!mq.matches) return;
      document.documentElement.setAttribute("data-tier", "minimal");
      setTier("minimal");
    };
    mq.addEventListener("change", onChange);
    return () => {
      mq.removeEventListener("change", onChange);
      if (idleId !== undefined) w.cancelIdleCallback?.(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, []);

  /* 2. Lenis smooth scroll — full tier only (never on touch devices). */
  useEffect(() => {
    if (tier !== "full") return;
    const lenis = new Lenis({ lerp: 0.12, smoothWheel: true, syncTouch: false });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [tier]);

  /* 3. Re-measure every ScrollTrigger once web fonts have loaded. */
  useEffect(() => {
    if (!tier || tier === "minimal") return;
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });
    return () => {
      cancelled = true;
    };
  }, [tier]);

  const scrollToId = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;
      const lenis = lenisRef.current;
      if (lenis) lenis.scrollTo(el, { duration: 1.1, easing: (t: number) => 1 - Math.pow(1 - t, 4) });
      else el.scrollIntoView({ behavior: tier === "lite" ? "smooth" : "auto", block: "start" });
      // Move keyboard focus to the section for keyboard / screen-reader users.
      if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
      el.focus({ preventScroll: true });
      history.replaceState(null, "", id === "top" ? " " : `#${id}`);
    },
    [tier],
  );

  const lockScroll = useCallback((locked: boolean) => {
    const lenis = lenisRef.current;
    if (lenis) {
      if (locked) lenis.stop();
      else lenis.start();
    }
    document.documentElement.style.overflow = locked ? "hidden" : "";
  }, []);

  const value = useMemo<AppState>(() => ({ tier, scrollToId, lockScroll }), [tier, scrollToId, lockScroll]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
