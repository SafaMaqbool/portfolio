"use client";

import { motion } from "framer-motion";
import { ArrowRight, Compass } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";
import { PipelineFlow } from "./PipelineFlow";
import { CapabilityTicker } from "./CapabilityTicker";

export function Hero() {
  return (
    <section id="overview" className="bg-grid relative overflow-hidden px-6 pt-20 pb-24 sm:px-10 lg:px-16">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px]"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 0%, rgba(6,182,212,0.14) 0%, rgba(7,9,14,0) 70%)",
        }}
      />
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={stagger(0.12)}
        className="relative mx-auto flex max-w-4xl flex-col items-center gap-8 text-center"
      >
        <motion.div variants={fadeUp}>
          <Badge>Solution Architect • Full-Stack Engineer • AI &amp; DevOps</Badge>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl"
        >
          I Architect, Build &amp; Secure{" "}
          <span className="text-gradient">Digital Products That Scale.</span>
        </motion.h1>

        <motion.p variants={fadeUp} className="max-w-2xl text-lg leading-8 text-muted">
          Full-stack web &amp; mobile development, cloud infrastructure, OWASP-conscious
          security, and AI workflow automation built for modern enterprises.
        </motion.p>

        <motion.div variants={fadeUp} className="flex flex-col gap-4 sm:flex-row">
          <Button href="#contact">
            Start a Project <ArrowRight size={16} />
          </Button>
          <Button href="#architecture" variant="secondary">
            <Compass size={16} /> Explore Systems Architecture
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={fadeUp}
        className="relative mx-auto mt-16 flex max-w-4xl flex-col gap-8"
      >
        <PipelineFlow />
        <CapabilityTicker />
      </motion.div>
    </section>
  );
}
