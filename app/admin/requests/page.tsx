import { requirePage } from "@/lib/session";
import RequestsManagement from "@/src/Page/Admin/RequestsManagement";

export default async function Page() {
  await requirePage("/admin/requests");
  return <RequestsManagement />;
}
