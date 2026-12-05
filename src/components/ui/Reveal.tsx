"use client";

import type { ReactNode } from "react";
import { motion, type Variants } from "motion/react";
import { easeOutExpo, reveal, stagger, viewportOnce } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const delayedReveal = (delay: number): Variants => ({
  hidden: reveal.hidden,
  show: { y: 0, opacity: 1, transition: { duration: 0.8, ease: easeOutExpo, delay } },
});

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds before the reveal starts once in view. */
  delay?: number;
  as?: "div" | "section" | "ul" | "ol" | "li" | "p" | "article";
};

/** Fades and rises its children 40px when 25% of it scrolls into view (once). Static under reduced motion. */
export function Reveal({ children, className, delay = 0, as = "div" }: RevealProps) {
  const reduced = usePrefersReducedMotion();
  if (reduced) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }
  const M = motion[as];
  return (
    <M
      className={className}
      variants={delay ? delayedReveal(delay) : reveal}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
    >
      {children}
    </M>
  );
}

type RevealGroupProps = RevealProps & {
  /** Seconds between children (0.08 for card grids, 0.12 for process steps). */
  step?: number;
};

/** Parent for card grids: its RevealItem children rise one after another when the group scrolls into view. */
export function RevealGroup({ children, className, delay = 0, step = 0.08, as = "div" }: RevealGroupProps) {
  const reduced = usePrefersReducedMotion();
  if (reduced) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }
  const M = motion[as];
  return (
    <M className={className} variants={stagger(step, delay)} initial="hidden" whileInView="show" viewport={viewportOnce}>
      {children}
    </M>
  );
}

/** One staggered child of a RevealGroup. */
export function RevealItem({ children, className, as = "div" }: Omit<RevealProps, "delay">) {
  const reduced = usePrefersReducedMotion();
  if (reduced) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }
  const M = motion[as];
  return (
    <M className={className} variants={reveal}>
      {children}
    </M>
  );
}
