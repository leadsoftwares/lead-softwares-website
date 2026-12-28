"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGsap } from "@/lib/gsap";

const heights = [26, 38, 50, 62, 74, 87, 100];
const tones = [
  "bg-gray-200/70",
  "bg-gray-200",
  "bg-gray-300",
  "bg-gray-400",
  "bg-gray-500",
  "bg-gray-700",
  "bg-black",
];

/** Blades rise as you reach the end of the page; the last one completes the logo. */
export function FooterMark() {
  const ref = useRef<HTMLDivElement>(null);

  useGsap((mm) => {
    mm.add(MOTION_OK, () => {
      gsap
        .timeline({
          scrollTrigger: { trigger: ref.current, start: "top 95%", end: "bottom 98%", scrub: 0.8 },
        })
        .from("[data-bar]", { yPercent: 105, stagger: 0.09, ease: "power2.out", duration: 1 })
        .from("[data-end-dot]", { y: -260, autoAlpha: 0, ease: "bounce.out", duration: 1 }, "-=0.7");
    });
  }, ref);

  return (
    <div ref={ref} aria-hidden className="shell flex h-44 items-end gap-2 overflow-hidden sm:h-60 sm:gap-3 lg:h-80 lg:gap-5">
      {heights.map((height, i) => (
        <div key={height} data-bar className={`blade flex-1 ${tones[i]}`} style={{ height: `${height}%` }} />
      ))}
      <div data-end-dot className="dot aspect-square w-[9%]" />
    </div>
  );
}
