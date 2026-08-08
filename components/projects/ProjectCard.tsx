"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { fadeUp } from "@/lib/animations";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.article
      layout
      variants={fadeUp}
      className="flex flex-col gap-5 rounded-2xl border border-border-hairline bg-surface/60 p-6 transition-colors duration-300 hover:border-accent/50"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[11px] tracking-widest text-accent uppercase">
            {project.category}
          </span>
          <h3 className="text-lg font-medium text-foreground">{project.title}</h3>
        </div>
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View live: ${project.title}`}
          className="mt-1 shrink-0 text-muted transition-colors hover:text-accent"
        >
          <ArrowUpRight size={18} />
        </a>
      </div>

      <dl className="flex flex-col gap-3 text-sm leading-6">
        <div>
          <dt className="font-mono text-[11px] tracking-wider text-muted uppercase">Problem</dt>
          <dd className="text-muted">{project.problem}</dd>
        </div>
        <div>
          <dt className="font-mono text-[11px] tracking-wider text-muted uppercase">Solution</dt>
          <dd className="text-muted">{project.solution}</dd>
        </div>
        <div>
          <dt className="font-mono text-[11px] tracking-wider text-muted uppercase">Result</dt>
          <dd className="text-foreground">{project.result}</dd>
        </div>
      </dl>

      <div className="flex flex-wrap gap-1.5 border-t border-border-hairline pt-4">
        {project.stack.map((s) => (
          <span
            key={s}
            className="rounded-full border border-border-hairline bg-background px-2.5 py-1 font-mono text-[11px] text-muted"
          >
            {s}
          </span>
        ))}
      </div>

      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-foreground"
      >
        View Live <ArrowUpRight size={14} />
      </a>
    </motion.article>
  );
}
