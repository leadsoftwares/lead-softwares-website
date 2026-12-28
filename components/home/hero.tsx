"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { easeLead } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { heroWords } from "@/data/site";
import { gsap, MOTION_OK, useGsap } from "@/lib/gsap";

// A white page would vanish against the background, so tint blends it with the lilac behind.
const blades = [
  { src: "/work/tall/lawraze.webp", offset: "mt-[26%]", rise: -50, tint: true },
  { src: "/work/tall/super-aurora.webp", offset: "mt-[8%]", rise: -130 },
  { src: "/work/tall/neatploy.webp", offset: "mt-0", rise: -80 },
];

/**
 * The logo's blade repeated as three windows onto real projects, finished by
 * its dot. The same dot closes the headline and rolls along as the word changes.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % heroWords.length), 2600);
    return () => window.clearInterval(id);
  }, [reduced]);

  useGsap((mm) => {
    mm.add(MOTION_OK, () => {
      gsap.set("[data-split]", { visibility: "visible" });

      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .fromTo(
          "[data-blade]",
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut", stagger: 0.12 },
          0,
        )
        .from("[data-blade-zoom]", { scale: 1.4, duration: 2, stagger: 0.12 }, 0.15)
        .from("[data-line]", { yPercent: 118, duration: 1.25, stagger: 0.09 }, 0.2)
        .from("[data-late]", { autoAlpha: 0, y: 26, duration: 1.1, stagger: 0.1 }, 0.75)
        .from("[data-hero-dot]", { y: -window.innerHeight, duration: 1.35, ease: "bounce.out" }, 0.95);

      gsap.utils.toArray<HTMLElement>("[data-strip]").forEach((strip, i) => {
        const [from, to] = i % 2 ? [-34, 0] : [0, -34];
        gsap.fromTo(
          strip,
          { yPercent: from },
          { yPercent: to, duration: 22 + i * 5, ease: "sine.inOut", repeat: -1, yoyo: true },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) => {
        gsap.to(el, {
          y: Number(el.dataset.rise),
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    });
  }, root);

  return (
    <section ref={root} className="relative overflow-hidden bg-gradient-to-b from-mist to-white">
      <div className="shell grid items-center gap-14 pt-32 pb-16 lg:min-h-svh lg:grid-cols-2 lg:gap-8 lg:pt-28 lg:pb-14">
        <div data-split>
          <h1 className="text-[clamp(2.55rem,5.15vw,5.3rem)] leading-[1.02]">
            <span className="sr-only">
              We manage your IT, marketing, development, business, sales and software. You handle success.
            </span>
            <span aria-hidden>
              <span className="block overflow-clip pb-[0.14em] -mb-[0.14em]">
                <span data-line className="block">
                  We manage your
                </span>
              </span>
              <span className="block overflow-clip pb-[0.2em] -mb-[0.2em]">
                <span data-line className="flex items-baseline text-blue">
                  <span className="relative inline-block [clip-path:inset(-0.1em_-100vw_-0.2em_-1em)]">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={heroWords[index]}
                        className="inline-block"
                        initial={{ y: "120%" }}
                        animate={{ y: "0%" }}
                        exit={{ y: "-120%" }}
                        transition={{ duration: 0.85, ease: easeLead }}
                      >
                        {heroWords[index]}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  <motion.span
                    layout="position"
                    transition={{ type: "spring", stiffness: 170, damping: 17 }}
                    className="dot ml-[0.08em] size-[0.2em]"
                  />
                </span>
              </span>
              <span className="block overflow-clip pb-[0.14em] -mb-[0.14em]">
                <span data-line className="block">
                  You handle
                </span>
              </span>
              <span className="block overflow-clip pb-[0.14em] -mb-[0.14em]">
                <span data-line className="block">
                  success.
                </span>
              </span>
            </span>
          </h1>

          <p data-late className="mt-7 max-w-[48ch] text-slate">
            Let us take care of your IT challenges so you can focus on achieving your goals. Seamless technology, smarter
            solutions, and dedicated support, all in one place.
          </p>
          <div data-late className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/consultation">Get started</ButtonLink>
            <ButtonLink href="/services" variant="outline">
              See our services
            </ButtonLink>
          </div>
        </div>

        <div data-split className="relative mx-auto w-full max-w-[34rem] pr-[12%] lg:max-w-none">
          <div aria-hidden className="grid grid-cols-3 gap-3 sm:gap-4">
            {blades.map((blade) => (
              <div key={blade.src} data-rise={blade.rise} className={blade.offset}>
                <div data-blade>
                  <div className="blade relative aspect-[5/14] bg-lilac">
                    <div data-blade-zoom className="absolute inset-0">
                      <div data-strip className="relative aspect-[5/22] w-full bg-lilac">
                        <Image
                          src={blade.src}
                          alt=""
                          fill
                          preload
                          sizes="(min-width: 1024px) 15vw, 30vw"
                          className={`object-cover object-top ${blade.tint ? "mix-blend-multiply" : ""}`}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Link
            data-hero-dot
            href="/portfolio"
            className="group absolute right-0 bottom-0 grid aspect-square w-[27%] max-w-40 place-items-center rounded-full bg-black text-center text-white transition-colors duration-500 hover:bg-neutral-800 focus-visible:bg-neutral-800"
          >
            <span className="text-[clamp(0.8rem,1.15vw,1.05rem)] leading-tight font-semibold transition-transform duration-500 ease-lead group-hover:scale-110">
              See our
              <br />
              work
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
