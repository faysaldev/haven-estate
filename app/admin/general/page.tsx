import { requirePage } from "@/lib/session";
import GeneralSettings from "@/src/Page/Admin/GeneralSettings";

export default async function Page() {
  await requirePage("/admin/general");
  return <GeneralSettings />;
}
