"use client";

import { useState } from "react";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { Bell, Calendar, CheckCheck, CreditCard, MessageSquare, UserSearch, Wallet } from "lucide-react";
import { toast } from "sonner";
import { PageBanner, PageState } from "@/src/components/dashboard/PageBanner";
import { PageControls } from "@/src/components/dashboard/PageControls";
import { panel } from "@/src/components/leads/fields";
import { Button } from "@/src/components/ui/button";
import {
  live, useGetNotificationsQuery, useMarkReadMutation, type Notification,
} from "@/src/redux/features/Admin/Notifications/notificationsApi";
import { apiError } from "@/src/utils/apiError";

const kinds: Record<Notification["type"], { icon: typeof Bell; href: (id: string) => string }> = {
  viewing: { icon: Calendar, href: (id) => "/admin/viewings?open=" + id },
  request: { icon: MessageSquare, href: (id) => "/admin/requests?open=" + id },
  booking: { icon: CreditCard, href: (id) => "/admin/bookings?open=" + id },
  lead: { icon: UserSearch, href: (id) => "/admin/leads/" + id },
  payment: { icon: Wallet, href: (id) => "/admin/payments?open=" + id },
};

export default function NotificationsPage() {
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [page, setPage] = useState(1);
  const { data, currentData, isFetching, refetch } = useGetNotificationsQuery(
    { page, limit: 20, ...(unreadOnly && { view: "unread" as const }) }, live);
  const [markRead, { isLoading }] = useMarkReadMutation();

  return (
    <div className="space-y-6 animate-[fadeIn_0.5s_ease-out]">
      <PageBanner
        icon={Bell} title="Notifications" description="New activity that needs you"
        count={data && { label: "Unread", value: data.unread }}
      />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label="Show" className="flex gap-1 rounded-full border border-haven-navy/10 bg-white p-1">
          {([[false, "All"], [true, "Unread"]] as const).map(([value, label]) => (
            <Button
              key={label} size="sm" className="rounded-full" aria-pressed={unreadOnly === value} variant={unreadOnly === value ? "default" : "ghost"}
              onClick={() => { setUnreadOnly(value); setPage(1); }}
            >
              {label}
            </Button>
          ))}
        </div>
        <Button
          variant="outline" disabled={isLoading || !data?.unread}
          onClick={() => markRead().unwrap().then(() => setPage(1))
            .catch((error) => toast.error(apiError(error, "Could not mark these as read. Try again.")))}
        >
          <CheckCheck /> Mark All as Read
        </Button>
      </div>

      {!currentData ? (
        <PageState loading={isFetching} message="Notifications could not be loaded." onRetry={refetch} />
      ) : !currentData.data.length ? (
        <p className={panel + " p-16 text-center text-haven-muted"}>{unreadOnly ? "You have read everything." : "Nothing yet. New activity appears here."}</p>
      ) : (
        <ul className={panel + " divide-y divide-haven-navy/10 overflow-hidden"}>
          {currentData.data.map(({ _id, type, item, title, text, readAt, createdAt }) => {
            const { icon: Icon, href } = kinds[type];
            return (
              <li key={_id}>
                <Link
                  href={href(item)} onClick={() => { if (!readAt) markRead(_id); }}
                  className={"flex items-start gap-4 p-4 transition-colors hover:bg-haven-mist sm:px-6 " + (readAt ? "" : "bg-haven-action/5")}
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-haven-mist text-haven-navy"><Icon className="size-5" /></span>
                  <span className="min-w-0 flex-1 text-sm wrap-anywhere">
                    <span className={"block text-haven-navy " + (readAt ? "" : "font-semibold")}>{title}</span>
                    <span className="block text-haven-muted">{text}</span>
                    <span className="mt-0.5 block text-xs text-haven-muted">{formatDistanceToNow(new Date(createdAt), { addSuffix: true })}</span>
                  </span>
                  {!readAt && <span className="mt-1.5 size-2.5 shrink-0 rounded-full bg-haven-action"><span className="sr-only">Unread</span></span>}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
      <PageControls page={page} totalPages={currentData?.pagination.totalPages ?? 0} onChange={setPage} />
    </div>
  );
}
