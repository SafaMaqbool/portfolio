"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { problemSolutions, pillars } from "@/data/services";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";
import { ServiceOfferingCard } from "./ServiceOfferingCard";

export function Services() {
  return (
    <Section id="services">
      <SectionHeading
        eyebrow="Services"
        title="Full-stack to full-scale — six ways to work together."
        description="Every client challenge maps to a concrete technical deliverable, with a clear stack and outcome behind it."
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={stagger(0.1)}
        className="grid grid-cols-1 gap-4 sm:grid-cols-3"
      >
        {problemSolutions.map((ps) => {
          const pillar = pillars.find((p) => p.id === ps.pillarId);
          const Icon = pillar?.icon;
          return (
            <motion.div
              key={ps.id}
              variants={fadeUp}
              className="flex flex-col gap-4 rounded-2xl border border-border-hairline bg-surface/60 p-6"
            >
              {Icon && (
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-hairline-strong bg-background text-accent">
                  <Icon size={18} strokeWidth={1.75} />
                </div>
              )}
              <p className="text-sm text-muted">{ps.problem}</p>
              <div className="mt-auto flex items-center gap-2 text-sm font-medium text-foreground">
                <ArrowRight size={15} className="text-accent" />
                {ps.solution}
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      <div className="flex flex-col gap-8">
        <h3 className="text-sm font-medium tracking-wide text-muted uppercase">
          What&apos;s included, service by service
        </h3>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={stagger(0.08)}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {pillars.map((pillar) => (
            <ServiceOfferingCard key={pillar.id} pillar={pillar} />
          ))}
        </motion.div>
      </div>

      <div className="flex justify-center">
        <Button href="#contact">Start a Project</Button>
      </div>
    </Section>
  );
}
