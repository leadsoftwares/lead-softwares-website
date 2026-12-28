"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { SplitHeading } from "@/components/motion/split-heading";
import { gsap, MOTION_OK, useGsap } from "@/lib/gsap";

export type Blade = {
  /** Height as a percentage of the group. */
  height: number;
  tone?: string;
  src?: string;
  position?: string;
  /** Blends a white screenshot with the lilac behind it, so the shape stays visible. */
  tint?: boolean;
};

type Props = { title: string; text: string; blades: Blade[]; children?: ReactNode };

export function PageHero({ title, text, blades, children }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGsap((mm) => {
    mm.add(MOTION_OK, () => {
      gsap.set("[data-split]:not(h1)", { visibility: "visible" });
      const timeline = gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .fromTo(
          "[data-blade]",
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut", stagger: 0.12 },
          0.05,
        )
        .from("[data-late]", { autoAlpha: 0, y: 24, duration: 1 }, 0.55)
        .from("[data-hero-dot]", { y: -640, duration: 1.2, ease: "bounce.out" }, 0.9);
      if (ref.current?.querySelector("[data-blade-image]")) {
        timeline.from("[data-blade-image]", { scale: 1.35, duration: 1.9, stagger: 0.12 }, 0.2);
      }
      gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el, i) => {
        gsap.to(el, {
          y: -40 - i * 45,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    });
  }, ref);

  return (
    <section ref={ref} className="overflow-hidden bg-gradient-to-b from-mist to-white">
      <div className="shell grid items-end gap-14 pt-36 pb-16 lg:grid-cols-[1.25fr_0.75fr] lg:pt-44 lg:pb-24">
        <div className="lg:pb-6">
          <SplitHeading as="h1" immediate delay={0.15} className="text-display">
            {title}
          </SplitHeading>
          <div data-split>
            <div data-late>
              <p className="mt-7 max-w-[50ch] text-slate">{text}</p>
              {children && <div className="mt-9">{children}</div>}
            </div>
          </div>
        </div>
        <div data-split aria-hidden className="flex h-52 items-end gap-3 sm:h-80 sm:gap-4 lg:h-[27rem] lg:justify-end">
          {blades.map((blade, i) => (
            <div key={i} data-rise className="h-full" style={{ aspectRatio: "5 / 14" }}>
              <div data-blade className="flex h-full items-end">
                <div className={`blade relative w-full ${blade.tone ?? "bg-lilac"}`} style={{ height: `${blade.height}%` }}>
                  {blade.src && (
                    <div data-blade-image className="absolute inset-0 bg-lilac">
                      <Image
                        src={blade.src}
                        alt=""
                        fill
                        preload
                        sizes="200px"
                        className={`object-cover ${blade.tint ? "mix-blend-multiply" : ""}`}
                        style={{ objectPosition: blade.position }}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
          <span data-hero-dot className="inline-block size-14 flex-none rounded-full bg-black sm:size-20 lg:size-24" />
        </div>
      </div>
    </section>
  );
}
