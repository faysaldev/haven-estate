"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { BrandLogo } from "@/src/components/Common/BrandLogo";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Building2,
  Calendar,
  MessageSquare,
  CreditCard,
  Settings,
} from "lucide-react";
interface BuyerLayoutProps {
  children: ReactNode;
}

const BuyerLayout = ({ children }: BuyerLayoutProps) => {
  const pathname = usePathname();

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/admin" },
    { icon: Building2, label: "Properties", path: "/admin/properties" },
    { icon: Calendar, label: "Viewings", path: "/admin/viewings" },
    { icon: MessageSquare, label: "Requests", path: "/admin/requests" },
    { icon: CreditCard, label: "Bookings", path: "/admin/bookings" },
    { icon: Settings, label: "General", path: "/admin/general" },
  ];

  return (
    <div className="min-h-screen bg-white flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-haven-navy/20 bg-haven-mist fixed h-full">
        <div className="p-6 border-b border-haven-navy/20">
          <Link href="/" className="inline-flex shrink-0 items-center">
            <BrandLogo className="w-44" />
          </Link>
          <p className="text-sm text-haven-muted mt-1">Admin Panel</p>
        </div>

        <nav className="p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.path;

            return (
              <Link
                key={item.path}
                href={item.path}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                  isActive
                    ? "bg-haven-action text-white"
                    : "text-haven-muted hover:bg-haven-deep/10 hover:text-haven-navy"
                )}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8 bg-white">{children}</main>
    </div>
  );
};

export default BuyerLayout;
