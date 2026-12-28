import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { SplitHeading } from "@/components/motion/split-heading";
import { WindowImage } from "@/components/motion/window-image";
import { ServiceList } from "@/components/services/service-list";
import { ClosingCta } from "@/components/ui/closing-cta";
import { FaqList } from "@/components/ui/faq-list";
import { PageHero } from "@/components/ui/page-hero";
import { serviceFaqs } from "@/data/faqs";
import { benefits, technologyGroups } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Software Development Services",
  description:
    "Explore Lead Softwares services including custom software development, web apps, mobile apps, and product design for growing businesses.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Where creativity meets code"
        text="We develop web and mobile solutions that boost your brand and attract customers."
        blades={[
          { height: 48, tone: "bg-lilac" },
          { height: 74, tone: "bg-iris" },
          { height: 100, tone: "bg-violet" },
        ]}
      />

      <section className="section-y">
        <div className="shell">
          <SplitHeading className="text-title max-w-[18ch]">
            Outstanding software and services that solve your hassle
          </SplitHeading>
          <ServiceList />
        </div>
      </section>

      <section className="section-y overflow-hidden bg-mist">
        <div className="shell">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
            <SplitHeading className="text-title">Technologies that we work with</SplitHeading>
            <Reveal>
              <p className="max-w-[44ch] text-slate">
                A modern, proven stack across web, mobile, APIs, and databases—chosen for speed, reliability, and
                long-term scale.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 lg:mt-20">
            {technologyGroups.map((group) => (
              <div
                key={group.title}
                className="grid gap-6 border-t border-line py-10 last:pb-0 lg:grid-cols-[0.42fr_1.58fr] lg:items-start lg:gap-14 lg:py-12"
              >
                <Reveal>
                  <h3 className="flex items-center gap-2.5 text-xl tracking-[-0.02em]">
                    <span aria-hidden className="dot size-2" />
                    {group.title}
                  </h3>
                  <p className="mt-2 max-w-[30ch] text-sm text-slate">{group.description}</p>
                </Reveal>

                <ul className="grid grid-cols-1 gap-3.5 xs:grid-cols-2 sm:grid-cols-3 lg:gap-4">
                  {group.items.map((tech, i) => (
                    <li key={tech.name}>
                      <Reveal delay={(i % 6) * 0.04}>
                        <div className="group flex items-center gap-4 rounded-2xl border border-line/80 bg-white p-4 transition-all duration-300 ease-lead hover:-translate-y-1 hover:border-blue/40 hover:shadow-[0_14px_32px_-18px_rgba(0,0,0,0.16)]">
                          <span className="grid size-12 flex-none place-items-center rounded-xl bg-mist p-2.5 transition-colors duration-300 group-hover:bg-blue/10">
                            <Image
                              src={tech.src}
                              alt=""
                              width={36}
                              height={36}
                              className="size-7 object-contain"
                            />
                          </span>
                          <div className="min-w-0">
                            <span className="block truncate font-semibold text-ink">{tech.name}</span>
                            <span className="block truncate text-xs text-slate">{tech.role}</span>
                          </div>
                        </div>
                      </Reveal>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="shell grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
          <div>
            <SplitHeading className="text-title">How our services outshine the competition</SplitHeading>
            <Reveal>
              <p className="text-lead mt-7 max-w-[46ch] text-slate">
                Our services stand out for their quality, customization, and dedication to delivering the best results.
              </p>
              <ul className="mt-9 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3.5 font-medium">
                    <span aria-hidden className="blade h-5 w-[9px] flex-none bg-blue" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <WindowImage
            src="/work/web/lawraze.webp"
            alt="Lawraze, a legal case management platform we built, on a desktop window and a phone"
            sizes="(min-width: 1024px) 42vw, 92vw"
            className="blade-wide aspect-[3/2]"
          />
        </div>
      </section>

      <section className="section-y pt-0">
        <div className="shell grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          <SplitHeading className="text-title">Before you start</SplitHeading>
          <FaqList faqs={serviceFaqs} />
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
