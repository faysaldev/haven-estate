"use client";

import { useEffect, useRef, useState } from "react";
import { panel } from "@/src/components/leads/fields";
import type { Month } from "@/src/types/finance.type";
import { money, shortMoney, showMonth, todayKey } from "@/src/utils/finance";
import { heading } from "./parts";

const series = [
  { key: "received", label: "Received", color: "#007CDB" },
  { key: "expected", label: "Coming due", color: "#EB6834" },
] as const;

// A round number at or above the tallest column, split into four even steps.
function scale(highest: number) {
  const rough = Math.max(highest, 1) / 4, size = 10 ** Math.floor(Math.log10(rough));
  const step = [1, 2, 2.5, 5, 10].map((n) => n * size).find((n) => n >= rough)!;
  return [4, 3, 2, 1, 0].map((n) => n * step);
}

export function MonthChart({ months }: { months: Month[] }) {
  const [active, setActive] = useState<string>();
  const ticks = scale(Math.max(...months.map(({ received, expected }) => Math.max(received, 0) + expected)));
  const height = (amount: number) => Math.max(0, (amount / ticks[0]) * 100) + "%";
  const box = useRef<HTMLDivElement>(null);
  const today = months.findIndex(({ month }) => month === todayKey().slice(0, 7));
  // On a phone only part of the year fits, so start with this month in the middle.
  useEffect(() => {
    const { scrollWidth = 0, clientWidth = 0 } = box.current ?? {};
    box.current?.scrollTo({ left: ((today + 0.5) / months.length) * scrollWidth - clientWidth / 2 });
  }, [today, months.length]);
  const shown = months.find(({ month }) => month === active) ?? months.find(({ month }) => month === todayKey().slice(0, 7))!;

  return (
    <section className={panel + " p-5 sm:p-6"}>
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
        <div>
          <h2 className={heading}>Money by month</h2>
          <ul className="mt-2 flex gap-4 text-sm text-haven-muted">
            {series.map(({ key, label, color }) => (
              <li key={key} className="flex items-center gap-1.5"><span className="size-2.5 rounded-xs" style={{ background: color }} /> {label}</li>
            ))}
          </ul>
        </div>
        <dl aria-live="polite" className="text-sm sm:text-right">
          <dt className="font-medium text-haven-navy">{showMonth(shown.month, "MMMM yyyy")}</dt>
          {series.map(({ key, label }) => <dd key={key} className="text-haven-muted tabular-nums">{label}: {money(shown[key])}</dd>)}
        </dl>
      </div>
      <div ref={box} className="relative mt-4 overflow-x-auto pt-2 pb-1">
        <div className="flex min-w-[40rem]">
          <div aria-hidden className="sticky left-0 z-10 w-15 shrink-0 bg-white text-right text-xs text-haven-muted tabular-nums">
            <div className="relative h-56">
              {ticks.map((tick, i) => <span key={tick} className="absolute right-3 -translate-y-1/2" style={{ top: i * 25 + "%" }}>{shortMoney(tick)}</span>)}
            </div>
          </div>
          <div className="relative flex-1">
            <div aria-hidden className="absolute inset-x-0 top-0 h-56">
              {ticks.map((tick, i) => <div key={tick} className="absolute inset-x-0 h-px bg-haven-navy/10" style={{ top: i * 25 + "%" }} />)}
            </div>
            <div className="relative flex">
              {months.map(({ month, received, expected }) => (
                <button
                  key={month} type="button"
                  aria-label={`${showMonth(month)}: ${money(received)} received, ${money(expected)} coming due`}
                  onMouseEnter={() => setActive(month)} onMouseLeave={() => setActive(undefined)}
                  onFocus={() => setActive(month)} onBlur={() => setActive(undefined)}
                  className="group flex-1 rounded-sm focus-visible:outline-2 focus-visible:outline-haven-action"
                >
                  <span className="flex h-56 flex-col items-center justify-end gap-0.5 rounded-sm group-hover:bg-haven-navy/5">
                    {expected > 0 && <span className="w-full max-w-5 rounded-t-sm" style={{ height: height(expected), background: series[1].color }} />}
                    {received > 0 && (
                      <span className={"w-full max-w-5 " + (expected > 0 ? "" : "rounded-t-sm")} style={{ height: height(received), background: series[0].color }} />
                    )}
                  </span>
                  <span className="mt-2 block text-xs text-haven-muted">
                    {showMonth(month, "MMM")}<br />{month.endsWith("-01") || month === months[0].month ? month.slice(0, 4) : "\u00a0"}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <details className="mt-3 text-sm text-haven-navy">
        <summary className="cursor-pointer text-haven-muted hover:text-haven-navy">Show as a table</summary>
        <table className="mt-3 w-full max-w-lg text-left [&_td]:py-1.5 [&_th]:py-1.5">
          <thead><tr className="text-haven-muted"><th className="font-medium">Month</th><th className="font-medium">Received</th><th className="font-medium">Coming due</th></tr></thead>
          <tbody className="tabular-nums">
            {months.map(({ month, received, expected }) => (
              <tr key={month}><td>{showMonth(month)}</td><td>{money(received)}</td><td>{money(expected)}</td></tr>
            ))}
          </tbody>
        </table>
      </details>
    </section>
  );
}
