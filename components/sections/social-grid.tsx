import { ArrowUpRight } from "lucide-react";
import { SpriteIcon } from "@/components/ui/sprite-icon";
import { site } from "@/content/site";

export function SocialGrid() {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {site.socials.map((s) => (
        <li key={s.kind}>
          <a
            href={s.href}
            {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="group flex items-center gap-3 rounded-lg border border-line px-4 py-3 transition-colors duration-150 hover:border-line-strong hover:bg-surface/60"
          >
            <SpriteIcon name={s.kind} className="size-4 text-muted group-hover:text-foreground" />
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium">{s.label}</span>
              <span className="block truncate font-mono text-xs text-subtle">{s.handle}</span>
            </span>
            <ArrowUpRight
              className="size-4 text-subtle transition-all duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
              aria-hidden
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
