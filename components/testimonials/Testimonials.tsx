"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/testimonials";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";

export function Testimonials() {
  return (
    <Section id="testimonials">
      <SectionHeading
        eyebrow="Client Feedback"
        title="What it's like to work together."
        description="Placeholder cards, laid out by engagement type — swap each one in for real client feedback as it comes in."
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={stagger(0.08)}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {testimonials.map((t) => (
          <motion.div
            key={t.id}
            variants={fadeUp}
            className="flex flex-col gap-4 rounded-2xl border border-border-hairline bg-surface/60 p-6"
          >
            <div className="flex items-center justify-between">
              <Quote size={20} className="text-accent/60" />
              <span className="rounded-full border border-border-hairline px-2.5 py-1 font-mono text-[10px] tracking-wider text-muted uppercase">
                Sample
              </span>
            </div>
            <p className="text-sm leading-6 text-muted italic">{t.quote}</p>
            <div className="mt-auto flex flex-col gap-0.5 border-t border-border-hairline pt-4">
              <span className="text-sm font-medium text-foreground">{t.role}</span>
              <span className="font-mono text-[11px] tracking-wider text-accent/80 uppercase">
                {t.domain}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
