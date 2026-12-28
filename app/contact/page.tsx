import { ContactForm } from "@/components/forms/contact-form";
import { Reveal } from "@/components/motion/reveal";
import { SplitHeading } from "@/components/motion/split-heading";
import { FaqTabs } from "@/components/ui/faq-tabs";
import { PageHero } from "@/components/ui/page-hero";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Lead Softwares",
  description:
    "Contact Lead Softwares to discuss your project, ask questions, or get expert guidance on your next digital product.",
  path: "/contact",
});

const details = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "Phone", value: site.phone, href: site.phoneHref },
  { label: "Office", value: site.office },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Talk to our team"
        text="Need help or have questions about our services? Connect with our team at Lead Softwares. We’re here to guide you every step of the way."
        blades={[
          { height: 100, tone: "bg-violet" },
        ]}
      />

      <section className="shell pt-16 lg:pt-24">
        <dl className="grid gap-10 md:grid-cols-3">
          {details.map((detail, i) => (
            <Reveal key={detail.label} delay={i * 0.1} className="border-t border-line pt-6">
              <dt className="text-slate">{detail.label}</dt>
              <dd className="mt-2 text-xl font-semibold tracking-[-0.02em] break-words md:text-2xl">
                {detail.href ? (
                  <a href={detail.href} className="link-draw hover:text-violet">
                    {detail.value}
                  </a>
                ) : (
                  detail.value
                )}
              </dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <section className="section-y">
        <div className="shell grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SplitHeading className="text-title mb-10">Send us a message</SplitHeading>
            <ContactForm />
          </div>
          <Reveal y={50} className="flex flex-col">
            <div className="blade-wide min-h-[24rem] flex-1 bg-mist">
              <iframe
                title={`Map of ${site.studio}`}
                src={site.mapSrc}
                loading="lazy"
                className="size-full min-h-[24rem] border-0"
              />
            </div>
            <p className="mt-5 text-slate">Our team works from {site.studio}, with clients all around the world.</p>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-white pt-0">
        <div className="shell">
          <SplitHeading className="text-title mb-14">Have some questions?</SplitHeading>
          <FaqTabs />
        </div>
      </section>
    </>
  );
}
