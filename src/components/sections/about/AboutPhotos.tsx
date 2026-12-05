"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { about } from "@/content/site-content";
import { useMediaQuery } from "@/lib/use-media-query";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { Photo } from "@/components/ui/Photo";

/** Two photos (8 + 4 cols), tilted in opposite directions, drifting against each other as the page scrolls. */
export function AboutPhotos() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const sideBySide = useMediaQuery("(min-width: 768px)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yWide = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const yTall = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const parallax = sideBySide && !reduced;
  const [wide, tall] = about.photos;

  return (
    <div ref={ref} className="grid grid-cols-1 gap-5 md:grid-cols-12">
      <motion.div className="md:col-span-8" style={parallax ? { y: yWide } : { y: 0 }}>
        <div className="h-[320px] -rotate-[1.2deg] md:h-[440px] lg:h-[560px]">
          <Photo color={wide.color} caption={wide.caption} height="100%" priority />
        </div>
      </motion.div>
      <motion.div className="md:col-span-4" style={parallax ? { y: yTall } : { y: 0 }}>
        <div className="h-[320px] rotate-[1.8deg] md:h-[440px] lg:h-[560px]">
          <Photo color={tall.color} caption={tall.caption} height="100%" />
        </div>
      </motion.div>
    </div>
  );
}
