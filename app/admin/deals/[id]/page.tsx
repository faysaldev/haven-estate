import { requirePage } from "@/lib/session";
import DealDetails from "@/src/Page/Admin/DealDetails";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  await requirePage("/admin/deals");
  return <DealDetails id={(await params).id} />;
}
