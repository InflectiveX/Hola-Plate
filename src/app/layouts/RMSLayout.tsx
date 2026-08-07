import React, { useState } from "react";
import { Outlet, useNavigate } from "react-router";
import {
  Bell,
  Utensils,
  Wand2,
  QrCode,
  Globe,
  BarChart2,
  ChefHat,
  Building2,
} from "lucide-react";
import { Sidebar, NavItem } from "@/app/components/shared/Sidebar";
import { DashboardHeader } from "@/app/components/shared/DashboardHeader";
import { useAppContext } from "@/app/context/AppContext";

const RMS_NAV_ITEMS: NavItem[] = [
  {
    id: "reception",
    label: "Reception & Tables",
    href: "/rms/reception",
    icon: Bell,
  },
  {
    id: "menu",
    label: "Menu Catalog",
    href: "/rms/menu",
    icon: Utensils,
  },
  {
    id: "aibuilder",
    label: "AI Menu Builder",
    href: "/rms/aibuilder",
    icon: Wand2,
    badge: "AI",
  },
  {
    id: "qr",
    label: "QR Manager",
    href: "/rms/qr",
    icon: QrCode,
  },
  {
    id: "public-menu",
    label: "Public Menu",
    href: "/rms/public-menu",
    icon: Globe,
  },
  {
    id: "analytics",
    label: "Analytics & Sales",
    href: "/rms/analytics",
    icon: BarChart2,
  },
  {
    id: "kitchen",
    label: "Kitchen Display (KDS)",
    href: "/rms/kitchen",
    icon: ChefHat,
  },
];

export function RMSLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const { activeRestaurant } = useAppContext();

  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{ background: "#F9FAFB" }}
    >
      <Sidebar
        title="HoloPlate RMS"
        subtitle={activeRestaurant?.name || "Restaurant Management"}
        items={RMS_NAV_ITEMS}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
        onBackToSite={() => navigate("/")}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader
          title={activeRestaurant?.name || "Operations Dashboard"}
          subtitle={`${activeRestaurant?.location || "Main Branch"} · ${
            activeRestaurant?.cuisine || "Restaurant Operations"
          }`}
          onMobileToggle={() => setMobileOpen(!mobileOpen)}
          actions={
            <div className="hidden sm:flex items-center gap-2 bg-amber-50 text-amber-700 border border-amber-200 px-3 py-1.5 rounded-xl text-xs font-semibold">
              <Building2 size={14} />
              {activeRestaurant?.name || "Active Branch"}
            </div>
          }
        />
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
