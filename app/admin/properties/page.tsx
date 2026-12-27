import { requirePage } from "@/lib/session";
import PropertiesManagement from "@/src/Page/Admin/PropertiesManagement";

export default async function Page() {
  await requirePage("/admin/properties");
  return <PropertiesManagement />;
}
