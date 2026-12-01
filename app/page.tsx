import { DotPanel } from "@/components/layout/dot-panel";
import { Row } from "@/components/layout/row";
import { SectionHeading } from "@/components/layout/section-heading";
import { site } from "@/content/site";

/** Stage 1 shell: demonstrates the grid. Stage 2 replaces these with real sections. */
export default function HomePage() {
  return (
    <>
      <Row innerClassName="py-0">
        <DotPanel />
      </Row>
      <Row innerClassName="py-14">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{site.name}</h1>
        <p className="mt-2 font-mono text-sm text-muted">{site.role}</p>
        <p className="mt-4 max-w-xl text-muted">{site.tagline}</p>
      </Row>
      {site.nav.map((item, i) => (
        <Row key={item.href} as="section" aria-labelledby={item.href.slice(1)} innerClassName="py-12">
          <SectionHeading
            id={item.href.slice(1)}
            index={String(i + 1).padStart(2, "0")}
            title={item.label}
          />
          <p className="text-sm text-subtle">Section content arrives in stage 2.</p>
        </Row>
      ))}
    </>
  );
}
