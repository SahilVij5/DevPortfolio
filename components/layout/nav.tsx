import { Eye } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { Logo } from "@/components/brand/logo";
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
          {/* Stage 3 replaces this with the live count from Redis. */}
          <span className="mr-1 hidden items-center gap-1.5 font-mono text-xs text-subtle sm:inline-flex">
            <Eye className="size-3.5" aria-hidden />
            <span>—</span>
          </span>
          <a
            href={`https://github.com/${site.githubUsername}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex size-8 items-center justify-center rounded-md text-muted transition-colors duration-150 hover:bg-surface hover:text-foreground"
          >
            <SiGithub className="size-4" aria-hidden />
          </a>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
