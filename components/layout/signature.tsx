"use client";

import { inView } from "motion";
import { animate } from "motion/mini";
import { useEffect, useRef } from "react";
import { SIGNATURE_PATH, SIGNATURE_VIEWBOX } from "@/lib/signature-path";

/**
 * Handwritten signature (pre-converted to a path at build time). Fully drawn in the
 * server HTML; after hydration, if it's still below the fold and motion is allowed,
 * the outline is traced with stroke-dashoffset when it scrolls into view, then filled.
 */
export function Signature({ name, className }: { name: string; className?: string }) {
  const ref = useRef<SVGPathElement>(null);

  useEffect(() => {
    const path = ref.current;
    if (!path || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (path.getBoundingClientRect().top < window.innerHeight) return;

    path.style.strokeDasharray = "1";
    path.style.strokeDashoffset = "1";
    path.style.fillOpacity = "0";
    const stop = inView(
      path,
      () => {
        animate(path, { strokeDashoffset: [1, 0] }, { duration: 2.2, ease: "easeInOut" }).then(() =>
          animate(path, { fillOpacity: [0, 1] }, { duration: 0.4, ease: "easeOut" }),
        );
      },
      { margin: "0px 0px -15% 0px" },
    );
    return () => {
      stop();
      path.style.strokeDasharray = "";
      path.style.strokeDashoffset = "";
      path.style.fillOpacity = "";
    };
  }, []);

  return (
    <svg viewBox={SIGNATURE_VIEWBOX} role="img" aria-label={`Signature: ${name}`} className={className}>
      <path
        ref={ref}
        d={SIGNATURE_PATH}
        pathLength={1}
        className="fill-foreground stroke-foreground"
        strokeWidth={1}
        strokeLinejoin="round"
      />
    </svg>
  );
}
