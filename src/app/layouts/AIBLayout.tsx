import React, { useState } from "react";
import { Outlet, useNavigate } from "react-router";
import { Wand2, QrCode, Globe } from "lucide-react";
import { Sidebar, NavItem } from "@/app/components/shared/Sidebar";
import { DashboardHeader } from "@/app/components/shared/DashboardHeader";

const AIB_NAV_ITEMS: NavItem[] = [
  {
    id: "builder",
    label: "AI Menu Builder",
    href: "/aib/builder",
    icon: Wand2,
    badge: "AI",
  },
  {
    id: "qr",
    label: "QR Manager",
    href: "/aib/qr",
    icon: QrCode,
  },
  {
    id: "public-menu",
    label: "Public Menu",
    href: "/aib/public-menu",
    icon: Globe,
  },
];

export function AIBLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{ background: "#F9FAFB" }}
    >
      <Sidebar
        title="HoloPlate"
        subtitle="AI Menu Builder Portal"
        items={AIB_NAV_ITEMS}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
        onBackToSite={() => navigate("/")}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader
          title="AI Menu Builder"
          subtitle="Generate, edit, and manage 3D AR menu items"
          onMobileToggle={() => setMobileOpen(!mobileOpen)}
        />
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
