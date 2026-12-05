import type { CSSProperties } from "react";
import type { BrandColor } from "@/content/site-content";
import { cn, textColor } from "@/lib/utils";

export const STAR_PATH = "M20 0l4 13 13-4-9 11 9 11-13-4-4 13-4-13-13 4 9-11-9-11 13 4z";

type StarMarkProps = {
  color?: BrandColor | "white" | "current";
  size?: number;
  /** Spin continuously. Pass a number for seconds per turn (default 12s, the nav logo speed). */
  spin?: boolean | number;
  /** Accessible name. Without it the star is decorative. */
  title?: string;
  className?: string;
  style?: CSSProperties;
};

/** Heyday's 8-point star. Fills with currentColor so it can also inherit text colour. */
export function StarMark({ color = "tomato", size = 40, spin = false, title, className, style }: StarMarkProps) {
  const seconds = typeof spin === "number" ? spin : 12;
  const colorClass = color === "current" ? undefined : color === "white" ? "text-white" : textColor[color];

  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={cn("shrink-0", colorClass, spin !== false && "animate-spin-slow", className)}
      style={spin !== false ? { animationDuration: `${seconds}s`, ...style } : style}
    >
      <path d={STAR_PATH} fill="currentColor" />
    </svg>
  );
}
