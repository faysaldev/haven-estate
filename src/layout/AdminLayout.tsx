"use client";

import { ReactNode, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Building2,
  Calendar,
  MessageSquare,
  CreditCard,
  Home,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronRight,
  Bell,
  User,
  Shield,
} from "lucide-react";
import { selectCurrentUser } from "../redux/features/auth/authSlice";
import { useLogoutMutation } from "../redux/features/auth/authApi";
import { useAppSelector } from "../redux/hooks";

interface AdminLayoutProps {
  children: ReactNode;
}

const AdminLayout = ({ children }: AdminLayoutProps) => {
  const pathname = usePathname();
  const [logout] = useLogoutMutation();
  const user = useAppSelector(selectCurrentUser);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/admin" },
    { icon: Building2, label: "Properties", path: "/admin/properties" },
    { icon: Calendar, label: "Viewings", path: "/admin/viewings" },
    { icon: MessageSquare, label: "Requests", path: "/admin/requests" },
    { icon: CreditCard, label: "Bookings", path: "/admin/bookings" },
    { icon: Settings, label: "General", path: "/admin/general" },
  ];

  const currentPage = navItems.find((item) => item.path === pathname);

  return (
    <div className="min-h-screen bg-[#F9F7F6]">
      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-[#235C47]/10 z-40 px-4 flex items-center justify-between">
        <button
          onClick={() => setSidebarOpen(true)}
          className="p-2 rounded-xl hover:bg-[#235C47]/5 transition-colors"
        >
          <Menu className="w-6 h-6 text-[#235C47]" />
        </button>
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#235C47] to-[#1a4a38] flex items-center justify-center">
            <Home className="w-4 h-4 text-white" />
          </div>
          <span className="font-sans font-bold text-[#235C47]">Haven</span>
        </Link>
        <button className="p-2 rounded-xl hover:bg-[#235C47]/5 transition-colors relative">
          <Bell className="w-5 h-5 text-[#235C47]" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>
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
        className={cn(
          "fixed top-0 left-0 h-full w-72 bg-white border-r border-[#235C47]/10 z-50 transition-transform duration-300 lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {/* Sidebar Header */}
        <div className="p-6 border-b border-[#235C47]/10">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#235C47] to-[#1a4a38] flex items-center justify-center shadow-lg shadow-[#235C47]/20 group-hover:scale-105 transition-transform">
                <Home className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-sans font-bold text-[#235C47] text-lg">
                  Haven Estate
                </span>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <Shield className="w-3 h-3 text-[#235C47]/60" />
                  <p className="text-xs text-[#235C47]/60">Admin Panel</p>
                </div>
              </div>
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-2 rounded-lg hover:bg-[#235C47]/5 transition-colors"
            >
              <X className="w-5 h-5 text-[#235C47]" />
            </button>
          </div>
        </div>

        {/* Admin Profile Card */}
        <div className="p-4">
          <div className="p-4 bg-gradient-to-br from-[#235C47]/5 to-[#235C47]/10 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#235C47] to-[#1a4a38] flex items-center justify-center text-white font-bold text-lg">
                {user?.name?.charAt(0)?.toUpperCase() || "A"}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-[#235C47] truncate">
                  {user?.name || "Admin"}
                </p>
                <p className="text-xs text-[#235C47]/60 truncate">
                  {user?.email || ""}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="px-4 py-2 space-y-1 flex-1">
          <p className="text-xs font-semibold text-[#235C47]/50 uppercase tracking-wider px-4 mb-2">
            Management
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.path;

            return (
              <Link
                key={item.path}
                href={item.path}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden",
                  isActive
                    ? "bg-gradient-to-r from-[#235C47] to-[#1a4a38] text-white shadow-lg shadow-[#235C47]/20"
                    : "text-[#235C47]/70 hover:bg-[#235C47]/5 hover:text-[#235C47]",
                )}
              >
                <Icon
                  className={cn(
                    "w-5 h-5 transition-transform group-hover:scale-110",
                    isActive && "text-white",
                  )}
                />
                <span className="font-medium flex-1">{item.label}</span>
                {isActive && (
                  <ChevronRight className="w-4 h-4 opacity-70" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Logout Button */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-[#235C47]/10 bg-white">
          <button
            onClick={async () => {
              await logout();
              window.location.replace("/auth/signin");
            }}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl text-[#235C47] hover:bg-red-50 hover:text-red-600 transition-all duration-200 group"
          >
            <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-72 min-h-screen">
        {/* Top Header Bar */}
        <header className="hidden lg:flex h-16 bg-white border-b border-[#235C47]/10 px-8 items-center justify-between sticky top-0 z-30">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm">
            <Link
              href="/"
              className="text-[#235C47]/60 hover:text-[#235C47] transition-colors"
            >
              Home
            </Link>
            <ChevronRight className="w-4 h-4 text-[#235C47]/40" />
            <Link
              href="/admin"
              className="text-[#235C47]/60 hover:text-[#235C47] transition-colors"
            >
              Admin
            </Link>
            {currentPage && currentPage.path !== "/admin" && (
              <>
                <ChevronRight className="w-4 h-4 text-[#235C47]/40" />
                <span className="text-[#235C47] font-medium">
                  {currentPage.label}
                </span>
              </>
            )}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-xl hover:bg-[#235C47]/5 transition-colors relative">
              <Bell className="w-5 h-5 text-[#235C47]" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="w-px h-8 bg-[#235C47]/10" />
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#235C47] to-[#1a4a38] flex items-center justify-center text-white font-semibold">
                {user?.name?.charAt(0)?.toUpperCase() || (
                  <User className="w-5 h-5" />
                )}
              </div>
              <div className="hidden xl:block">
                <p className="text-sm font-semibold text-[#235C47]">
                  {user?.name || "Admin"}
                </p>
                <div className="flex items-center gap-1">
                  <Shield className="w-3 h-3 text-[#235C47]/60" />
                  <p className="text-xs text-[#235C47]/60">Administrator</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-4 lg:p-8 pt-20 lg:pt-8">{children}</div>
      </main>
    </div>
  );
};

export default AdminLayout;
