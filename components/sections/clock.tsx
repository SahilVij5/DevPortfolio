"use client";

import { useSyncExternalStore } from "react";

/** One shared minute-aligned ticker for every clock on the page. */
const listeners = new Set<() => void>();
let now = 0;
let timer: ReturnType<typeof setTimeout> | undefined;

function schedule() {
  const msToNextMinute = 60_000 - (Date.now() % 60_000);
  timer = setTimeout(() => {
    now = Date.now();
    listeners.forEach((l) => l());
    schedule();
  }, msToNextMinute + 50);
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) {
    now = Date.now();
    schedule();
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && timer) clearTimeout(timer);
  };
}

function getSnapshot() {
  if (!now) now = Date.now();
  return now;
}
/** Server render (and hydration) shows a placeholder, so markup never mismatches. */
const getServerSnapshot = () => 0;

const formatters = new Map<string, Intl.DateTimeFormat>();
function format(ms: number, timeZone: string) {
  let f = formatters.get(timeZone);
  if (!f) {
    f = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone });
    formatters.set(timeZone, f);
  }
  return f.format(ms);
}

type ClockProps = { label: string; city: string; timeZone: string };

export function Clock({ label, city, timeZone }: ClockProps) {
  const ms = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return (
    <span className="inline-flex items-baseline gap-1.5" title={city}>
      <span className="text-subtle">{label}</span>
      <time className="tabular-nums text-foreground" suppressHydrationWarning>
        {ms ? format(ms, timeZone) : "--:--"}
      </time>
      <span className="sr-only">{`in ${city}`}</span>
    </span>
  );
}
