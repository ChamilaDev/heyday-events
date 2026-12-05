"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { site, studios } from "@/content/site-content";
import { easeOutExpo } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { isActivePath } from "@/lib/utils";
import { useLenis } from "./SmoothScroll";

type MobileMenuProps = {
  id: string;
  open: boolean;
  pathname: string;
  onClose: (returnFocus?: boolean) => void;
};

const panel: Variants = {
  hidden: { y: "-100%" },
  show: { y: "0%", transition: { duration: 0.5, ease: easeOutExpo, when: "beforeChildren", staggerChildren: 0.06 } },
  exit: { y: "-100%", transition: { duration: 0.45, ease: easeOutExpo } },
};

const item: Variants = {
  hidden: { y: 40, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.6, ease: easeOutExpo } },
};

/** Full-screen ink menu below 1024px. Locks page scroll, makes the page inert, closes on Escape. */
export function MobileMenu({ id, open, pathname, onClose }: MobileMenuProps) {
  const reduced = usePrefersReducedMotion();
  const lenis = useLenis();
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const page = document.getElementById("page");
    const prevOverflow = html.style.overflow;

    html.style.overflow = "hidden";
    lenis?.stop();
    page?.setAttribute("inert", "");
    firstLinkRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose(true);
    };
    // The menu only exists below lg; close it if the window grows past that.
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => desktop.matches && onClose();

    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      html.style.overflow = prevOverflow;
      lenis?.start();
      page?.removeAttribute("inert");
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open, lenis, onClose]);

  const variants = reduced ? undefined : { panel, item };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id={id}
          key="mobile-menu"
          data-lenis-prevent
          className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink pt-[88px] text-white lg:hidden"
          variants={variants?.panel}
          initial="hidden"
          animate="show"
          exit="exit"
        >
          <nav aria-label="Mobile" className="wrap flex flex-1 flex-col justify-center py-8">
            <ul className="flex flex-col">
              {site.nav.map((link, i) => {
                const active = isActivePath(pathname, link.href);
                return (
                  <motion.li key={link.href} variants={variants?.item} className="overflow-hidden">
                    <Link
                      ref={i === 0 ? firstLinkRef : undefined}
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => onClose()}
                      className="flex items-center gap-4 rounded-md py-1 font-display text-[clamp(44px,11vw,80px)] leading-[1.05] font-extrabold tracking-[-0.035em]"
                    >
                      {link.label}
                      {active && <span aria-hidden="true" className="size-3 rounded-full bg-sun" />}
                    </Link>
                  </motion.li>
                );
              })}
              <motion.li variants={variants?.item} className="mt-6">
                <Link
                  href="/contact"
                  onClick={() => onClose()}
                  className="inline-flex items-center gap-3 rounded-md font-display text-[clamp(28px,6vw,44px)] font-extrabold tracking-[-0.03em] text-sun"
                >
                  Start a project <span aria-hidden="true">→</span>
                </Link>
              </motion.li>
            </ul>
          </nav>

          <motion.div variants={variants?.item} className="wrap pb-8">
            <div className="grid grid-cols-1 gap-5 border-t-[1.5px] border-night-line pt-6 sm:grid-cols-3">
              {studios.map((s) => (
                <div key={s.city} className="text-[15px] leading-snug">
                  <p className="kicker mb-1.5 text-sun">{s.city}</p>
                  <a href={`tel:${s.phone.replace(/\s/g, "")}`} className="text-night-text hover:text-white">
                    {s.phone}
                  </a>
                </div>
              ))}
            </div>
            <a href={`mailto:${site.email}`} className="mt-5 inline-block text-[15px] font-semibold hover:text-sun">
              {site.email}
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
