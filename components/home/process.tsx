"use client";

import { useRef } from "react";
import { SplitHeading } from "@/components/motion/split-heading";
import { processSteps } from "@/data/site";
import { DESKTOP_MOTION, gsap, MOTION_OK, useGsap } from "@/lib/gsap";

const PATH = "M20 150 C 150 150 170 40 330 40 S 520 170 640 150 S 830 20 960 50 S 1130 130 1180 60";

export function Process() {
  const ref = useRef<HTMLElement>(null);

  useGsap((mm) => {
    mm.add(DESKTOP_MOTION, () => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: "[data-track]", start: "top 78%", end: "bottom 42%", scrub: 0.8 },
      });
      tl.fromTo("[data-ink]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 3 }, 0).to(
        "[data-runner]",
        { motionPath: { path: "#process-path", align: "#process-path", alignOrigin: [0.5, 0.5] }, duration: 3 },
        0,
      );
    });
    mm.add(MOTION_OK, () => {
      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step, i) => {
        gsap.from(step, {
          autoAlpha: 0,
          y: 70,
          duration: 1.2,
          delay: window.innerWidth >= 1024 ? i * 0.16 : 0,
          ease: "expo.out",
          scrollTrigger: { trigger: step, start: "top 88%" },
        });
      });
    });
  }, ref);

  return (
    <section ref={ref} className="section-y overflow-hidden">
      <div className="shell">
        <SplitHeading className="text-title max-w-[16ch]">Building success step by step</SplitHeading>
        <div data-track className="mt-12 lg:mt-6">
          <svg viewBox="0 0 1200 200" fill="none" aria-hidden className="hidden w-full lg:block">
            <path d={PATH} stroke="var(--color-lilac)" strokeWidth="3" />
            <path
              id="process-path"
              data-ink
              d={PATH}
              pathLength={1}
              strokeDasharray={1}
              stroke="var(--color-violet)"
              strokeWidth="3"
            />
            <circle data-runner cx="0" cy="0" r="15" fill="var(--color-blue)" />
          </svg>
          <ol className="grid gap-12 lg:grid-cols-3 lg:gap-14">
            {processSteps.map((step, i) => (
              <li key={step.title} data-step className="flex gap-6 lg:block">
                <span
                  aria-hidden
                  className="blade grid h-24 w-11 flex-none place-items-center bg-violet text-lg font-semibold text-white"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-2xl lg:mt-7 lg:text-[1.75rem]">{step.title}</h3>
                  <p className="mt-3 max-w-[38ch] text-slate">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
