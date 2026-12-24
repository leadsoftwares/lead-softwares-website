"use client";

import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useEffect, useLayoutEffect, type RefObject } from "react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, MotionPathPlugin);
}

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const DESKTOP_MOTION = `(min-width: 1024px) and ${MOTION_OK}`;

export const useIsoLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Do not use `once: true` on a ScrollTrigger here. It removes the trigger while GSAP may still be
 * looping over the list, which crashes the page. Triggers already play only once by default.
 */

/**
 * Runs GSAP setup scoped to an element and cleans everything up on unmount.
 * Setup gets a matchMedia instance so reduced-motion users get static pages.
 */
export function useGsap(
  setup: (mm: gsap.MatchMedia) => void,
  scope: RefObject<HTMLElement | null>,
) {
  useIsoLayoutEffect(() => {
    if (!scope.current) return;
    const mm = gsap.matchMedia(scope.current);
    setup(mm);
    return () => mm.revert();
    // Setup runs once per mount; animated values live in GSAP, not React.
  }, []);
}

export { gsap, MotionPathPlugin, ScrollTrigger, SplitText };
