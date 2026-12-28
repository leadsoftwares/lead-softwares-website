"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { easeLead } from "@/components/motion/reveal";
import { SplitHeading } from "@/components/motion/split-heading";
import { testimonials } from "@/data/site";

const initials = (name: string) =>
  name
    .replace(/^Dr\.\s*/, "")
    .split(" ")
    .map((part) => part[0])
    .join("");

export function Testimonials() {
  const [active, setActive] = useState(0);
  const current = testimonials[active];

  return (
    <section className="section-y overflow-hidden">
      <div className="shell">
        <SplitHeading className="text-title max-w-[15ch]">What it is like to work with us</SplitHeading>
        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-[0.62fr_1.38fr] lg:gap-20">
          <div role="tablist" aria-label="Client reviews" aria-orientation="vertical" className="order-2 lg:order-1">
            {testimonials.map((item, i) => (
              <button
                key={item.name}
                role="tab"
                type="button"
                id={`review-tab-${i}`}
                aria-selected={active === i}
                aria-controls="review-panel"
                tabIndex={active === i ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(event) => {
                  const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
                  if (!step) return;
                  event.preventDefault();
                  const next = (i + step + testimonials.length) % testimonials.length;
                  setActive(next);
                  document.getElementById(`review-tab-${next}`)?.focus();
                }}
                className={`relative flex w-full items-center gap-4 border-b border-line py-4 pl-8 text-left transition-colors duration-500 ${
                  active === i ? "text-ink" : "text-slate hover:text-violet"
                }`}
              >
                {active === i && (
                  <motion.span
                    layoutId="review-dot"
                    aria-hidden
                    transition={{ type: "spring", stiffness: 260, damping: 24 }}
                    className="dot absolute top-1/2 left-0 -mt-1.5 size-3"
                  />
                )}
                <span>
                  <span className="block text-lg font-semibold">{item.name}</span>
                  <span className="block text-sm">{item.role}</span>
                </span>
              </button>
            ))}
          </div>

          <div
            id="review-panel"
            role="tabpanel"
            aria-labelledby={`review-tab-${active}`}
            className="order-1 min-h-[18rem] sm:min-h-[16rem] lg:order-2"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={current.name}
                initial={{ opacity: 0, y: 34 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -22 }}
                transition={{ duration: 0.55, ease: easeLead }}
              >
                <blockquote className="text-[clamp(1.125rem,1.55vw,1.45rem)] leading-[1.55] font-medium tracking-[-0.015em]">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-9 flex items-center gap-4">
                  {current.photo ? (
                    <Image src={current.photo} alt="" width={64} height={64} className="size-16 rounded-full object-cover" />
                  ) : (
                    <span
                      aria-hidden
                      className="grid size-16 place-items-center rounded-full bg-lilac text-lg font-semibold text-violet"
                    >
                      {initials(current.name)}
                    </span>
                  )}
                  <span>
                    <span className="block font-semibold">{current.name}</span>
                    <span className="block text-slate">{current.role}</span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
