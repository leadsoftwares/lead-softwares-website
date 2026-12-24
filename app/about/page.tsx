import { Journey } from "@/components/about/journey";
import { LogoMarquee } from "@/components/home/logo-marquee";
import { Reveal } from "@/components/motion/reveal";
import { SplitHeading } from "@/components/motion/split-heading";
import { WindowImage } from "@/components/motion/window-image";
import { ClosingCta } from "@/components/ui/closing-cta";
import { PageHero } from "@/components/ui/page-hero";
import { collaborationPoints, whyChooseUs } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Lead Softwares",
  description:
    "Learn about Lead Softwares, our mission, and the team building scalable digital products for modern businesses.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Digital solutions that simplify, scale, and succeed"
        text="Discover who we are and what drives us every day: passion, innovation, and a commitment to making a positive impact."
        blades={[
          { height: 72, src: "/about/team-review.jpg", position: "45% 50%" },
          { height: 100, src: "/about/team-planning.jpg", position: "52% 50%" },
        ]}
      />

      <section className="section-y">
        <div className="shell">
          <SplitHeading className="text-title max-w-[20ch]">
            Your business with reliable and future-ready IT solutions
          </SplitHeading>
          <div className="mt-16 grid gap-x-16 gap-y-14 sm:grid-cols-2 lg:mt-24 lg:gap-x-28">
            {whyChooseUs.map((reason, i) => (
              <Reveal key={reason.title} delay={(i % 2) * 0.12} className="flex gap-7">
                <span
                  aria-hidden
                  className={`blade w-8 flex-none self-stretch ${["bg-lilac", "bg-[#b9aaf0]", "bg-iris", "bg-violet"][i]}`}
                />
                <div className="py-3">
                  <h3 className="text-2xl md:text-[1.85rem]">{reason.title}</h3>
                  <p className="mt-3 max-w-[42ch] text-slate">{reason.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Journey />

      <section className="section-y">
        <div className="shell grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <WindowImage
            src="/about/team-planning.jpg"
            alt="People around a table comparing plans on laptops and a tablet"
            sizes="(min-width: 1024px) 45vw, 92vw"
            className="blade-wide aspect-[4/3]"
          />
          <div>
            <SplitHeading className="text-title">Why collaborate with us?</SplitHeading>
            <Reveal>
              <p className="mt-7 max-w-[56ch] text-slate">
                We offer unparalleled expertise and innovative IT solutions tailored to meet the unique needs of your
                business. Our team of professionals combines cutting-edge technology with years of experience to deliver
                results that drive success and growth. We prioritize understanding your objectives and challenges to
                provide customized, scalable solutions that ensure seamless integration and sustainable outcomes.
              </p>
              <ul className="mt-9 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {collaborationPoints.map((point) => (
                  <li key={point} className="flex items-center gap-3.5 font-medium">
                    <span aria-hidden className="blade h-5 w-[9px] flex-none bg-violet" />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <LogoMarquee />
      <ClosingCta />
    </>
  );
}
