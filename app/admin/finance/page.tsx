import { requirePage } from "@/lib/session";
import FinanceOverview from "@/src/Page/Admin/FinanceOverview";

export default async function Page() {
  await requirePage("/admin/finance");
  return <FinanceOverview />;
}
