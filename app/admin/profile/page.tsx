import { requirePage } from "@/lib/session";
import ProfilePage from "@/src/Page/Admin/ProfilePage";

export default async function Page() {
  await requirePage("/admin/profile");
  return <ProfilePage />;
}
