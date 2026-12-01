import { site } from "@/content/site";

export function Experience() {
  return (
    <ol className="relative space-y-10 border-l border-dashed border-line pl-6">
      {site.experience.map((job) => (
        <li key={`${job.company}-${job.period}`} className="relative">
          <span
            aria-hidden
            className="absolute top-1.5 -left-[1.6rem] size-2.5 rounded-full border border-line-strong bg-background"
          />
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <h3 className="font-semibold tracking-tight">
              {job.role}
              <span className="font-normal text-muted">, {job.company}</span>
            </h3>
            <p className="shrink-0 font-mono text-xs text-subtle">{job.period}</p>
          </div>
          <p className="mt-0.5 font-mono text-xs text-subtle">{job.location}</p>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
            {job.bullets.map((b) => (
              <li key={b.slice(0, 32)} className="flex gap-3">
                <span aria-hidden className="mt-[0.55rem] h-px w-2 shrink-0 bg-subtle" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
