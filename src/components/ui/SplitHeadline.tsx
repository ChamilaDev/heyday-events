"use client";

import Image from "next/image";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { motion } from "motion/react";
import type { BrandColor } from "@/content/site-content";
import photoManifest from "@/content/photo-manifest.json";
import { viewportOnce, wordRise } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn, cssColor, textColor } from "@/lib/utils";

/**
 * A piece of a headline:
 * - a plain string (split into words; "\n" forces a line break)
 * - an accent: `serif` = Instrument Serif italic (optionally coloured), `highlight` = sunflower marker behind ink text
 * - an inline pill (decorative), as in the Home hero: a brand colour, filled with a photo when `photo` names a
 *   caption that has a stock image (see Photo); the colour shows until it loads
 */
export type HeadlinePart =
  | string
  | { text: string; accent: "serif" | "highlight"; color?: BrandColor }
  | { pill: BrandColor; photo?: string };

const manifest: Partial<Record<string, { src: string }>> = photoManifest;

type SplitHeadlineProps = {
  text: string | HeadlinePart[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  /** "load" for page heroes, "view" for section headings further down. */
  trigger?: "load" | "view";
  /** Seconds before the first word rises. */
  delay?: number;
};

type Unit =
  | { kind: "word"; text: string; accent?: "serif" | "highlight"; color?: BrandColor }
  | { kind: "pill"; color: BrandColor; src?: string }
  | { kind: "break" };

const STEP = 0.08; // matches wordRise's per-word stagger

function toUnits(text: string | HeadlinePart[]): Unit[] {
  const parts = typeof text === "string" ? [text] : text;
  const units: Unit[] = [];
  for (const part of parts) {
    if (typeof part === "string") {
      part.split("\n").forEach((line, i) => {
        if (i > 0) units.push({ kind: "break" });
        for (const word of line.split(/\s+/).filter(Boolean)) units.push({ kind: "word", text: word });
      });
    } else if ("pill" in part) {
      units.push({ kind: "pill", color: part.pill, src: part.photo ? manifest[part.photo]?.src : undefined });
    } else {
      // An accent stays one unit so a highlight reads as a single continuous mark.
      units.push({ kind: "word", text: part.text, accent: part.accent, color: part.color });
    }
  }
  return units;
}

function unitClass(unit: Exclude<Unit, { kind: "break" }>): string | undefined {
  if (unit.kind === "pill") return "photo-ph relative inline-block h-[0.74em] w-[1.9em] overflow-hidden rounded-full align-[0.02em]";
  if (unit.accent === "serif") return cn("serif-accent inline-block", unit.color && textColor[unit.color]);
  if (unit.accent === "highlight") return "inline-block rounded-[0.12em] bg-sun px-[0.12em] text-ink";
  return "inline-block";
}

/**
 * Headline split into words; each word rises from 60% below inside an overflow-hidden mask, 80ms apart.
 * Under reduced motion the words are simply there.
 */
export function SplitHeadline({ text, as = "h2", className, trigger = "load", delay = 0 }: SplitHeadlineProps) {
  const reduced = usePrefersReducedMotion();
  const units = toUnits(text);
  const offset = delay / STEP;

  let index = 0;
  const children: ReactNode[] = [];
  units.forEach((unit, i) => {
    if (unit.kind === "break") {
      children.push(<br key={`br-${i}`} />);
      return;
    }
    const prev = units[i - 1];
    const needsSpace = i > 0 && prev.kind !== "break" && !(unit.kind === "word" && /^[.,!?;:]/.test(unit.text));
    const style = unit.kind === "pill" ? ({ "--c": cssColor(unit.color) } as CSSProperties) : undefined;
    const content =
      unit.kind === "word" ? unit.text : unit.src ? <Image src={unit.src} alt="" fill sizes="240px" priority className="object-cover" /> : null;
    const isSerif = unit.kind === "word" && unit.accent === "serif";

    children.push(
      <Fragment key={i}>
        {needsSpace && " "}
        <span
          className={cn(
            "inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom",
            // Italic glyphs overhang to the right; give them room inside the mask.
            isSerif && "pr-[0.08em] -mr-[0.08em]",
          )}
          aria-hidden={unit.kind === "pill" ? true : undefined}
        >
          {reduced ? (
            <span className={unitClass(unit)} style={style}>
              {content}
            </span>
          ) : (
            <motion.span className={unitClass(unit)} style={style} variants={wordRise} custom={index + offset}>
              {content}
            </motion.span>
          )}
        </span>
      </Fragment>,
    );
    index += 1;
  });

  if (reduced) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  const M = motion[as];
  const play = trigger === "load" ? { animate: "show" } : { whileInView: "show", viewport: viewportOnce };
  return (
    <M className={className} initial="hidden" {...play}>
      {children}
    </M>
  );
}
