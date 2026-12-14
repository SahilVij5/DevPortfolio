import { ArrowUpRight } from "lucide-react";
import { SpriteIcon } from "@/components/ui/sprite-icon";
import { socials } from "@/lib/content";
import { cn } from "@/lib/utils";

/** One joined grid: cells share 1px borders (gap-px over a line-coloured background). */
export function SocialGrid() {
  return (
    <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
      {socials.map((s, i) => (
        <li
          key={s.kind}
          // An odd count (e.g. LinkedIn not filled in yet) lets the last cell span the full row.
          className={cn(i === socials.length - 1 && socials.length % 2 === 1 && "sm:col-span-2")}
        >
          <a
            href={s.href}
            {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="group flex h-full items-center gap-3 bg-background px-4 py-3 transition-colors duration-150 hover:bg-surface"
          >
            <span
              aria-hidden
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-black/80 bg-[#141416] text-[#ededec] shadow-[inset_0_1px_0_rgb(255_255_255/0.08)] dark:border-white/12"
            >
              <SpriteIcon name={s.kind} className="size-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium">{s.label}</span>
              <span className="block truncate font-mono text-xs text-subtle">{s.handle}</span>
            </span>
            <ArrowUpRight
              className="size-4 text-subtle transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground motion-reduce:transition-none"
              aria-hidden
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
