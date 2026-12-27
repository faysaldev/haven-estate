import { requirePage } from "@/lib/session";
import FollowUpsManagement from "@/src/Page/Admin/FollowUpsManagement";

export default async function Page() {
  await requirePage("/admin/follow-ups");
  return <FollowUpsManagement />;
}
