import { requirePage } from "@/lib/session";
import ProjectsManagement from "@/src/Page/Admin/ProjectsManagement";

export default async function Page() {
  await requirePage("/admin/projects");
  return <ProjectsManagement />;
}
