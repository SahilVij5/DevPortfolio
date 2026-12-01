import { BriefcaseBusiness, Clock3, Code2, FileText, Mail, MapPin, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { site } from "@/content/site";
import { Clock } from "./clock";

function InfoRow({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <li className="flex gap-3">
      <Icon className="mt-0.5 size-3.5 shrink-0 text-subtle" aria-hidden />
      <div className="min-w-0">{children}</div>
    </li>
  );
}

const linkClass =
  "underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:text-accent-text hover:decoration-accent";

export function InfoCard() {
  const { info } = site;
  return (
    <ul className="space-y-3 rounded-lg border border-line bg-surface/40 p-5 font-mono text-xs leading-relaxed text-muted sm:text-[0.8rem]">
      <InfoRow icon={BriefcaseBusiness}>
        <span className="text-foreground">{info.work.title}</span> @ {info.work.company}{" "}
        <span className="text-subtle">({info.work.note})</span>
      </InfoRow>
      <InfoRow icon={Code2}>{info.stack.join(" · ")}</InfoRow>
      <InfoRow icon={MapPin}>
        <span className="text-foreground">{info.location}</span> · {info.availability}
      </InfoRow>
      <InfoRow icon={Clock3}>
        <span className="flex flex-wrap gap-x-4 gap-y-1">
          {info.clocks.map((c) => (
            <Clock key={c.timeZone} {...c} />
          ))}
        </span>
      </InfoRow>
      <InfoRow icon={Mail}>
        <a href={`mailto:${site.email}`} className={linkClass}>
          {site.email}
        </a>
      </InfoRow>
      <InfoRow icon={FileText}>
        <a href={site.resumePath} className={linkClass}>
          Resume
        </a>{" "}
        <span className="text-subtle">(PDF)</span>
      </InfoRow>
    </ul>
  );
}
