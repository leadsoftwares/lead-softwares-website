"use client";

import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useInsertionEffect, useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, ScrollTrigger } from "@/lib/gsap";

/** Site-wide smooth scrolling, kept in step with every scroll-driven animation. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const lastPathname = useRef(pathname);
  const isBackOrForward = useRef(false);

  // Go to the top before the new page sets up its animations. They measure the scroll position,
  // so arriving with the old one would play every reveal at once, out of sight.
  useInsertionEffect(() => {
    if (lastPathname.current === pathname) return;
    lastPathname.current = pathname;
    if (isBackOrForward.current || window.location.hash) return;
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const onPopState = () => {
      isBackOrForward.current = true;
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (!window.matchMedia(MOTION_OK).matches) return;

    const lenis = new Lenis({ lerp: 0.105, anchors: { offset: -96 } });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Accordions, filters, and forms change the page height, which moves every trigger below them.
  useEffect(() => {
    let id = 0;
    let height = document.body.offsetHeight;
    const observer = new ResizeObserver(() => {
      if (Math.abs(document.body.offsetHeight - height) < 2) return;
      height = document.body.offsetHeight;
      window.clearTimeout(id);
      id = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    observer.observe(document.body);
    return () => {
      window.clearTimeout(id);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    isBackOrForward.current = false;
    // Page height changes with the route, so scroll positions are re-measured.
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 250);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
