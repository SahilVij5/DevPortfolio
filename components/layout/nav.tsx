import { Suspense } from "react";
import { Logo } from "@/components/brand/logo";
import { ViewCount } from "@/components/live/view-count";
import { chipClass } from "@/components/ui/chip";
import { SpriteIcon } from "@/components/ui/sprite-icon";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { site } from "@/content/site";
import { MobileMenu } from "./mobile-menu";

export function Nav() {
  return (
    <header className="rule-b sticky top-0 z-40 bg-background/80 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="rail-x mx-auto flex h-14 w-full max-w-3xl items-center justify-between gap-3 px-5 sm:px-8"
      >
        <div className="flex items-center gap-6">
          <Logo />
          <ul className="hidden items-center gap-5 text-sm text-muted sm:flex">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors duration-150 hover:text-foreground">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex items-center gap-1.5">
          <Suspense fallback={null}>
            <ViewCount />
          </Suspense>
          <a
            href={`https://github.com/${site.githubUsername}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className={chipClass}
          >
            <SpriteIcon name="github" className="size-4" />
          </a>
          <ThemeToggle />
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}
