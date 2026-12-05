import type { BrandColor } from "@/content/site-content";

/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Literal class maps so Tailwind can see every brand colour class. */
export const bgColor: Record<BrandColor, string> = {
  tomato: "bg-tomato",
  cobalt: "bg-cobalt",
  sun: "bg-sun",
  mint: "bg-mint",
  blush: "bg-blush",
  ink: "bg-ink",
};

export const textColor: Record<BrandColor, string> = {
  tomato: "text-tomato",
  cobalt: "text-cobalt",
  sun: "text-sun",
  mint: "text-mint",
  blush: "text-blush",
  ink: "text-ink",
};

/** CSS custom property value for a brand colour, for `--c` on photo placeholders. */
export const cssColor = (color: BrandColor) => `var(--color-${color})`;

/** Whether a nav href matches the current path (section pages stay active on their children). */
export const isActivePath = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);
