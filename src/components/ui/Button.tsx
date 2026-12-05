import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "ink" | "tomato" | "paper" | "outline";
export type ButtonSize = "sm" | "md" | "lg";

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Show the round arrow badge. Defaults to true except for `outline`. */
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

type LinkProps = CommonProps & { href: string } & Omit<ComponentPropsWithoutRef<typeof Link>, keyof CommonProps | "href">;
type NativeButtonProps = CommonProps & { href?: never } & Omit<ComponentPropsWithoutRef<"button">, keyof CommonProps>;
export type ButtonProps = LinkProps | NativeButtonProps;

const variants: Record<ButtonVariant, { button: string; badge: string }> = {
  ink: { button: "bg-ink text-white", badge: "bg-sun text-ink" },
  tomato: { button: "bg-tomato text-ink", badge: "bg-ink text-white" },
  paper: { button: "bg-paper text-ink", badge: "bg-tomato text-ink" },
  outline: { button: "bg-transparent text-current shadow-[inset_0_0_0_1.5px_currentColor]", badge: "bg-ink text-white" },
};

const sizes: Record<ButtonSize, { button: string; withBadge: string; noBadge: string; badge: string; icon: number }> = {
  sm: { button: "h-12 text-[15px]", withBadge: "pl-[22px] pr-2", noBadge: "px-[22px]", badge: "size-8", icon: 14 },
  md: { button: "h-[52px] md:h-14 text-base", withBadge: "pl-[26px] pr-2.5", noBadge: "px-[26px]", badge: "size-[38px]", icon: 16 },
  lg: { button: "h-14 md:h-16 text-lg", withBadge: "pl-8 pr-2.5", noBadge: "px-8", badge: "size-11", icon: 18 },
};

export function ArrowIcon({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/**
 * Pill button with a round arrow badge. Renders a next/link when `href` is given, otherwise a <button>.
 * Hover: lifts 2px and the badge rotates −45°. Press: scales to 0.97. CSS only, so reduced motion turns it off.
 */
export function Button(props: ButtonProps) {
  const { variant = "ink", size = "md", arrow, className, children } = props;
  const showArrow = arrow ?? variant !== "outline";
  const v = variants[variant];
  const s = sizes[size];

  const classes = cn(
    "group inline-flex items-center gap-3 whitespace-nowrap rounded-full font-semibold select-none cursor-pointer",
    "transition-[translate,scale,background-color] duration-250 ease-out-expo",
    "hover:-translate-y-0.5 active:scale-[0.97]",
    "disabled:pointer-events-none disabled:opacity-50",
    v.button,
    s.button,
    showArrow ? s.withBadge : s.noBadge,
    className,
  );

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <span
          className={cn(
            "inline-flex shrink-0 items-center justify-center rounded-full",
            "transition-[rotate] duration-350 ease-out-expo group-hover:-rotate-45",
            v.badge,
            s.badge,
          )}
        >
          <ArrowIcon size={s.icon} />
        </span>
      )}
    </>
  );

  if (props.href !== undefined) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { variant: _v, size: _s, arrow: _a, className: _c, children: _ch, ...rest } = props;
    return (
      <Link {...rest} className={classes}>
        {content}
      </Link>
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { variant: _v, size: _s, arrow: _a, className: _c, children: _ch, href: _h, ...rest } = props;
  return (
    <button type="button" {...rest} className={classes}>
      {content}
    </button>
  );
}
