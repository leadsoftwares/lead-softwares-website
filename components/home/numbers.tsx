import { Counter } from "@/components/motion/counter";
import { Reveal } from "@/components/motion/reveal";
import { SplitHeading } from "@/components/motion/split-heading";
import { stats } from "@/data/site";

export function Numbers() {
  return (
    <section className="bg-mist section-y">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-24">
          <SplitHeading className="text-title">We&rsquo;re building business for your digital economy</SplitHeading>
          <Reveal>
            <p className="text-lead max-w-[48ch] text-slate">
              Your business deserves more than visibility. It deserves impact. We craft digital solutions that fuel
              growth, expand reach, and keep you ahead in a fast-evolving market.
            </p>
          </Reveal>
        </div>
        <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-12 lg:mt-24 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08} className="flex flex-col-reverse justify-end">
              <dt className="mt-3 max-w-[18ch] text-slate">{stat.label}</dt>
              <dd className="text-[clamp(3.4rem,8vw,7.25rem)] leading-[0.9] font-[620] tracking-[-0.05em] text-violet [font-stretch:120%]">
                <Counter value={stat.value} />
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
