import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { SplitHeading } from "@/components/motion/split-heading";
import { WindowImage } from "@/components/motion/window-image";
import { ServiceList } from "@/components/services/service-list";
import { ClosingCta } from "@/components/ui/closing-cta";
import { FaqList } from "@/components/ui/faq-list";
import { PageHero } from "@/components/ui/page-hero";
import { serviceFaqs } from "@/data/faqs";
import { benefits, technologies } from "@/data/services";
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
          <SplitHeading className="text-title">Technologies that we work with</SplitHeading>
          <ul className="mt-14 flex flex-wrap gap-3 lg:mt-20 lg:gap-4">
            {technologies.map((tech, i) => (
              <li key={tech.name}>
                <Reveal delay={(i % 7) * 0.05}>
                  <div className="blade-soft flex items-center gap-3 bg-white py-3 pr-5 pl-4 transition-transform duration-500 ease-lead hover:-translate-y-1.5 sm:gap-4 sm:py-4 sm:pr-8 sm:pl-6 lg:py-5 lg:pr-10">
                    <Image src={tech.src} alt="" width={40} height={40} className="size-7 object-contain sm:size-9 lg:size-10" />
                    <span className="font-medium sm:text-lg lg:text-xl">{tech.name}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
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
                    <span aria-hidden className="blade h-5 w-[9px] flex-none bg-violet" />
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
