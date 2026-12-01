import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { Seal } from "@/components/brand/seal";
import { site } from "@/content/site";

/** Checked at build time; drop /public/me.jpg in and rebuild to replace the placeholder. */
const hasPhoto = existsSync(path.join(process.cwd(), "public", site.photo.src));

function PhotoPlaceholder() {
  return (
    <div
      role="img"
      aria-label={site.photo.alt}
      className="dot-matrix flex size-full items-center justify-center bg-surface"
    >
      <Seal className="size-10 opacity-80" />
    </div>
  );
}

export function Hero() {
  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
      <div className="relative size-24 shrink-0 overflow-hidden rounded-xl border border-line sm:size-28">
        {hasPhoto ? (
          <Image
            src={site.photo.src}
            alt={site.photo.alt}
            fill
            sizes="112px"
            priority
            className="object-cover"
          />
        ) : (
          <PhotoPlaceholder />
        )}
      </div>
      <div className="min-w-0">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{site.name}</h1>
        <p className="mt-1.5 font-mono text-xs leading-relaxed text-muted sm:text-sm">{site.role}</p>
        <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-muted">{site.tagline}</p>
      </div>
    </div>
  );
}
