"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { pageEnter } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

/**
 * Re-mounts on every navigation, so each page fades and rises in 24px (0.6s).
 * Under reduced motion it jumps straight to the final state (same element, so the page is never remounted).
 */
export default function Template({ children }: { children: ReactNode }) {
  const reduced = usePrefersReducedMotion();
  return (
    <motion.div
      variants={pageEnter}
      initial="hidden"
      animate={reduced ? { opacity: 1, y: 0, transition: { duration: 0 } } : "show"}
    >
      {children}
    </motion.div>
  );
}
