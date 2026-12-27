import { requirePage } from "@/lib/session";
import NotificationsPage from "@/src/Page/Admin/NotificationsPage";

export default async function Page() {
  await requirePage("/admin/notifications");
  return <NotificationsPage />;
}
