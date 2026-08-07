// @ts-nocheck
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import "@google/model-viewer";
import logoSrc from "@/imports/image.png";
import {
  QrCode,
  Camera,
  CreditCard,
  BarChart2,
  Check,
  X,
  Plus,
  Trash2,
  Eye,
  RefreshCw,
  Layers,
  Download,
  Copy,
  Globe,
  Edit,
  ExternalLink,
  TrendingUp,
  Users,
  DollarSign,
  ArrowLeft,
  Building2,
  Utensils,
  Printer,
  Wand2,
  Link,
  Menu,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ProductType, Restaurant, AIBuilderItem, StaffMember } from "../types";
import {
  salesData,
  hourlyData,
  categoryRevenue,
  AI_BUILDER_ITEMS,
  MOCK_STAFF,
  PLAN_FEATURES,
  statusColor,
  MOCK_RESTAURANTS,
  AI_CUISINES,
} from "../data";
import { MockQRCode } from "../components/shared/MockQRCode";
import { AIMenuBuilder } from "./AIMenuBuilder";

export function OwnerPortal({
  onBack,
  onLaunchRestaurant,
  onLaunchCustomer,
  product,
  onLaunchAR,
}: Readonly<{
  onBack: () => void;
  onLaunchRestaurant: (r: Restaurant) => void;
  onLaunchCustomer: () => void;
  product?: ProductType;
  onLaunchAR?: (item: AIBuilderItem) => void;
}>) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [tab, setTab] = useState<
    | "overview"
    | "restaurants"
    | "aibuilder"
    | "qr"
    | "public_menu"
    | "staff"
    | "analytics"
    | "subscription"
    | "settings"
  >("overview");
  const [restaurants, setRestaurants] =
    useState<Restaurant[]>(MOCK_RESTAURANTS);
  const [staff] = useState<StaffMember[]>(MOCK_STAFF);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [staffRestFilter, setStaffRestFilter] = useState("all");
  const [staffRoleFilter, setStaffRoleFilter] = useState("all");
  const [qrRestFilter, setQrRestFilter] = useState("all");
  const [analyticsRest, setAnalyticsRest] = useState(MOCK_RESTAURANTS[0].id);
  const [newRest, setNewRest] = useState({
    name: "",
    cuisine: AI_CUISINES[0],
    location: "",
    plan: "starter" as Restaurant["plan"],
  });
  const [profileData, setProfileData] = useState({
    name: "James Okafor",
    email: "james@holoplate.com",
    phone: "+234 800 000 0000",
  });

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  type TabId =
    | "overview"
    | "restaurants"
    | "aibuilder"
    | "qr"
    | "public_menu"
    | "staff"
    | "analytics"
    | "subscription"
    | "settings";
  const sideNavItems: {
    id: TabId;
    label: string;
    icon: React.ElementType;
    badge?: string;
  }[] =
    product === "aib"
      ? [
          { id: "overview", label: "Overview", icon: BarChart2 },
          {
            id: "aibuilder",
            label: "AI Menu Builder",
            icon: Wand2,
            badge: "AI",
          },
          { id: "qr", label: "QR Manager", icon: QrCode },
          { id: "public_menu", label: "Public Menu", icon: Globe },
          { id: "analytics", label: "Analytics", icon: TrendingUp },
          { id: "subscription", label: "Subscription", icon: CreditCard },
          { id: "settings", label: "Settings", icon: Layers },
        ]
      : [
          { id: "overview", label: "Overview", icon: BarChart2 },
          { id: "restaurants", label: "My Restaurants", icon: Building2 },
          {
            id: "aibuilder",
            label: "AI Menu Builder",
            icon: Wand2,
            badge: "AI",
          },
          { id: "qr", label: "QR Manager", icon: QrCode },
          { id: "staff", label: "Staff", icon: Users },
          { id: "analytics", label: "Analytics", icon: TrendingUp },
          { id: "subscription", label: "Subscription", icon: CreditCard },
          { id: "settings", label: "Settings", icon: Layers },
        ];

  const ownerKpis =
    product === "aib"
      ? [
          {
            label: "Menu Items",
            value: "48",
            icon: Utensils,
            c: "bg-blue-50 text-blue-600",
          },
          {
            label: "QR Scans",
            value: "12,450",
            icon: QrCode,
            c: "bg-amber-50 text-amber-600",
          },
          {
            label: "Menu Views",
            value: "38,200",
            icon: Eye,
            c: "bg-purple-50 text-purple-600",
          },
          {
            label: "AR Previews",
            value: "4,180",
            icon: Camera,
            c: "bg-emerald-50 text-emerald-600",
          },
        ]
      : [
          {
            label: "Total Restaurants",
            value: "3",
            icon: Building2,
            c: "bg-blue-50 text-blue-600",
          },
          {
            label: "Monthly Revenue",
            value: "$155,800",
            icon: DollarSign,
            c: "bg-emerald-50 text-emerald-600",
          },
          {
            label: "Total Orders",
            value: "5,500",
            icon: Clipboard,
            c: "bg-amber-50 text-amber-600",
          },
          {
            label: "Active Staff",
            value: "42",
            icon: Users,
            c: "bg-purple-50 text-purple-600",
          },
        ];

  const roleBadgeColor: Record<string, string> = {
    manager: "bg-purple-100 text-purple-700",
    chef: "bg-red-100 text-red-700",
    receptionist: "bg-blue-100 text-blue-700",
    waiter: "bg-emerald-100 text-emerald-700",
    cashier: "bg-amber-100 text-amber-700",
  };

  const planBadge = (p: string) =>
    p === "enterprise"
      ? "bg-purple-100 text-purple-700"
      : p === "growth"
        ? "bg-amber-100 text-amber-700"
        : "bg-gray-100 text-gray-600";

  const filteredStaff = staff.filter((s) => {
    const rMatch =
      staffRestFilter === "all" || s.restaurant === staffRestFilter;
    const roleMatch = staffRoleFilter === "all" || s.role === staffRoleFilter;
    return rMatch && roleMatch;
  });

  const filteredQr = AI_BUILDER_ITEMS.filter((item) => {
    if (qrRestFilter === "all") return true;
    const restName =
      AI_BUILDER_ITEMS.indexOf(item) < 3
        ? "Osteria Centrale"
        : "Saffron Rooftop";
    return restName === qrRestFilter;
  });

  const selectedRestData =
    restaurants.find((r) => r.id === analyticsRest) || restaurants[0];

  const handleCreateRestaurant = () => {
    if (!newRest.name) {
      notify("Please enter a restaurant name");
      return;
    }
    const created: Restaurant = {
      id: `r${Date.now()}`,
      name: newRest.name,
      slug: newRest.name.toLowerCase().replace(/\s+/g, "-"),
      cuisine: newRest.cuisine,
      location: newRest.location,
      plan: newRest.plan,
      status: "trial",
      branches: 1,
      staff: 0,
      monthlyOrders: 0,
      revenue: 0,
      qrScans: 0,
      menuItems: 0,
      createdAt: "Jul 2025",
      coverImage:
        "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=360&fit=crop&auto=format",
      color: "#B91C1C",
    };
    setRestaurants((prev) => [...prev, created]);
    setShowCreateModal(false);
    setNewRest({
      name: "",
      cuisine: AI_CUISINES[0],
      location: "",
      plan: "starter",
    });
    notify(`${created.name} created successfully!`);
  };

  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{ background: "#F9FAFB" }}
    >
      {/* Sidebar */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <div
        className={`w-64 ${mobileOpen ? "fixed inset-y-0 left-0 z-50 flex" : "hidden md:flex"} flex-shrink-0 flex flex-col`}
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
              HoloPlate
            </span>
          </div>
          <div className="text-white/40 text-xs mt-0.5">
            {product === "aib"
              ? "AI Menu Builder"
              : product === "rms"
                ? "Restaurant Management"
                : "Owner Portal"}
          </div>
        </div>
        <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
          {sideNavItems.map(({ id, label, icon: Icon, badge }) => (
            <button
              key={id}
              onClick={() => setTab(id as typeof tab)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${tab === id ? "bg-amber-500 text-white font-semibold" : "text-white/60 hover:bg-white/10 hover:text-white"}`}
            >
              <Icon size={16} />
              <span className="flex-1 text-left">{label}</span>
              {badge && (
                <span className="text-[10px] bg-amber-400/30 text-amber-300 px-1.5 py-0.5 rounded-full font-bold">
                  {badge}
                </span>
              )}
            </button>
          ))}
        </nav>
        <div className="p-3 border-t border-white/10">
          <button
            onClick={onBack}
            className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-white/40 hover:text-white hover:bg-white/10 text-sm transition-all"
          >
            <ArrowLeft size={15} />
            Back to site
          </button>
        </div>
      </div>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="bg-white border-b border-gray-100 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={() => setMobileOpen(true)} className="md:hidden text-gray-500 hover:bg-gray-100 p-2 -ml-2 rounded-lg">
                <Menu size={20} />
              </button>
              <h1
                className="text-lg font-bold text-gray-900"
                style={{ fontFamily: "Outfit,sans-serif" }}
              >
                {sideNavItems.find((n) => n.id === tab)?.label || "Overview"}
              </h1>
            </div>
            <button
              onClick={onLaunchCustomer}
              className="text-xs text-amber-600 hover:text-amber-700 border border-amber-200 hover:border-amber-400 px-3 py-1.5 rounded-lg transition-all"
            >
              {product === "aib"
                ? "Preview Public Menu"
                : "Preview Customer View"}
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {/* OVERVIEW TAB */}
          {tab === "overview" && (
            <div className="space-y-6">
              <div>
                <h2
                  className="text-2xl font-bold text-gray-900"
                  style={{ fontFamily: "Outfit,sans-serif" }}
                >
                  Welcome back, James 👋
                </h2>
                <p className="text-gray-500 text-sm mt-1">
                  {new Date().toLocaleDateString("en-GB", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                  {product === "aib"
                    ? " · AI Menu Builder workspace"
                    : product === "rms"
                      ? " · Restaurant Management workspace"
                      : " · Your platform at a glance"}
                </p>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {ownerKpis.map(({ label, value, icon: Icon, c }) => (
                  <div
                    key={label}
                    className="bg-white rounded-xl border border-gray-100 p-4"
                  >
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${c}`}
                    >
                      <Icon size={18} />
                    </div>
                    <div
                      className="text-2xl font-bold text-gray-900"
                      style={{ fontFamily: "Outfit,sans-serif" }}
                    >
                      {value}
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">{label}</div>
                  </div>
                ))}
              </div>
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
                {restaurants.map((r) => (
                  <div
                    key={r.id}
                    className="bg-white rounded-xl border border-gray-100 overflow-hidden"
                  >
                    <img
                      src={r.coverImage}
                      alt={r.name}
                      className="w-full h-32 object-cover"
                    />
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <h3
                            className="font-bold text-gray-900 text-sm"
                            style={{ fontFamily: "Outfit,sans-serif" }}
                          >
                            {r.name}
                          </h3>
                          <p className="text-xs text-gray-500">
                            {r.cuisine} · {r.location}
                          </p>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span
                            className={`px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${planBadge(r.plan)}`}
                          >
                            {r.plan}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${statusColor(r.status)}`}
                          >
                            {r.status}
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-2 my-3">
                        <div className="text-center">
                          <div className="text-xs font-bold text-gray-800">
                            {r.monthlyOrders.toLocaleString()}
                          </div>
                          <div className="text-[10px] text-gray-400">
                            Orders/mo
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="text-xs font-bold text-gray-800">
                            ${(r.revenue / 1000).toFixed(0)}k
                          </div>
                          <div className="text-[10px] text-gray-400">
                            Revenue
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="text-xs font-bold text-gray-800">
                            {r.qrScans.toLocaleString()}
                          </div>
                          <div className="text-[10px] text-gray-400">
                            QR Scans
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => onLaunchRestaurant(r)}
                          className="flex-1 bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold py-2 rounded-lg transition-colors"
                        >
                          Manage
                        </button>
                        <button
                          onClick={() => notify("QR code copied!")}
                          className="flex-1 bg-gray-50 hover:bg-gray-100 text-gray-700 text-xs font-semibold py-2 rounded-lg border border-gray-200 transition-colors"
                        >
                          View QR
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* MY RESTAURANTS TAB */}
          {tab === "restaurants" && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h2
                  className="text-lg font-bold text-gray-900"
                  style={{ fontFamily: "Outfit,sans-serif" }}
                >
                  My Restaurants
                </h2>
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors"
                >
                  <Plus size={15} /> Create Restaurant
                </button>
              </div>
              <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                    <tr>
                      {[
                        "Restaurant",
                        "Location",
                        "Plan",
                        "Status",
                        "Staff",
                        "Orders/mo",
                        "Revenue",
                        "Actions",
                      ].map((h) => (
                        <th key={h} className="px-4 py-3 text-left font-medium">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {restaurants.map((r) => (
                      <tr key={r.id} className="hover:bg-gray-50/50">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <img
                              src={r.coverImage}
                              alt={r.name}
                              className="w-10 h-10 rounded-lg object-cover"
                            />
                            <div>
                              <div className="font-semibold text-gray-900 text-sm">
                                {r.name}
                              </div>
                              <div className="text-xs text-gray-400">
                                {r.cuisine}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-gray-600 text-xs">
                          {r.location}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${planBadge(r.plan)}`}
                          >
                            {r.plan}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${statusColor(r.status)}`}
                          >
                            {r.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-gray-600">{r.staff}</td>
                        <td className="px-4 py-3 text-gray-600">
                          {r.monthlyOrders.toLocaleString()}
                        </td>
                        <td className="px-4 py-3 font-semibold text-gray-800">
                          ${r.revenue.toLocaleString()}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => onLaunchRestaurant(r)}
                              className="px-3 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded-lg text-xs hover:bg-amber-100 transition-colors font-medium"
                            >
                              Manage
                            </button>
                            <button
                              onClick={() => notify("Edit coming soon")}
                              className="p-1.5 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                            >
                              <Edit size={13} />
                            </button>
                            <button
                              onClick={() => {
                                setRestaurants((prev) =>
                                  prev.filter((x) => x.id !== r.id),
                                );
                                notify("Restaurant removed");
                              }}
                              className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* AI BUILDER TAB */}
          {tab === "aibuilder" && (
            <AIMenuBuilder notify={notify} onLaunchAR={onLaunchAR} />
          )}

          {/* QR MANAGER TAB */}
          {tab === "qr" && (
            <div className="space-y-5">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div>
                  <h2
                    className="text-lg font-bold text-gray-900"
                    style={{ fontFamily: "Outfit,sans-serif" }}
                  >
                    QR Code Manager
                  </h2>
                  <p className="text-sm text-gray-500 mt-0.5">
                    Manage and distribute QR codes for your menu items
                  </p>
                </div>
                <select
                  value={qrRestFilter}
                  onChange={(e) => setQrRestFilter(e.target.value)}
                  className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none"
                >
                  <option value="all">All Restaurants</option>
                  <option value="Osteria Centrale">Osteria Centrale</option>
                  <option value="Saffron Rooftop">Saffron Rooftop</option>
                </select>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredQr.map((item, i) => {
                  const restName =
                    i < 3 ? "Osteria Centrale" : "Saffron Rooftop";
                  return (
                    <div
                      key={item.id}
                      className="bg-white rounded-xl border border-gray-100 p-4 flex flex-col items-center gap-3"
                    >
                      <MockQRCode
                        text={item.publicUrl || item.name || "holoplate"}
                        size={80}
                      />
                      <div className="text-center">
                        <div className="font-semibold text-gray-900 text-sm">
                          {item.name}
                        </div>
                        <div className="text-xs text-gray-400 mt-0.5">
                          {restName}
                        </div>
                      </div>
                      <div className="flex gap-2 items-center">
                        <span className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full">
                          {item.qrScans} scans
                        </span>
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full font-medium ${item.status === "published" ? "bg-emerald-100 text-emerald-700" : item.status === "draft" ? "bg-amber-100 text-amber-700" : "bg-gray-100 text-gray-500"}`}
                        >
                          {item.status}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => notify("QR downloaded")}
                          className="p-2 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-lg transition-colors border border-gray-200"
                        >
                          <Download size={14} />
                        </button>
                        <button
                          onClick={() => notify("Sent to printer")}
                          className="p-2 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-lg transition-colors border border-gray-200"
                        >
                          <Printer size={14} />
                        </button>
                        <button
                          onClick={() => notify("QR regenerated")}
                          className="p-2 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-lg transition-colors border border-gray-200"
                        >
                          <RefreshCw size={14} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STAFF TAB */}
          {tab === "staff" && (
            <div className="space-y-5">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <h2
                  className="text-lg font-bold text-gray-900"
                  style={{ fontFamily: "Outfit,sans-serif" }}
                >
                  Staff Management
                </h2>
                <button
                  onClick={() => notify("Invitation sent!")}
                  className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors"
                >
                  <Plus size={15} /> Invite Staff
                </button>
              </div>
              <div className="flex gap-3 flex-wrap">
                <select
                  value={staffRestFilter}
                  onChange={(e) => setStaffRestFilter(e.target.value)}
                  className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none"
                >
                  <option value="all">All Restaurants</option>
                  {MOCK_RESTAURANTS.map((r) => (
                    <option key={r.id} value={r.name}>
                      {r.name}
                    </option>
                  ))}
                </select>
                <select
                  value={staffRoleFilter}
                  onChange={(e) => setStaffRoleFilter(e.target.value)}
                  className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none"
                >
                  <option value="all">All Roles</option>
                  {["manager", "chef", "receptionist", "waiter", "cashier"].map(
                    (r) => (
                      <option key={r} value={r} className="capitalize">
                        {r}
                      </option>
                    ),
                  )}
                </select>
              </div>
              <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                    <tr>
                      {[
                        "Staff",
                        "Role",
                        "Restaurant",
                        "Status",
                        "Email",
                        "Joined",
                        "Orders",
                        "Actions",
                      ].map((h) => (
                        <th key={h} className="px-4 py-3 text-left font-medium">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {filteredStaff.map((s) => (
                      <tr key={s.id} className="hover:bg-gray-50/50">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-xs font-bold flex-shrink-0">
                              {s.initials}
                            </div>
                            <span className="font-medium text-gray-900">
                              {s.name}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${roleBadgeColor[s.role] || "bg-gray-100 text-gray-600"}`}
                          >
                            {s.role}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-gray-600 text-xs">
                          {s.restaurant}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-xs font-semibold ${s.status === "active" ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-500"}`}
                          >
                            {s.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-gray-500 text-xs">
                          {s.email}
                        </td>
                        <td className="px-4 py-3 text-gray-500 text-xs">
                          {s.joined}
                        </td>
                        <td className="px-4 py-3 text-gray-700 font-medium">
                          {s.orders.toLocaleString()}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-1">
                            <button
                              onClick={() => notify(`Editing ${s.name}`)}
                              className="p-1.5 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                            >
                              <Edit size={13} />
                            </button>
                            <button
                              onClick={() => notify(`${s.name} removed`)}
                              className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ANALYTICS TAB */}
          {tab === "analytics" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <h2
                  className="text-lg font-bold text-gray-900"
                  style={{ fontFamily: "Outfit,sans-serif" }}
                >
                  Analytics
                </h2>
                <select
                  value={analyticsRest}
                  onChange={(e) => setAnalyticsRest(e.target.value)}
                  className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none"
                >
                  {restaurants.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    label: "Monthly Revenue",
                    value: `$${(selectedRestData.revenue / 1000).toFixed(0)}k`,
                  },
                  {
                    label: "Monthly Orders",
                    value: selectedRestData.monthlyOrders.toLocaleString(),
                  },
                  {
                    label: "QR Scans",
                    value: selectedRestData.qrScans.toLocaleString(),
                  },
                  {
                    label: "Menu Items",
                    value: selectedRestData.menuItems.toString(),
                  },
                ].map(({ label, value }) => (
                  <div
                    key={label}
                    className="bg-white rounded-xl border border-gray-100 p-4"
                  >
                    <div
                      className="text-2xl font-bold text-gray-900"
                      style={{ fontFamily: "Outfit,sans-serif" }}
                    >
                      {value}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">{label}</div>
                  </div>
                ))}
              </div>
              <div className="grid lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl border border-gray-100 p-5">
                  <h3
                    className="font-semibold text-gray-800 mb-4"
                    style={{ fontFamily: "Outfit,sans-serif" }}
                  >
                    Weekly Revenue
                  </h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <AreaChart data={salesData}>
                      <defs>
                        <linearGradient
                          id="grad-owner-analytics"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="#B91C1C"
                            stopOpacity={0.25}
                          />
                          <stop
                            offset="95%"
                            stopColor="#B91C1C"
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                      <XAxis
                        dataKey="day"
                        tick={{ fontSize: 11, fill: "#9CA3AF" }}
                      />
                      <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} />
                      <Tooltip />
                      <Area
                        type="monotone"
                        dataKey="revenue"
                        stroke="#B91C1C"
                        fill="url(#grad-owner-analytics)"
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="bg-white rounded-xl border border-gray-100 p-5">
                  <h3
                    className="font-semibold text-gray-800 mb-4"
                    style={{ fontFamily: "Outfit,sans-serif" }}
                  >
                    Orders by Hour
                  </h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={hourlyData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                      <XAxis
                        dataKey="hour"
                        tick={{ fontSize: 11, fill: "#9CA3AF" }}
                      />
                      <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} />
                      <Tooltip />
                      <Bar
                        dataKey="orders"
                        fill="#D97706"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="bg-white rounded-xl border border-gray-100 p-5">
                <h3
                  className="font-semibold text-gray-800 mb-4"
                  style={{ fontFamily: "Outfit,sans-serif" }}
                >
                  Category Breakdown
                </h3>
                <div className="flex items-center gap-8">
                  <ResponsiveContainer width={180} height={180}>
                    <PieChart>
                      <Pie
                        data={categoryRevenue}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={80}
                        dataKey="value"
                      >
                        {categoryRevenue.map((entry, i) => (
                          <Cell key={i} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(v) => `${v}%`} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-2">
                    {categoryRevenue.map((c) => (
                      <div
                        key={c.name}
                        className="flex items-center gap-3 text-sm"
                      >
                        <span
                          className="w-3 h-3 rounded-full flex-shrink-0"
                          style={{ background: c.color }}
                        />
                        <span className="text-gray-600 w-24">{c.name}</span>
                        <span className="font-semibold text-gray-800">
                          {c.value}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SUBSCRIPTION TAB */}
          {tab === "subscription" && (
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <h2
                  className="text-lg font-bold text-gray-900"
                  style={{ fontFamily: "Outfit,sans-serif" }}
                >
                  Subscription
                </h2>
                <span className="bg-amber-100 text-amber-700 text-xs font-bold px-2.5 py-1 rounded-full">
                  Current Plan: Growth
                </span>
              </div>
              <div className="grid md:grid-cols-3 gap-5">
                {(
                  [
                    {
                      key: "starter",
                      label: "Starter",
                      price: "$49",
                      highlight: false,
                    },
                    {
                      key: "growth",
                      label: "Growth",
                      price: "$99",
                      highlight: true,
                    },
                    {
                      key: "enterprise",
                      label: "Enterprise",
                      price: "Custom",
                      highlight: false,
                    },
                  ] as const
                ).map(({ key, label, price, highlight }) => (
                  <div
                    key={key}
                    className={`bg-white rounded-2xl border-2 p-6 relative ${highlight ? "border-amber-400 shadow-lg shadow-amber-100" : "border-gray-100"}`}
                  >
                    {highlight && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-500 text-white text-xs font-bold px-4 py-1 rounded-full">
                        Most Popular
                      </div>
                    )}
                    <div
                      className="font-bold text-gray-900 text-lg"
                      style={{ fontFamily: "Outfit,sans-serif" }}
                    >
                      {label}
                    </div>
                    <div className="mt-2 mb-4">
                      <span
                        className="text-3xl font-bold text-gray-900"
                        style={{ fontFamily: "Outfit,sans-serif" }}
                      >
                        {price}
                      </span>
                      {key !== "enterprise" && (
                        <span className="text-gray-400 text-sm">/mo</span>
                      )}
                    </div>
                    <ul className="space-y-2 mb-6">
                      {PLAN_FEATURES[key].map((f) => (
                        <li
                          key={f}
                          className="flex items-start gap-2 text-sm text-gray-600"
                        >
                          <Check
                            size={14}
                            className="text-emerald-500 mt-0.5 flex-shrink-0"
                          />
                          {f}
                        </li>
                      ))}
                    </ul>
                    {key === "growth" ? (
                      <div className="w-full text-center py-2 rounded-xl bg-amber-50 text-amber-700 text-sm font-bold border border-amber-200">
                        Current Plan
                      </div>
                    ) : key === "enterprise" ? (
                      <button
                        onClick={() => notify("Sales team will contact you")}
                        className="w-full py-2 rounded-xl border border-gray-200 text-gray-700 text-sm font-semibold hover:bg-gray-50 transition-colors"
                      >
                        Contact Sales
                      </button>
                    ) : (
                      <button
                        onClick={() => notify("Upgrade successful!")}
                        className="w-full py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold transition-colors"
                      >
                        Upgrade
                      </button>
                    )}
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-xl border border-gray-100 p-5">
                <h3
                  className="font-semibold text-gray-800 mb-4"
                  style={{ fontFamily: "Outfit,sans-serif" }}
                >
                  Billing History
                </h3>
                <table className="w-full text-sm">
                  <thead className="text-gray-400 text-xs uppercase border-b border-gray-100">
                    <tr>
                      {["Date", "Amount", "Status", "Invoice"].map((h) => (
                        <th key={h} className="pb-2 text-left font-medium">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {[
                      { date: "Jul 1, 2025", amount: "$99.00" },
                      { date: "Jun 1, 2025", amount: "$99.00" },
                      { date: "May 1, 2025", amount: "$99.00" },
                    ].map((inv) => (
                      <tr key={inv.date} className="hover:bg-gray-50/50">
                        <td className="py-3 text-gray-600">{inv.date}</td>
                        <td className="py-3 font-semibold text-gray-800">
                          {inv.amount}
                        </td>
                        <td className="py-3">
                          <span className="bg-emerald-100 text-emerald-700 text-xs font-semibold px-2 py-0.5 rounded-full">
                            Paid
                          </span>
                        </td>
                        <td className="py-3">
                          <button
                            onClick={() => notify("Invoice downloaded")}
                            className="text-amber-600 hover:text-amber-700 text-xs flex items-center gap-1"
                          >
                            <Download size={12} /> Download
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* PUBLIC MENU TAB */}
          {tab === "public_menu" && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h2
                    className="text-lg font-bold text-gray-900"
                    style={{ fontFamily: "Outfit,sans-serif" }}
                  >
                    Public Menu Settings
                  </h2>
                  <p className="text-sm text-gray-500 mt-0.5">
                    Control how your public menu appears to guests
                  </p>
                </div>
                <button className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors">
                  <ExternalLink size={15} /> View Public Menu
                </button>
              </div>

              {/* Menu URL card */}
              <div className="bg-white rounded-xl border border-gray-100 p-5">
                <h3 className="font-bold text-gray-900 mb-4 text-sm">
                  Your Public Menu URL
                </h3>
                <div className="flex items-center gap-2 bg-gray-50 rounded-xl border border-gray-200 px-4 py-3">
                  <Globe size={14} className="text-gray-400 flex-shrink-0" />
                  <span className="text-sm text-blue-600 font-medium flex-1 truncate">
                    https://menu.holoplate.com/osteria-centrale
                  </span>
                  <button className="text-xs text-gray-400 hover:text-gray-700 font-semibold transition-colors flex items-center gap-1">
                    <Copy size={12} /> Copy
                  </button>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs text-emerald-600 font-medium">
                    Menu is live and publicly accessible
                  </span>
                </div>
              </div>

              {/* Settings grid */}
              <div className="grid md:grid-cols-2 gap-4">
                {/* Appearance */}
                <div className="bg-white rounded-xl border border-gray-100 p-5 space-y-4">
                  <h3 className="font-bold text-gray-900 text-sm">
                    Appearance
                  </h3>
                  {[
                    { label: "Show restaurant logo", enabled: true },
                    { label: "Show item prices", enabled: true },
                    { label: "Show calorie counts", enabled: false },
                    { label: "Show allergen info", enabled: true },
                    { label: "Enable dark mode option", enabled: false },
                  ].map(({ label, enabled }) => (
                    <div
                      key={label}
                      className="flex items-center justify-between"
                    >
                      <span className="text-sm text-gray-700">{label}</span>
                      <div
                        className={`w-10 h-5 rounded-full transition-colors relative cursor-pointer ${enabled ? "bg-amber-500" : "bg-gray-200"}`}
                      >
                        <div
                          className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${enabled ? "left-5" : "left-0.5"}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* AR & Features */}
                <div className="bg-white rounded-xl border border-gray-100 p-5 space-y-4">
                  <h3 className="font-bold text-gray-900 text-sm">Features</h3>
                  {[
                    { label: "Enable AR food preview", enabled: true },
                    { label: "Show search bar", enabled: true },
                    { label: "Show category filters", enabled: true },
                    { label: "Allow language switching", enabled: false },
                    { label: "Show 'Powered by HoloPlate'", enabled: true },
                  ].map(({ label, enabled }) => (
                    <div
                      key={label}
                      className="flex items-center justify-between"
                    >
                      <span className="text-sm text-gray-700">{label}</span>
                      <div
                        className={`w-10 h-5 rounded-full transition-colors relative cursor-pointer ${enabled ? "bg-amber-500" : "bg-gray-200"}`}
                      >
                        <div
                          className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${enabled ? "left-5" : "left-0.5"}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Custom domain */}
              <div className="bg-white rounded-xl border border-gray-100 p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-gray-900 text-sm">
                    Custom Domain
                  </h3>
                  <span className="text-xs bg-amber-100 text-amber-700 font-semibold px-2.5 py-1 rounded-full">
                    Growth Plan
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 flex items-center gap-2 bg-gray-50 rounded-xl border border-gray-200 px-4 py-3">
                    <Link size={14} className="text-gray-400" />
                    <span className="text-sm text-gray-400">
                      e.g. menu.yourrestaurant.com
                    </span>
                  </div>
                  <button className="px-4 py-3 rounded-xl text-sm font-semibold bg-gray-900 text-white hover:bg-gray-700 transition-colors">
                    Connect
                  </button>
                </div>
                <p className="text-xs text-gray-400 mt-2">
                  Point a CNAME record to menu.holoplate.com to use your own
                  domain.
                </p>
              </div>
            </div>
          )}

          {/* SETTINGS TAB */}
          {tab === "settings" && (
            <div className="space-y-6">
              <h2
                className="text-lg font-bold text-gray-900"
                style={{ fontFamily: "Outfit,sans-serif" }}
              >
                Settings
              </h2>
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Profile */}
                <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
                  <h3
                    className="font-semibold text-gray-800"
                    style={{ fontFamily: "Outfit,sans-serif" }}
                  >
                    Profile
                  </h3>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-xl font-bold">
                      JO
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">
                        {profileData.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        Restaurant Owner
                      </div>
                    </div>
                  </div>
                  {[
                    { label: "Full Name", key: "name" as const, type: "text" },
                    {
                      label: "Email Address",
                      key: "email" as const,
                      type: "email",
                    },
                    {
                      label: "Phone Number",
                      key: "phone" as const,
                      type: "tel",
                    },
                  ].map(({ label, key, type }) => (
                    <div key={key}>
                      <label className="block text-xs text-gray-500 mb-1">
                        {label}
                      </label>
                      <input
                        type={type}
                        value={profileData[key]}
                        onChange={(e) =>
                          setProfileData((prev) => ({
                            ...prev,
                            [key]: e.target.value,
                          }))
                        }
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-amber-400"
                      />
                    </div>
                  ))}
                  <button
                    onClick={() => notify("Profile saved!")}
                    className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-2 rounded-lg text-sm transition-colors"
                  >
                    Save Changes
                  </button>
                </div>

                {/* Account */}
                <div className="space-y-4">
                  <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
                    <h3
                      className="font-semibold text-gray-800"
                      style={{ fontFamily: "Outfit,sans-serif" }}
                    >
                      Change Password
                    </h3>
                    {[
                      "Current Password",
                      "New Password",
                      "Confirm Password",
                    ].map((label) => (
                      <div key={label}>
                        <label className="block text-xs text-gray-500 mb-1">
                          {label}
                        </label>
                        <input
                          type="password"
                          placeholder="••••••••"
                          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-amber-400"
                        />
                      </div>
                    ))}
                    <button
                      onClick={() => notify("Password updated!")}
                      className="w-full bg-gray-800 hover:bg-gray-900 text-white font-semibold py-2 rounded-lg text-sm transition-colors"
                    >
                      Update Password
                    </button>
                  </div>
                  <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-3">
                    <h3
                      className="font-semibold text-gray-800 mb-3"
                      style={{ fontFamily: "Outfit,sans-serif" }}
                    >
                      Notifications
                    </h3>
                    {[
                      { label: "Email receipts" },
                      { label: "Order alerts" },
                      { label: "Weekly reports" },
                    ].map(({ label }) => (
                      <div
                        key={label}
                        className="flex items-center justify-between"
                      >
                        <span className="text-sm text-gray-700">{label}</span>
                        <button
                          onClick={() => notify(`${label} preference saved`)}
                          className="w-11 h-6 rounded-full bg-amber-400 relative flex-shrink-0"
                        >
                          <span className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow" />
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="bg-white rounded-xl border border-red-100 p-6">
                    <h3
                      className="font-semibold text-red-700 mb-2"
                      style={{ fontFamily: "Outfit,sans-serif" }}
                    >
                      Danger Zone
                    </h3>
                    <p className="text-xs text-gray-500 mb-3">
                      Permanently delete your account and all associated data.
                    </p>
                    <button
                      onClick={() =>
                        notify("Contact support to delete your account")
                      }
                      className="w-full border border-red-200 text-red-600 hover:bg-red-50 font-semibold py-2 rounded-lg text-sm transition-colors"
                    >
                      Delete Account
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Create Restaurant Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <motion.div
            key="create-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{
              background: "rgba(0,0,0,0.5)",
              backdropFilter: "blur(4px)",
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6"
            >
              <div className="flex items-center justify-between mb-5">
                <h3
                  className="text-lg font-bold text-gray-900"
                  style={{ fontFamily: "Outfit,sans-serif" }}
                >
                  Create New Restaurant
                </h3>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">
                    Restaurant Name *
                  </label>
                  <input
                    value={newRest.name}
                    onChange={(e) =>
                      setNewRest((p) => ({ ...p, name: e.target.value }))
                    }
                    placeholder="e.g. The Grand Bistro"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">
                    Cuisine Type
                  </label>
                  <select
                    value={newRest.cuisine}
                    onChange={(e) =>
                      setNewRest((p) => ({ ...p, cuisine: e.target.value }))
                    }
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-amber-400"
                  >
                    {AI_CUISINES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">
                    Location
                  </label>
                  <input
                    value={newRest.location}
                    onChange={(e) =>
                      setNewRest((p) => ({ ...p, location: e.target.value }))
                    }
                    placeholder="e.g. London, UK"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">
                    Plan
                  </label>
                  <div className="flex gap-3">
                    {(["starter", "growth", "enterprise"] as const).map((p) => (
                      <label
                        key={p}
                        className={`flex-1 flex items-center justify-center gap-2 cursor-pointer border rounded-lg py-2 text-sm capitalize transition-all ${newRest.plan === p ? "border-amber-400 bg-amber-50 text-amber-700 font-semibold" : "border-gray-200 text-gray-600"}`}
                      >
                        <input
                          type="radio"
                          name="plan"
                          value={p}
                          checked={newRest.plan === p}
                          onChange={() =>
                            setNewRest((prev) => ({ ...prev, plan: p }))
                          }
                          className="sr-only"
                        />
                        {p}
                      </label>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 border border-gray-200 text-gray-700 font-semibold py-2.5 rounded-xl hover:bg-gray-50 transition-colors text-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateRestaurant}
                  className="flex-1 bg-amber-500 hover:bg-amber-600 text-white font-semibold py-2.5 rounded-xl transition-colors text-sm"
                >
                  Create Restaurant
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key="owner-toast"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 right-6 z-50 bg-gray-900 text-white text-sm px-4 py-3 rounded-xl shadow-xl"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// AR DEMO MODAL (no auth required — demo only)
// ═══════════════════════════════════════════════════════════════════════════════
