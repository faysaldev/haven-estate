"use client";

import { addDays, format, isSameMonth, startOfWeek } from "date-fns";
import { Plus } from "lucide-react";
import { panel } from "@/src/components/leads/fields";
import type { Viewing } from "@/src/types/inquiry.type";
import { todayKey } from "@/src/utils/finance";

export type Span = "month" | "week";
export const dayKey = (date: Date) => format(date, "yyyy-MM-dd");
// Times arrive as "14:30". Older ones may be free text, so show those as they are.
export const showTime = (time: string) =>
  /^\d{2}:\d{2}$/.test(time) ? format(new Date("2000-01-01T" + time), "h:mm a") : time;

// Whole weeks, Monday first. A month includes the days that complete its first and last week.
export function calendarDays(anchor: Date, span: Span) {
  const first = startOfWeek(span === "week" ? anchor : new Date(anchor.getFullYear(), anchor.getMonth(), 1), { weekStartsOn: 1 });
  const days = [first];
  for (let day = addDays(first, 1); days.length % 7 || (span === "month" && isSameMonth(day, anchor)); day = addDays(day, 1)) days.push(day);
  return days;
}

const colors: Record<Viewing["status"], string> = {
  Scheduled: "border-haven-action bg-haven-action/10",
  Completed: "border-emerald-500 bg-emerald-50",
  Cancelled: "border-red-400 bg-red-50 line-through",
};

export function ViewingsCalendar({ anchor, span, viewings, onOpen, onAdd }: {
  anchor: Date; span: Span; viewings: Viewing[]; onOpen: (day: string) => void; onAdd: (day: string) => void;
}) {
  const today = todayKey();
  const days = calendarDays(anchor, span);
  const shown = span === "week" ? 12 : 3;
  return (
    <div className={panel + " overflow-hidden"}>
      <div aria-hidden className="grid grid-cols-7 border-b border-haven-navy/10 bg-haven-mist text-center text-xs font-medium text-haven-muted">
        {days.slice(0, 7).map((day) => <span key={+day} className="py-2.5">{format(day, "EEE")}</span>)}
      </div>
      <div className="grid grid-cols-7 gap-px bg-haven-navy/10">
        {days.map((day) => {
          const key = dayKey(day), list = viewings.filter(({ view_date }) => view_date.slice(0, 10) === key);
          const outside = span === "month" && !isSameMonth(day, anchor);
          return (
            <div
              key={key}
              className={"relative min-w-0 p-1 transition-colors sm:p-2 " + (span === "week" ? "min-h-40 sm:min-h-96 " : "min-h-20 sm:min-h-32 ") +
                (key === today ? "bg-[#eaf4fc] hover:bg-[#deeefb]" : "bg-white hover:bg-haven-mist")}
            >
              <button
                className="absolute inset-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-haven-action"
                aria-label={`${format(day, "EEEE, d MMMM yyyy")}, ${list.length} viewing${list.length === 1 ? "" : "s"}`}
                aria-current={key === today ? "date" : undefined} onClick={() => onOpen(key)}
              />
              <div className="pointer-events-none relative flex items-center justify-between">
                <span
                  className={"flex size-7 items-center justify-center rounded-full text-sm " +
                    (key === today ? "bg-haven-action font-semibold text-white" : outside ? "text-haven-muted/70" : "font-medium text-haven-navy")}
                >
                  {format(day, "d")}
                </span>
                <button
                  aria-label={"Add a viewing on " + format(day, "d MMMM")} onClick={() => onAdd(key)}
                  className="pointer-events-auto hidden rounded-lg p-1.5 text-haven-muted transition-colors hover:bg-haven-action hover:text-white sm:block"
                >
                  <Plus className="size-4" />
                </button>
              </div>
              {list.length > 0 && (
                <div className="pointer-events-none relative mt-1" aria-hidden>
                  {/* A phone has no room for names, so it shows how many. */}
                  <span className="mx-auto flex size-6 items-center justify-center rounded-full bg-haven-navy text-xs text-white sm:hidden">{list.length}</span>
                  <div className="hidden space-y-1 sm:block">
                    {list.slice(0, shown).map((viewing) => (
                      <p key={viewing._id} className={"truncate rounded-md border-l-2 px-1.5 py-0.5 text-xs text-haven-navy " + colors[viewing.status]}>
                        <span className="font-medium">{showTime(viewing.view_time)}</span> {viewing.name}
                      </p>
                    ))}
                    {list.length > shown && <p className="px-1.5 text-xs text-haven-muted">{list.length - shown} more</p>}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
