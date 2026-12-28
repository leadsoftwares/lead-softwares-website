import { Reveal } from "@/components/motion/reveal";
import { SplitHeading } from "@/components/motion/split-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { NeatployFeature } from "./neatploy-feature";

/** One featured project. The full list lives on the portfolio page. */
export function SelectedWork() {
  return (
    <section className="shell section-y pb-0">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-8 lg:mb-24">
        <SplitHeading className="text-title max-w-[17ch]">From vision to victory, project by project</SplitHeading>
        <Reveal>
          <ButtonLink href="/portfolio" variant="outline">
            See all projects
          </ButtonLink>
        </Reveal>
      </div>
      <NeatployFeature />
    </section>
  );
}
