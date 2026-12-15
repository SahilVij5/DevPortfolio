"use client";

import { inView } from "motion";
import { animate } from "motion/mini";
import { useEffect, useRef, type ReactNode } from "react";

const VIEWPORT_MARGIN = "0px 0px -10% 0px";

/**
 * Fade-up on first entry into view, using Motion's lightweight vanilla API
 * (WAAPI-based `animate` + `inView`, a few KB) instead of the full React runtime.
 *
 * Content is visible in the server HTML. Only blocks that start below the fold are
 * hidden after hydration and then revealed, so there's no flash, no-JS visitors see
 * everything, and `prefers-reduced-motion` disables it entirely.
 */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return; // already on screen

    el.style.opacity = "0";
    const stop = inView(
      el,
      () => {
        animate(
          el,
          { opacity: [0, 1], transform: ["translateY(12px)", "translateY(0)"] },
          { duration: 0.25, ease: "easeOut" },
        ).then(() => {
          // A leftover transform would make this a containing block for fixed tooltips inside.
          el.style.transform = "";
        });
      },
      { margin: VIEWPORT_MARGIN },
    );
    return () => {
      stop();
      el.style.opacity = "";
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
