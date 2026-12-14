import { site } from "@/content/site";
import { formatPeriod } from "@/lib/content";

export function Experience() {
  return (
    <ol>
      {site.experience.map((job) => (
        <li key={`${job.company}-${job.end}`} className="rule-b py-6 first:pt-0 last:bg-none last:pb-0">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <h3 className="font-semibold tracking-tight">
              {job.role} <span className="text-muted">· {job.company}</span>
            </h3>
            <p className="shrink-0 font-mono text-xs text-subtle">{formatPeriod(job)}</p>
          </div>
          <p className="mt-0.5 font-mono text-xs text-subtle">{job.location}</p>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
            {job.bullets.map((b) => (
              <li key={b.slice(0, 32)} className="flex gap-3">
                <span aria-hidden className="mt-[0.6rem] h-px w-2 shrink-0 bg-subtle" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
