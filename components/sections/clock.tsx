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

/** Live HH:MM for a time zone; renders "--:--" on the server and during hydration. */
export function ClockTime({ timeZone, className }: { timeZone: string; className?: string }) {
  const ms = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return (
    <time className={className} suppressHydrationWarning>
      {ms ? format(ms, timeZone) : "--:--"}
    </time>
  );
}
