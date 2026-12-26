import { requireRole } from "@/lib/session";
import AdminLayout from "@/src/layout/AdminLayout";
import ProtectedProvider from "@/src/Provider/ProtectedProvider";
import { ReactNode } from "react";

export default async function AdminLayoutWrapper({
  children,
}: {
  children: ReactNode;
}) {
  await requireRole("admin");
  return (
    <ProtectedProvider allowedRoles={["admin"]}>
      <AdminLayout>{children}</AdminLayout>
    </ProtectedProvider>
  );
}
