import { SpriteIcon } from "@/components/ui/sprite-icon";
import type { Tech } from "@/content/site";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

function Pill({ tech, muted }: { tech: Tech; muted?: boolean }) {
  return (
    <li
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[0.8rem]",
        muted
          ? "border-dashed border-line-strong text-subtle"
          : "border-line bg-surface/50 text-muted transition-colors duration-150 hover:border-line-strong hover:text-foreground",
      )}
    >
      <SpriteIcon name={tech.icon} className="size-4" />
      {tech.name}
    </li>
  );
}

function Group({ label, items, muted }: { label: string; items: Tech[]; muted?: boolean }) {
  return (
    <div className="grid gap-2 sm:grid-cols-[8.5rem_1fr] sm:gap-4">
      <h3 className="pt-2 font-mono text-[0.7rem] tracking-wider text-subtle uppercase">{label}</h3>
      <ul className="flex flex-wrap gap-2">
        {items.map((t) => (
          <Pill key={t.name} tech={t} muted={muted} />
        ))}
      </ul>
    </div>
  );
}

export function Technologies() {
  return (
    <div className="space-y-4">
      {site.technologies.map((g) => (
        <Group key={g.label} label={g.label} items={g.items} />
      ))}
      <div className="rule-t pt-4">
        <Group label={site.learning.label} items={site.learning.items} muted />
      </div>
    </div>
  );
}
