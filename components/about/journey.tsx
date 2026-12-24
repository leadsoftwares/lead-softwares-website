"use client";

import { useRef } from "react";
import { SplitHeading } from "@/components/motion/split-heading";
import { journey } from "@/data/site";
import { gsap, MOTION_OK, useGsap } from "@/lib/gsap";

/** Timeline: the dot travels down the line as you read, lighting each milestone. */
export function Journey() {
  const ref = useRef<HTMLElement>(null);

  useGsap((mm) => {
    mm.add(MOTION_OK, () => {
      const line = ref.current?.querySelector<HTMLElement>("[data-line]");
      if (!line) return;
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: line, start: "top 60%", end: "bottom 60%", scrub: 0.5 },
        })
        .from("[data-fill]", { scaleY: 0 }, 0)
        .fromTo("[data-traveller]", { y: 0 }, { y: () => line.offsetHeight }, 0);

      gsap.utils.toArray<HTMLElement>("[data-milestone]").forEach((item) => {
        gsap.from(item, {
          opacity: 0.2,
          x: 40,
          ease: "none",
          scrollTrigger: { trigger: item, start: "top 82%", end: "top 58%", scrub: 0.5 },
        });
      });
    });
  }, ref);

  return (
    <section ref={ref} className="section-y overflow-x-clip bg-mist">
      <div className="shell grid gap-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SplitHeading className="text-title">Our journey</SplitHeading>
          <p className="mt-6 text-lg text-slate">5+ years of experience</p>
        </div>
        <ol className="relative space-y-16 pl-10 sm:pl-16 lg:space-y-24">
          <li aria-hidden data-line className="absolute top-3 bottom-3 left-[7px] w-[3px] list-none bg-lilac">
            <div data-fill className="h-full origin-top bg-violet" />
            <span data-traveller className="dot absolute -top-2.5 left-1/2 -ml-2.5 size-5" />
          </li>
          {journey.map((milestone) => (
            <li key={milestone.date} data-milestone>
              <p className="text-[clamp(1.9rem,3.6vw,3.25rem)] leading-none font-[620] tracking-[-0.04em] text-violet [font-stretch:116%]">
                {milestone.date}
              </p>
              <h3 className="mt-4 text-2xl">{milestone.title}</h3>
              <p className="mt-3 max-w-[58ch] text-slate">{milestone.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
