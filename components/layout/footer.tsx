import { Monogram } from "@/components/brand/monogram";
import { Row } from "@/components/layout/row";
import { SpriteIcon } from "@/components/ui/sprite-icon";
import { site } from "@/content/site";
import { socials } from "@/lib/content";
import type { ReactNode } from "react";
import { CopyrightYear } from "./copyright-year";
import { LastUpdated } from "./last-updated";
import { Signature } from "./signature";
import { SpecRow } from "./spec-row";

/** Laid out like a brand spec sheet. `children` holds the live visitor map (only when Redis is configured). */
export function Footer({ children }: { children?: ReactNode }) {
  return (
    <footer>
      <SpecRow label="Signature" className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <Signature name={site.name} className="h-20 w-auto text-foreground sm:h-24" />
        <p className="font-mono text-xs text-subtle">{site.footer.signoff}</p>
      </SpecRow>

      <SpecRow label="Logotype" className="flex items-center gap-3">
        <Monogram className="size-10" />
        <span className="font-mono text-base font-medium tracking-tight">{site.name}</span>
      </SpecRow>

      <Row innerClassName="relative py-6">
        <div aria-hidden className="dot-matrix absolute inset-0" />
        <div className="relative flex flex-col gap-3 font-mono text-xs text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p className="w-fit rounded-md border border-line bg-background px-2.5 py-1.5">
            © <CopyrightYear /> {site.name} · <LastUpdated />
          </p>
          <ul className="flex w-fit divide-x divide-line overflow-hidden rounded-md border border-line bg-background">
            {socials.map((s) => (
              <li key={s.kind}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex size-9 items-center justify-center text-muted transition-colors duration-150 hover:bg-surface hover:text-foreground"
                >
                  <SpriteIcon name={s.kind} className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Row>

      {children}
    </footer>
  );
}
