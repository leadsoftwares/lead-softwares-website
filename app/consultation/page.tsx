import { ConsultationForm } from "@/components/forms/consultation-form";
import { Reveal } from "@/components/motion/reveal";
import { SplitHeading } from "@/components/motion/split-heading";
import { processSteps, site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Book a Consultation",
  description:
    "Book a consultation with Lead Softwares to plan your web, mobile, or custom software project with clarity and confidence.",
  path: "/consultation",
});

export default function ConsultationPage() {
  return (
    <section className="bg-gradient-to-b from-mist to-white pt-36 pb-24 lg:pt-44 lg:pb-32">
      <div className="shell grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SplitHeading as="h1" immediate className="text-[clamp(2.5rem,4.9vw,4.75rem)] leading-none">
            Let&rsquo;s discuss your project
          </SplitHeading>
          <Reveal delay={0.25}>
            <p className="text-lead mt-7 max-w-[42ch] text-slate">
              Schedule a free consultation. Tell us what you want to accomplish and we will take it from there.
            </p>
            <ol className="mt-12 space-y-7">
              {processSteps.map((step, i) => (
                <li key={step.title} className="flex gap-5">
                  <span
                    aria-hidden
                    className="blade grid h-16 w-[1.9rem] flex-none place-items-center bg-violet text-sm font-semibold text-white"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h2 className="text-lg tracking-[-0.01em]">{step.title}</h2>
                    <p className="mt-1 max-w-[40ch] text-slate">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-12 text-slate">
              Prefer email? Write to{" "}
              <a href={`mailto:${site.email}`} className="font-medium text-violet underline underline-offset-4">
                {site.email}
              </a>
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.35} y={60} className="blade-wide bg-white p-6 shadow-[0_30px_90px_-40px_rgba(50,19,118,0.35)] sm:p-10 lg:p-14">
          <ConsultationForm />
        </Reveal>
      </div>
    </section>
  );
}
