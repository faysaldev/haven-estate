import { requireRole } from "@/lib/session";
import BuyerDashboardLayout from "@/src/layout/BuyerDashboardLayout";
import ProtectedProvider from "@/src/Provider/ProtectedProvider";
import { ReactNode } from "react";

export default async function BuyerLayoutWrapper({
  children,
}: {
  children: ReactNode;
}) {
  await requireRole("user");
  return (
    <ProtectedProvider allowedRoles={["user"]}>
      <BuyerDashboardLayout>{children}</BuyerDashboardLayout>
    </ProtectedProvider>
  );
}
