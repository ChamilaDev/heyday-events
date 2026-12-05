import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type MarqueeProps = {
  children: ReactNode;
  /** Seconds for one full loop. 32 for the client marquee, 48 for add-ons. */
  speed?: number;
  direction?: "left" | "right";
  pauseOnHover?: boolean;
  /** Gap between items, in px. */
  gap?: number;
  className?: string;
  /** Accessible label for the strip. */
  label?: string;
};

/**
 * Seamless CSS-keyframe loop: the content is rendered twice and both copies slide by 100% of their width.
 * Under reduced motion the global rule stops the animation and the duplicate copy is hidden.
 */
export function Marquee({ children, speed = 32, direction = "left", pauseOnHover = true, gap = 48, className, label }: MarqueeProps) {
  const trackStyle = {
    gap,
    paddingRight: gap,
    animationDuration: `${speed}s`,
    animationDirection: direction === "right" ? "reverse" : "normal",
  } satisfies CSSProperties;

  const track = cn(
    "flex flex-none items-center animate-marquee will-change-transform",
    pauseOnHover && "group-hover:[animation-play-state:paused]",
  );

  return (
    <div className={cn("group flex overflow-hidden whitespace-nowrap", className)} role={label ? "region" : undefined} aria-label={label}>
      <div className={track} style={trackStyle}>
        {children}
      </div>
      <div className={cn(track, "motion-reduce:hidden")} style={trackStyle} aria-hidden="true">
        {children}
      </div>
    </div>
  );
}
