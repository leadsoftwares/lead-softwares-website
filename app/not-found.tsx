import type { Metadata } from "next";
import { SplitHeading } from "@/components/motion/split-heading";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you are looking for does not exist on Lead Softwares.",
};

export default function NotFound() {
  return (
    <section className="flex min-h-svh items-center bg-gradient-to-b from-mist to-white">
      <div className="shell grid items-end gap-14 py-36 lg:grid-cols-[1fr_auto]">
        <div>
          <SplitHeading as="h1" immediate className="text-display max-w-[12ch]">
            This page does not exist
          </SplitHeading>
          <p className="mt-7 max-w-[46ch] text-slate">
            Error 404. It may have been moved or renamed. Start again from the home page, or tell us what you were
            looking for.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/">Go to home</ButtonLink>
            <ButtonLink href="/contact" variant="outline">
              Contact us
            </ButtonLink>
          </div>
        </div>
        <div aria-hidden className="flex h-64 items-end gap-5 lg:h-96">
          <div className="blade h-full w-24 rotate-[14deg] bg-violet lg:w-36" />
          <span className="inline-block size-20 flex-none rounded-full bg-black lg:size-28" />
        </div>
      </div>
    </section>
  );
}
