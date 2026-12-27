import { requirePage } from "@/lib/session";
import BookingsManagement from "@/src/Page/Admin/BookingsManagement";

export default async function Page() {
  await requirePage("/admin/bookings");
  return <BookingsManagement />;
}
