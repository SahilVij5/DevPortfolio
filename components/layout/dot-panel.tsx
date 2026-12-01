import { cn } from "@/lib/utils";

/** Decorative dot-matrix texture band that fades out towards its edges. */
export function DotPanel({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "dot-matrix h-12 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]",
        className,
      )}
    />
  );
}
