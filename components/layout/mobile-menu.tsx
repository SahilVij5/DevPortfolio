"use client";

import { Menu } from "lucide-react";
import { useRef } from "react";
import { chipClass } from "@/components/ui/chip";
import { site } from "@/content/site";

/** Section links for small screens, using the native popover (light-dismiss + Esc for free). */
export function MobileMenu() {
  const popover = useRef<HTMLDivElement>(null);
  return (
    <div className="sm:hidden">
      <button type="button" popoverTarget="mobile-menu" aria-label="Open menu" className={chipClass}>
        <Menu className="size-4" aria-hidden />
      </button>
      <div
        ref={popover}
        id="mobile-menu"
        popover="auto"
        className="fixed inset-auto top-16 right-4 m-0 w-44 rounded-lg border border-line-strong bg-background p-1.5 text-sm text-foreground shadow-lg"
      >
        <ul>
          {site.nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => popover.current?.hidePopover()}
                className="block rounded-md px-3 py-2 text-muted transition-colors duration-150 hover:bg-surface hover:text-foreground"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
