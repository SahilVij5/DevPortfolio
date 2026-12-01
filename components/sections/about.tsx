import type { RichText } from "@/content/site";
import { site } from "@/content/site";

function Rich({ parts }: { parts: RichText }) {
  return (
    <>
      {parts.map((p, i) =>
        p.strong ? (
          <strong key={i} className="font-semibold text-foreground">
            {p.text}
          </strong>
        ) : (
          <span key={i}>{p.text}</span>
        ),
      )}
    </>
  );
}

export function About() {
  return (
    <div className="space-y-4 text-[0.95rem] leading-relaxed text-muted">
      {site.about.paragraphs.map((p) => (
        <p key={p.slice(0, 24)}>{p}</p>
      ))}
      <ul className="space-y-2.5 pt-2">
        {site.about.bullets.map((b, i) => (
          <li key={i} className="flex gap-3">
            <span aria-hidden className="mt-[0.6rem] size-1 shrink-0 rounded-full bg-subtle" />
            <span>
              <Rich parts={b} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
