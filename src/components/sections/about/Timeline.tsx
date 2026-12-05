"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { about, type BrandColor } from "@/content/site-content";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { bgColor, cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeadline } from "@/components/ui/SplitHeadline";

// Sunflower is too light as text on paper, so 2020 uses sun-deep (as in the reference).
const yearColor: Record<BrandColor, string> = {
  tomato: "text-tomato",
  cobalt: "text-cobalt",
  sun: "text-sun-deep",
  mint: "text-ink",
  blush: "text-ink",
  ink: "text-ink",
};

/**
 * "A short, loud history": an ink line draws itself down the timeline as you scroll,
 * and each year row reveals on its own as it comes into view.
 */
export function Timeline() {
  const listRef = useRef<HTMLOListElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 80%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const { before, accent, after } = about.timelineHeading;

  return (
    <section className="pt-12 pb-24 md:pt-20 md:pb-[140px]">
      <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SplitHeadline
            as="h2"
            trigger="view"
            className="text-lg-display lg:sticky lg:top-32"
            text={[before, { text: accent, accent: "serif" }, after]}
          />
        </div>

        <ol ref={listRef} className="relative border-t-[1.5px] border-ink pl-8 md:pl-10 lg:col-span-7">
          {/* Track + the line that draws itself (scaleY only). */}
          <span aria-hidden="true" className="absolute top-0 bottom-0 left-[5px] w-[1.5px] bg-line" />
          <motion.span
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-[5px] w-[1.5px] origin-top bg-ink"
            style={{ scaleY: reduced ? 1 : scaleY }}
          />
          {about.timeline.map((item) => (
            <li key={item.year} className="relative border-b-[1.5px] border-ink">
              <span
                aria-hidden="true"
                className={cn("absolute top-[34px] -left-8 size-3 rounded-full ring-4 ring-paper md:-left-10", bgColor[item.color])}
              />
              <Reveal className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-[120px_1fr] sm:gap-6">
                <p className={cn("font-display text-[32px] leading-none font-extrabold", yearColor[item.color])}>{item.year}</p>
                <p>
                  <b>{item.title}</b> {item.text}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
