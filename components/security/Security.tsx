"use client";

import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { securityPractices } from "@/data/services";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";

export function Security() {
  return (
    <Section id="security">
      <SectionHeading
        eyebrow="Security-by-Design"
        title="Security integrated into the stack, not bolted on."
        description="Every build follows a consistent hardening baseline before it ships."
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={stagger(0.1)}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        {securityPractices.map((practice) => (
          <motion.div
            key={practice.title}
            variants={fadeUp}
            className="flex gap-4 rounded-2xl border border-border-hairline bg-surface/60 p-6"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-hairline-strong bg-background text-accent">
              <ShieldCheck size={18} strokeWidth={1.75} />
            </div>
            <div className="flex flex-col gap-1.5">
              <h3 className="text-base font-medium text-foreground">{practice.title}</h3>
              <p className="text-sm leading-6 text-muted">{practice.description}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
