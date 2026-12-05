"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

const LenisContext = createContext<Lenis | null>(null);

/** The running Lenis instance, or null when smooth scrolling is off (reduced motion, SSR). */
export const useLenis = () => useContext(LenisContext);

/** Lenis smooth scrolling (lerp 0.1). Not started, or torn down, while prefers-reduced-motion is set. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    let instance: Lenis | null = null;

    const sync = () => {
      if (query.matches) {
        instance?.destroy();
        instance = null;
      } else if (!instance) {
        instance = new Lenis({ lerp: 0.1, autoRaf: true });
      }
      setLenis(instance);
    };

    sync();
    query.addEventListener("change", sync);
    return () => {
      query.removeEventListener("change", sync);
      instance?.destroy();
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
