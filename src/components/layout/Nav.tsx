"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { site } from "@/content/site-content";
import { easeOutExpo } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn, isActivePath } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { StarMark } from "@/components/ui/StarMark";
import { MobileMenu } from "./MobileMenu";

const SCROLLED_AT = 40;
const HIDE_AFTER = 160;
const MENU_ID = "mobile-menu";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="Heyday home" className="flex items-center gap-2 rounded-full">
      <StarMark size={30} spin={12} />
      <span
        className={cn(
          "font-display text-[30px] leading-none font-extrabold tracking-[-0.05em] transition-colors duration-300",
          light ? "text-white" : "text-ink",
        )}
      >
        heyday
      </span>
    </Link>
  );
}

/**
 * Fixed site header. Transparent at the top; after 40px a white pill fades in behind it.
 * Slides away when scrolling down and returns when scrolling up (or when it receives focus).
 */
export function Nav() {
  const pathname = usePathname();
  const reduced = usePrefersReducedMotion();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  // The menu remembers the path it was opened on, so any route change closes it without an effect.
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const menuOpen = menuPath === pathname;
  const burgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setScrolled(window.scrollY > SCROLLED_AT);
  }, []);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > SCROLLED_AT);
    if (y > prev && y > HIDE_AFTER) setHidden(true);
    else if (y < prev) setHidden(false);
  });

  const closeMenu = useCallback((returnFocus = false) => {
    setMenuPath(null);
    if (returnFocus) burgerRef.current?.focus();
  }, []);

  const transition = reduced ? { duration: 0 } : { duration: 0.45, ease: easeOutExpo };

  return (
    <>
      <a
        href="#main"
        className="kicker fixed top-3 left-3 z-[60] -translate-y-20 rounded-full bg-ink px-5 py-3 text-white focus-visible:translate-y-0"
      >
        Skip to content
      </a>

      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        initial={false}
        animate={{ y: hidden && !menuOpen ? "-110%" : "0%" }}
        transition={transition}
        onFocusCapture={() => setHidden(false)}
      >
        <div className="wrap relative flex h-[88px] items-center justify-between gap-6">
          {/* Floating pill, faded in after 40px (opacity + scale only). */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-2.5 inset-y-3 rounded-full bg-white shadow-[0_12px_32px_-14px_rgb(18_18_18/0.28)] md:inset-x-6"
            initial={false}
            animate={scrolled && !menuOpen ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.97 }}
            transition={transition}
          />

          <div className="relative">
            <Logo light={menuOpen} />
          </div>

          <nav aria-label="Main" className="relative hidden items-center gap-8 lg:flex">
            {site.nav.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="group relative rounded-sm px-0.5 py-2 text-base font-semibold"
                >
                  {item.label}
                  {/* Hover underline grows from the left. */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-1 h-0.5 origin-left scale-x-0 bg-current transition-transform duration-350 ease-out-expo group-hover:scale-x-100"
                  />
                  {active && (
                    <motion.span
                      layoutId="nav-active-dot"
                      aria-hidden="true"
                      className="absolute -bottom-2 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-ink"
                      transition={reduced ? { duration: 0 } : { duration: 0.5, ease: easeOutExpo }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="relative flex items-center gap-2.5">
            {/* Wrapped: Button's own inline-flex would override a `hidden` class on it. */}
            <div className="hidden lg:block">
              <Button href="/contact" variant="tomato" size="sm">
                Start a project
              </Button>
            </div>
            <button
              ref={burgerRef}
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls={MENU_ID}
              onClick={() => (menuOpen ? closeMenu() : setMenuPath(pathname))}
              className={cn(
                "relative inline-flex size-[52px] cursor-pointer items-center justify-center rounded-full transition-[scale,background-color,color] duration-300 active:scale-[0.97] lg:hidden",
                menuOpen ? "bg-sun text-ink" : "bg-ink text-white",
              )}
            >
              {/* Two bars that rotate into an X. */}
              <span aria-hidden="true" className="relative block h-3.5 w-5">
                <span
                  className={cn(
                    "absolute left-0 top-0 h-[2.4px] w-full rounded-full bg-current transition-transform duration-350 ease-out-expo",
                    menuOpen && "translate-y-[5.8px] rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "absolute bottom-0 left-0 h-[2.4px] w-full rounded-full bg-current transition-transform duration-350 ease-out-expo",
                    menuOpen && "-translate-y-[5.8px] -rotate-45",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <MobileMenu id={MENU_ID} open={menuOpen} pathname={pathname} onClose={closeMenu} />

      {/* Reserves the header's height so page content starts below it. */}
      <div aria-hidden="true" className="h-[88px]" />
    </>
  );
}
