import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { site } from "@/content/site";

/** Checked at build time; drop /public/me.jpg in and rebuild to replace the placeholder. */
const hasPhoto = existsSync(path.join(process.cwd(), "public", site.photo.src));

function PhotoPlaceholder() {
  return (
    <div
      role="img"
      aria-label={site.photo.alt}
      className="flex size-full items-center justify-center bg-surface font-mono text-2xl font-medium tracking-tight text-subtle sm:text-3xl"
    >
      {site.initials}
    </div>
  );
}

export function Hero() {
  return (
    <>
      {/* Dotted texture panel behind the hero row, densest behind the photo. */}
      <div
        aria-hidden
        className="dot-matrix pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_90%_at_20%_50%,black_10%,transparent_75%)]"
      />
      <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
        <div className="relative size-28 shrink-0 overflow-hidden rounded-2xl border border-line-strong bg-surface p-1 shadow-sm sm:size-32">
          <div className="relative size-full overflow-hidden rounded-xl">
            {hasPhoto ? (
              <Image
                src={site.photo.src}
                alt={site.photo.alt}
                fill
                sizes="128px"
                priority
                className="object-cover object-[50%_25%]"
              />
            ) : (
              <PhotoPlaceholder />
            )}
          </div>
        </div>
        <div className="min-w-0">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{site.name}</h1>
          <p className="mt-1.5 font-mono text-xs leading-relaxed text-muted sm:text-sm">{site.role}</p>
          <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-muted">{site.tagline}</p>
        </div>
      </div>
    </>
  );
}
