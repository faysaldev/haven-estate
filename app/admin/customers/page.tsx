import { requirePage } from "@/lib/session";
import CustomersManagement from "@/src/Page/Admin/CustomersManagement";

export default async function Page() {
  await requirePage("/admin/customers");
  return <CustomersManagement />;
}
