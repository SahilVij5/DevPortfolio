type SectionHeadingProps = {
  id: string;
  index: string;
  title: string;
};

/** Small mono index + heading, e.g. "02 — About". */
export function SectionHeading({ id, index, title }: SectionHeadingProps) {
  return (
    <h2 id={id} className="mb-6 flex items-baseline gap-3 text-lg font-semibold tracking-tight">
      <span className="font-mono text-xs font-normal text-subtle">{index}</span>
      {title}
    </h2>
  );
}
