"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import type { Pillar } from "@/data/services";
import { fadeUp } from "@/lib/animations";

export function ServiceOfferingCard({ pillar }: { pillar: Pillar }) {
  const Icon = pillar.icon;

  return (
    <motion.div
      variants={fadeUp}
      className="group flex flex-col gap-5 rounded-2xl border border-border-hairline bg-surface/60 p-6 transition-colors duration-300 hover:border-accent/50"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border-hairline-strong bg-background text-accent">
        <Icon size={20} strokeWidth={1.75} />
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="text-base font-medium text-foreground">{pillar.title}</h3>
        <p className="text-sm leading-6 text-muted">{pillar.tagline}</p>
      </div>

      <ul className="flex flex-col gap-2 border-t border-border-hairline pt-4">
        {pillar.stack.map((item) => (
          <li key={item} className="flex items-center gap-2 text-xs text-muted">
            <Check size={13} className="shrink-0 text-accent" />
            {item}
          </li>
        ))}
      </ul>

      <p className="mt-auto text-xs leading-5 text-accent/90">{pillar.advantage}</p>
    </motion.div>
  );
}
