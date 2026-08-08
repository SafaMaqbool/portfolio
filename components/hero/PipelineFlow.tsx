"use client";

import { motion } from "framer-motion";
import { Lightbulb, Network, Layers, ShieldCheck, Bot, Cloud } from "lucide-react";
import { pipelineStages } from "@/data/services";
import { viewportOnce } from "@/lib/animations";

const icons = [Lightbulb, Network, Layers, ShieldCheck, Bot, Cloud];

const points = pipelineStages.map((stage, i) => ({
  stage,
  icon: icons[i],
  x: i % 2 === 0 ? 20 : 80,
  y: 8 + i * (84 / (pipelineStages.length - 1)),
}));

const pathD = `M ${points.map((p) => `${p.x} ${p.y}`).join(" L ")}`;
const xs = points.map((p) => `${p.x}%`);
const ys = points.map((p) => `${p.y}%`);

export function PipelineFlow() {
  return (
    <div className="w-full rounded-2xl border border-border-hairline bg-surface/60 p-4 sm:p-8">
      <div className="relative mx-auto h-[520px] max-w-md sm:h-[460px]">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full overflow-visible"
        >
          <motion.path
            d={pathD}
            vectorEffect="non-scaling-stroke"
            fill="none"
            stroke="var(--border-hairline-strong)"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={viewportOnce}
            transition={{ duration: 1.4, ease: "easeInOut" }}
          />
        </svg>

        <motion.div
          className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background: "var(--accent)",
            boxShadow: "0 0 16px 4px var(--accent)",
          }}
          animate={{ left: xs, top: ys }}
          transition={{ duration: 7, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.6 }}
        />

        {points.map((point, i) => {
          const Icon = point.icon;
          return (
            <motion.div
              key={point.stage}
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={viewportOnce}
              transition={{ duration: 0.4, delay: i * 0.15 }}
              className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2"
              style={{ left: `${point.x}%`, top: `${point.y}%` }}
            >
              <div className="relative flex h-11 w-11 items-center justify-center">
                <motion.span
                  className="absolute h-11 w-11 rounded-full border border-accent/50"
                  initial={{ opacity: 0.5, scale: 1 }}
                  animate={{ opacity: 0, scale: 1.7 }}
                  transition={{ duration: 2, ease: "easeOut", repeat: Infinity, delay: i * 0.3 }}
                />
                <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-accent/60 bg-background text-accent shadow-[0_0_18px_rgba(6,182,212,0.4)]">
                  <Icon size={18} strokeWidth={1.75} />
                </div>
              </div>
              <div className="flex items-center gap-1.5 rounded-full border border-border-hairline-strong bg-background px-3 py-1 font-mono text-[11px] whitespace-nowrap text-muted sm:text-xs">
                <span className="text-accent/70">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-foreground">{point.stage}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
