"use client";

import { motion } from "motion/react";
import { easeOutExpo } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const LETTERS = "heyday".split("");

/** Giant sunflower "heyday" clipped by the footer's bottom edge; letters rise one by one when scrolled into view. */
export function FooterWordmark() {
  const reduced = usePrefersReducedMotion();
  return (
    <div aria-hidden="true" className="mt-16 overflow-hidden md:mt-[72px]">
      <motion.p
        className="translate-y-[0.08em] text-center font-display text-[min(25vw,380px)] leading-[0.78] font-extrabold tracking-[-0.07em] whitespace-nowrap text-sun"
        initial={reduced ? false : "hidden"}
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
      >
        {LETTERS.map((l, i) => (
          <motion.span
            key={i}
            className="inline-block"
            variants={{ hidden: { y: "100%" }, show: { y: "0%", transition: { duration: 1, ease: easeOutExpo } } }}
          >
            {l}
          </motion.span>
        ))}
      </motion.p>
    </div>
  );
}
