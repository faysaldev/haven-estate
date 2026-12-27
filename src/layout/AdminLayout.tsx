"use client";

import { ReactNode, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { NotificationBell } from "@/src/components/dashboard/NotificationBell";
import { BrandLogo } from "@/src/components/Common/BrandLogo";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Building2,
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
  LogOut,
  Menu,
  X,
  ChevronRight,
  Bell,
  PanelLeftClose,
  PanelLeftOpen,
  User,
  UserRound,
  Shield,
} from "lucide-react";
import { selectCurrentUser } from "../redux/features/auth/authSlice";
import { useLogoutMutation } from "../redux/features/auth/authApi";
import { useAppSelector } from "../redux/hooks";
import { canOpen, homeFor, profileFor, roleLabels, type AdminPage } from "../utils/roles";
import { useCollapsed } from "./useCollapsed";

interface AdminLayoutProps {
  children: ReactNode;
}

const AdminLayout = ({ children }: AdminLayoutProps) => {
  const pathname = usePathname();
  const [logout] = useLogoutMutation();
  const user = useAppSelector(selectCurrentUser);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  // Only on large screens. The phone menu always shows names.
  const [collapsed, setCollapsed] = useCollapsed();
  const labelClass = collapsed ? "lg:sr-only" : "";

  const pages: { icon: typeof User; label: string; path: AdminPage }[] = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/admin" },
    { icon: UserSearch, label: "Leads", path: "/admin/leads" },
    { icon: ListTodo, label: "Follow-ups", path: "/admin/follow-ups" },
    { icon: UserCheck, label: "Customers", path: "/admin/customers" },
    { icon: FileText, label: "Deals", path: "/admin/deals" },
    { icon: Wallet, label: "Payments", path: "/admin/payments" },
    { icon: ChartColumn, label: "Finance", path: "/admin/finance" },
    { icon: BadgeCheck, label: "Sold Projects", path: "/admin/sold-projects" },
    { icon: Layers, label: "Projects", path: "/admin/projects" },
    { icon: Building2, label: "Properties", path: "/admin/properties" },
    { icon: Calendar, label: "Viewings", path: "/admin/viewings" },
    { icon: MessageSquare, label: "Requests", path: "/admin/requests" },
    { icon: CreditCard, label: "Bookings", path: "/admin/bookings" },
    { icon: Users, label: "Staff", path: "/admin/staff" },
    { icon: Bell, label: "Notifications", path: "/admin/notifications" },
    { icon: Settings, label: "General", path: "/admin/general" },
    { icon: UserRound, label: "Profile", path: "/admin/profile" },
  ];
  const navItems = pages.filter((item) => canOpen(user?.role, item.path));

  // A lead's own page belongs to Leads.
  const isCurrent = (path: string) => pathname === path || (path !== "/admin" && pathname.startsWith(path + "/"));
  const currentPage = navItems.find((item) => isCurrent(item.path));

  return (
    <div className="haven-dashboard min-h-screen bg-haven-mist">
      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-haven-navy/10 z-40 px-4 flex items-center justify-between">
        <button
          aria-label="Open navigation" aria-expanded={sidebarOpen} onClick={() => setSidebarOpen(true)}
          className="p-2 rounded-xl hover:bg-haven-deep/5 transition-colors"
        >
          <Menu className="w-6 h-6 text-haven-navy" />
        </button>
        <Link href="/" className="inline-flex shrink-0 items-center">
          <BrandLogo className="w-40" />
        </Link>
        <NotificationBell />
      </header>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        id="admin-sidebar"
        className={cn(
          "fixed top-0 left-0 flex flex-col h-dvh overflow-y-auto [scrollbar-width:thin] [scrollbar-color:var(--color-haven-mist)_transparent] w-72 bg-white border-r border-haven-navy/10 z-50 transition-[translate,width] duration-300 lg:translate-x-0",
          collapsed && "lg:w-20",
          sidebarOpen ? "translate-x-0" : "-translate-x-full invisible lg:visible",
        )}
      >
        {/* Sidebar Header */}
        <div className={cn("p-6 border-b border-haven-navy/10", collapsed && "lg:px-4 lg:py-5")}>
          <div className="flex items-center justify-between">
            {collapsed && (
              <Link href="/" className="mx-auto hidden lg:block">
                <Image src="/symbol.svg" alt="Haven Estate" width={40} height={40} unoptimized />
              </Link>
            )}
            <Link href="/" className={cn("flex flex-col gap-1", collapsed && "lg:hidden")}>
              <BrandLogo className="w-44" />
              <span className="ml-10 flex items-center gap-1 text-xs text-haven-navy">
                <Shield className="size-3" /> Admin Panel
              </span>
            </Link>
            <button aria-label="Close navigation"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-2 rounded-lg hover:bg-haven-deep/5 transition-colors"
            >
              <X className="w-5 h-5 text-haven-navy" />
            </button>
          </div>
        </div>

        {/* Admin Profile Card */}
        <div className={cn("p-4", collapsed && "lg:px-2.5")}>
          <Link
            href={profileFor(user?.role)} onClick={() => setSidebarOpen(false)} aria-label="Your profile" title={collapsed ? "Your profile" : undefined}
            className={cn("block p-4 bg-haven-mist rounded-xl transition-colors hover:bg-haven-action/10", collapsed && "lg:mx-auto lg:w-fit lg:rounded-full lg:p-0")}
          >
            <div className="flex items-center gap-3">
              <div className={cn("w-12 h-12 shrink-0 rounded-full bg-haven-navy flex items-center justify-center text-white font-bold text-lg", collapsed && "lg:size-10 lg:text-base")}>
                {user?.name?.charAt(0)?.toUpperCase() || "A"}
              </div>
              <div className={cn("flex-1 min-w-0", collapsed && "lg:hidden")}>
                <p className="font-semibold text-haven-navy truncate">
                  {user?.name || "Admin"}
                </p>
                <p className="text-xs text-haven-muted truncate">
                  {user?.email || ""}
                </p>
              </div>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className={cn("px-4 py-2 space-y-1 flex-1", collapsed && "lg:px-2.5")}>
          <p className={cn("text-xs font-semibold text-haven-muted tracking-tight px-4 mb-2", labelClass)}>
            Management
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = isCurrent(item.path);

            return (
              <Link
                key={item.path}
                href={item.path}
                title={collapsed ? item.label : undefined}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-full transition-colors group relative",
                  collapsed && "lg:justify-center lg:px-0",
                  isActive
                    ? "bg-haven-action hover:bg-haven-navy text-white shadow-sm"
                    : "text-haven-muted hover:bg-haven-deep/5 hover:text-haven-navy",
                )}
              >
                <Icon
                  className={cn(
                    "w-5 h-5 shrink-0 transition-transform group-hover:scale-110",
                    isActive && "text-white",
                  )}
                />
                <span className={cn("font-medium flex-1", labelClass)}>{item.label}</span>
                {isActive && (
                  <ChevronRight className={cn("w-4 h-4 opacity-70", collapsed && "lg:hidden")} />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Logout Button */}
        <div className={cn("mt-auto p-4 border-t border-haven-navy/10 bg-white", collapsed && "lg:px-2.5")}>
          <button
            onClick={async () => {
              await logout();
              window.location.replace("/auth/signin");
            }}
            title={collapsed ? "Logout" : undefined}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl text-haven-navy hover:bg-red-50 hover:text-red-600 transition-all duration-200 group"
          >
            <LogOut className="w-5 h-5 shrink-0 group-hover:-translate-x-1 transition-transform" />
            <span className={cn("font-medium", labelClass)}>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={cn("min-h-screen transition-[margin] duration-300", collapsed ? "lg:ml-20" : "lg:ml-72")}>
        {/* Top Header Bar */}
        <header className="hidden lg:flex h-16 bg-white/95 backdrop-blur-lg border-b border-haven-navy/10 px-8 items-center justify-between sticky top-0 z-30">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm">
            <button
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              aria-expanded={!collapsed} aria-controls="admin-sidebar" onClick={() => setCollapsed(!collapsed)}
              className="-ml-3 mr-2 p-2 rounded-xl text-haven-navy hover:bg-haven-deep/5 transition-colors"
            >
              {collapsed ? <PanelLeftOpen className="w-5 h-5" /> : <PanelLeftClose className="w-5 h-5" />}
            </button>
            <Link
              href="/"
              className="text-haven-muted hover:text-haven-navy transition-colors"
            >
              Home
            </Link>
            <ChevronRight className="w-4 h-4 text-haven-navy/40" />
            <Link
              href={homeFor(user?.role ?? "admin")}
              className="text-haven-muted hover:text-haven-navy transition-colors"
            >
              Admin
            </Link>
            {currentPage && currentPage.path !== "/admin" && (
              <>
                <ChevronRight className="w-4 h-4 text-haven-navy/40" />
                <span className="text-haven-navy font-medium">
                  {currentPage.label}
                </span>
              </>
            )}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <NotificationBell />
            <div className="w-px h-8 bg-haven-deep/10" />
            <Link href={profileFor(user?.role)} aria-label="Your profile" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-haven-navy flex items-center justify-center text-white font-semibold">
                {user?.name?.charAt(0)?.toUpperCase() || (
                  <User className="w-5 h-5" />
                )}
              </div>
              <div className="hidden xl:block">
                <p className="text-sm font-semibold text-haven-navy">
                  {user?.name || "Admin"}
                </p>
                <div className="flex items-center gap-1">
                  <Shield className="w-3 h-3 text-haven-muted" />
                  <p className="text-xs text-haven-muted">{roleLabels[user?.role ?? "admin"]}</p>
                </div>
              </div>
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-4 lg:p-8 pt-20 lg:pt-8">{children}</div>
      </main>
    </div>
  );
};

export default AdminLayout;
