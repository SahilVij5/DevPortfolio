import { Suspense } from "react";
import { Logo } from "@/components/brand/logo";
import { ViewCount } from "@/components/live/view-count";
import { SpriteIcon } from "@/components/ui/sprite-icon";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { site } from "@/content/site";

export function Nav() {
  return (
    <header className="rule-b sticky top-0 z-40 bg-background/80 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="rail-x mx-auto flex h-14 w-full max-w-3xl items-center justify-between gap-4 px-5 sm:px-8"
      >
        <Logo />
        <ul className="flex items-center gap-4 text-[0.8rem] text-muted sm:gap-6 sm:text-sm">
          {site.nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="transition-colors duration-150 hover:text-foreground">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1">
          <span className="hidden sm:contents">
            <Suspense fallback={null}>
              <ViewCount />
            </Suspense>
          </span>
          <a
            href={`https://github.com/${site.githubUsername}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex size-8 items-center justify-center rounded-md text-muted transition-colors duration-150 hover:bg-surface hover:text-foreground"
          >
            <SpriteIcon name="github" className="size-4" />
          </a>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
