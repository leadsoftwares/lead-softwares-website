"use client";

import { useEffect, useState, type ReactNode } from "react";

let visitedBefore = false;

/** A light gray sheet lifts away when you move between pages (not on first load). */
export default function Template({ children }: { children: ReactNode }) {
  const [showCurtain] = useState(() => visitedBefore);

  useEffect(() => {
    visitedBefore = true;
  }, []);

  return (
    <>
      {showCurtain && <div aria-hidden className="page-curtain" />}
      {children}
    </>
  );
}
