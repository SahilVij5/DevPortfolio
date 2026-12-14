import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";
import type { SectionCopy } from "@/content/site";
import { Row } from "./row";

type SectionProps = {
  id: string;
  copy: SectionCopy;
  /** Optional element aligned to the right of the heading (e.g. "View all"). */
  action?: ReactNode;
  children: ReactNode;
};

/** A heading band (eyebrow + title) between full-width dashed rules, then the content band. */
export function Section({ id, copy, action, children }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId}>
      <Row innerClassName="flex items-end justify-between gap-4 pt-8 pb-5">
        <div>
          <p className="font-mono text-[0.7rem] tracking-[0.2em] text-subtle uppercase">{copy.eyebrow}</p>
          <h2 id={headingId} className="mt-1.5 text-3xl font-semibold tracking-tight md:text-4xl">
            {copy.title}
          </h2>
        </div>
        {action}
      </Row>
      <Row innerClassName="py-8">
        <Reveal>{children}</Reveal>
      </Row>
    </section>
  );
}
