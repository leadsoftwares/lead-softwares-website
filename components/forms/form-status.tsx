"use client";

import { motion } from "motion/react";
import { useLayoutEffect, useRef } from "react";
import { easeLead } from "@/components/motion/reveal";
import { site } from "@/data/site";

/** Shown in place of the form once it has been accepted. The dot lands and completes the logo. */
export function FormSuccess({
  title,
  text,
  onReset,
  action,
}: {
  title: string;
  text: string;
  onReset: () => void;
  action: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  // A long form collapses into this short message, so bring it to where the visitor is looking.
  useLayoutEffect(() => {
    ref.current?.focus({ preventScroll: true });
    ref.current?.scrollIntoView({ block: "center", behavior: "instant" });
  }, []);

  return (
    <div
      ref={ref}
      role="status"
      tabIndex={-1}
      className="flex min-h-[26rem] flex-col items-start justify-center outline-none"
    >
      <div aria-hidden className="flex h-28 items-end gap-2.5">
        <motion.span
          initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 0.9, ease: easeLead }}
          className="blade block h-28 w-10 bg-violet"
        />
        <motion.span
          initial={{ y: -180, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 190, damping: 13, delay: 0.45 }}
          className="dot size-10"
        />
      </div>
      <h2 className="mt-9 text-4xl">{title}</h2>
      <p className="mt-4 max-w-[46ch] text-slate">{text}</p>
      <button type="button" onClick={onReset} className="btn btn-outline mt-8">
        {action}
      </button>
    </div>
  );
}

/** If sending fails, the visitor can still reach us with everything they typed. */
export function FormError({ subject, body }: { subject: string; body?: string }) {
  const params = `subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;
  return (
    <div role="alert" className="rounded-[14px] border-[1.5px] border-alert/40 bg-[#fdf3f2] px-5 py-4">
      <p className="font-semibold text-alert">Your form did not go through.</p>
      <p className="mt-1">
        Nothing you typed is lost. Try again in a minute, or{" "}
        <a href={`mailto:${site.email}?${params}`} className="font-semibold text-violet underline underline-offset-4">
          send it by email instead
        </a>
        .
      </p>
    </div>
  );
}
