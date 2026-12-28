"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { faqSections } from "@/data/faqs";
import { FaqList } from "./faq-list";

export function FaqTabs() {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-10 lg:grid-cols-[0.55fr_1.45fr] lg:gap-20">
      <div
        role="group"
        aria-label="Question topics"
        className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] lg:flex-col lg:gap-0 lg:self-start"
      >
        {faqSections.map((section, i) => (
          <button
            key={section.title}
            type="button"
            aria-pressed={active === i}
            onClick={() => setActive(i)}
            className={`relative inline-flex h-11 flex-none items-center rounded-full px-6 text-left text-[0.9375rem] leading-none font-semibold transition-colors duration-300 lg:block lg:h-auto lg:rounded-none lg:px-0 lg:py-3 lg:pl-8 lg:text-lg lg:leading-normal lg:font-medium ${
              active === i ? "bg-mist text-ink lg:bg-transparent" : "text-slate hover:text-violet"
            }`}
          >
            {active === i && (
              <motion.span
                layoutId="faq-dot"
                aria-hidden
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
                className="dot absolute top-1/2 left-0 -mt-1.5 hidden size-3 lg:block"
              />
            )}
            {section.title}
          </button>
        ))}
      </div>
      <FaqList key={active} faqs={faqSections[active].faqs} />
    </div>
  );
}
