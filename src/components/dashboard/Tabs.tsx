"use client";

import { useSearchParams } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Tab { id: string; label: string; icon: LucideIcon; content: React.ReactNode }

/** Tabs kept in the address as ?tab=, so a reload or a shared link opens the same one. */
export function Tabs({ label, tabs }: { label: string; tabs: Tab[] }) {
  const wanted = useSearchParams().get("tab");
  const current = tabs.find(({ id }) => id === wanted) ?? tabs[0];
  const open = (id: string) => window.history.replaceState(null, "", id === tabs[0].id ? window.location.pathname : "?tab=" + id);

  const onKeyDown = (event: React.KeyboardEvent) => {
    const at = tabs.indexOf(current), last = tabs.length - 1;
    const next = { ArrowRight: at === last ? 0 : at + 1, ArrowLeft: at ? at - 1 : last, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    open(tabs[next].id);
    document.getElementById("tab-" + tabs[next].id)?.focus();
  };

  return (
    <div className="space-y-6">
      <div
        role="tablist" aria-label={label} onKeyDown={onKeyDown}
        className="flex gap-1 rounded-2xl border border-haven-navy/10 bg-white p-1.5 sm:w-fit"
      >
        {tabs.map(({ id, label, icon: Icon }) => {
          const selected = id === current.id;
          return (
            <button
              key={id} id={"tab-" + id} type="button" role="tab" aria-selected={selected} aria-controls={"panel-" + id} tabIndex={selected ? 0 : -1}
              onClick={() => open(id)}
              className={cn(
                "flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors sm:px-6",
                "outline-none focus-visible:ring-2 focus-visible:ring-glass-blue focus-visible:ring-offset-2",
                selected ? "bg-haven-action text-white" : "text-haven-muted hover:bg-haven-mist hover:text-haven-navy",
              )}
            >
              <Icon className="size-4 shrink-0" /> {label}
            </button>
          );
        })}
      </div>
      {/* Every panel stays on the page, so unsaved text survives a look at another tab. */}
      {tabs.map(({ id, content }) => (
        <div key={id} id={"panel-" + id} role="tabpanel" aria-labelledby={"tab-" + id} hidden={id !== current.id}>{content}</div>
      ))}
    </div>
  );
}
