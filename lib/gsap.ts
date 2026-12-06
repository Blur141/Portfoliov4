"use client";

/**
 * Single place where GSAP and its plugins are imported and registered.
 * Since GSAP 3.13 every plugin (SplitText, ScrambleText…) is free and ships
 * in the public `gsap` package.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin, useGSAP);
  gsap.defaults({ ease: "power3.out", duration: 0.6 });
  // Avoid layout jumps on mobile when the URL bar shows/hides.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
