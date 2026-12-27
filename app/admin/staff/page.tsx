import { requirePage } from "@/lib/session";
import StaffManagement from "@/src/Page/Admin/StaffManagement";

export default async function Page() {
  await requirePage("/admin/staff");
  return <StaffManagement />;
}
