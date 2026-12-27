"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Bell } from "lucide-react";
import { live, useGetNotificationsQuery, useGetUnreadCountQuery } from "@/src/redux/features/Admin/Notifications/notificationsApi";
import { NotificationLink, rowClass, useIsBuyer } from "./notifications";
import { NotificationsSkeleton } from "@/src/components/dashboard/skeletons";
import { Loading } from "@/src/components/ui/skeleton";

export function NotificationBell() {
  const { data: count = 0 } = useGetUnreadCountQuery(undefined, live);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <div
      ref={box} className="relative"
      // Tabbing past the last link closes it.
      onBlur={(event) => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
    >
      <button
        ref={button} type="button" aria-label={count ? `Notifications, ${count} unread` : "Notifications"}
        aria-expanded={open} aria-controls={open ? id : undefined} onClick={() => setOpen(!open)}
        className={"relative block rounded-xl p-2 transition-colors hover:bg-haven-deep/5 " + (open ? "bg-haven-deep/5" : "")}
      >
        <Bell className="w-5 h-5 text-haven-navy" />
        {count > 0 && (
          <span aria-hidden className="absolute -right-0.5 -top-0.5 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-red-600 px-1 text-[0.6875rem] font-semibold leading-none text-white tabular-nums">
            {count > 99 ? "99+" : count}
          </span>
        )}
      </button>
      {open && <Latest id={id} count={count} onClose={() => setOpen(false)} />}
    </div>
  );
}

function Latest({ id, count, onClose }: { id: string; count: number; onClose: () => void }) {
  const buyer = useIsBuyer();
  const { data, isFetching, refetch } = useGetNotificationsQuery({ page: 1, limit: 6 }, live);
  return (
    <div
      id={id} role="group" aria-label="Latest notifications"
      className="fixed inset-x-3 top-18 z-50 flex max-h-[calc(100dvh-6rem)] flex-col overflow-hidden rounded-2xl border border-haven-navy/10 bg-white shadow-2xl animate-in fade-in-0 slide-in-from-top-2 duration-200 motion-reduce:animate-none sm:left-auto sm:w-96 lg:absolute lg:right-0 lg:top-full lg:mt-2"
    >
      <div className="flex items-center justify-between gap-3 border-b border-haven-navy/10 px-4 py-3">
        <p className="font-semibold text-haven-navy">Notifications</p>
        {count > 0 && <span className="text-sm text-haven-muted">{count} unread</span>}
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">
        {data?.data.length ? (
          <ul className="divide-y divide-haven-navy/10">
            {data.data.map((item) => (
              <li key={item._id} className={rowClass(item)}><NotificationLink small item={item} onOpen={onClose} /></li>
            ))}
          </ul>
        ) : !data && isFetching ? <Loading><NotificationsSkeleton small /></Loading> : (
          <div role="status" className="px-4 py-10 text-center text-sm text-haven-muted">
            {data ? "Nothing yet. New activity appears here." : (
              <>Notifications could not be loaded. <button className="underline underline-offset-4" onClick={refetch}>Try again</button></>
            )}
          </div>
        )}
      </div>
      <Link
        href={buyer ? "/buyer/notifications" : "/admin/notifications"} onClick={onClose}
        className="flex items-center justify-center gap-2 border-t border-haven-navy/10 px-4 py-3 text-sm font-semibold text-haven-action outline-none transition-colors hover:bg-haven-mist focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-glass-blue"
      >
        See All Notifications <ArrowRight className="size-4" />
      </Link>
    </div>
  );
}
