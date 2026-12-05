"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { home } from "@/content/site-content";
import { cardHover, easeOutExpo } from "@/lib/motion";
import { useMediaQuery } from "@/lib/use-media-query";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";
import { Photo } from "@/components/ui/Photo";

/**
 * Hero photo layout: cobalt 6 cols, a column with a sunflower photo and an ink stat card, then a tomato 3-col photo.
 * Each block pops in tilted on load; the outer photos drift ±40px across the hero's scroll range; hover lifts and tilts.
 */
export function HeroPhotos() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  // Parallax only where the photos sit side by side; stacked on smaller screens it would make them overlap.
  const sideBySide = useMediaQuery("(min-width: 1024px)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yLeft = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const yRight = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const [main, garden, crowd] = home.heroPhotos;

  return (
    <div ref={ref} className="grid grid-cols-1 items-end gap-5 md:grid-cols-2 lg:grid-cols-12">
      <Parallax y={yLeft} enabled={sideBySide && !reduced} className="md:col-span-2 lg:col-span-6">
        <Pop index={0} tilt={-3} hoverTilt={-0.6} reduced={reduced} className="h-[340px] md:h-[440px] lg:h-[520px]">
          <Photo color={main.color} caption={main.caption} height="100%" reveal={false} priority />
        </Pop>
      </Parallax>

      <div className="flex flex-col gap-5 lg:col-span-3">
        <Pop index={1} tilt={2.5} hoverTilt={0.8} reduced={reduced} className="h-[260px] lg:h-[300px]">
          <Photo color={garden.color} caption={garden.caption} height="100%" reveal={false} />
        </Pop>
        <Pop index={2} tilt={-2} hoverTilt={-0.6} reduced={reduced}>
          <div className="flex h-[200px] flex-col justify-between rounded-card bg-ink p-6 text-white">
            <p className="kicker text-sun">{home.heroStat.kicker}</p>
            <p className="font-display text-[26px] leading-[1.05] font-bold tracking-[-0.02em]">{home.heroStat.text}</p>
          </div>
        </Pop>
      </div>

      <Parallax y={yRight} enabled={sideBySide && !reduced} className="lg:col-span-3">
        <Pop index={3} tilt={3.5} hoverTilt={0.8} reduced={reduced} className="h-[300px] md:h-[480px] lg:h-[420px]">
          <Photo color={crowd.color} caption={crowd.caption} height="100%" reveal={false} />
        </Pop>
      </Parallax>
    </div>
  );
}

function Parallax({ y, enabled, className, children }: { y: MotionValue<number>; enabled: boolean; className?: string; children: ReactNode }) {
  return (
    <motion.div className={className} style={enabled ? { y } : { y: 0 }}>
      {children}
    </motion.div>
  );
}

type PopProps = { index: number; tilt: number; hoverTilt: number; reduced: boolean; className?: string; children: ReactNode };

function Pop({ index, tilt, hoverTilt, reduced, className, children }: PopProps) {
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={cn("origin-bottom", className)}
      initial={{ opacity: 0, y: 60, scale: 0.9, rotate: tilt }}
      animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
      transition={{ duration: 1.1, ease: easeOutExpo, delay: 0.55 + index * 0.1 }}
      whileHover={cardHover(hoverTilt)}
    >
      {children}
    </motion.div>
  );
}
