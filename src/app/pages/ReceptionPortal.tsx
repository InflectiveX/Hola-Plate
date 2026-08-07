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
import { MockQRCode } from "../components/shared/MockQRCode";
import { AIMenuBuilder } from "./AIMenuBuilder";

export function ReceptionPortal({ onBack }: Readonly<{ onBack: () => void }>) {
  const [tab, setTab] = useState<"dashboard" | "tables" | "orders" | "payment">(
    "dashboard",
  );
  const [orders, setOrders] = useState<Order[]>(LIVE_ORDERS);
  const [tables] = useState<Table[]>(TABLES);
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };
  const updateStatus = (id: string, status: string) => {
    setOrders((p) => p.map((o) => (o.id === id ? { ...o, status } : o)));
    notify(`${id} → ${status}`);
  };

  const stats = [
    {
      label: "Active Orders",
      value: orders.filter((o) => !["served", "paid"].includes(o.status))
        .length,
      icon: Clipboard,
      c: "text-primary bg-red-50",
    },
    {
      label: "Occupied Tables",
      value: tables.filter((t) => t.status === "occupied").length,
      icon: Table2,
      c: "text-amber-600 bg-amber-50",
    },
    {
      label: "Today Revenue",
      value: "$3,240",
      icon: DollarSign,
      c: "text-emerald-600 bg-emerald-50",
    },
    {
      label: "Pending Bills",
      value: orders.filter((o) => o.status === "served").length,
      icon: Receipt,
      c: "text-blue-600 bg-blue-50",
    },
  ];

  const sideItems = [
    { k: "dashboard", l: "Dashboard", icon: Home },
    { k: "tables", l: "Tables", icon: Table2 },
    { k: "orders", l: "Orders", icon: Clipboard },
    { k: "payment", l: "Payments", icon: Receipt },
  ];

  return (
    <div
      className="min-h-screen bg-background flex"
      style={{ fontFamily: "Inter,sans-serif" }}
    >
      <aside className="w-14 sm:w-52 bg-[#2D2320] flex flex-col flex-shrink-0 sticky top-0 h-screen z-20">
        <div className="p-3 sm:p-4 border-b border-white/8 flex items-center gap-2">
          <ImageWithFallback
            src={logoSrc}
            alt="HoloPlate"
            className="h-7 w-auto object-contain flex-shrink-0"
            style={{ filter: "brightness(1.8)" }}
          />
          <div className="hidden sm:block">
            <div className="text-white/40 text-xs">Reception</div>
          </div>
        </div>
        <nav className="flex-1 p-2 space-y-1">
          {sideItems.map(({ k, l, icon: Icon }) => (
            <button
              key={k}
              onClick={() => setTab(k as any)}
              className={`w-full flex items-center gap-2 px-2 sm:px-3 py-2.5 rounded-xl transition-colors ${tab === k ? "bg-primary text-white" : "text-white/50 hover:text-white hover:bg-white/5"}`}
            >
              <Icon size={16} className="flex-shrink-0" />
              <span className="hidden sm:block text-sm font-medium">{l}</span>
            </button>
          ))}
        </nav>
        <div className="p-2">
          <button
            onClick={onBack}
            className="w-full flex items-center gap-2 px-2 sm:px-3 py-2.5 rounded-xl text-white/40 hover:text-white hover:bg-white/5 transition-colors"
          >
            <ArrowLeft size={16} className="flex-shrink-0" />
            <span className="hidden sm:block text-sm">Back to site</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ y: -40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -40, opacity: 0 }}
              className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-[#1C1917] text-white text-sm px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2"
            >
              <Check size={13} className="text-emerald-400" />
              {toast}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="p-4 sm:p-6">
          {tab === "dashboard" && (
            <>
              <h2
                className="text-2xl font-bold mb-1"
                style={{ fontFamily: "Outfit,sans-serif" }}
              >
                Reception Dashboard
              </h2>
              <p className="text-muted-foreground text-sm mb-5">
                Friday, 25 July 2025 · Evening Service
              </p>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
                {stats.map(({ label, value, icon: Icon, c }) => (
                  <div
                    key={label}
                    className="bg-card rounded-2xl border border-border p-4"
                  >
                    <div
                      className={`w-9 h-9 rounded-xl ${c} flex items-center justify-center mb-3`}
                    >
                      <Icon size={17} />
                    </div>
                    <div className="text-2xl font-bold text-foreground">
                      {value}
                    </div>
                    <div className="text-muted-foreground text-xs mt-0.5">
                      {label}
                    </div>
                  </div>
                ))}
              </div>
              <div className="grid lg:grid-cols-2 gap-4">
                <div className="bg-card rounded-2xl border border-border p-4">
                  <h3
                    className="font-semibold mb-4 flex items-center gap-2"
                    style={{ fontFamily: "Outfit,sans-serif" }}
                  >
                    <Bell size={15} className="text-primary" />
                    Live Orders
                  </h3>
                  <div className="space-y-3">
                    {orders
                      .filter((o) => !["paid"].includes(o.status))
                      .slice(0, 5)
                      .map((order) => (
                        <div
                          key={order.id}
                          className="flex items-center justify-between py-2 border-b border-border last:border-0"
                        >
                          <div>
                            <div className="text-sm font-medium">
                              {order.id} · T{order.tableNo}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {order.customer} · {order.items.length} items
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span
                              className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusColor(order.status)}`}
                            >
                              {order.status}
                            </span>
                            {order.status === "pending" && (
                              <button
                                onClick={() =>
                                  updateStatus(order.id, "preparing")
                                }
                                className="text-xs bg-primary text-white px-2 py-0.5 rounded-full hover:bg-red-700 transition-colors"
                              >
                                Accept
                              </button>
                            )}
                            {order.status === "ready" && (
                              <button
                                onClick={() => updateStatus(order.id, "served")}
                                className="text-xs bg-emerald-600 text-white px-2 py-0.5 rounded-full hover:bg-emerald-700 transition-colors"
                              >
                                Serve
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
                <div className="bg-card rounded-2xl border border-border p-4">
                  <h3
                    className="font-semibold mb-4 flex items-center gap-2"
                    style={{ fontFamily: "Outfit,sans-serif" }}
                  >
                    <Table2 size={15} className="text-primary" />
                    Tables
                  </h3>
                  <div className="grid grid-cols-4 gap-2">
                    {tables.map((t) => (
                      <div
                        key={t.id}
                        className={`rounded-xl p-2 border text-center cursor-pointer hover:opacity-80 transition-opacity ${statusColor(t.status)}`}
                      >
                        <div className="font-bold text-sm">{t.id}</div>
                        <div className="text-xs opacity-70">{t.seats}p</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {tab === "tables" && (
            <>
              <h2
                className="text-2xl font-bold mb-1"
                style={{ fontFamily: "Outfit,sans-serif" }}
              >
                Table Management
              </h2>
              <p className="text-muted-foreground text-sm mb-5">
                {tables.filter((t) => t.status === "available").length} of{" "}
                {tables.length} available
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {tables.map((table) => (
                  <div
                    key={table.id}
                    className="bg-card rounded-2xl border border-border p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div
                          className="font-bold text-foreground text-lg"
                          style={{ fontFamily: "Outfit,sans-serif" }}
                        >
                          Table {table.id}
                        </div>
                        <div className="text-muted-foreground text-xs">
                          {table.seats} seats
                        </div>
                      </div>
                      <span
                        className={`text-xs font-medium px-2 py-0.5 rounded-full border ${statusColor(table.status)}`}
                      >
                        {table.status}
                      </span>
                    </div>
                    {table.customer && (
                      <div className="text-sm font-medium mb-0.5">
                        {table.customer}
                      </div>
                    )}
                    {table.since && (
                      <div className="text-xs text-muted-foreground mb-2">
                        Since {table.since}
                      </div>
                    )}
                    {table.order && (
                      <div className="text-xs text-primary font-medium mb-2">
                        {table.order}
                      </div>
                    )}
                    <div className="flex gap-2">
                      {table.status === "occupied" && (
                        <button
                          onClick={() =>
                            notify(`Receipt for Table ${table.id}`)
                          }
                          className="flex-1 text-xs bg-primary/10 text-primary rounded-lg py-1.5 hover:bg-primary/20 transition-colors font-medium"
                        >
                          Receipt
                        </button>
                      )}
                      {table.status === "available" && (
                        <button
                          onClick={() => notify(`Table ${table.id} reserved`)}
                          className="flex-1 text-xs bg-emerald-50 text-emerald-700 rounded-lg py-1.5 hover:bg-emerald-100 transition-colors font-medium"
                        >
                          Seat Guest
                        </button>
                      )}
                      {table.status === "cleaning" && (
                        <button
                          onClick={() => notify(`Table ${table.id} available`)}
                          className="flex-1 text-xs bg-blue-50 text-blue-700 rounded-lg py-1.5 hover:bg-blue-100 transition-colors font-medium"
                        >
                          Mark Ready
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === "orders" && (
            <>
              <h2
                className="text-2xl font-bold mb-1"
                style={{ fontFamily: "Outfit,sans-serif" }}
              >
                Order Management
              </h2>
              <p className="text-muted-foreground text-sm mb-5">
                {orders.length} orders
              </p>
              <div className="space-y-4">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="bg-card rounded-2xl border border-border p-5"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div
                          className="font-bold"
                          style={{ fontFamily: "Outfit,sans-serif" }}
                        >
                          {order.id}
                        </div>
                        <div className="text-muted-foreground text-sm">
                          Table {order.tableNo} · {order.customer} ·{" "}
                          {order.time}
                        </div>
                      </div>
                      <span
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColor(order.status)}`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {order.items.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center gap-1.5 text-xs bg-muted/50 rounded-lg px-2 py-1.5"
                        >
                          <span className="text-primary font-bold">
                            ×{item.quantity}
                          </span>
                          <span>{item.name}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-bold">
                        ${order.total.toFixed(2)}
                      </span>
                      <div className="flex gap-2">
                        {order.status === "pending" && (
                          <>
                            <button
                              onClick={() => updateStatus(order.id, "rejected")}
                              className="text-xs px-3 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 transition-colors"
                            >
                              Reject
                            </button>
                            <button
                              onClick={() =>
                                updateStatus(order.id, "preparing")
                              }
                              className="text-xs px-3 py-1.5 rounded-lg bg-primary text-white hover:bg-red-700 transition-colors"
                            >
                              Accept → Kitchen
                            </button>
                          </>
                        )}
                        {order.status === "preparing" && (
                          <button
                            onClick={() => updateStatus(order.id, "ready")}
                            className="text-xs px-3 py-1.5 rounded-lg bg-amber-500 text-black hover:bg-amber-400 transition-colors"
                          >
                            Mark Ready
                          </button>
                        )}
                        {order.status === "ready" && (
                          <button
                            onClick={() => updateStatus(order.id, "served")}
                            className="text-xs px-3 py-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
                          >
                            Mark Served
                          </button>
                        )}
                        {order.status === "served" && (
                          <button
                            onClick={() => updateStatus(order.id, "paid")}
                            className="text-xs px-3 py-1.5 rounded-lg bg-[#2D2320] text-white hover:bg-[#3D3330] transition-colors"
                          >
                            Process Payment
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === "payment" && (
            <>
              <h2
                className="text-2xl font-bold mb-1"
                style={{ fontFamily: "Outfit,sans-serif" }}
              >
                Payments
              </h2>
              <p className="text-muted-foreground text-sm mb-5">
                Bills and receipts
              </p>
              <div className="grid lg:grid-cols-2 gap-4">
                {orders
                  .filter((o) => ["served", "paid"].includes(o.status))
                  .map((order) => (
                    <div
                      key={order.id}
                      className="bg-card rounded-2xl border border-border p-5"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <div
                            className="font-bold"
                            style={{ fontFamily: "Outfit,sans-serif" }}
                          >
                            {order.id}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Table {order.tableNo} · {order.customer}
                          </div>
                        </div>
                        <span
                          className={`text-xs font-semibold px-2.5 py-1 rounded-full ${order.status === "paid" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}
                        >
                          {order.status === "paid" ? "Paid" : "Awaiting"}
                        </span>
                      </div>
                      <div className="space-y-1.5 mb-4">
                        {order.items.map((item) => (
                          <div
                            key={item.id}
                            className="flex justify-between text-sm"
                          >
                            <span className="text-muted-foreground">
                              {item.name} ×{item.quantity}
                            </span>
                            <span className="font-medium">
                              ${(item.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        ))}
                      </div>
                      <div className="border-t border-border pt-3 space-y-1">
                        <div className="flex justify-between text-sm text-muted-foreground">
                          <span>Subtotal</span>
                          <span>${order.total.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm text-muted-foreground">
                          <span>Service (10%)</span>
                          <span>${(order.total * 0.1).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between font-bold">
                          <span>Total</span>
                          <span>${(order.total * 1.1).toFixed(2)}</span>
                        </div>
                      </div>
                      {order.status === "served" && (
                        <div className="flex gap-2 mt-4">
                          {[
                            { l: "Card", icon: CreditCard },
                            { l: "Cash", icon: Banknote },
                            { l: "QR Pay", icon: QrCode },
                          ].map(({ l, icon: Icon }) => (
                            <button
                              key={l}
                              onClick={() => notify(`Payment via ${l}`)}
                              className="flex-1 flex flex-col items-center gap-1 py-2 rounded-xl border border-border hover:border-primary/40 hover:bg-primary/5 transition-all text-xs text-muted-foreground hover:text-primary"
                            >
                              <Icon size={14} />
                              {l}
                            </button>
                          ))}
                        </div>
                      )}
                      {order.status === "paid" && (
                        <button
                          onClick={() => notify("Receipt printed")}
                          className="w-full mt-4 flex items-center justify-center gap-2 py-2 rounded-xl border border-border text-sm text-muted-foreground hover:bg-muted/40 transition-colors"
                        >
                          <Download size={13} />
                          Print Receipt
                        </button>
                      )}
                    </div>
                  ))}
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// MANAGER PORTAL
// ═══════════════════════════════════════════════════════════════════════════════
// ─── Mock QR Code SVG ─────────────────────────────────────────────────────────
