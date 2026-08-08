"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/data/services";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";

export function Process() {
  return (
    <Section id="process">
      <SectionHeading
        eyebrow="Delivery Roadmap"
        title="Eight steps from idea to scaled product."
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={stagger(0.08)}
        className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {processSteps.map((step) => (
          <motion.div
            key={step.index}
            variants={fadeUp}
            className="flex flex-col gap-3 rounded-2xl border border-border-hairline bg-surface/60 p-6"
          >
            <span className="font-mono text-2xl font-semibold text-accent/80">{step.index}</span>
            <h3 className="text-base font-medium text-foreground">{step.title}</h3>
            <p className="text-sm leading-6 text-muted">{step.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
