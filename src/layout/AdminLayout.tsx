"use client";

import type { ReactNode } from "react";
import {
  LayoutDashboard,
  Building2,
  CalendarCheck,
  Contact,
  House,
  Landmark,
  Layers,
  Users,
  UserSearch,
  UserCheck,
  ListTodo,
  FileText,
  Wallet,
  ChartColumn,
  BadgeCheck,
  Calendar,
  MessageSquare,
  CreditCard,
  Settings,
  Bell,
  UserRound,
  Shield,
  type LucideIcon,
} from "lucide-react";
import { selectCurrentUser } from "../redux/features/auth/authSlice";
import { useAppSelector } from "../redux/hooks";
import { canOpen, homeFor, profileFor, roleLabels, type AdminPage } from "../utils/roles";
import DashboardLayout, { type MenuPage } from "./DashboardLayout";

const menu: { group?: string; icon: LucideIcon; items: (MenuPage & { path: AdminPage })[] }[] = [
  { icon: LayoutDashboard, items: [{ icon: LayoutDashboard, label: "Dashboard", path: "/admin" }] },
  {
    group: "Leads", icon: Contact, items: [
      { icon: UserSearch, label: "Leads", path: "/admin/leads" },
      { icon: ListTodo, label: "Follow-ups", path: "/admin/follow-ups" },
      { icon: UserCheck, label: "Customers", path: "/admin/customers" },
    ],
  },
  {
    group: "Properties", icon: Building2, items: [
      { icon: House, label: "Properties", path: "/admin/properties" },
      { icon: Layers, label: "Projects", path: "/admin/projects" },
      { icon: BadgeCheck, label: "Sold Projects", path: "/admin/sold-projects" },
    ],
  },
  {
    group: "Bookings", icon: CalendarCheck, items: [
      { icon: CreditCard, label: "Bookings", path: "/admin/bookings" },
      { icon: Calendar, label: "Viewings", path: "/admin/viewings" },
      { icon: MessageSquare, label: "Requests", path: "/admin/requests" },
    ],
  },
  {
    group: "Finance", icon: Landmark, items: [
      { icon: ChartColumn, label: "Finance", path: "/admin/finance" },
      { icon: Wallet, label: "Payments", path: "/admin/payments" },
      { icon: FileText, label: "Deals", path: "/admin/deals" },
    ],
  },
  {
    icon: Settings, items: [
      { icon: Users, label: "Staff", path: "/admin/staff" },
      { icon: Bell, label: "Notifications", path: "/admin/notifications" },
      { icon: Settings, label: "General", path: "/admin/general" },
      { icon: UserRound, label: "Profile", path: "/admin/profile" },
    ],
  },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  const role = useAppSelector(selectCurrentUser)?.role ?? "admin";
  // Only pages this role can open.
  const entries = menu
    .map((entry) => ({ ...entry, items: entry.items.filter(({ path }) => canOpen(role, path)) }))
    .filter(({ items }) => items.length);
  return (
    <DashboardLayout
      entries={entries} root={{ path: "/admin", label: "Admin", href: homeFor(role) }} menuTitle="Management" profileHref={profileFor(role)}
      title={<><Shield className="size-3" /> Admin Panel</>} role={<><Shield className="size-3" /> {roleLabels[role]}</>}
    >
      {children}
    </DashboardLayout>
  );
}
