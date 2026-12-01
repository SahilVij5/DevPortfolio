import { Eye } from "lucide-react";
import { getVisitorStats } from "@/lib/live/stats";

const formatter = new Intl.NumberFormat("en-IN");

export async function ViewCount() {
  const stats = await getVisitorStats();
  if (!stats) return null;
  return (
    <span
      className="mr-1 inline-flex items-center gap-1.5 font-mono text-xs text-subtle"
      title="Unique daily visits"
    >
      <Eye className="size-3.5" aria-hidden />
      <span className="tabular-nums">{formatter.format(stats.views)}</span>
      <span className="sr-only">page views</span>
    </span>
  );
}
