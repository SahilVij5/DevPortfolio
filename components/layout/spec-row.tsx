import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Row } from "./row";

type SpecRowProps = {
  label: string;
  children: ReactNode;
  className?: string;
  as?: "div" | "section";
  labelledBy?: string;
};

/** A brand-sheet row: vertical mono label in a narrow ruled column, content to the right. */
export function SpecRow({ label, children, className, as = "div", labelledBy }: SpecRowProps) {
  return (
    <Row
      as={as}
      aria-labelledby={labelledBy}
      innerClassName="grid grid-cols-[2.25rem_1fr] px-0 sm:grid-cols-[2.75rem_1fr] sm:px-0"
    >
      <div className="rule-r flex items-center justify-center py-4">
        <span
          aria-hidden
          className="rotate-180 font-mono text-[0.6rem] tracking-[0.3em] text-subtle uppercase [writing-mode:vertical-rl]"
        >
          {label}
        </span>
      </div>
      <div className={cn("min-w-0 px-5 py-8 sm:px-8", className)}>{children}</div>
    </Row>
  );
}
