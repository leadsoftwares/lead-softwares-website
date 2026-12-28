"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, SplitText, useIsoLayoutEffect } from "@/lib/gsap";

type Props = {
  as?: "h1" | "h2" | "h3" | "p";
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Play straight away instead of waiting for the heading to scroll into view. */
  immediate?: boolean;
};

/** Heading whose lines rise out of a mask, one after another. */
export function SplitHeading({
  as: Tag = "h2",
  children,
  className,
  delay = 0,
  immediate = false,
}: Props) {
  const ref = useRef<HTMLHeadingElement>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia(MOTION_OK).matches) return;

    const split = SplitText.create(el, {
      type: "lines",
      mask: "lines",
      linesClass: "split-line",
      autoSplit: true,
      onSplit(self) {
        gsap.set(el, { visibility: "visible" });
        return gsap.from(self.lines, {
          yPercent: 118,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.09,
          delay,
          scrollTrigger: immediate
            ? undefined
            : { trigger: el, start: "top 88%" },
        });
      },
    });

    return () => {
      split.revert();
    };
  }, [delay, immediate]);

  return (
    <Tag ref={ref} data-split className={className}>
      {children}
    </Tag>
  );
}
