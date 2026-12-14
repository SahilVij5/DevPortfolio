"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { chipClass } from "./chip";

/** Both icons are rendered and swapped via CSS, so markup is identical on server and client. */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className={chipClass}
      aria-label="Toggle colour theme"
    >
      <Sun className="hidden size-4 dark:block" aria-hidden />
      <Moon className="size-4 dark:hidden" aria-hidden />
    </button>
  );
}
