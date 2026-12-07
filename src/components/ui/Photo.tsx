"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { motion, type Variants } from "motion/react";
import type { BrandColor } from "@/content/site-content";
import photoManifest from "@/content/photo-manifest.json";
import { easeOutExpo, viewportOnce } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn, cssColor } from "@/lib/utils";

export type PhotoRounded = "inner" | "card" | "panel" | "band" | "pill" | "none";

type PhotoProps = {
  /** Brand colour, or "shade": a translucent ink tint that darkens whatever colour sits behind it. */
  color?: BrandColor | "shade";
  /** Which shot belongs here. Shown on the placeholder chip; used as alt text when `alt` is missing. */
  caption: string;
  /** CSS aspect ratio such as "4/3" or "16/9". Use `height` instead for fixed-height frames. */
  aspect?: string;
  height?: number | string;
  rounded?: PhotoRounded;
  /** Real image. When set, renders next/image (object-cover) in the same frame. */
  src?: string;
  alt?: string;
  sizes?: string;
  priority?: boolean;
  /** Clip-path wipe upward + scale settle when scrolled into view. */
  reveal?: boolean;
  /** Show the caption chip on the placeholder. Turn off for tiny frames such as avatars. */
  showCaption?: boolean;
  className?: string;
};

const radius: Record<PhotoRounded, { className: string; clip: string }> = {
  inner: { className: "rounded-[20px]", clip: "20px" }, // photos nested inside a padded card
  card: { className: "rounded-card", clip: "28px" },
  panel: { className: "rounded-panel", clip: "36px" },
  band: { className: "rounded-band", clip: "48px" },
  pill: { className: "rounded-full", clip: "999px" },
  none: { className: "rounded-none", clip: "0px" },
};

const wipe = (round: string): Variants => ({
  hidden: { clipPath: `inset(100% 0% 0% 0% round ${round})` },
  show: { clipPath: `inset(0% 0% 0% 0% round ${round})`, transition: { duration: 1.2, ease: easeOutExpo } },
});

const settle: Variants = {
  hidden: { scale: 1.08 },
  show: { scale: 1, transition: { duration: 1.2, ease: easeOutExpo } },
};

type ManifestEntry = { src: string; alt: string; position?: string };
const manifest: Partial<Record<string, ManifestEntry>> = photoManifest;

/**
 * Photo frame. Without `src` it is a brand-colour placeholder (diagonal stripes + grain) with a caption chip;
 * with `src` the same frame holds a next/image, so swapping in real photography changes no layout.
 */
export function Photo({
  color = "cobalt",
  caption,
  aspect,
  height,
  rounded = "card",
  src,
  alt,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority,
  reveal = true,
  showCaption = true,
  className,
}: PhotoProps) {
  const reduced = usePrefersReducedMotion();
  const r = radius[rounded];
  // Stock stand-ins from `npm run photos` fill any slot without an explicit src, matched by caption.
  const stock = src ? undefined : manifest[caption];
  const imageSrc = src ?? stock?.src;
  const imageAlt = alt ?? stock?.alt ?? caption;
  const animated = reveal && !reduced;

  const frameStyle = {
    aspectRatio: height === undefined ? (aspect ?? "4/3") : undefined,
    height,
    "--c": color === "shade" ? "color-mix(in srgb, var(--color-ink) 18%, transparent)" : cssColor(color),
  } as CSSProperties;

  const inner = imageSrc ? (
    <Image src={imageSrc} alt={imageAlt} fill sizes={sizes} priority={priority} className="object-cover" style={stock?.position ? { objectPosition: stock.position } : undefined} />
  ) : (
    <>
      <span className="photo-ph photo-grain absolute inset-0" role="img" aria-label={alt ?? `Placeholder: ${caption}`} />
      {showCaption && (
      <span className="absolute bottom-4 left-4 right-4 flex" aria-hidden="true">
        <span className="inline-flex max-w-full items-center gap-2 rounded-full bg-ink/82 px-3.5 py-2 text-[12.5px] font-semibold leading-tight tracking-[0.02em] text-white">
          <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-sun" />
          <span className="truncate">Photo · {caption}</span>
        </span>
      </span>
      )}
    </>
  );

  const frameClass = cn("relative block w-full overflow-hidden", r.className, className);

  if (!animated) {
    return (
      <span className={frameClass} style={frameStyle}>
        {inner}
      </span>
    );
  }

  return (
    // The in-view trigger sits on the unclipped frame: a fully clipped element never reports as visible.
    <motion.span className={frameClass} style={frameStyle} initial="hidden" whileInView="show" viewport={viewportOnce}>
      <motion.span className="absolute inset-0 block" variants={wipe(r.clip)}>
        <motion.span className="absolute inset-0 block" variants={settle}>
          {inner}
        </motion.span>
      </motion.span>
    </motion.span>
  );
}
