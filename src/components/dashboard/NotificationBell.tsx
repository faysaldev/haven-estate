"use client";

import Link from "next/link";
import { Bell } from "lucide-react";
import { live, useGetUnreadCountQuery } from "@/src/redux/features/Admin/Notifications/notificationsApi";

export function NotificationBell() {
  const { data: count = 0 } = useGetUnreadCountQuery(undefined, live);
  return (
    <Link
      href="/admin/notifications" aria-label={count ? `Notifications, ${count} unread` : "Notifications"}
      className="relative rounded-xl p-2 transition-colors hover:bg-haven-deep/5"
    >
      <Bell className="w-5 h-5 text-haven-navy" />
      {count > 0 && (
        <span aria-hidden className="absolute -right-0.5 -top-0.5 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-red-600 px-1 text-[0.6875rem] font-semibold leading-none text-white tabular-nums">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}
