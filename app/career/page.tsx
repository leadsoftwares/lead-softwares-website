import { CareerForm } from "@/components/forms/career-form";
import { PageHero } from "@/components/ui/page-hero";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Careers",
  description:
    "Explore career opportunities at Lead Softwares and join a team building thoughtful digital products and software solutions.",
  path: "/career",
});

export default function CareerPage() {
  return (
    <>
      <PageHero
        title="Shape the future with us"
        text="Join Lead Softwares and turn your passion into progress. Fill in the application below and attach your CV."
        blades={[
          { height: 60, tone: "bg-lilac" },
          { height: 100, src: "/about/team-review.jpg", position: "46% 50%" },
        ]}
      />
      <section className="shell pt-10 pb-28 lg:pt-16">
        <CareerForm />
      </section>
    </>
  );
}
