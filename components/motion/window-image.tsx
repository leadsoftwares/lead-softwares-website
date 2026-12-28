"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, MOTION_OK, useGsap } from "@/lib/gsap";

type Props = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  imageClassName?: string;
  preload?: boolean;
};

/** Picture that opens like a blind, then drifts slightly as the page scrolls. */
export function WindowImage({
  src,
  alt,
  sizes,
  className = "",
  imageClassName = "object-cover",
  preload = false,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGsap((mm) => {
    mm.add(MOTION_OK, () => {
      const el = ref.current;
      if (!el) return;
      gsap
        .timeline({ scrollTrigger: { trigger: el, start: "top 86%" } })
        .fromTo(
          el,
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut" },
        )
        .from("[data-zoom]", { scale: 1.3, duration: 1.8, ease: "expo.out" }, 0.25);
      gsap.fromTo(
        "[data-drift]",
        { yPercent: -5 },
        {
          yPercent: 5,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    });
  }, ref);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <div data-zoom className="absolute inset-0">
        <div data-drift className="absolute inset-x-0 -inset-y-[7%]">
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            quality={88}
            preload={preload}
            className={imageClassName}
          />
        </div>
      </div>
    </div>
  );
}
