import { requirePage } from "@/lib/session";
import ViewingsManagement from "@/src/Page/Admin/ViewingsManagement";

export default async function Page() {
  await requirePage("/admin/viewings");
  return <ViewingsManagement />;
}
