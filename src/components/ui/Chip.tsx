import type { ComponentPropsWithoutRef, ReactNode } from "react";
import type { BrandColor } from "@/content/site-content";
import { bgColor, cn } from "@/lib/utils";

export type ChipVariant = "outline" | "night" | "white";

type ChipProps = {
  variant?: ChipVariant;
  /** Small colour dot before the label. */
  dot?: BrandColor;
  /** Optional count shown after the label (filter chips). */
  count?: number;
  /** Selected (ink) style. With onClick it is a toggle <button> with aria-pressed; without, a highlighted tag. */
  active?: boolean;
  className?: string;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<"button">, "children" | "className">;

const base = {
  outline: "text-ink shadow-[inset_0_0_0_1.5px_var(--color-ink)]",
  night: "text-white shadow-[inset_0_0_0_1.5px_var(--color-night-line)]",
  white: "bg-white text-ink",
} satisfies Record<ChipVariant, string>;

const activeStyles = {
  outline: "bg-ink text-white",
  night: "bg-white text-ink shadow-none",
  white: "bg-ink text-white",
} satisfies Record<ChipVariant, string>;

const hoverStyles = {
  outline: "hover:bg-ink hover:text-white",
  night: "hover:bg-white hover:text-ink",
  white: "hover:bg-ink hover:text-white",
} satisfies Record<ChipVariant, string>;

/** Pill tag (h 40, 15px/600). Static <span> by default; an interactive filter toggle when `onClick` is set. */
export function Chip({ variant = "outline", dot, count, active, className, children, onClick, ...rest }: ChipProps) {
  // Only onClick makes it a button; `active` alone just shows the selected style (e.g. a highlighted tag).
  const interactive = onClick !== undefined;

  const classes = cn(
    "inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full px-[18px] text-[15px] font-semibold",
    active ? activeStyles[variant] : base[variant],
    interactive && "cursor-pointer transition-[background-color,color,scale] duration-200 active:scale-[0.97]",
    interactive && !active && hoverStyles[variant],
    className,
  );

  const content = (
    <>
      {dot && <span aria-hidden="true" className={cn("size-2 shrink-0 rounded-full", bgColor[dot])} />}
      <span>{children}</span>
      {count !== undefined && <span className="tabular-nums opacity-60">{count}</span>}
    </>
  );

  if (!interactive) return <span className={classes}>{content}</span>;

  return (
    <button type="button" aria-pressed={active ?? false} onClick={onClick} className={classes} {...rest}>
      {content}
    </button>
  );
}
