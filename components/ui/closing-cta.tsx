"use client";

import { useRef } from "react";
import { SplitHeading } from "@/components/motion/split-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { gsap, MOTION_OK, useGsap } from "@/lib/gsap";

type Props = { title?: string; text?: string; href?: string; action?: string };

export function ClosingCta({
  title = "Let’s discuss your project",
  text = "We work with organizations of all sizes, from early start-ups to global brands, in the private, public, and social sector.",
  href = "/consultation",
  action = "Book a free consultation",
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useGsap((mm) => {
    mm.add(MOTION_OK, () => {
      gsap.fromTo(
        "[data-panel]",
        { clipPath: "inset(14% 9% 0% 9% round 14px 220px 14px 220px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 14px 120px 14px 120px)",
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top 95%", end: "top 35%", scrub: 0.6 },
        },
      );
      gsap.from("[data-leaf]", {
        yPercent: 70,
        stagger: 0.12,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top 85%", end: "bottom 80%", scrub: 0.8 },
      });
    });
  }, ref);

  return (
    <section ref={ref} className="shell pb-24 lg:pb-32">
      <div
        data-panel
        className="blade-wide relative flex min-h-[26rem] items-center bg-violet px-7 py-20 text-white sm:px-14 lg:min-h-[34rem] lg:px-24"
      >
        <div aria-hidden className="absolute -bottom-10 right-[7%] hidden h-[88%] items-end gap-4 md:flex">
          <div data-leaf className="blade h-[52%] w-20 bg-white/8 lg:w-28" />
          <div data-leaf className="blade h-[74%] w-20 bg-white/12 lg:w-28" />
          <div data-leaf className="blade h-full w-20 bg-white/18 lg:w-28" />
          <span data-leaf className="dot mb-14 size-10 lg:size-12" />
        </div>
        <div className="relative max-w-[42rem]">
          <SplitHeading className="text-title">{title}</SplitHeading>
          <p className="text-lead mt-6 max-w-[46ch] text-white/85">{text}</p>
          <ButtonLink href={href} variant="outline" className="mt-10 border-white hover:border-white focus-visible:border-white">
            {action}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
