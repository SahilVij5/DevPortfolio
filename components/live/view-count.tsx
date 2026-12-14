import { Eye } from "lucide-react";
import { chipClass } from "@/components/ui/chip";
import { getVisitorStats } from "@/lib/live/stats";

const formatter = new Intl.NumberFormat("en-IN");

export async function ViewCount() {
  const stats = await getVisitorStats();
  if (!stats) return null;
  return (
    <span className={`${chipClass} cursor-default font-mono text-xs`} title="Unique daily visits">
      <Eye className="size-3.5" aria-hidden />
      <span className="tabular-nums">{formatter.format(stats.views)}</span>
      <span className="sr-only">unique daily visits</span>
    </span>
  );
}
