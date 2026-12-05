"use client";

import { useId } from "react";
import { motion } from "motion/react";
import { site } from "@/content/site-content";
import { popIn } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";
import { StarMark } from "./StarMark";

type StickerProps = {
  /** Text that runs round the circle. End it with a separator so the loop reads cleanly. */
  text?: string;
  variant?: "sun" | "ink";
  size?: number;
  /** Seconds per turn. */
  duration?: number;
  /** Pop in on load (scale 0.6 → 1, −12° → 0, overshoot) before spinning. */
  pop?: boolean;
  className?: string;
};

const R = 74;
const CIRCUMFERENCE = 2 * Math.PI * R;

const styles = {
  sun: { circle: "fill-sun", text: "fill-ink", star: "ink" },
  ink: { circle: "fill-ink", text: "fill-sun", star: "tomato" },
} as const;

/** Round badge with text on a circular path and a star in the middle. The ring spins; the star stays put. */
export function Sticker({ text = site.sticker, variant = "sun", size = 168, duration = 20, pop = true, className }: StickerProps) {
  const pathId = `sticker-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const reduced = usePrefersReducedMotion();
  const s = styles[variant];

  const badge = (
    <>
      <svg viewBox="0 0 200 200" width={size} height={size} className="animate-spin-slow" style={{ animationDuration: `${duration}s` }} aria-hidden="true">
        <defs>
          <path id={pathId} d={`M100,100 m-${R},0 a${R},${R} 0 1,1 ${R * 2},0 a${R},${R} 0 1,1 -${R * 2},0`} />
        </defs>
        <circle cx="100" cy="100" r="98" className={s.circle} />
        <text className={cn("font-display font-bold", s.text)} fontSize="19" letterSpacing="3">
          <textPath href={`#${pathId}`} textLength={CIRCUMFERENCE} lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <StarMark color={s.star} size={size * 0.26} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
    </>
  );

  const classes = cn("relative inline-block shrink-0", className);
  const label = text.replace(/[·\s]+$/, "").replace(/\s*·\s*/g, ", ");

  if (!pop || reduced) {
    return (
      <div role="img" aria-label={label} className={classes} style={{ width: size, height: size }}>
        {badge}
      </div>
    );
  }

  return (
    <motion.div role="img" aria-label={label} className={classes} style={{ width: size, height: size }} variants={popIn} initial="hidden" animate="show">
      {badge}
    </motion.div>
  );
}
