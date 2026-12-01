import type { MDXComponents } from "mdx/types";
import { Flow } from "@/components/mdx/flow";

const components: MDXComponents = {
  h2: (props) => (
    <h2 className="mt-12 mb-4 text-lg font-semibold tracking-tight text-foreground first:mt-0" {...props} />
  ),
  h3: (props) => <h3 className="mt-8 mb-3 font-semibold tracking-tight text-foreground" {...props} />,
  p: (props) => <p className="my-4 leading-relaxed text-muted" {...props} />,
  ul: (props) => <ul className="my-4 list-disc space-y-2 pl-5 text-muted marker:text-subtle" {...props} />,
  ol: (props) => (
    <ol
      className="my-4 list-decimal space-y-2 pl-5 text-muted marker:font-mono marker:text-xs marker:text-subtle"
      {...props}
    />
  ),
  li: (props) => <li className="leading-relaxed" {...props} />,
  strong: (props) => <strong className="font-semibold text-foreground" {...props} />,
  code: (props) => (
    <code
      className="rounded border border-line bg-surface px-1 py-0.5 font-mono text-[0.85em] text-foreground"
      {...props}
    />
  ),
  a: ({ href = "", ...props }) => {
    const external = /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="text-foreground underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:text-accent-text hover:decoration-accent"
        {...props}
      />
    );
  },
  hr: () => <hr className="rule-t my-10 h-px border-0" />,
  Flow,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
