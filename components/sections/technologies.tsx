import { SpriteIcon } from "@/components/ui/sprite-icon";
import type { Tech } from "@/content/site";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

function Pill({ tech, muted }: { tech: Tech; muted?: boolean }) {
  return (
    <li
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs",
        muted ? "border-dashed border-line text-subtle" : "border-line text-muted",
      )}
    >
      <SpriteIcon name={tech.icon} />
      {tech.name}
    </li>
  );
}

function Group({ label, items, muted }: { label: string; items: Tech[]; muted?: boolean }) {
  return (
    <div className="grid gap-2 sm:grid-cols-[8.5rem_1fr] sm:gap-4">
      <h3 className="pt-1 font-mono text-[0.7rem] tracking-wider text-subtle uppercase">{label}</h3>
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
    <div className="space-y-5">
      {site.technologies.map((g) => (
        <Group key={g.label} label={g.label} items={g.items} />
      ))}
      <div className="rule-t pt-5">
        <Group label={site.learning.label} items={site.learning.items} muted />
      </div>
    </div>
  );
}
