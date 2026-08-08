"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PillarCard } from "@/components/expertise/PillarCard";
import { pillars } from "@/data/services";
import { stagger, viewportOnce } from "@/lib/animations";

export function ArchitectureMatrix() {
  return (
    <Section id="architecture">
      <div id="expertise" className="scroll-mt-24">
        <SectionHeading
          eyebrow="Architecture & Expertise"
          title="Six engineering pillars, one accountable architect."
          description="Hover a pillar to see the stack behind it and the business advantage it unlocks."
        />
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={stagger(0.08)}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {pillars.map((pillar, i) => (
          <PillarCard key={pillar.id} pillar={pillar} large={i === 0} />
        ))}
      </motion.div>
    </Section>
  );
}
