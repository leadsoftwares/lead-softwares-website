"use client";

import { useRef } from "react";
import { Reveal } from "@/components/motion/reveal";
import { SplitHeading } from "@/components/motion/split-heading";
import { strategyStages } from "@/data/site";
import { gsap, MOTION_OK, useGsap } from "@/lib/gsap";

const bars = [
  { height: "h-[38%]", tone: "bg-lilac" },
  { height: "h-[56%]", tone: "bg-[#b9aaf0]" },
  { height: "h-[77%]", tone: "bg-iris" },
  { height: "h-full", tone: "bg-violet" },
];

/** Four stages drawn as rising blades. The last one plus the dot is the logo. */
export function Strategy() {
  const ref = useRef<HTMLElement>(null);

  useGsap((mm) => {
    mm.add(MOTION_OK, () => {
      gsap
        .timeline({ scrollTrigger: { trigger: "[data-chart]", start: "top 72%" } })
        .from("[data-bar]", {
          clipPath: "inset(100% 0% 0% 0%)",
          yPercent: 12,
          duration: 1.4,
          ease: "expo.inOut",
          stagger: 0.14,
        })
        .from("[data-label]", { autoAlpha: 0, y: 18, duration: 0.8, ease: "expo.out", stagger: 0.14 }, 0.5)
        .from("[data-last-dot]", { y: -480, autoAlpha: 0, duration: 1.2, ease: "bounce.out" }, 1.25);
    });
  }, ref);

  return (
    <section ref={ref} className="bg-mist section-y overflow-hidden">
      <div className="shell grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:self-center">
          <SplitHeading className="text-title">Develop your next business today</SplitHeading>
          <Reveal>
            <p className="text-lead mt-7 max-w-[46ch] text-slate">
              We help you turn bold ideas into powerful digital solutions, building the foundation for your next
              successful business venture starting today.
            </p>
            <h3 className="mt-10 text-2xl">Strategies that get you on the path to success</h3>
            <p className="mt-3 max-w-[50ch] text-slate">
              Our proven strategies put your business on the right track from day one. With data-driven insights and
              creative thinking, we help you achieve sustainable growth and long-term success.
            </p>
          </Reveal>
        </div>

        <div className="pb-16">
          <div data-chart className="relative pr-[15%]">
            <ol className="grid h-80 grid-cols-4 items-end gap-3 sm:h-[26rem] sm:gap-5 lg:h-[32rem]">
              {strategyStages.map((stage, i) => (
                <li key={stage} className="relative flex h-full items-end">
                  <div data-bar aria-hidden className={`blade w-full ${bars[i].height} ${bars[i].tone}`} />
                  <span
                    data-label
                    className="absolute top-full mt-4 text-[0.8rem] leading-snug font-semibold sm:text-base"
                  >
                    {stage}
                  </span>
                </li>
              ))}
            </ol>
            <span data-last-dot aria-hidden className="dot absolute right-0 bottom-0 aspect-square w-[14%]" />
          </div>
        </div>
      </div>
    </section>
  );
}
