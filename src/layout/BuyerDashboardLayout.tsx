"use client";

import type { ReactNode } from "react";
import { Bell, Calendar, CreditCard, LayoutDashboard, MessageSquare, ReceiptText, Settings } from "lucide-react";
import DashboardLayout, { type MenuEntry } from "./DashboardLayout";

const entries: MenuEntry[] = [{
  icon: LayoutDashboard, items: [
    { icon: LayoutDashboard, label: "Dashboard", path: "/buyer" },
    { icon: Calendar, label: "Schedule Viewing", path: "/buyer/schedule-viewing" },
    { icon: MessageSquare, label: "Request Info", path: "/buyer/request-info" },
    { icon: CreditCard, label: "My Bookings", path: "/buyer/bookings" },
    { icon: ReceiptText, label: "My Installments", path: "/buyer/installments" },
    { icon: Bell, label: "Notifications", path: "/buyer/notifications" },
    { icon: Settings, label: "Settings", path: "/buyer/settings" },
  ],
}];

export default function BuyerDashboardLayout({ children }: { children: ReactNode }) {
  return (
    <DashboardLayout
      entries={entries} root={{ path: "/buyer", label: "Dashboard" }} title="Buyer Dashboard" menuTitle="Menu" role="Buyer" profileHref="/buyer/settings"
    >
      {children}
    </DashboardLayout>
  );
}
