import { requirePage } from "@/lib/session";
import { SoldProjectDetails } from "@/src/Page/Admin/SoldProjects";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  await requirePage("/admin/sold-projects");
  return <SoldProjectDetails id={(await params).id} />;
}
