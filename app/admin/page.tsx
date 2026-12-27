import { requirePage } from "@/lib/session";
import Dashboard from "@/src/Page/Admin/Dashboard";

export default async function Page() {
  await requirePage("/admin");
  return <Dashboard />;
}
