"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(t);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Clipboard can be blocked (permissions, insecure context); the mailto link still works.
    }
  }

  return (
    <span className="relative inline-flex">
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Email copied" : "Copy email address"}
        className="inline-flex size-7 items-center justify-center rounded-md text-subtle transition-colors duration-150 hover:bg-surface hover:text-foreground"
      >
        <span className="relative size-3.5">
          <Copy
            aria-hidden
            className={cn(
              "absolute inset-0 size-3.5 transition-all duration-200 ease-out motion-reduce:transition-none",
              copied ? "scale-50 opacity-0" : "scale-100 opacity-100",
            )}
          />
          <Check
            aria-hidden
            className={cn(
              "absolute inset-0 size-3.5 text-accent-text transition-all duration-200 ease-out motion-reduce:transition-none",
              copied ? "scale-100 opacity-100" : "scale-50 opacity-0",
            )}
          />
        </span>
      </button>
      <span
        role="status"
        className={cn(
          "pointer-events-none absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2 rounded-md border border-line-strong bg-background px-2 py-1 font-mono text-[0.7rem] whitespace-nowrap text-foreground shadow-sm transition-all duration-200 ease-out motion-reduce:transition-none",
          copied ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
        )}
      >
        {copied ? "Copied" : ""}
      </span>
    </span>
  );
}
