"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { automationNodes } from "@/data/automation";
import { cn } from "@/lib/utils";

export function WorkflowVisualizer() {
  const [activeId, setActiveId] = useState(automationNodes[0].id);
  const active = automationNodes.find((n) => n.id === activeId)!;

  return (
    <Section id="ai-automation">
      <SectionHeading
        eyebrow="AI Automation & Workflow Engineering"
        title="A production workflow, node by node."
        description="Data flows through the pipeline continuously — click any node to inspect its payload state."
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col gap-3">
          {automationNodes.map((node, i) => (
            <div key={node.id} className="flex items-stretch gap-3">
              <div className="flex flex-col items-center">
                <div className="relative flex h-2.5 w-2.5 items-center justify-center">
                  <motion.span
                    className="absolute h-2.5 w-2.5 rounded-full border border-accent/50"
                    initial={{ opacity: 0.6, scale: 1 }}
                    animate={{ opacity: 0, scale: 2.4 }}
                    transition={{ duration: 1.8, ease: "easeOut", repeat: Infinity, delay: i * 0.35 }}
                  />
                  <span
                    className={cn(
                      "relative z-10 h-2.5 w-2.5 shrink-0 rounded-full border transition-colors duration-300",
                      activeId === node.id
                        ? "border-accent bg-accent"
                        : "border-border-hairline-strong bg-background"
                    )}
                    style={activeId === node.id ? { boxShadow: "0 0 10px var(--accent)" } : undefined}
                  />
                </div>
                {i < automationNodes.length - 1 && (
                  <div className="relative my-1 w-px flex-1 overflow-hidden bg-border-hairline">
                    <motion.span
                      className="absolute left-1/2 h-6 w-px -translate-x-1/2"
                      style={{
                        background: "linear-gradient(to bottom, transparent, var(--accent), transparent)",
                      }}
                      initial={{ top: "-25%" }}
                      animate={{ top: "125%" }}
                      transition={{
                        duration: 1.3,
                        ease: "easeInOut",
                        repeat: Infinity,
                        repeatDelay: 0.5,
                        delay: i * 0.35,
                      }}
                    />
                  </div>
                )}
              </div>

              <button
                onClick={() => setActiveId(node.id)}
                className={cn(
                  "mb-3 flex-1 rounded-xl border px-5 py-4 text-left transition-colors duration-300",
                  activeId === node.id
                    ? "border-accent/50 bg-accent/10"
                    : "border-border-hairline bg-surface/60 hover:border-border-hairline-strong"
                )}
              >
                <p className="text-sm font-medium text-foreground">{node.title}</p>
                <p className="mt-1 text-xs text-muted">{node.subtitle}</p>
              </button>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-border-hairline bg-surface/70 p-6">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
            <span className="ml-2 font-mono text-xs text-muted">payload.json</span>
          </div>
          <motion.pre
            key={active.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-x-auto font-mono text-sm leading-6 text-accent/90"
          >
            {active.payload}
          </motion.pre>
        </div>
      </div>
    </Section>
  );
}
