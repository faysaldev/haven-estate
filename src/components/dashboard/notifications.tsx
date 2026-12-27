import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { Bell, Calendar, CreditCard, MessageSquare, ReceiptText, UserSearch, Wallet } from "lucide-react";
import { useMarkReadMutation, type Notification } from "@/src/redux/features/Admin/Notifications/notificationsApi";
import { selectCurrentUser } from "@/src/redux/features/auth/authSlice";
import { useAppSelector } from "@/src/redux/hooks";

// Where each kind opens, for staff and for buyers.
const kinds: Record<Notification["type"], { icon: typeof Bell; admin: string; buyer: string }> = {
  viewing: { icon: Calendar, admin: "/admin/viewings?open=", buyer: "/buyer/schedule-viewing?open=" },
  request: { icon: MessageSquare, admin: "/admin/requests?open=", buyer: "/buyer/request-info?open=" },
  booking: { icon: CreditCard, admin: "/admin/bookings?open=", buyer: "/buyer/bookings?open=" },
  lead: { icon: UserSearch, admin: "/admin/leads/", buyer: "/buyer/notifications?" },
  payment: { icon: Wallet, admin: "/admin/payments?open=", buyer: "/buyer/installments?open=" },
  deal: { icon: ReceiptText, admin: "/admin/deals/", buyer: "/buyer/installments?open=" },
};

export const useIsBuyer = () => useAppSelector(selectCurrentUser)?.role === "user";

/** One notification. Opens the exact item and counts as read. */
export function NotificationLink({ item: { _id, type, item, title, text, readAt, createdAt }, small, onOpen }: {
  item: Notification; small?: boolean; onOpen?: () => void;
}) {
  const buyer = useIsBuyer();
  const [markRead] = useMarkReadMutation();
  const { icon: Icon, ...paths } = kinds[type];
  return (
    <Link
      href={paths[buyer ? "buyer" : "admin"] + item}
      onClick={() => { if (!readAt) markRead(_id); onOpen?.(); }}
      className={"flex min-w-0 flex-1 items-start outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-glass-blue " +
        (small ? "gap-3 px-4 py-3" : "gap-4 p-4 sm:px-6")}
    >
      <span className={"grid shrink-0 place-items-center rounded-xl bg-haven-mist text-haven-navy " + (small ? "size-9" : "size-11")}>
        <Icon className={small ? "size-4" : "size-5"} />
      </span>
      <span className="min-w-0 flex-1 text-sm wrap-anywhere">
        <span className={"block text-haven-navy " + (readAt ? "" : "font-semibold")}>{title}</span>
        <span className={"text-haven-muted " + (small ? "line-clamp-2" : "block")}>{text}</span>
        <span className="mt-0.5 block text-xs text-haven-muted">{formatDistanceToNow(new Date(createdAt), { addSuffix: true })}</span>
      </span>
      {!readAt && <span className={(small ? "mt-1.5" : "self-center") + " size-2.5 shrink-0 rounded-full bg-haven-action"}><span className="sr-only">Unread</span></span>}
    </Link>
  );
}

export const rowClass = (item: Notification) => "flex items-center transition-colors hover:bg-haven-mist " + (item.readAt ? "" : "bg-haven-action/5");
