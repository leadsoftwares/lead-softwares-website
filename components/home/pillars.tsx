"use client";

import { useRef } from "react";
import { SplitHeading } from "@/components/motion/split-heading";
import { pillars } from "@/data/site";
import { gsap, MOTION_OK, useGsap } from "@/lib/gsap";

export function Pillars() {
  const ref = useRef<HTMLElement>(null);

  useGsap((mm) => {
    mm.add(MOTION_OK, () => {
      gsap.utils.toArray<HTMLElement>("[data-pillar]").forEach((row) => {
        gsap
          .timeline({ scrollTrigger: { trigger: row, start: "top 82%", end: "top 48%", scrub: 0.6 } })
          .from(row.querySelector("[data-body]"), { opacity: 0.18, x: 60, ease: "none" }, 0)
          .from(row.querySelector("[data-pip]"), { scale: 0, ease: "back.out(2)" }, 0.25)
          .from(row.querySelector("[data-rule]"), { scaleX: 0, ease: "none" }, 0);
      });
    });
  }, ref);

  return (
    <section ref={ref} className="section-y overflow-x-clip">
      <div className="shell grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SplitHeading className="text-title">Future-proof your business with smarter technology</SplitHeading>
        </div>
        <ul>
          {pillars.map((pillar) => (
            <li key={pillar.title} data-pillar className="relative pt-9 pb-14 last:pb-0">
              <span data-rule aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-line" />
              <div data-body className="grid grid-cols-[auto_1fr] gap-x-6">
                <span data-pip aria-hidden className="dot mt-[0.55em] size-3.5" />
                <div>
                  <h3 className="text-2xl md:text-[2rem]">{pillar.title}</h3>
                  <p className="mt-4 max-w-[54ch] text-slate">{pillar.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
