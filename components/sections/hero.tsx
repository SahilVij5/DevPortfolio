import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { Row } from "@/components/layout/row";
import { site } from "@/content/site";

/** Checked at build time; drop /public/me.jpg in and rebuild to replace the placeholder. */
const hasPhoto = existsSync(path.join(process.cwd(), "public", site.photo.src));

function PhotoPlaceholder() {
  return (
    <div
      role="img"
      aria-label={site.photo.alt}
      className="dot-matrix flex size-full items-center justify-center bg-surface font-mono text-3xl font-medium tracking-tight text-subtle"
    >
      {site.initials}
    </div>
  );
}

function StatusPill() {
  return (
    <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 py-1 pr-3 pl-2.5 text-xs text-muted">
      <span className="relative flex size-2" aria-hidden>
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
        <span className="relative size-2 rounded-full bg-accent" />
      </span>
      {site.status}
    </p>
  );
}

export function Hero() {
  return (
    <>
      {/* Cover strip between the nav and the identity row. */}
      <Row innerClassName="h-32 sm:h-40">
        <div
          aria-hidden
          className="dot-matrix size-full [mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent)]"
        />
      </Row>

      {/* Photo cell's outer edges sit on the left rail and the row's dashed rules. */}
      <Row innerClassName="grid grid-cols-[auto_1fr] px-0 sm:px-0">
        <div className="rule-r size-32 p-1.5 sm:size-40">
          <div className="relative size-full overflow-hidden rounded-lg border border-line-strong">
            {hasPhoto ? (
              <Image
                src={site.photo.src}
                alt={site.photo.alt}
                fill
                sizes="160px"
                priority
                className="object-cover object-[50%_25%]"
              />
            ) : (
              <PhotoPlaceholder />
            )}
          </div>
        </div>
        <div className="flex min-w-0 flex-col justify-center gap-2.5 px-4 sm:px-8">
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">{site.name}</h1>
          <p className="font-mono text-xs leading-relaxed text-muted sm:text-sm">{site.role}</p>
          <div>
            <StatusPill />
          </div>
        </div>
      </Row>

      <Row innerClassName="py-6">
        <p className="max-w-2xl text-[0.95rem] leading-relaxed text-muted">{site.tagline}</p>
      </Row>
    </>
  );
}
