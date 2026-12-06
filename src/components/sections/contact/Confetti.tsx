"use client";

import { motion } from "motion/react";
import { StarMark } from "@/components/ui/StarMark";
import { bgColor, cn } from "@/lib/utils";
import type { BrandColor } from "@/content/site-content";

const COLORS: Array<BrandColor | "white"> = ["tomato", "cobalt", "sun", "ink", "blush", "white"];
const SHAPES = ["dot", "square", "bar", "star"] as const;
const COUNT = 30;

/** Deterministic 0–1 noise so every burst looks the same (no Math.random in render). */
const rand = (n: number) => {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

const pieces = Array.from({ length: COUNT }, (_, i) => {
  const angle = -Math.PI / 2 + (rand(i + 1) - 0.5) * Math.PI * 1.6; // mostly upwards, fanned out
  const distance = 110 + rand(i + 7) * 230;
  return {
    color: COLORS[i % COLORS.length],
    shape: SHAPES[Math.floor(rand(i + 3) * SHAPES.length)],
    dx: Math.cos(angle) * distance,
    dy: Math.sin(angle) * distance,
    fall: 90 + rand(i + 11) * 120,
    spin: (rand(i + 5) - 0.5) * 720,
    size: 8 + rand(i + 13) * 8,
    delay: rand(i + 17) * 0.12,
    duration: 1.4 + rand(i + 19) * 0.6,
  };
});

/** A one-off burst of small brand-colour shapes from the parent's origin point. Transform + opacity only. */
export function Confetti({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("pointer-events-none absolute", className)}>
      {pieces.map((p, i) => (
        <motion.span
          key={i}
          className="absolute top-0 left-0 block"
          initial={{ x: 0, y: 0, rotate: 0, opacity: 1, scale: 0.4 }}
          animate={{ x: [0, p.dx, p.dx * 1.08], y: [0, p.dy, p.dy + p.fall], rotate: [0, p.spin * 0.6, p.spin], opacity: [1, 1, 0], scale: [0.4, 1, 1] }}
          transition={{ duration: p.duration, delay: p.delay, ease: "easeOut", times: [0, 0.55, 1] }}
        >
          {p.shape === "star" ? (
            <StarMark color={p.color === "white" ? "white" : p.color} size={p.size + 4} />
          ) : (
            <span
              className={cn(
                "block",
                p.color === "white" ? "bg-white" : bgColor[p.color],
                p.shape === "dot" && "rounded-full",
                p.shape === "bar" && "rounded-full",
              )}
              style={{ width: p.shape === "bar" ? p.size * 1.8 : p.size, height: p.shape === "bar" ? p.size * 0.5 : p.size }}
            />
          )}
        </motion.span>
      ))}
    </span>
  );
}
