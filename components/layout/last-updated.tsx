import buildInfo from "@/lib/generated/build-info.json";

const fmt = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});

/** Date of the latest commit, captured at build time by scripts/build-info.mjs. */
export function LastUpdated() {
  const date = new Date(buildInfo.lastUpdated);
  return (
    <>
      Last updated <time dateTime={buildInfo.lastUpdated}>{fmt.format(date)}</time>
    </>
  );
}
