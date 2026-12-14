import { Monogram } from "@/components/brand/monogram";
import { DotPanel } from "@/components/layout/dot-panel";
import { Row } from "@/components/layout/row";
import { SpriteIcon } from "@/components/ui/sprite-icon";
import { site } from "@/content/site";
import { socials } from "@/lib/content";
import type { ReactNode } from "react";
import { CopyrightYear } from "./copyright-year";

/** `children` slot holds the live visitor map (added when Redis is configured). */
export function Footer({ children }: { children?: ReactNode }) {
  return (
    <footer>
      {children}
      <Row divider={false} innerClassName="py-10">
        <DotPanel className="mb-8 h-16" />
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Monogram className="size-9" />
            <div>
              <p className="font-mono text-sm font-medium">{site.name}</p>
              <p className="font-mono text-xs text-subtle">
                © <CopyrightYear /> · {site.footer.signoff}
              </p>
            </div>
          </div>
          <ul className="flex items-center gap-1">
            {socials.map((s) => (
              <li key={s.kind}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex size-9 items-center justify-center rounded-md text-muted transition-colors duration-150 hover:bg-surface hover:text-foreground"
                >
                  <SpriteIcon name={s.kind} className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Row>
    </footer>
  );
}
