import { requirePage } from "@/lib/session";
import DealsManagement from "@/src/Page/Admin/DealsManagement";

export default async function Page() {
  await requirePage("/admin/deals");
  return <DealsManagement />;
}
