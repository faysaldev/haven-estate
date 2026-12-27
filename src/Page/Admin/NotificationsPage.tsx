"use client";

import { useState } from "react";
import { Bell, Check, CheckCheck } from "lucide-react";
import { toast } from "sonner";
import { NotificationLink, rowClass, useIsBuyer } from "@/src/components/dashboard/notifications";
import { PageBanner, PageState } from "@/src/components/dashboard/PageBanner";
import { NotificationsSkeleton } from "@/src/components/dashboard/skeletons";
import { PageControls } from "@/src/components/dashboard/PageControls";
import { panel } from "@/src/components/leads/fields";
import { Button } from "@/src/components/ui/button";
import { live, useGetNotificationsQuery, useMarkReadMutation } from "@/src/redux/features/Admin/Notifications/notificationsApi";
import { apiError } from "@/src/utils/apiError";

export default function NotificationsPage() {
  const buyer = useIsBuyer();
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [page, setPage] = useState(1);
  const { data, currentData, isFetching, refetch } = useGetNotificationsQuery(
    { page, limit: 20, ...(unreadOnly && { view: "unread" as const }) }, live);
  const [markRead, { isLoading }] = useMarkReadMutation();
  const read = (id?: string) => markRead(id).unwrap().then(() => { if (!id) setPage(1); })
    .catch((error) => toast.error(apiError(error, "Could not mark this as read. Try again.")));

  // Reading the last unread one on a page leaves that page empty.
  if (currentData && page > 1 && !currentData.data.length) setPage(page - 1);

  return (
    <div className="space-y-6 animate-[fadeIn_0.5s_ease-out]">
      <PageBanner
        icon={Bell} title="Notifications" description={buyer ? "News about your viewings, requests, bookings and payments" : "New activity that needs you"}
        count={{ label: "Unread", value: data?.unread }} loading={isFetching}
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
          onClick={() => read()}
        >
          <CheckCheck /> Mark All as Read
        </Button>
      </div>

      {!currentData ? (
        <PageState loading={isFetching} skeleton={<NotificationsSkeleton />} message="Notifications could not be loaded." onRetry={refetch} />
      ) : !currentData.data.length ? (
        <p className={panel + " p-16 text-center text-haven-muted"}>{unreadOnly ? "You have read everything." : "Nothing yet. New activity appears here."}</p>
      ) : (
        <ul className={panel + " divide-y divide-haven-navy/10 overflow-hidden"}>
          {currentData.data.map((item) => (
            <li key={item._id} className={rowClass(item)}>
              <NotificationLink item={item} />
              {!item.readAt && (
                <Button
                  size="icon" variant="ghost" className="mr-3 shrink-0 sm:mr-4" aria-label={"Mark as read: " + item.title} title="Mark as read"
                  onClick={() => read(item._id)}
                >
                  <Check />
                </Button>
              )}
            </li>
          ))}
        </ul>
      )}
      <PageControls page={page} totalPages={currentData?.pagination.totalPages ?? 0} onChange={setPage} />
    </div>
  );
}
