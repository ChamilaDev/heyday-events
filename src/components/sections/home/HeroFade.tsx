"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { fadeIn } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

/** On-load fade (1s, 0.5s delay) for the hero kicker row, lead and buttons. */
export function HeroFade({ children, className }: { children: ReactNode; className?: string }) {
  const reduced = usePrefersReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <motion.div className={className} variants={fadeIn} initial="hidden" animate="show">
      {children}
    </motion.div>
  );
}
