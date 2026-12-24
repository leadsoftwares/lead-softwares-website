"use client";

import Image from "next/image";
import { useRef } from "react";
import { Reveal } from "@/components/motion/reveal";
import { SplitHeading } from "@/components/motion/split-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { neatploy } from "@/data/projects";
import { DESKTOP_MOTION, gsap, useGsap } from "@/lib/gsap";

/** Neatploy seen through the logo's blade, which opens into a full window as you scroll. */
export function NeatployFeature() {
  const ref = useRef<HTMLElement>(null);

  useGsap((mm) => {
    mm.add(DESKTOP_MOTION, () => {
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: "[data-window]", start: "top 88%", end: "center 52%", scrub: 0.7 },
        })
        .fromTo(
          "[data-window]",
          { clipPath: "inset(0% 37% 0% 37% round 30px 230px 30px 230px)" },
          { clipPath: "inset(0% 0% 0% 0% round 14px 110px 14px 110px)" },
        )
        .fromTo("[data-window-image]", { scale: 1.35 }, { scale: 1 }, 0);
    });
  }, ref);

  return (
    <article ref={ref} className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <div className="lg:order-1">
        <SplitHeading as="h3" className="text-[clamp(2.4rem,4.4vw,4rem)] tracking-[-0.04em]">
          {neatploy.name}
        </SplitHeading>
        <Reveal>
          <p className="mt-2 text-lg font-medium text-violet">{neatploy.kind}, built by Lead Softwares</p>
          <p className="mt-6 max-w-[48ch] text-slate">{neatploy.summary}</p>
          <ul className="mt-7 space-y-3">
            {neatploy.highlights.map((item) => (
              <li key={item} className="flex gap-3.5">
                <span aria-hidden className="blade mt-[0.3em] h-4 w-[7px] flex-none bg-violet" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <ButtonLink href={neatploy.href} className="mt-9">
            Visit neatploy.com
          </ButtonLink>
        </Reveal>
      </div>
      <a
        href={neatploy.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open neatploy.com in a new tab"
        className="lg:order-2"
      >
        <div data-window className="blade-wide relative aspect-[16/10] bg-ink">
          <Image
            data-window-image
            src="/work/neatploy-home.webp"
            alt="Neatploy home page: a project canvas connecting a Next.js app to Postgres and Redis"
            fill
            sizes="(min-width: 1024px) 58vw, 92vw"
            quality={88}
            className="object-cover object-top"
          />
        </div>
      </a>
    </article>
  );
}
