import React from "react";
import { Link, useLocation } from "react-router";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import logoSrc from "@/imports/image.png";
import { ArrowLeft } from "lucide-react";

export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
}

interface SidebarProps {
  title: string;
  subtitle?: string;
  items: NavItem[];
  mobileOpen: boolean;
  onMobileClose: () => void;
  onBackToSite?: () => void;
}

export function Sidebar({
  title,
  subtitle,
  items,
  mobileOpen,
  onMobileClose,
  onBackToSite,
}: Readonly<SidebarProps>) {
  const location = useLocation();

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onMobileClose}
        />
      )}
      <div
        className={`w-64 ${
          mobileOpen ? "fixed inset-y-0 left-0 z-50 flex" : "hidden md:flex"
        } flex-shrink-0 flex flex-col`}
        style={{ background: "#1C1917" }}
      >
        <div className="p-5 border-b border-white/10">
          <div className="flex items-center gap-2.5 mb-1">
            <ImageWithFallback
              src={logoSrc}
              alt="HoloPlate"
              className="w-8 h-8 rounded-xl object-cover"
            />
            <span
              className="text-white font-bold text-base"
              style={{ fontFamily: "Outfit,sans-serif" }}
            >
              {title}
            </span>
          </div>
          {subtitle && (
            <div className="text-white/40 text-xs mt-0.5">{subtitle}</div>
          )}
        </div>
        <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
          {items.map(({ id, label, href, icon: Icon, badge }) => {
            const isActive =
              location.pathname === href ||
              (href !== "/" && location.pathname.startsWith(href));

            return (
              <Link
                key={id}
                to={href}
                onClick={onMobileClose}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                  isActive
                    ? "bg-amber-500 text-white font-semibold shadow-sm"
                    : "text-white/60 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={16} />
                <span className="flex-1 text-left">{label}</span>
                {badge && (
                  <span className="text-[10px] bg-amber-400/30 text-amber-300 px-1.5 py-0.5 rounded-full font-bold">
                    {badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
        {onBackToSite && (
          <div className="p-3 border-t border-white/10">
            <button
              onClick={onBackToSite}
              className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-white/40 hover:text-white hover:bg-white/10 text-sm transition-all"
            >
              <ArrowLeft size={15} />
              Back to site
            </button>
          </div>
        )}
      </div>
    </>
  );
}
