import { requirePage } from "@/lib/session";
import LeadsManagement from "@/src/Page/Admin/LeadsManagement";

export default async function Page() {
  await requirePage("/admin/leads");
  return <LeadsManagement />;
}
