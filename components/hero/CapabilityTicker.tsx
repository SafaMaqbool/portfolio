"use client";

import { motion } from "framer-motion";
import { capabilityBadges } from "@/data/services";

export function CapabilityTicker() {
  const loop = [...capabilityBadges, ...capabilityBadges];

  return (
    <div className="relative w-full overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <motion.div
        className="flex w-max gap-8 font-mono text-sm text-muted"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 22, ease: "linear", repeat: Infinity }}
      >
        {loop.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-2 whitespace-nowrap">
            <span className="h-1 w-1 rounded-full bg-accent/70" />
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
