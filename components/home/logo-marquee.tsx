import type { CSSProperties } from "react";
import { Reveal } from "@/components/motion/reveal";
import { clientLogos } from "@/data/site";

export function LogoMarquee() {
  return (
    <section aria-label="Our clients" className="overflow-hidden py-14 lg:py-20">
      <Reveal className="shell">
        <p className="text-lead font-medium text-slate">Trusted by nearly 50+ customers and startups</p>
      </Reveal>
      <div className="marquee mt-10 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex flex-none items-center">
              {[...clientLogos, ...clientLogos, ...clientLogos].map((logo, i) => (
                <li key={`${logo.name}-${i}`} className="px-8 lg:px-12">
                  {logo.name === "Neatploy" ? (
                    <span className="flex items-center gap-2.5 text-[1.7rem] font-bold tracking-[-0.04em] text-violet">
                      <span
                        aria-hidden
                        className="logo-mask h-6 w-10"
                        style={{ "--logo": `url(${logo.src})` } as CSSProperties}
                      />
                      neatploy.
                    </span>
                  ) : (
                    <span
                      role="img"
                      aria-label={logo.name}
                      className="logo-mask block h-16 lg:h-[4.5rem]"
                      style={{ "--logo": `url(${logo.src})`, aspectRatio: logo.ratio } as CSSProperties}
                    />
                  )}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
