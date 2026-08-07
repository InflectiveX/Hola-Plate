import { useState } from "react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import "@google/model-viewer";
import logoSrc from "@/imports/image.png";
import {
  CreditCard,
  LogOut,
  TrendingUp,
  Users,
  DollarSign,
  ShieldCheck,
  LayoutDashboard,
  Building2,
} from "lucide-react";

export function AdminPortal({ onBack }: { onBack?: () => void }) {
  const [tab, setTab] = useState("overview");
  const kpis = [
    {
      label: "Total Restaurants",
      value: "2,418",
      delta: "+34 this week",
      icon: Building2,
      c: "bg-blue-50 text-blue-600",
    },
    {
      label: "Active Users",
      value: "14,290",
      delta: "+1,200 this month",
      icon: Users,
      c: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "MRR",
      value: "$248,500",
      delta: "+8.2% MoM",
      icon: DollarSign,
      c: "bg-amber-50 text-amber-600",
    },
    {
      label: "Churn Rate",
      value: "1.4%",
      delta: "−0.3% vs last month",
      icon: TrendingUp,
      c: "bg-purple-50 text-purple-600",
    },
  ];
  const navItems = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "restaurants", label: "Restaurants", icon: Building2 },
    { id: "users", label: "Users", icon: Users },
    { id: "billing", label: "Billing", icon: CreditCard },
    { id: "system", label: "System", icon: ShieldCheck },
  ];
  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{ fontFamily: "Outfit,sans-serif", background: "#F8F7F5" }}
    >
      <div
        className="w-56 flex flex-col border-r border-gray-200"
        style={{ background: "#1C1917" }}
      >
        <div className="p-5 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <ImageWithFallback
              src={logoSrc}
              alt="HoloPlate"
              className="w-7 h-7 rounded-lg object-cover"
            />
            <div>
              <div className="text-white font-bold text-sm">HoloPlate</div>
              <div className="text-white/40 text-xs">Admin Console</div>
            </div>
          </div>
        </div>
        <div className="flex-1 p-3 space-y-0.5">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all"
              style={
                tab === id
                  ? { background: "rgba(185,28,28,0.25)", color: "#FCA5A5" }
                  : { color: "rgba(255,255,255,0.5)" }
              }
            >
              <Icon size={16} />
              {label}
            </button>
          ))}
        </div>
        <div className="p-3 border-t border-white/10">
          <button
            onClick={onBack}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-white/40 hover:text-white/70 transition-colors"
          >
            <LogOut size={15} />
            Sign out
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-8">
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-xs font-medium text-red-600 uppercase tracking-wide">
              Admin Console
            </span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">
            Platform Overview
          </h1>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {kpis.map(({ label, value, delta, icon: Icon, c }) => (
            <div
              key={label}
              className="bg-white rounded-2xl p-5 border border-gray-100"
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${c}`}
              >
                <Icon size={18} />
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-0.5">
                {value}
              </div>
              <div className="text-xs text-gray-400">{label}</div>
              <div className="text-xs text-emerald-600 font-medium mt-1">
                {delta}
              </div>
            </div>
          ))}
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-bold text-gray-900">Recent Restaurants</h2>
            <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1.5 rounded-full">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live data
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-50">
                  {[
                    "Restaurant",
                    "Product",
                    "Plan",
                    "Status",
                    "MRR",
                    "Joined",
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    name: "Osteria Centrale",
                    product: "RMS",
                    plan: "Growth",
                    status: "Active",
                    mrr: "$99",
                    joined: "Jan 2024",
                  },
                  {
                    name: "Saffron Rooftop",
                    product: "RMS",
                    plan: "Enterprise",
                    status: "Active",
                    mrr: "Custom",
                    joined: "Mar 2024",
                  },
                  {
                    name: "The Smokehouse",
                    product: "AI Builder",
                    plan: "Starter",
                    status: "Trial",
                    mrr: "$49",
                    joined: "Jul 2025",
                  },
                  {
                    name: "Bella Vista",
                    product: "AI Builder",
                    plan: "Growth",
                    status: "Active",
                    mrr: "$49",
                    joined: "Aug 2025",
                  },
                  {
                    name: "Nomad Kitchen",
                    product: "RMS",
                    plan: "Starter",
                    status: "Active",
                    mrr: "$99",
                    joined: "Sep 2025",
                  },
                ].map((row, i) => (
                  <tr
                    key={i}
                    className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 font-medium text-gray-900">
                      {row.name}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className="px-2.5 py-1 rounded-full text-xs font-semibold"
                        style={
                          row.product === "RMS"
                            ? { background: "#FEE2E2", color: "#991B1B" }
                            : { background: "#FEF3C7", color: "#92400E" }
                        }
                      >
                        {row.product}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600">
                        {row.plan}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold ${row.status === "Trial" ? "bg-amber-50 text-amber-700" : "bg-emerald-50 text-emerald-700"}`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-semibold text-gray-700">
                      {row.mrr}
                    </td>
                    <td className="px-6 py-4 text-gray-400">{row.joined}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// NAVBAR
// ═══════════════════════════════════════════════════════════════════════════════
