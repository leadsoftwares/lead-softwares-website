import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/data/projects";

type Props = { project: Project; sizes: string; className?: string; mobile?: boolean };

/** The dot grows out of the corner on hover: it is always the thing you can act on. */
export function ProjectCard({ project, sizes, className = "", mobile = false }: Props) {
  const phoneView = mobile ? project.mobileImage : undefined;

  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative block focus-visible:outline-offset-8 ${className}`}
    >
      <div className="relative">
        <div className="blade-wide relative aspect-[3/2] bg-mist">
          <Image
            src={phoneView ?? project.image}
            alt={phoneView ? `${project.name} on a phone` : project.alt}
            fill
            sizes={sizes}
            className="object-cover transition-transform duration-[1.4s] ease-lead group-hover:scale-[1.06]"
          />
        </div>
        <span
          aria-hidden
          className="absolute right-5 bottom-5 grid size-16 scale-[0.28] place-items-center rounded-full bg-black text-white transition-[transform,background-color] duration-700 ease-lead group-hover:scale-100 group-hover:bg-neutral-800 group-focus-visible:scale-100 group-focus-visible:bg-neutral-800"
        >
          <ArrowUpRight className="opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
        </span>
      </div>
      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="text-2xl md:text-[1.75rem]">{project.name}</h3>
        <p className="font-medium text-blue">{project.kind}</p>
      </div>
      <p className="mt-2 max-w-[56ch] text-slate">{project.summary}</p>
      <span className="sr-only">Opens in a new tab</span>
    </a>
  );
}
