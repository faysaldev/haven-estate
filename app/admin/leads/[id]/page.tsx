import { requirePage } from "@/lib/session";
import LeadDetails from "@/src/Page/Admin/LeadDetails";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  await requirePage("/admin/leads");
  return <LeadDetails id={(await params).id} />;
}
