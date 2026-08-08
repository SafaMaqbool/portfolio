"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "./ProjectCard";
import { projects, projectFilters } from "@/data/projects";
import { cn } from "@/lib/utils";
import { stagger, viewportOnce } from "@/lib/animations";

export function Projects() {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]>("All");

  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <Section id="work">
      <SectionHeading
        eyebrow="Client Work"
        title="Case studies from the field."
        description="Problem, solution, architecture, and the business result — for every engagement."
      />

      <div className="flex flex-wrap gap-2">
        {projectFilters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm transition-colors duration-200",
              filter === f
                ? "border-accent/60 bg-accent/10 text-foreground"
                : "border-border-hairline text-muted hover:border-border-hairline-strong hover:text-foreground"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <motion.div
        layout
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={stagger(0.06)}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
}
