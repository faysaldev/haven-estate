import { TrendingDown, TrendingUp } from "lucide-react";

/** What is new this month so far, next to the same days of last month. Null when it was not counted for that whole time. */
export interface MonthChangeData { current: number | null; previous: number | null }

export function MonthChange({ change }: { change?: MonthChangeData }) {
  if (!change) return null;
  const { current, previous } = change;
  if (current === null) return <p className="mt-2 text-xs text-haven-muted">Monthly count starts next month</p>;
  const percent = previous ? Math.round(((current - previous) / previous) * 100) : 0;
  const Arrow = percent < 0 ? TrendingDown : TrendingUp;
  return (
    <div className="mt-2 text-xs text-haven-muted">
      <p className="text-sm font-medium text-haven-navy">{current.toLocaleString("en-US")} new this month</p>
      {previous !== null && (
        <p className="mt-0.5">
          {percent ? (
            <>
              <span className={"mr-1 inline-flex items-center gap-1 font-medium " + (percent < 0 ? "text-red-700" : "text-emerald-700")}>
                <Arrow className="size-3.5" aria-hidden /> {percent > 0 && "+"}{percent.toLocaleString("en-US")}%
              </span>
              vs this time last month
            </>
          ) : previous || !current ? "Same as this time last month" : "None by this time last month"}
        </p>
      )}
    </div>
  );
}
