"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { Pillar } from "@/data/services";
import { fadeUp } from "@/lib/animations";
import { cn } from "@/lib/utils";

export function PillarCard({ pillar, large }: { pillar: Pillar; large?: boolean }) {
  const [hovered, setHovered] = useState(false);
  const Icon = pillar.icon;

  return (
    <motion.div
      variants={fadeUp}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border-hairline bg-surface/70 p-6 transition-colors duration-300 hover:border-accent/50",
        large && "sm:col-span-2"
      )}
    >
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "radial-gradient(circle, rgba(6,182,212,0.25), transparent 70%)" }}
      />

      <div className="relative flex flex-col gap-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border-hairline-strong bg-background text-accent">
          <Icon size={20} strokeWidth={1.75} />
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="text-lg font-medium text-foreground">{pillar.title}</h3>
          <p className="text-sm leading-6 text-muted">{pillar.tagline}</p>
        </div>
      </div>

      <motion.div
        initial={false}
        animate={{ height: hovered ? "auto" : 0, opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden"
      >
        <div className="mt-5 flex flex-col gap-3 border-t border-border-hairline pt-4">
          <div className="flex flex-wrap gap-1.5">
            {pillar.stack.map((s) => (
              <span
                key={s}
                className="rounded-full border border-border-hairline bg-background px-2.5 py-1 font-mono text-[11px] text-muted"
              >
                {s}
              </span>
            ))}
          </div>
          <p className="text-xs leading-5 text-accent/90">{pillar.advantage}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
