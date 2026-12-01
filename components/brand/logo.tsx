import Link from "next/link";
import { site } from "@/content/site";
import { Seal } from "./seal";

export function Logo() {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-2.5"
      aria-label={`${site.name}, home`}
    >
      <Seal className="size-6 transition-transform duration-200 ease-out group-hover:-rotate-6" />
      <span className="hidden font-mono text-sm font-medium tracking-tight min-[480px]:inline">{site.name}</span>
    </Link>
  );
}
