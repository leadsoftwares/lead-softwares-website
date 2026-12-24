"use client";

import Link from "next/link";
import { useRef } from "react";
import { services } from "@/data/services";
import { gsap, MOTION_OK, useGsap } from "@/lib/gsap";

/** Each service is one full-width row. Hovering fills the row from its blade. */
export function ServiceList() {
  const ref = useRef<HTMLUListElement>(null);

  useGsap((mm) => {
    mm.add(MOTION_OK, () => {
      gsap.utils.toArray<HTMLElement>("[data-row]").forEach((row) => {
        gsap
          .timeline({ scrollTrigger: { trigger: row, start: "top 90%" } })
          .from(row.querySelector("[data-rule]"), { scaleX: 0, duration: 1.3, ease: "expo.inOut" })
          .from(row.querySelectorAll("[data-cell]"), { autoAlpha: 0, y: 38, duration: 1, stagger: 0.09, ease: "expo.out" }, 0.3);
      });
    });
  }, ref);

  return (
    <ul ref={ref} className="mt-16 lg:mt-24">
      {services.map((service) => (
        <li key={service.id} id={service.id} data-row className="group relative">
          <span data-rule aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-line" />
          <span
            aria-hidden
            className="absolute inset-0 origin-left scale-x-0 rounded-[10px_90px_10px_90px] bg-mist transition-transform duration-700 ease-lead group-focus-within:scale-x-100 group-hover:scale-x-100"
          />
          <div className="relative grid gap-5 py-9 transition-[padding] duration-700 ease-lead lg:grid-cols-[1.15fr_1fr_auto] lg:items-center lg:gap-14 lg:py-12 lg:group-focus-within:px-14 lg:group-hover:px-14">
            <h3 data-cell className="text-[clamp(1.6rem,2.7vw,2.5rem)] tracking-[-0.03em]">
              {service.title}
            </h3>
            <p data-cell className="max-w-[52ch] text-slate">
              {service.text}
            </p>
            <div data-cell>
              <Link href="/consultation" className="btn btn-outline bg-white" aria-label={`Ask about ${service.title.toLowerCase()}`}>
                Ask about this
              </Link>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
