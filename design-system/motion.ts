// Heyday shared motion. Copy to src/lib/motion.ts. Uses the `motion` package (import from "motion/react").
// Every component using these must also check useReducedMotion() and render static content when it returns true.
import type { Transition, Variants } from "motion/react";

export const easeOutExpo: [number, number, number, number] = [0.2, 0.8, 0.2, 1];
export const easePop: [number, number, number, number] = [0.3, 1.6, 0.5, 1];

/** Headline words: each word sits in an overflow-hidden line and rises from 60% below. */
export const wordRise: Variants = {
  hidden: { y: "60%", opacity: 0 },
  show: (i: number = 0) => ({ y: "0%", opacity: 1, transition: { duration: 0.9, ease: easeOutExpo, delay: 0.08 * i } }),
};

/** Generic scroll reveal for sections and cards (use with whileInView, viewport once, amount 0.25). */
export const reveal: Variants = {
  hidden: { y: 40, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.8, ease: easeOutExpo } },
};

/** Parent that staggers its children (cards, grid items, list rows). */
export const stagger = (step = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: step, delayChildren } },
});

/** Fade only, for kicker rows and leads after the headline. */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 1, ease: "easeOut", delay: 0.5 } },
};

/** Sticker / star pop-in: scale from 0.6 and -12° with an overshoot. */
export const popIn: Variants = {
  hidden: { scale: 0.6, rotate: -12, opacity: 0 },
  show: { scale: 1, rotate: 0, opacity: 1, transition: { duration: 0.8, ease: easePop, delay: 0.7 } },
};

/** Photo reveal: a clip-path wipe upward plus a slow scale settle. */
export const photoReveal: Variants = {
  hidden: { clipPath: "inset(100% 0% 0% 0% round 28px)", scale: 1.08 },
  show: { clipPath: "inset(0% 0% 0% 0% round 28px)", scale: 1, transition: { duration: 1.2, ease: easeOutExpo } },
};

/** Card hover: lift and a slight tilt. Alternate the sign of rotate across a row. */
export const cardHover = (tilt = -0.6) => ({ y: -8, rotate: tilt, transition: { duration: 0.45, ease: easeOutExpo } as Transition });

/** Button arrow on hover: rotate -45°. Button itself lifts 2px. */
export const arrowHover = { rotate: -45, transition: { duration: 0.35, ease: easeOutExpo } as Transition };

/** Page transition: content fades/rises in; an ink panel wipes out upward. */
export const pageEnter: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOutExpo } },
};

export const viewportOnce = { once: true, amount: 0.25 } as const;
