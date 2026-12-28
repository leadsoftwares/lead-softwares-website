"use client";

import { Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import type { Faq } from "@/data/faqs";
import { easeLead } from "@/components/motion/reveal";

export function FaqList({ faqs }: { faqs: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();

  return (
    <ul className="border-t border-line">
      {faqs.map((faq, i) => {
        const isOpen = open === i;
        return (
          <li key={faq.question} className="border-b border-line">
            <h3 className="text-[1.0625rem] md:text-xl">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${id}-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-5 text-left md:py-6"
              >
                <span className="transition-transform duration-500 ease-lead group-hover:translate-x-1.5">
                  {faq.question}
                </span>
                <span
                  className={`grid size-9 flex-none place-items-center rounded-full transition-colors duration-500 group-hover:bg-neutral-800 ${
                    isOpen ? "bg-blue text-white" : "bg-mist group-hover:text-white"
                  }`}
                >
                  <Plus
                    size={18}
                    aria-hidden
                    className={`transition-transform duration-500 ease-lead ${isOpen ? "rotate-45" : ""}`}
                  />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${id}-${i}`}
                  key="answer"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.55, ease: easeLead }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[62ch] pb-7 text-slate">{faq.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
