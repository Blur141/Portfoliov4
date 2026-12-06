/**
 * Motion tiers
 * ────────────
 *  full     desktop with a capable device: Lenis smooth scroll + all motion
 *  lite     touch or phone width / ≤4 cores / Save-Data: simpler, cheaper motion
 *  minimal  prefers-reduced-motion: no motion, everything simply visible
 *
 * A tiny inline script in <head> picks the tier before first paint and writes
 * it to <html data-tier="…">. CSS uses it to pre-hide animated elements (no
 * flash); React reads the same attribute after hydration.
 * Without JavaScript the attribute is never set, so all content is visible.
 * Failsafe: if the app has not hydrated after 6s the tier drops to
 * "minimal", so nothing can stay hidden.
 */

export type Tier = "full" | "lite" | "minimal";

export const TIER_SCRIPT = `(function(){try{
var d=document.documentElement,m=function(q){return window.matchMedia(q).matches;},t="full";
if(m("(prefers-reduced-motion: reduce)")){t="minimal";}
else{var c=navigator.connection||{};
if(m("(pointer: coarse)")||m("(hover: none)")||m("(max-width: 767px)")||(navigator.hardwareConcurrency||8)<=4||c.saveData){t="lite";}}
d.setAttribute("data-tier",t);
setTimeout(function(){if(!window.__motionReady){d.setAttribute("data-tier","minimal");}},6000);
}catch(e){}})();`;

/** Read the tier chosen by the inline script (client only). */
export function readTier(): Tier {
  if (typeof document === "undefined") return "minimal";
  const t = document.documentElement.getAttribute("data-tier");
  return t === "full" || t === "lite" || t === "minimal" ? t : "minimal";
}
