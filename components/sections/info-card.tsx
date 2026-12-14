import { BriefcaseBusiness, Clock3, Code2, Mail, MapPin, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { ClockTime } from "./clock";
import { CopyEmail } from "./copy-email";

function Cell({ icon: Icon, wide, children }: { icon: LucideIcon; wide?: boolean; children: ReactNode }) {
  return (
    <li className={cn("flex min-w-0 items-center gap-3", wide && "sm:col-span-2")}>
      <span
        aria-hidden
        className="inline-flex size-8 shrink-0 items-center justify-center rounded-md border border-line bg-surface text-muted"
      >
        <Icon className="size-3.5" />
      </span>
      <div className="min-w-0 leading-snug">{children}</div>
    </li>
  );
}

export function InfoCard() {
  const { info } = site;
  return (
    <ul className="grid gap-x-6 gap-y-3 rounded-lg border border-line p-4 font-mono text-xs text-muted sm:grid-cols-2 sm:text-[0.8rem]">
      <Cell icon={BriefcaseBusiness} wide>
        <span className="text-foreground">{info.work.title}</span> @ {info.work.company}{" "}
        <span className="text-subtle">({info.work.note})</span>
      </Cell>
      <Cell icon={Code2} wide>
        {info.stack.join(" · ")}
      </Cell>
      <Cell icon={MapPin}>
        <span className="block text-foreground">{info.location}</span>
        <span className="block text-subtle">{info.availability}</span>
      </Cell>
      <Cell icon={Mail}>
        <span className="flex items-center gap-1">
          <a
            href={`mailto:${site.email}`}
            className="truncate underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:text-accent-text hover:decoration-accent"
          >
            {site.email}
          </a>
          <CopyEmail email={site.email} />
        </span>
      </Cell>
      {info.clocks.map((c) => (
        <Cell key={c.timeZone} icon={Clock3}>
          <ClockTime timeZone={c.timeZone} className="text-foreground tabular-nums" />
          <span className="text-subtle">{` · ${c.city} (${c.label})`}</span>
        </Cell>
      ))}
    </ul>
  );
}
