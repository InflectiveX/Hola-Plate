// @ts-nocheck
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import "@google/model-viewer";
import logoSrc from "@/imports/image.png";
import * as Icons from "lucide-react";
import {
  QrCode,
  Camera,
  ChefHat,
  Table2,
  CreditCard,
  BarChart2,
  Check,
  Star,
  ArrowRight,
  ChevronDown,
  X,
  Zap,
  Shield,
  Sparkles,
  AlertCircle,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  ArrowUpRight,
  Search,
  Eye,
  Filter,
  RefreshCw,
  Layers,
  Sliders,
  HelpCircle,
  LogOut,
  FileText,
  Settings,
  User,
  Bell,
  Download,
  Copy,
  Share2,
  Globe,
  Edit,
  CheckCircle2,
  ChevronRight,
  Lock,
  Play,
  ExternalLink,
  Compass,
  Clock,
  Award,
  MapPin,
  Phone,
  Mail,
  Grid,
  List,
  TrendingUp,
  Users,
  DollarSign,
  Package,
  MessageSquare,
  Maximize,
  MoreVertical,
  Crown,
  ShieldCheck,
  Fingerprint,
  ChevronLeft,
  LayoutDashboard,
  Boxes,
  Maximize2,
  SwitchCamera,
  ArrowLeft,
  Building2,
  Utensils,
  ClipboardList,
  Edit3,
  Printer,
  Wand2,
  Receipt,
  Home,
  Banknote,
  EyeOff,
  Loader2,
  CheckCircle,
  Smartphone,
  RotateCcw,
  Move,
  Scan,
  ShoppingCart,
  Upload,
  Archive,
  ChevronUp,
  Percent,
  Heart,
  Flame,
  Link,
  Menu as MenuIcon,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  Portal,
  ProductType,
  Restaurant,
  AIBuilderItem,
  Order,
  MenuItem,
  StaffMember,
  Table,
  CartItem,
  AuthView,
  MenuCard,
} from "../types";
import * as SharedData from "../data";
import {
  CATEGORIES,
  MENU_ITEMS,
  TABLES,
  LIVE_ORDERS,
  salesData,
  hourlyData,
  categoryRevenue,
  AI_BUILDER_ITEMS,
  AI_CATEGORIES,
  MOCK_STAFF,
  PLAN_FEATURES,
  statusColor,
  fadeUp,
  MOCK_RESTAURANTS,
  AI_CUISINES,
  AI_BRANCHES,
  qrScanTrend,
} from "../data";
import { AIMenuBuilder } from "./AIMenuBuilder";
import { MockQRCode } from "../components/shared/MockQRCode";

export function RestaurantDashboard({
  restaurant,
  onBack,
  onLaunchAR,
}: {
  restaurant: Restaurant | null;
  onBack: () => void;
  onLaunchAR?: (item: AIBuilderItem) => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [tab, setTab] = useState<"reception" | "menu" | "manager" | "kitchen" | "aibuilder" | "qr" | "public_menu">(
    "reception",
  );
  const [orders, setOrders] = useState<Order[]>(SharedData.LIVE_ORDERS);
  const [menuItems, setMenuItems] = useState<typeof SharedData.MENU_ITEMS>(
    SharedData.MENU_ITEMS,
  );
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [toast, setToast] = useState<string | null>(null);
  const [menuSearch, setMenuSearch] = useState("");
  const [menuCat, setMenuCat] = useState("All");
  const [showAddItem, setShowAddItem] = useState(false);
  const [editItemId, setEditItemId] = useState<number | null>(null);
  const [newItem, setNewItem] = useState({
    name: "",
    category: "Mains",
    price: "",
    description: "",
    image:
      "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=500&h=380&fit=crop&auto=format",
    calories: "",
    prepTime: "",
    allergens: "",
    vegetarian: false,
  });

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const advanceStatus = (id: string) => {
    const seq: Record<string, string> = {
      pending: "preparing",
      preparing: "ready",
      ready: "served",
    };
    setOrders((prev) =>
      prev.map((o) =>
        o.id === id ? { ...o, status: seq[o.status] || o.status } : o,
      ),
    );
    notify("Order status updated");
  };

  const filteredOrders = orders.filter((o) => {
    const matchSearch =
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      (o.customer || "").toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || o.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const kpis = [
    {
      label: "Today Revenue",
      value: "$9,240",
      delta: "+18%",
      icon: DollarSign,
      c: "text-emerald-600 bg-emerald-50",
    },
    {
      label: "Orders Today",
      value: "138",
      delta: "+12%",
      icon: Clipboard,
      c: "text-blue-600 bg-blue-50",
    },
    {
      label: "Avg Order Value",
      value: "$67",
      delta: "+5%",
      icon: TrendingUp,
      c: "text-amber-600 bg-amber-50",
    },
    {
      label: "Low Stock Items",
      value: "3",
      delta: "⚠ Alert",
      icon: Package,
      c: "text-red-600 bg-red-50",
    },
  ];

  const sidebarTabs = [
    { id: "reception", label: "Reception", icon: Bell },
    { id: "menu", label: "Menu", icon: Utensils },
    { id: "aibuilder", label: "AI Menu Builder", icon: Wand2 },
    { id: "qr", label: "QR Manager", icon: QrCode },
    { id: "public_menu", label: "Public Menu", icon: Globe },
    { id: "manager", label: "Analytics", icon: BarChart2 },
    { id: "kitchen", label: "Kitchen", icon: ChefHat },
  ] as const;

  const filteredMenuItems = menuItems
    .filter((i) => menuCat === "All" || i.category === menuCat)
    .filter((i) => i.name.toLowerCase().includes(menuSearch.toLowerCase()));

  const saveNewItem = () => {
    if (!newItem.name || !newItem.price) {
      notify("Name and price are required");
      return;
    }
    const item: MenuItem = {
      id: Date.now(),
      name: newItem.name,
      category: newItem.category,
      price: Number(newItem.price),
      description: newItem.description,
      image: newItem.image,
      calories: Number(newItem.calories) || 300,
      prepTime: Number(newItem.prepTime) || 15,
      rating: 4.5,
      reviews: 0,
      allergens: newItem.allergens
        ? newItem.allergens.split(",").map((a) => a.trim())
        : [],
      ingredients: [],
      nutrition: { protein: 0, carbs: 0, fat: 0, fiber: 0 },
      popular: false,
      vegetarian: newItem.vegetarian,
    };
    if (editItemId !== null) {
      setMenuItems((prev) =>
        prev.map((m) =>
          m.id === editItemId ? { ...item, id: editItemId } : m,
        ),
      );
      notify(`${item.name} updated`);
    } else {
      setMenuItems((prev) => [item, ...prev]);
      notify(`${item.name} added to menu`);
    }
    setShowAddItem(false);
    setEditItemId(null);
    setNewItem({
      name: "",
      category: "Mains",
      price: "",
      description: "",
      image:
        "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=500&h=380&fit=crop&auto=format",
      calories: "",
      prepTime: "",
      allergens: "",
      vegetarian: false,
    });
  };

  const openEdit = (item: MenuItem) => {
    setNewItem({
      name: item.name,
      category: item.category,
      price: String(item.price),
      description: item.description,
      image: item.image,
      calories: String(item.calories),
      prepTime: String(item.prepTime),
      allergens: item.allergens.join(", "),
      vegetarian: item.vegetarian ?? false,
    });
    setEditItemId(item.id);
    setShowAddItem(true);
  };

  const kitchenCols = [
    { status: "pending", label: "Pending", color: "border-amber-400" },
    { status: "preparing", label: "Preparing", color: "border-blue-400" },
    { status: "ready", label: "Ready", color: "border-emerald-400" },
  ] as const;

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <div
        className="w-60 flex-shrink-0 flex flex-col"
        style={{ background: "#2D2320" }}
      >
        <div className="p-5 border-b border-white/10">
          <div className="flex items-center gap-2 mb-1">
            <ImageWithFallback
              src={logoSrc}
              alt="HoloPlate"
              className="w-7 h-7 rounded-lg object-cover"
            />
            <span
              className="text-white font-bold text-sm"
              style={{ fontFamily: "Outfit,sans-serif" }}
            >
              HoloPlate
            </span>
          </div>
          <div className="text-white/60 text-xs mt-1 truncate">
            {restaurant?.name || "Restaurant Dashboard"}
          </div>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {sidebarTabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${tab === id ? "bg-amber-500 text-white font-semibold" : "text-white/60 hover:bg-white/10 hover:text-white"}`}
            >
              <Icon size={16} />
              {label}
            </button>
          ))}
        </nav>
        <div className="p-3 border-t border-white/10">
          <button
            onClick={onBack}
            className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-white/50 hover:text-white hover:bg-white/10 text-sm transition-all"
          >
            <ArrowLeft size={15} />
            Back to Owner Portal
          </button>
        </div>
      </div>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
          <div>
            <h1
              className="text-lg font-bold text-gray-900"
              style={{ fontFamily: "Outfit,sans-serif" }}
            >
              {tab === "reception"
                ? "Reception"
                : tab === "manager"
                  ? "Manager Dashboard"
                  : "Kitchen Display"}
            </h1>
            <p className="text-xs text-gray-400 mt-0.5">
              {restaurant?.name} · {restaurant?.location}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`px-2 py-1 rounded-full text-xs font-semibold ${statusColor(restaurant?.status || "active")}`}
            >
              {restaurant?.status || "active"}
            </span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {/* RECEPTION TAB */}
          {tab === "reception" && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-3">
                <div className="relative flex-1 min-w-48">
                  <Search
                    size={15}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search orders or customers..."
                    className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>
                <div className="flex gap-2 flex-wrap">
                  {["all", "pending", "preparing", "ready", "served"].map(
                    (s) => (
                      <button
                        key={s}
                        onClick={() => setStatusFilter(s)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-all ${statusFilter === s ? "bg-amber-500 text-white" : "bg-white border border-gray-200 text-gray-600 hover:border-amber-400"}`}
                      >
                        {s}
                      </button>
                    ),
                  )}
                </div>
              </div>
              <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                    <tr>
                      {[
                        "Order ID",
                        "Table",
                        "Customer",
                        "Items",
                        "Total",
                        "Time",
                        "Status",
                        "Action",
                      ].map((h) => (
                        <th key={h} className="px-4 py-3 text-left font-medium">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {filteredOrders.map((o) => (
                      <tr key={o.id} className="hover:bg-gray-50/50">
                        <td className="px-4 py-3 font-mono text-xs text-gray-700 font-semibold">
                          {o.id}
                        </td>
                        <td className="px-4 py-3 text-gray-700">
                          #{o.tableNo}
                        </td>
                        <td className="px-4 py-3 text-gray-700">
                          {o.customer}
                        </td>
                        <td className="px-4 py-3 text-gray-500">
                          {o.items.length} items
                        </td>
                        <td className="px-4 py-3 font-semibold text-gray-900">
                          ${o.total}
                        </td>
                        <td className="px-4 py-3 text-gray-500">{o.time}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-semibold capitalize ${statusColor(o.status)}`}
                          >
                            {o.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          {o.status !== "served" && (
                            <button
                              onClick={() => advanceStatus(o.id)}
                              className="px-3 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded-lg text-xs hover:bg-amber-100 transition-colors"
                            >
                              Advance
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* MENU TAB */}
          {tab === "menu" && (
            <div className="space-y-4">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h2
                    className="text-xl font-bold text-gray-900"
                    style={{ fontFamily: "Outfit,sans-serif" }}
                  >
                    Menu Management
                  </h2>
                  <p className="text-sm text-gray-500 mt-0.5">
                    {menuItems.length} items ·{" "}
                    {restaurant?.name || "Restaurant"}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setEditItemId(null);
                    setShowAddItem(true);
                  }}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm text-white transition-all hover:brightness-110 active:scale-95"
                  style={{
                    background: "linear-gradient(135deg, #D97706, #B45309)",
                  }}
                >
                  <Plus size={15} /> Add Menu Item
                </button>
              </div>

              {/* Search + category filter */}
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <Search
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    value={menuSearch}
                    onChange={(e) => setMenuSearch(e.target.value)}
                    placeholder="Search items…"
                    className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-amber-400/30"
                  />
                </div>
                <div className="flex gap-2 flex-wrap">
                  {["All", ...CATEGORIES.slice(1)].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setMenuCat(cat)}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all ${menuCat === cat ? "bg-amber-500 text-white" : "bg-white border border-gray-200 text-gray-600 hover:border-amber-400"}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Items grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredMenuItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow group"
                  >
                    <div className="relative h-44 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                      <div className="absolute top-3 left-3 flex gap-1.5">
                        {item.popular && (
                          <span className="text-[10px] font-bold bg-red-500 text-white px-2 py-0.5 rounded-full">
                            Popular
                          </span>
                        )}
                        {item.vegetarian && (
                          <span className="text-[10px] font-bold bg-emerald-500 text-white px-2 py-0.5 rounded-full">
                            Veg
                          </span>
                        )}
                        {item.arModel && (
                          <span className="text-[10px] font-bold bg-amber-500 text-white px-2 py-0.5 rounded-full flex items-center gap-0.5">
                            <Camera size={8} />
                            AR
                          </span>
                        )}
                      </div>
                      <div className="absolute bottom-3 right-3">
                        <span className="font-bold text-white text-base drop-shadow">
                          ${item.price}
                        </span>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className="font-semibold text-gray-900 text-sm leading-tight">
                          {item.name}
                        </h3>
                        <span className="text-[10px] text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full flex-shrink-0">
                          {item.category}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 line-clamp-2 mb-3">
                        {item.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 text-xs text-gray-400">
                          <span className="flex items-center gap-1">
                            <Clock size={10} />
                            {item.prepTime}m
                          </span>
                          <span className="flex items-center gap-1">
                            <Star
                              size={10}
                              className="fill-amber-400 text-amber-400"
                            />
                            {item.rating}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => {
                              setMenuItems((prev) =>
                                prev.map((m) =>
                                  m.id === item.id
                                    ? { ...m, popular: !m.popular }
                                    : m,
                                ),
                              );
                              notify("Availability updated");
                            }}
                            className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs transition-colors border ${item.popular ? "border-emerald-300 bg-emerald-50 text-emerald-600" : "border-gray-200 text-gray-400 hover:border-gray-300"}`}
                          >
                            {item.popular ? (
                              <Eye size={12} />
                            ) : (
                              <EyeOff size={12} />
                            )}
                          </button>
                          <button
                            onClick={() => openEdit(item)}
                            className="w-7 h-7 rounded-lg flex items-center justify-center text-blue-500 hover:bg-blue-50 transition-colors border border-gray-200"
                          >
                            <Edit size={12} />
                          </button>
                          <button
                            onClick={() => {
                              setMenuItems((prev) =>
                                prev.filter((m) => m.id !== item.id),
                              );
                              notify(`${item.name} removed`);
                            }}
                            className="w-7 h-7 rounded-lg flex items-center justify-center text-red-400 hover:bg-red-50 transition-colors border border-gray-200"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                {filteredMenuItems.length === 0 && (
                  <div className="col-span-3 flex flex-col items-center justify-center py-16 text-gray-400">
                    <Utensils size={36} className="mb-3 opacity-30" />
                    <p className="text-sm">No items found</p>
                    <button
                      onClick={() => {
                        setMenuSearch("");
                        setMenuCat("All");
                      }}
                      className="mt-2 text-xs text-amber-600 hover:underline"
                    >
                      Clear filters
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ADD / EDIT ITEM MODAL */}
          <AnimatePresence>
            {showAddItem && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
                style={{
                  background: "rgba(0,0,0,0.55)",
                  backdropFilter: "blur(4px)",
                }}
                onClick={() => setShowAddItem(false)}
              >
                <motion.div
                  initial={{ scale: 0.94, y: 16 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.94, y: 16 }}
                  transition={{ type: "spring", damping: 28, stiffness: 320 }}
                  className="bg-white rounded-2xl shadow-2xl w-full max-w-xl overflow-hidden"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Modal header */}
                  <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-8 h-8 rounded-xl flex items-center justify-center"
                        style={{
                          background:
                            "linear-gradient(135deg, #D97706, #B45309)",
                        }}
                      >
                        <Utensils size={15} className="text-white" />
                      </div>
                      <h3
                        className="font-bold text-gray-900"
                        style={{ fontFamily: "Outfit,sans-serif" }}
                      >
                        {editItemId !== null
                          ? "Edit Menu Item"
                          : "Add Menu Item"}
                      </h3>
                    </div>
                    <button
                      onClick={() => setShowAddItem(false)}
                      className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-colors"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  {/* Form */}
                  <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
                    {/* Image preview */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">
                        Food Photo
                      </label>
                      <div className="relative h-36 rounded-xl overflow-hidden border border-gray-200 mb-2">
                        <img
                          src={newItem.image}
                          alt="Preview"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <input
                        value={newItem.image}
                        onChange={(e) =>
                          setNewItem((n) => ({ ...n, image: e.target.value }))
                        }
                        placeholder="Paste image URL…"
                        className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-amber-400/30"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="col-span-2">
                        <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">
                          Dish Name *
                        </label>
                        <input
                          value={newItem.name}
                          onChange={(e) =>
                            setNewItem((n) => ({ ...n, name: e.target.value }))
                          }
                          placeholder="e.g. Truffle Risotto"
                          className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-amber-400/30"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">
                          Category
                        </label>
                        <select
                          value={newItem.category}
                          onChange={(e) =>
                            setNewItem((n) => ({
                              ...n,
                              category: e.target.value,
                            }))
                          }
                          className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none cursor-pointer focus:ring-2 focus:ring-amber-400/30"
                        >
                          {CATEGORIES.slice(1).map((c) => (
                            <option key={c}>{c}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">
                          Price ($) *
                        </label>
                        <input
                          type="number"
                          value={newItem.price}
                          onChange={(e) =>
                            setNewItem((n) => ({ ...n, price: e.target.value }))
                          }
                          placeholder="0.00"
                          className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-amber-400/30"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">
                          Prep Time (min)
                        </label>
                        <input
                          type="number"
                          value={newItem.prepTime}
                          onChange={(e) =>
                            setNewItem((n) => ({
                              ...n,
                              prepTime: e.target.value,
                            }))
                          }
                          placeholder="15"
                          className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-amber-400/30"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">
                          Calories (kcal)
                        </label>
                        <input
                          type="number"
                          value={newItem.calories}
                          onChange={(e) =>
                            setNewItem((n) => ({
                              ...n,
                              calories: e.target.value,
                            }))
                          }
                          placeholder="400"
                          className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-amber-400/30"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">
                        Description
                      </label>
                      <textarea
                        value={newItem.description}
                        onChange={(e) =>
                          setNewItem((n) => ({
                            ...n,
                            description: e.target.value,
                          }))
                        }
                        placeholder="A short, appetising description for guests…"
                        rows={2}
                        className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-amber-400/30 resize-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">
                        Allergens (comma-separated)
                      </label>
                      <input
                        value={newItem.allergens}
                        onChange={(e) =>
                          setNewItem((n) => ({
                            ...n,
                            allergens: e.target.value,
                          }))
                        }
                        placeholder="e.g. Gluten, Dairy, Nuts"
                        className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-amber-400/30"
                      />
                    </div>

                    <label className="flex items-center gap-3 cursor-pointer select-none">
                      <div
                        onClick={() =>
                          setNewItem((n) => ({
                            ...n,
                            vegetarian: !n.vegetarian,
                          }))
                        }
                        className={`w-10 h-6 rounded-full transition-all flex-shrink-0 relative ${newItem.vegetarian ? "bg-emerald-500" : "bg-gray-200"}`}
                      >
                        <div
                          className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all ${newItem.vegetarian ? "left-5" : "left-1"}`}
                        />
                      </div>
                      <span className="text-sm text-gray-700 font-medium">
                        Vegetarian
                      </span>
                    </label>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center gap-3 px-6 py-4 border-t border-gray-100 bg-gray-50/50">
                    <button
                      onClick={() => setShowAddItem(false)}
                      className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={saveNewItem}
                      className="flex-1 py-2.5 rounded-xl font-bold text-sm text-white transition-all hover:brightness-110 active:scale-95"
                      style={{
                        background: "linear-gradient(135deg, #D97706, #B45309)",
                      }}
                    >
                      {editItemId !== null ? "Save Changes" : "Add to Menu"}
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* MANAGER TAB */}
          {tab === "manager" && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {kpis.map(({ label, value, delta, icon: Icon, c }) => (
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
                    <div className="text-xs font-semibold text-emerald-600 mt-1">
                      {delta}
                    </div>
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
                          id="grad-rest-revenue"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="#D97706"
                            stopOpacity={0.25}
                          />
                          <stop
                            offset="95%"
                            stopColor="#D97706"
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
                        stroke="#D97706"
                        fill="url(#grad-rest-revenue)"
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
                    Revenue by Category
                  </h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={categoryRevenue}
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={85}
                        dataKey="value"
                      >
                        {categoryRevenue.map((entry, i) => (
                          <Cell key={i} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(v) => `${v}%`} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {categoryRevenue.map((c) => (
                      <div
                        key={c.name}
                        className="flex items-center gap-1.5 text-xs text-gray-600"
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                          style={{ background: c.color }}
                        />
                        {c.name} {c.value}%
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl border border-gray-100 p-5">
                <h3
                  className="font-semibold text-gray-800 mb-4"
                  style={{ fontFamily: "Outfit,sans-serif" }}
                >
                  Menu Management
                </h3>
                <div className="space-y-2">
                  {menuItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-gray-900 text-sm truncate">
                          {item.name}
                        </div>
                        <div className="text-xs text-gray-500">
                          {item.category} · ${item.price}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => notify(`Editing ${item.name}`)}
                          className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                        >
                          <Edit size={14} />
                        </button>
                        <button
                          onClick={() => {
                            setMenuItems((prev) =>
                              prev.map((m) =>
                                m.id === item.id
                                  ? { ...m, popular: !m.popular }
                                  : m,
                              ),
                            );
                            notify("Availability toggled");
                          }}
                          className={`px-2 py-1 rounded-full text-xs font-medium transition-colors ${item.popular ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-500"}`}
                        >
                          {item.popular ? "Available" : "Hidden"}
                        </button>
                        <button
                          onClick={() => {
                            setMenuItems((prev) =>
                              prev.filter((m) => m.id !== item.id),
                            );
                            notify("Item removed");
                          }}
                          className="p-1.5 text-red-400 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* KITCHEN TAB */}
          {tab === "kitchen" && (
            <div className="grid grid-cols-3 gap-4 h-full">
              {kitchenCols.map(({ status, label, color }) => {
                const colOrders = orders.filter((o) => o.status === status);
                return (
                  <div
                    key={status}
                    className={`bg-white rounded-xl border-t-4 ${color} border border-gray-100 overflow-hidden flex flex-col`}
                  >
                    <div className="px-4 py-3 border-b border-gray-50 flex items-center justify-between">
                      <span className="font-semibold text-gray-800 text-sm">
                        {label}
                      </span>
                      <span className="bg-gray-100 text-gray-600 text-xs font-bold px-2 py-0.5 rounded-full">
                        {colOrders.length}
                      </span>
                    </div>
                    <div className="flex-1 overflow-y-auto p-3 space-y-3">
                      {colOrders.length === 0 && (
                        <div className="text-center text-gray-300 text-sm py-8">
                          No orders
                        </div>
                      )}
                      {colOrders.map((o) => (
                        <div
                          key={o.id}
                          className="bg-gray-50 rounded-lg p-3 space-y-2"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-xs font-bold text-gray-700">
                              {o.id}
                            </span>
                            <span className="text-xs text-gray-400">
                              Table #{o.tableNo}
                            </span>
                          </div>
                          <div className="space-y-1">
                            {o.items.map((item, i) => (
                              <div
                                key={i}
                                className="flex items-center justify-between text-xs text-gray-600"
                              >
                                <span className="truncate">{item.name}</span>
                                <span className="ml-2 font-semibold">
                                  ×{item.quantity}
                                </span>
                              </div>
                            ))}
                          </div>
                          <div className="flex items-center justify-between pt-1">
                            <div className="flex items-center gap-1 text-xs text-gray-400">
                              <Clock size={11} />
                              {o.time}
                            </div>
                            {status !== "ready" && (
                              <button
                                onClick={() => advanceStatus(o.id)}
                                className="text-xs px-2 py-1 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors font-medium"
                              >
                                {status === "pending" ? "Start" : "Mark Ready"}
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key="toast"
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
// OWNER PORTAL
// ═══════════════════════════════════════════════════════════════════════════════
