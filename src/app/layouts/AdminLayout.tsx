import React, { useState } from "react";
import { Outlet, useNavigate } from "react-router";
import { ShieldCheck, BarChart2, Users, Settings } from "lucide-react";
import { Sidebar, NavItem } from "@/app/components/shared/Sidebar";
import { DashboardHeader } from "@/app/components/shared/DashboardHeader";

const ADMIN_NAV_ITEMS: NavItem[] = [
  {
    id: "overview",
    label: "Platform Overview",
    href: "/admin",
    icon: BarChart2,
  },
  {
    id: "users",
    label: "User Accounts",
    href: "/admin/users",
    icon: Users,
  },
  {
    id: "settings",
    label: "System Settings",
    href: "/admin/settings",
    icon: Settings,
  },
];

export function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{ background: "#F9FAFB" }}
    >
      <Sidebar
        title="HoloPlate Admin"
        subtitle="Platform Control Center"
        items={ADMIN_NAV_ITEMS}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
        onBackToSite={() => navigate("/")}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader
          title="Platform Administration"
          subtitle="System metrics, subscription plans & global settings"
          onMobileToggle={() => setMobileOpen(!mobileOpen)}
          actions={
            <div className="flex items-center gap-1.5 bg-purple-50 text-purple-700 px-3 py-1.5 rounded-xl text-xs font-bold border border-purple-200">
              <ShieldCheck size={14} /> SuperAdmin Active
            </div>
          }
          profileName="System Administrator"
          profileRole="SuperAdmin"
        />
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
