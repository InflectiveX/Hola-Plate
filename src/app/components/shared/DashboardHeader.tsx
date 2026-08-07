import React from "react";
import { Menu, Bell } from "lucide-react";

interface DashboardHeaderProps {
  title: string;
  subtitle?: string;
  onMobileToggle: () => void;
  actions?: React.ReactNode;
  profileName?: string;
  profileRole?: string;
}

export function DashboardHeader({
  title,
  subtitle,
  onMobileToggle,
  actions,
  profileName = "James Okafor",
  profileRole = "Owner",
}: Readonly<DashboardHeaderProps>) {
  return (
    <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between flex-shrink-0">
      <div className="flex items-center gap-3">
        <button
          onClick={onMobileToggle}
          className="md:hidden text-gray-500 hover:text-gray-700 p-1.5 rounded-lg hover:bg-gray-100"
        >
          <Menu size={20} />
        </button>
        <div>
          <h1
            className="text-lg font-bold text-gray-900 leading-tight"
            style={{ fontFamily: "Outfit,sans-serif" }}
          >
            {title}
          </h1>
          {subtitle && (
            <p className="text-xs text-gray-400 mt-0.5">{subtitle}</p>
          )}
        </div>
      </div>
      <div className="flex items-center gap-3">
        {actions}
        <button className="relative p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-xl transition-colors">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-amber-500 rounded-full ring-2 ring-white" />
        </button>
        <div className="flex items-center gap-2.5 pl-3 border-l border-gray-100">
          <div className="w-8 h-8 rounded-xl bg-amber-500 text-white font-bold text-xs flex items-center justify-center shadow-sm">
            {profileName
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </div>
          <div className="hidden sm:block text-left">
            <div className="text-xs font-semibold text-gray-800 leading-tight">
              {profileName}
            </div>
            <div className="text-[10px] text-gray-400 capitalize">
              {profileRole}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
