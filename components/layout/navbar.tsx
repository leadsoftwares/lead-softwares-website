"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { easeLead } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { navLinks, site } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [openOn, setOpenOn] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  // The menu belongs to the page it was opened on, so navigating closes it.
  const open = openOn === pathname;

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 320);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenOn(null);
        toggleRef.current?.focus();
      }
    };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-700 ease-lead focus-within:translate-y-0 ${
        hidden && !open ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div
        className={`relative z-10 transition-[background-color,box-shadow] duration-500 ${
          scrolled && !open ? "bg-white/90 shadow-[0_1px_0_var(--color-line)] backdrop-blur-lg" : ""
        }`}
      >
        <div
          className={`shell flex items-center justify-between transition-[height] duration-500 ease-lead ${
            scrolled ? "h-[4.5rem]" : "h-24"
          }`}
        >
          <Link href="/" aria-label={`${site.name}, home`} className="rounded-lg">
            <Image
              src="/brand/logo-ink.png"
              alt={site.name}
              width={760}
              height={249}
              preload
              className="h-11 w-auto"
            />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-8 text-[0.975rem] font-medium">
              {navLinks.map((link) => (
                <li key={link.href} className="relative">
                  <Link
                    href={link.href}
                    aria-current={pathname === link.href ? "page" : undefined}
                    className={`relative block py-2 transition-colors duration-300 hover:text-black ${
                      pathname === link.href ? "text-black" : "text-slate"
                    }`}
                  >
                    {link.label}
                    {pathname === link.href && (
                      <motion.span
                        layoutId="nav-dot"
                        aria-hidden
                        transition={{ type: "spring", stiffness: 320, damping: 26 }}
                        className="dot absolute -bottom-1 left-1/2 -ml-[3.5px] size-[7px]"
                      />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <ButtonLink href="/consultation" className="hidden sm:inline-flex">
              Get started
            </ButtonLink>
            <button
              ref={toggleRef}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpenOn(open ? null : pathname)}
              className="relative grid size-12 place-items-center rounded-full bg-mist lg:hidden"
            >
              <span
                className={`absolute h-[2px] w-5 bg-ink transition-transform duration-500 ease-lead ${
                  open ? "rotate-45" : "-translate-y-[4px]"
                }`}
              />
              <span
                className={`absolute h-[2px] w-5 bg-ink transition-transform duration-500 ease-lead ${
                  open ? "-rotate-45" : "translate-y-[4px]"
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            data-lenis-prevent
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.75, ease: easeLead }}
            className="absolute inset-x-0 top-0 h-dvh overflow-y-auto bg-white lg:hidden"
          >
            <nav aria-label="Mobile" className="shell flex min-h-full flex-col justify-between pt-32 pb-10">
              <ul className="space-y-1">
                {navLinks.map((link, i) => (
                  <li key={link.href} className="overflow-hidden">
                    <motion.div
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.8, delay: 0.12 + i * 0.05, ease: easeLead }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setOpenOn(null)}
                        aria-current={pathname === link.href ? "page" : undefined}
                        className={`flex items-center gap-4 py-2 text-[2.1rem] leading-tight font-semibold tracking-[-0.03em] transition-colors duration-300 hover:text-black ${
                          pathname === link.href ? "text-black" : "text-slate"
                        }`}
                      >
                        {link.label}
                        {pathname === link.href && <span aria-hidden className="dot size-3" />}
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
              <div className="mt-10 space-y-6">
                <ButtonLink href="/consultation">Get started</ButtonLink>
                <p className="text-slate">
                  <a href={`mailto:${site.email}`} className="link-draw">
                    {site.email}
                  </a>
                </p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
