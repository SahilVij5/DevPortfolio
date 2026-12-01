type SectionHeadingProps = { id: string; title: string };

/**
 * Heading with an auto-numbered mono index ("01", "02", ...). Numbering uses a CSS
 * counter so it stays sequential when an optional section (e.g. GitHub) is hidden.
 */
export function SectionHeading({ id, title }: SectionHeadingProps) {
  return (
    <h2
      id={id}
      className="section-heading mb-6 flex items-baseline gap-3 text-lg font-semibold tracking-tight"
    >
      {title}
    </h2>
  );
}
