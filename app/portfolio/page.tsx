import { NeatployFeature } from "@/components/home/neatploy-feature";
import { LogoMarquee } from "@/components/home/logo-marquee";
import { ProjectGallery } from "@/components/portfolio/project-gallery";
import { ClosingCta } from "@/components/ui/closing-cta";
import { PageHero } from "@/components/ui/page-hero";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Portfolio",
  description:
    "See how Lead Softwares turns ideas into successful web and mobile products across multiple industries and platforms.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        title="Work that is out in the world"
        text="From vision to victory: explore how Lead Softwares transforms ideas into results."
        blades={[
          { height: 62, src: "/work/tall/lawraze.webp", position: "50% 0%", tint: true },
          { height: 82, src: "/work/tall/super-aurora.webp", position: "50% 12%" },
          { height: 100, src: "/work/tall/neatploy.webp", position: "0% 0%" },
        ]}
      />
      <section className="shell pt-16 lg:pt-24">
        <NeatployFeature />
      </section>
      <ProjectGallery />
      <LogoMarquee />
      <ClosingCta />
    </>
  );
}
