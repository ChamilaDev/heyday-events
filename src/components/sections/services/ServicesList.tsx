"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, type Transition } from "motion/react";
import { services, servicesPage, type BrandColor } from "@/content/site-content";
import { easeOutExpo } from "@/lib/motion";
import { useMediaQuery } from "@/lib/use-media-query";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";
import { ArrowIcon } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { StarMark } from "@/components/ui/StarMark";

const onDark: BrandColor[] = ["cobalt", "ink"];
const HOVER_INTENT_MS = 180;

/**
 * Six service rows; exactly one is open at a time (the first by default). The open row becomes a full-colour
 * panel. Opens on hover (fine pointers, after a short intent delay so sweeping the mouse doesn't thrash the
 * layout) and on click / tap / Enter. Height changes use motion layout animations (transforms only).
 */
export function ServicesList() {
  const baseId = useId();
  const reduced = usePrefersReducedMotion();
  const canHover = useMediaQuery("(hover: hover) and (pointer: fine)");
  const [open, setOpen] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };
  useEffect(() => clearTimer, []);

  const transition: Transition = reduced ? { duration: 0 } : { duration: 0.55, ease: easeOutExpo };

  return (
    <section aria-labelledby={`${baseId}-h`} className="pb-24 md:pb-[140px]">
      <h2 id={`${baseId}-h`} className="sr-only">
        {servicesPage.listLabel}
      </h2>
      <LayoutGroup>
        <ul className="wrap">
          {services.map((s, i) => {
            const isOpen = i === open;
            const dark = onDark.includes(s.bg);
            const no = String(i + 1).padStart(2, "0");
            const panelId = `${baseId}-panel-${i}`;
            const buttonId = `${baseId}-btn-${i}`;

            return (
              <motion.li
                key={s.title}
                layout
                transition={transition}
                onMouseEnter={() => {
                  if (!canHover || isOpen) return;
                  clearTimer();
                  timer.current = setTimeout(() => setOpen(i), HOVER_INTENT_MS);
                }}
                onMouseLeave={clearTimer}
                className={cn("relative", isOpen ? "my-3 first:mt-0" : "border-b-[1.5px] border-ink first:border-t-[1.5px]")}
              >
                {isOpen && (
                  // One shared background that glides between rows and changes colour on the way.
                  <motion.div
                    layoutId={`${baseId}-bg`}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-panel"
                    initial={false}
                    animate={{ backgroundColor: `var(--color-${s.bg})` }}
                    transition={transition}
                  />
                )}

                <div className={cn("relative", isOpen && (dark ? "text-white" : "text-ink"))}>
                  <motion.h3 layout="position" transition={transition}>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(i)}
                      className={cn(
                        "group flex w-full cursor-pointer items-center gap-4 rounded-panel px-4 py-5 text-left md:gap-5 md:px-8 md:py-[22px]",
                        !isOpen && "text-ink-3 hover:text-ink",
                      )}
                    >
                      <span className="w-7 shrink-0 font-sans text-[15px] font-bold tracking-normal opacity-70">{no}</span>
                      <span className="flex-1 font-display text-[clamp(26px,2.6vw,40px)] leading-none font-extrabold tracking-[-0.03em]">
                        {s.title}
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "inline-flex size-11 shrink-0 items-center justify-center rounded-full transition-[rotate,background-color,color] duration-350 ease-out-expo",
                          isOpen
                            ? cn("-rotate-45", dark ? "bg-sun text-ink" : "bg-ink text-white")
                            : "text-ink shadow-[inset_0_0_0_1.5px_var(--color-ink)] group-hover:-rotate-45",
                        )}
                      >
                        <ArrowIcon size={18} />
                      </span>
                    </button>
                  </motion.h3>

                  <AnimatePresence initial={false} mode="popLayout">
                    {isOpen && (
                      <motion.div
                        key="panel"
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        layout="position"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0, transition: reduced ? { duration: 0 } : { duration: 0.5, ease: easeOutExpo, delay: 0.12 } }}
                        exit={{ opacity: 0, transition: { duration: reduced ? 0 : 0.15 } }}
                        className="grid grid-cols-1 gap-8 px-4 pb-6 md:px-8 md:pb-10 lg:grid-cols-12 lg:gap-10"
                      >
                        <div className="flex flex-col gap-7 lg:col-span-7">
                          <div>
                            <p className="font-display text-[clamp(32px,3.6vw,56px)] leading-[0.95] font-extrabold tracking-[-0.035em]">
                              {s.headline}
                            </p>
                            <p className="mt-4 max-w-[560px] text-lg">{s.intro}</p>
                          </div>
                          <ul className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                            {s.includes.map((inc) => (
                              <li key={inc} className="flex items-start gap-2.5 text-base font-medium">
                                <StarMark color="current" size={18} className="mt-[3px]" />
                                {inc}
                              </li>
                            ))}
                          </ul>
                          <dl className="mt-auto flex flex-wrap gap-x-8 gap-y-5 border-t-[1.5px] border-current pt-6">
                            {[
                              ["Typical size", s.size],
                              ["Plan ahead", s.lead],
                              ["Recent", s.recent],
                            ].map(([label, value]) => (
                              <div key={label}>
                                <dt className="kicker opacity-80">{label}</dt>
                                <dd className="mt-1 font-display text-2xl font-bold tracking-[-0.02em]">{value}</dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                        <div className="h-[240px] md:h-[320px] lg:col-span-5 lg:h-auto lg:min-h-[360px]">
                          <Photo color="shade" caption={s.photo} height="100%" rounded="inner" reveal={false} />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </LayoutGroup>
    </section>
  );
}
