import { SplitHeading } from "@/components/motion/split-heading";
import { policy } from "@/data/privacy";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "Read the Lead Softwares privacy policy to understand how we collect, use, and protect your information.",
  path: "/privacy-policy",
});

const slug = (title: string) => title.toLowerCase().replace(/[^a-z]+/g, "-");

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-mist to-white">
        <div className="shell pt-40 pb-14 lg:pt-52 lg:pb-20">
          <SplitHeading as="h1" immediate className="text-display">
            Privacy policy
          </SplitHeading>
        </div>
      </section>
      <div className="shell grid gap-16 pb-28 lg:grid-cols-[0.6fr_1.4fr] lg:gap-24">
        <nav aria-label="Policy sections" className="hidden lg:block">
          <ol className="sticky top-32 space-y-2.5 text-slate">
            {policy.map((section, i) => (
              <li key={section.title} className="flex gap-3">
                <span className="w-6 tabular-nums">{i + 1}.</span>
                <a href={`#${slug(section.title)}`} className="link-draw hover:text-violet">
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="max-w-[68ch]">
          {policy.map((section, i) => (
            <section key={section.title} id={slug(section.title)} className="scroll-mt-32 border-t border-line py-10">
              <h2 className="text-3xl">
                {i + 1}. {section.title}
              </h2>
              <div className="mt-5 space-y-4 text-slate">
                {section.blocks.map((block, j) => {
                  if (block.type === "list") {
                    return (
                      <ul key={j} className="list-disc space-y-2 pl-6 marker:text-violet">
                        {block.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    );
                  }
                  if (block.type === "subheading") {
                    return (
                      <h3 key={j} className="pt-3 text-xl text-ink">
                        {block.text}
                      </h3>
                    );
                  }
                  return (
                    <p key={j} className={block.type === "strong" ? "font-semibold text-ink" : undefined}>
                      {block.text}
                    </p>
                  );
                })}
              </div>
            </section>
          ))}
          <a href={`mailto:${site.email}`} className="btn btn-primary mt-4">
            Email us about privacy
          </a>
        </div>
      </div>
    </>
  );
}
