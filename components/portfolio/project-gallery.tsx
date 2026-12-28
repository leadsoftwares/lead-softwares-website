"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { easeLead } from "@/components/motion/reveal";
import { SplitHeading } from "@/components/motion/split-heading";
import { ProjectCard } from "@/components/ui/project-card";
import { neatploy, projects, type Platform } from "@/data/projects";
import { ScrollTrigger } from "@/lib/gsap";

const filters: ("All" | Platform)[] = ["All", "Web", "Mobile"];

export function ProjectGallery() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  // Neatploy has its own feature directly above this list.
  const shown = projects.filter(
    (project) => project.name !== neatploy.name && (filter === "All" || project.platforms.includes(filter)),
  );

  return (
    <section className="section-y">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SplitHeading className="text-title max-w-[14ch]">Our multi-platform solutions</SplitHeading>
          <div role="group" aria-label="Filter projects by platform" className="flex rounded-full bg-mist p-1.5">
            {filters.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={filter === option}
                onClick={() => setFilter(option)}
                className={`relative inline-flex h-11 items-center justify-center rounded-full px-6 text-[0.9375rem] leading-none font-semibold transition-colors duration-300 ${
                  filter === option ? "text-white" : "text-slate hover:text-black"
                }`}
              >
                {filter === option && (
                  <motion.span
                    layoutId="filter-pill"
                    transition={{ type: "spring", stiffness: 300, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-black"
                  />
                )}
                <span className="relative">{option}</span>
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-14 grid gap-x-10 gap-y-16 md:grid-cols-2 lg:mt-20 lg:gap-x-16 lg:gap-y-24">
          <AnimatePresence mode="popLayout" initial={false} onExitComplete={() => ScrollTrigger.refresh()}>
            {shown.map((project, i) => (
              <motion.li
                key={project.name}
                layout="position"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.3 } }}
                transition={{ duration: 0.95, ease: easeLead, delay: (i % 2) * 0.1 }}
                className={i % 2 ? "lg:mt-24" : "lg:-mb-24"}
              >
                <ProjectCard project={project} mobile={filter === "Mobile"} sizes="(min-width: 768px) 46vw, 92vw" />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </section>
  );
}
