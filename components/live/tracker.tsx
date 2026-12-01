"use client";

import { useEffect } from "react";

const SESSION_KEY = "pv-sent";

/** Pings the counter once per browser session. Runs only in real browsers with JS, which skips most bots. */
export function Tracker() {
  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Storage unavailable (private mode): still count; the server dedupes per day.
    }
    fetch("/api/track", { method: "POST", keepalive: true }).catch(() => undefined);
  }, []);
  return null;
}
