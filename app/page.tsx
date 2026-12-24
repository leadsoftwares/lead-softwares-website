import { Hero } from "@/components/home/hero";
import { LogoMarquee } from "@/components/home/logo-marquee";
import { Numbers } from "@/components/home/numbers";
import { Pillars } from "@/components/home/pillars";
import { Process } from "@/components/home/process";
import { SelectedWork } from "@/components/home/selected-work";
import { Strategy } from "@/components/home/strategy";
import { Testimonials } from "@/components/home/testimonials";
import { ClosingCta } from "@/components/ui/closing-cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoMarquee />
      <Pillars />
      <Numbers />
      <SelectedWork />
      <Process />
      <Strategy />
      <Testimonials />
      <ClosingCta />
    </>
  );
}
