import { requireRole } from "@/lib/session";
import AdminLayout from "@/src/layout/AdminLayout";
import ProtectedProvider from "@/src/Provider/ProtectedProvider";
import { staffRoles } from "@/src/utils/roles";
import { privateMeta } from "@/lib/seo";
import { ReactNode } from "react";

export const metadata = privateMeta("Admin");

export default async function AdminLayoutWrapper({
  children,
}: {
  children: ReactNode;
}) {
  await requireRole(...staffRoles);
  return (
    <ProtectedProvider allowedRoles={[...staffRoles]}>
      <AdminLayout>{children}</AdminLayout>
    </ProtectedProvider>
  );
}
