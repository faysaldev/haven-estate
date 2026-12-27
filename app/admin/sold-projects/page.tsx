import { requirePage } from "@/lib/session";
import SoldProjects from "@/src/Page/Admin/SoldProjects";

export default async function Page() {
  await requirePage("/admin/sold-projects");
  return <SoldProjects />;
}
