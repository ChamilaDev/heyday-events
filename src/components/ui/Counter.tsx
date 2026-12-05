"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { animate, useInView } from "motion/react";
import { easeOutExpo } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

type CounterProps = {
  value: number;
  decimals?: number;
  /** Static text after the number, e.g. "%" or "M". */
  suffix?: string;
  prefix?: string;
  /** Seconds. */
  duration?: number;
  className?: string;
};

const format = (n: number, decimals: number) =>
  n.toLocaleString("en-GB", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

/**
 * Counts up from 0 to `value` the first time it scrolls into view (1.6s, eases out).
 * The server renders the final value; screen readers always get the final value.
 */
export function Counter({ value, decimals = 0, suffix = "", prefix = "", duration = 1.6, className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduced = usePrefersReducedMotion();
  const final = format(value, decimals);

  // Before first paint, wind the number back to 0 so it can count up.
  useLayoutEffect(() => {
    if (!ref.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    ref.current.textContent = format(0, decimals);
  }, [decimals]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced) {
      el.textContent = final;
      return;
    }
    if (!inView) return;
    const controls = animate(0, value, {
      duration,
      ease: easeOutExpo,
      onUpdate: (n) => {
        el.textContent = format(n, decimals);
      },
    });
    return () => controls.stop();
  }, [inView, reduced, value, decimals, duration, final]);

  return (
    <span className={className}>
      <span className="sr-only">{`${prefix}${final}${suffix}`}</span>
      <span aria-hidden="true">
        {prefix}
        <span ref={ref} className="tabular-nums">
          {final}
        </span>
        {suffix}
      </span>
    </span>
  );
}
