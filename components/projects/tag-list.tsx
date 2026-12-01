export function TagList({ tags, label = "Tech stack" }: { tags: string[]; label?: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-1.5">
      {tags.map((t) => (
        <li key={t} className="rounded border border-line px-1.5 py-0.5 font-mono text-[0.7rem] text-subtle">
          {t}
        </li>
      ))}
    </ul>
  );
}
