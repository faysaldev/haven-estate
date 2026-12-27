import { requirePage } from "@/lib/session";
import PaymentsManagement from "@/src/Page/Admin/PaymentsManagement";

export default async function Page() {
  await requirePage("/admin/payments");
  return <PaymentsManagement />;
}
