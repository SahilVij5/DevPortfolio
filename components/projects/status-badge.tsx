import type { ProjectStatus } from "@/content/site";

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const live = status === "Live";
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2 py-0.5 font-mono text-[0.7rem] text-muted">
      <span className="relative flex size-1.5">
        {live && (
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
        )}
        <span
          className={
            live ? "relative size-1.5 rounded-full bg-accent" : "relative size-1.5 rounded-full bg-subtle"
          }
        />
      </span>
      {status}
    </span>
  );
}
