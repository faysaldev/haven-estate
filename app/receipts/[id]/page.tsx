import type { Metadata } from "next";
import { requireRole } from "@/lib/session";
import ReceiptPage from "@/src/Page/ReceiptPage";
import { staffRoles } from "@/src/utils/roles";

export const metadata: Metadata = { title: "Payment Receipt", robots: { index: false } };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  await requireRole("user", ...staffRoles);
  return <ReceiptPage id={(await params).id} />;
}
