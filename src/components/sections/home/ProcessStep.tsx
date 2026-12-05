"use client";

import { motion } from "motion/react";
import { easeOutExpo } from "@/lib/motion";

/** Step number that slides in from −20px as its parent RevealItem rises (inherits the group's variants). */
export function StepNumber({ children, className }: { children: string; className?: string }) {
  return (
    <motion.p
      className={className}
      variants={{ hidden: { x: -20, opacity: 0 }, show: { x: 0, opacity: 1, transition: { duration: 0.8, ease: easeOutExpo, delay: 0.1 } } }}
    >
      {children}
    </motion.p>
  );
}
