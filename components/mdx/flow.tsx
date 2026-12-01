import { ArrowDown, ArrowRight } from "lucide-react";
import { Fragment } from "react";
import { cn } from "@/lib/utils";

export type FlowNode = { label: string; detail?: string; accent?: boolean };
/** A step is a single node, or several nodes side by side (parallel parts of one stage). */
export type FlowStep = FlowNode | FlowNode[];

type FlowProps = {
  steps: FlowStep[];
  /** Accessible summary of the diagram. */
  caption: string;
  /** Optional dashed return path drawn under the diagram, e.g. a webhook callback. */
  returnPath?: string;
};

function Box({ node }: { node: FlowNode }) {
  return (
    <div
      className={cn(
        "min-w-0 flex-1 rounded-md border bg-background px-3 py-2 text-center",
        node.accent ? "border-accent/70" : "border-line-strong",
      )}
    >
      <p className="text-[0.8rem] font-semibold text-foreground">{node.label}</p>
      {node.detail && (
        <p className="mt-0.5 font-mono text-[0.68rem] leading-snug text-subtle">{node.detail}</p>
      )}
    </div>
  );
}

/**
 * Boxes-and-arrows architecture diagram. Horizontal on wide screens, vertical on phones.
 */
export function Flow({ steps, caption, returnPath }: FlowProps) {
  return (
    <figure className="not-prose my-8 rounded-lg border border-line bg-surface/40 p-4 sm:p-5">
      <div className="dot-matrix flex flex-col items-stretch gap-2 rounded-md p-2 md:flex-row md:items-center">
        {steps.map((step, i) => {
          const nodes = Array.isArray(step) ? step : [step];
          return (
            <Fragment key={nodes.map((n) => n.label).join("+")}>
              {i > 0 && (
                <div className="flex justify-center text-subtle" aria-hidden>
                  <ArrowDown className="size-4 md:hidden" />
                  <ArrowRight className="hidden size-4 md:block" />
                </div>
              )}
              <div className="flex min-w-0 flex-1 flex-row gap-2 md:flex-col">
                {nodes.map((n) => (
                  <Box key={n.label} node={n} />
                ))}
              </div>
            </Fragment>
          );
        })}
      </div>
      {returnPath && (
        <p className="mt-3 rounded border border-dashed border-line-strong px-3 py-1.5 text-center font-mono text-[0.7rem] text-muted">
          ↩ {returnPath}
        </p>
      )}
      <figcaption className="mt-3 font-mono text-[0.7rem] text-subtle">{caption}</figcaption>
    </figure>
  );
}
