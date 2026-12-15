"use client";

import { useState, type PointerEvent, type ReactNode } from "react";

type Props = {
  /** Daily counts in date order, starting at `start` (YYYY-MM-DD, UTC). */
  counts: number[];
  start: string;
  cell: number;
  step: number;
  top: number;
  children: ReactNode;
};

type Hover = { left: number; top: number; x: number; y: number; label: string };

const DAY_MS = 86_400_000;
const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

/** Pointer-only enhancement over the server-rendered heatmap: highlights a day and shows its count. */
export function HeatmapHover({ counts, start, cell, step, top, children }: Props) {
  const [hover, setHover] = useState<Hover | null>(null);
  const startMs = Date.parse(`${start}T00:00:00Z`);
  const startDow = new Date(startMs).getUTCDay();

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top - top;
    const week = Math.floor(x / step);
    const dow = Math.floor(y / step);
    const index = week * 7 + dow - startDow;
    if (y < 0 || dow > 6 || x % step > cell || y % step > cell || index < 0 || index >= counts.length) {
      setHover(null);
      return;
    }
    const n = counts[index] ?? 0;
    const date = dateFmt.format(startMs + index * DAY_MS);
    const label = `${n === 0 ? "No" : n} contribution${n === 1 ? "" : "s"} on ${date}`;
    const left = week * step;
    const cellTop = top + dow * step;
    setHover({ left, top: cellTop, x: rect.left + left + cell / 2, y: rect.top + cellTop, label });
  }

  return (
    <div className="relative inline-block" onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
      {children}
      {hover && (
        <>
          <span
            aria-hidden
            className="pointer-events-none absolute rounded-[2px] ring-1 ring-foreground"
            style={{ left: hover.left, top: hover.top, width: cell, height: cell }}
          />
          {/* Fixed so the scroll container can't clip it. */}
          <span
            aria-hidden
            className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-full rounded-md border border-line-strong bg-background px-2 py-1 font-mono text-[0.7rem] whitespace-nowrap text-foreground shadow-sm [direction:ltr]"
            style={{ left: hover.x, top: hover.y - 6 }}
          >
            {hover.label}
          </span>
        </>
      )}
    </div>
  );
}
