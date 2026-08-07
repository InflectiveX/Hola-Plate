import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import "@google/model-viewer";
import {
  QrCode,
  Camera,
  Check,
  ArrowRight,
  ChevronDown,
  X,
  Sparkles,
  Plus,
  Minus,
  Trash2,
  Search,
  Eye,
  RefreshCw,
  FileText,
  Download,
  Copy,
  Globe,
  ChevronRight,
  ArrowLeft,
  Utensils,
  Edit3,
  Printer,
  Wand2,
  Loader2,
  CheckCircle,
  Scan,
  ShoppingCart,
  Upload,
  Archive,
  ChevronUp,
  Percent,
  MoreVertical,
  Grid,
  List,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { AIBuilderItem } from "../types";
import {
  AI_BUILDER_ITEMS,
  AI_CATEGORIES,
  AI_CUISINES,
  AI_BRANCHES,
  qrScanTrend,
} from "../data";
import { MockQRCode } from "../components/shared/MockQRCode";

export function AIMenuBuilder({
  notify = (msg: string) => console.log(msg),
  onLaunchAR,
}: Readonly<{
  notify?: (msg: string) => void;
  onLaunchAR?: (item: AIBuilderItem) => void;
}>) {
  const [view, setView] = useState<"library" | "create" | "analytics">(
    "library",
  );
  const [layoutMode, setLayoutMode] = useState<"cards" | "table">("cards");
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [items, setItems] = useState<AIBuilderItem[]>(AI_BUILDER_ITEMS);
  const [createStep, setCreateStep] = useState(1);
  const [aiGenerating, setAiGenerating] = useState(false);
  const [aiGenerated, setAiGenerated] = useState(false);
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("All");
  const [filterStatus, setFilterStatus] = useState<
    "all" | "draft" | "published" | "archived"
  >("all");
  const [sortBy, setSortBy] = useState<
    "name" | "price" | "qrScans" | "lastUpdated"
  >("lastUpdated");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);
  const [qrItem, setQrItem] = useState<AIBuilderItem | null>(null);
  const [copied, setCopied] = useState(false);
  const [editItem, setEditItem] = useState<AIBuilderItem | null>(null);
  const pageSize = layoutMode === "cards" ? 6 : 5;

  const [form, setForm] = useState({
    name: "",
    category: "Mains",
    cuisine: "Italian",
    branch: "Main Branch",
    description: "",
    aiPrompt: "",
    price: 0,
    prepTime: 0,
    calories: 0,
    servingSize: "300g",
    ingredients: [] as string[],
    steps: [] as string[],
    allergens: [] as string[],
    nutrition: { protein: 0, carbs: 0, fat: 0, fiber: 0 },
    image:
      "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=500&h=380&fit=crop&auto=format",
    hasAR: false,
  });

  const triggerAI = () => {
    setAiGenerating(true);
    setTimeout(() => {
      setAiGenerating(false);
      setAiGenerated(true);
      setForm((f) => ({
        ...f,
        price: 38,
        prepTime: 22,
        calories: 520,
        servingSize: "340g",
        ingredients: [
          "Carnaroli rice",
          "Porcini mushrooms",
          "Shallots",
          "White wine",
          "Parmesan Reggiano",
          "Truffle oil",
          "Thyme",
          "Butter",
        ],
        steps: [
          "Sauté finely diced shallots in olive oil until soft and translucent, about 4 minutes.",
          "Add porcini and cook until golden. Deglaze with white wine.",
          "Toast Carnaroli rice for 2 minutes until edges turn translucent.",
          "Add warm stock one ladle at a time, stirring constantly over medium heat.",
          "After 18 minutes, fold in cold butter and Parmesan off heat.",
          "Finish with a drizzle of truffle oil and fresh thyme.",
        ],
        allergens: ["Dairy", "Gluten", "Alcohol"],
        nutrition: { protein: 18, carbs: 68, fat: 22, fiber: 4 },
      }));
    }, 2000);
  };

  const saveAndPublish = () => {
    const slug =
      form.name.toLowerCase().replace(/\s+/g, "-") || `item-${Date.now()}`;
    const newItem: AIBuilderItem = {
      id: `aib-${Date.now()}`,
      name: form.name || "Untitled Dish",
      category: form.category,
      cuisine: form.cuisine,
      restaurantId: "r2",
      branch: form.branch,
      description: form.description,
      price: form.price,
      prepTime: form.prepTime,
      calories: form.calories,
      servingSize: form.servingSize,
      ingredients: form.ingredients,
      steps: form.steps,
      allergens: form.allergens,
      nutrition: form.nutrition,
      image: form.image,
      hasAR: form.hasAR,
      status: "published",
      publicUrl: `holoplate.app/m/${slug}`,
      qrScans: 0,
      menuViews: 0,
      arPreviews: 0,
      ordersPlaced: 0,
      conversionRate: 0,
      lastUpdated: "Jul 25, 2025",
    };
    setItems((prev) => [newItem, ...prev]);
    setView("library");
    setCreateStep(1);
    setAiGenerated(false);
    setForm({
      name: "",
      category: "Mains",
      cuisine: "Italian",
      branch: "Main Branch",
      description: "",
      aiPrompt: "",
      price: 0,
      prepTime: 0,
      calories: 0,
      servingSize: "300g",
      ingredients: [],
      steps: [],
      allergens: [],
      nutrition: { protein: 0, carbs: 0, fat: 0, fiber: 0 },
      image:
        "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=500&h=380&fit=crop&auto=format",
      hasAR: false,
    });
    notify("Menu item published successfully!");
  };

  const copyUrl = (url: string) => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    notify("URL copied to clipboard");
  };

  const handleSort = (col: typeof sortBy) => {
    if (sortBy === col) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortBy(col);
      setSortDir("desc");
    }
  };

  const filtered = items
    .filter(
      (i) =>
        (filterCat === "All" || i.category === filterCat) &&
        (filterStatus === "all" || i.status === filterStatus),
    )
    .filter(
      (i) =>
        i.name.toLowerCase().includes(search.toLowerCase()) ||
        i.cuisine.toLowerCase().includes(search.toLowerCase()),
    )
    .sort((a, b) => {
      const mul = sortDir === "asc" ? 1 : -1;
      if (sortBy === "name") return mul * a.name.localeCompare(b.name);
      if (sortBy === "price") return mul * (a.price - b.price);
      if (sortBy === "qrScans") return mul * (a.qrScans - b.qrScans);
      return mul * a.lastUpdated.localeCompare(b.lastUpdated);
    });

  const totalPages = Math.ceil(filtered.length / pageSize);
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);

  const SortIcon = ({ col }: { col: typeof sortBy }) =>
    sortBy === col ? (
      sortDir === "asc" ? (
        <ChevronUp size={12} />
      ) : (
        <ChevronDown size={12} />
      )
    ) : (
      <ChevronDown size={12} className="opacity-20" />
    );

  const statusBadge = (s: AIBuilderItem["status"]) =>
    ({
      published: "bg-emerald-100 text-emerald-700 border-emerald-200",
      draft: "bg-amber-100 text-amber-700 border-amber-200",
      archived: "bg-gray-100 text-gray-500 border-gray-200",
    })[s];

  const topItems = [...items]
    .filter((i) => i.status === "published")
    .sort((a, b) => b.ordersPlaced - a.ordersPlaced)
    .slice(0, 5);
  const totalScans = items.reduce((s, i) => s + i.qrScans, 0);
  const totalViews = items.reduce((s, i) => s + i.menuViews, 0);
  const totalAR = items.reduce((s, i) => s + i.arPreviews, 0);
  const totalOrders = items.reduce((s, i) => s + i.ordersPlaced, 0);

  return (
    <div>
      {/* ── Header + sub-nav ── */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-5">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-0.5">
            <Wand2 size={20} className="text-amber-500" />
            <h2
              className="text-2xl font-bold"
              style={{ fontFamily: "Outfit,sans-serif" }}
            >
              AI Menu Builder
            </h2>
          </div>
          <p className="text-muted-foreground text-sm">
            Create, publish and analyse AI-generated menu items with QR ordering
          </p>
        </div>
        <div className="flex items-center gap-2">
          {(["library", "create", "analytics"] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-3 py-1.5 rounded-xl text-sm font-medium transition-all capitalize ${view === v ? "bg-amber-500 text-black shadow-sm" : "bg-muted text-muted-foreground hover:text-foreground"}`}
            >
              {v === "library"
                ? "Library"
                : v === "create"
                  ? "+ Create New"
                  : "Analytics"}
            </button>
          ))}
        </div>
      </div>

      {/* ══ LIBRARY VIEW ══ */}
      {view === "library" && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Search + filters */}
          <div className="flex flex-col sm:flex-row gap-2 mb-4">
            <div className="relative flex-1">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search items or cuisine…"
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/30"
              />
            </div>
            <select
              value={filterCat}
              onChange={(e) => {
                setFilterCat(e.target.value);
                setPage(1);
              }}
              className="px-3 py-2 rounded-xl border border-border bg-card text-sm focus:outline-none cursor-pointer"
            >
              {["All", ...AI_CATEGORIES].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <select
              value={filterStatus}
              onChange={(e) => {
                setFilterStatus(e.target.value as any);
                setPage(1);
              }}
              className="px-3 py-2 rounded-xl border border-border bg-card text-sm focus:outline-none cursor-pointer"
            >
              <option value="all">All Status</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
              <option value="archived">Archived</option>
            </select>

            {/* Layout Mode Switcher */}
            <div className="flex items-center gap-1 bg-muted p-1 rounded-xl border border-border ml-auto">
              <button
                onClick={() => setLayoutMode("cards")}
                className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  layoutMode === "cards"
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                title="Card View"
              >
                <Grid size={15} />
                <span className="hidden sm:inline">Cards</span>
              </button>
              <button
                onClick={() => setLayoutMode("table")}
                className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  layoutMode === "table"
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                title="Table View"
              >
                <List size={15} />
                <span className="hidden sm:inline">Table</span>
              </button>
            </div>
          </div>

          {paged.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-muted-foreground bg-card rounded-2xl border border-border">
              <Utensils size={32} className="mb-3 opacity-30" />
              <p className="text-sm">No items match your filters</p>
              <button
                onClick={() => {
                  setSearch("");
                  setFilterCat("All");
                  setFilterStatus("all");
                }}
                className="mt-2 text-xs text-amber-600 hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}

          {/* CARD GRID VIEW */}
          {layoutMode === "cards" && paged.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {paged.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-card rounded-2xl border border-border shadow-sm hover:shadow-md transition-all flex flex-col justify-between relative group"
                  style={{ zIndex: activeDropdown === item.id ? 40 : 1 }}
                >
                  {/* 3-Dots Options Menu Button (Positioned over card top-right) */}
                  <div className="absolute top-3 right-3 z-30">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveDropdown(activeDropdown === item.id ? null : item.id);
                      }}
                      className="p-1.5 rounded-xl bg-black/60 hover:bg-black/80 text-white backdrop-blur-md transition-colors shadow-sm"
                      title="More Options"
                    >
                      <MoreVertical size={16} />
                    </button>

                    {/* 3-Dots Dropdown Menu */}
                    {activeDropdown === item.id && (
                      <div
                        className="absolute right-0 mt-2 w-48 bg-white text-gray-900 rounded-2xl shadow-2xl border border-gray-100 py-1.5 z-50 text-xs animate-in fade-in zoom-in-95"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          onClick={() => {
                            setActiveDropdown(null);
                            notify(`Editing ${item.name}`);
                          }}
                          className="w-full px-3.5 py-2.5 text-left hover:bg-gray-50 flex items-center gap-2.5 font-semibold text-gray-700 transition-colors"
                        >
                          <Edit3 size={14} className="text-blue-500" /> Edit Dish
                        </button>
                        <button
                          onClick={() => {
                            setActiveDropdown(null);
                            const dup = {
                              ...item,
                              id: `aib-${Date.now()}`,
                              name: item.name + " (Copy)",
                              status: "draft" as const,
                              qrScans: 0,
                              menuViews: 0,
                              arPreviews: 0,
                              ordersPlaced: 0,
                            };
                            setItems((p) => [dup, ...p]);
                            notify(`Duplicated ${item.name}`);
                          }}
                          className="w-full px-3.5 py-2.5 text-left hover:bg-gray-50 flex items-center gap-2.5 font-semibold text-gray-700 transition-colors"
                        >
                          <Copy size={14} className="text-purple-500" /> Duplicate
                        </button>
                        <button
                          onClick={() => {
                            setActiveDropdown(null);
                            setItems((p) =>
                              p.map((i) =>
                                i.id === item.id
                                  ? {
                                      ...i,
                                      status:
                                        item.status === "published"
                                          ? "archived"
                                          : "published",
                                    }
                                  : i
                              )
                            );
                            notify(
                              item.status === "published"
                                ? `${item.name} archived`
                                : `${item.name} published`
                            );
                          }}
                          className="w-full px-3.5 py-2.5 text-left hover:bg-gray-50 flex items-center gap-2.5 font-semibold text-gray-700 transition-colors"
                        >
                          {item.status === "published" ? (
                            <>
                              <Archive size={14} className="text-amber-500" /> Archive Dish
                            </>
                          ) : (
                            <>
                              <Globe size={14} className="text-emerald-500" /> Publish Dish
                            </>
                          )}
                        </button>
                        <div className="my-1 border-t border-gray-100" />
                        <button
                          onClick={() => {
                            setActiveDropdown(null);
                            setItems((p) => p.filter((i) => i.id !== item.id));
                            notify(`${item.name} deleted`);
                          }}
                          className="w-full px-3.5 py-2.5 text-left hover:bg-red-50 text-red-600 flex items-center gap-2.5 font-semibold transition-colors"
                        >
                          <Trash2 size={14} /> Delete Dish
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Image & Header Overlay */}
                  <div className="relative h-48 bg-muted rounded-t-2xl overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                    {/* Status & AR badges */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          item.status === "published"
                            ? "bg-emerald-500 text-white"
                            : item.status === "draft"
                            ? "bg-amber-500 text-white"
                            : "bg-gray-600 text-white"
                        }`}
                      >
                        {item.status}
                      </span>
                      {item.hasAR && (
                        <span className="bg-black/60 backdrop-blur-md text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                          <Camera size={10} /> 3D AR
                        </span>
                      )}
                    </div>

                    {/* Price Tag Overlay */}
                    <div className="absolute bottom-3 left-3 text-white">
                      <div className="text-xl font-black">${item.price}</div>
                    </div>
                  </div>

                  {/* Card Content Details */}
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h3
                          className="font-bold text-foreground text-base line-clamp-1"
                          style={{ fontFamily: "Outfit,sans-serif" }}
                        >
                          {item.name}
                        </h3>
                      </div>
                      <div className="text-xs text-muted-foreground font-medium mb-2">
                        {item.category} · {item.cuisine}
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Stats Summary Line */}
                    <div className="grid grid-cols-3 gap-2 py-2 border-y border-border text-center text-[11px] text-muted-foreground bg-muted/30 rounded-xl">
                      <div>
                        <div className="font-bold text-foreground">{item.qrScans}</div>
                        <div className="text-[10px]">Scans</div>
                      </div>
                      <div>
                        <div className="font-bold text-foreground">{item.menuViews}</div>
                        <div className="text-[10px]">Views</div>
                      </div>
                      <div>
                        <div className="font-bold text-foreground">{item.ordersPlaced}</div>
                        <div className="text-[10px]">Orders</div>
                      </div>
                    </div>

                    {/* Main Option Buttons on Card */}
                    <div className="flex items-center gap-2 pt-1">
                      {onLaunchAR && item.hasAR && (
                        <button
                          onClick={() => onLaunchAR(item)}
                          className="flex-1 py-2 px-3 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-xs"
                        >
                          <Camera size={14} /> View AR
                        </button>
                      )}
                      <button
                        onClick={() => setQrItem(item)}
                        className="flex-1 py-2 px-3 bg-muted hover:bg-muted/80 text-foreground text-xs font-bold rounded-xl border border-border transition-all flex items-center justify-center gap-1.5"
                      >
                        <QrCode size={14} /> View QR
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* TABLE VIEW */}
          {layoutMode === "table" && paged.length > 0 && (
            <div className="bg-card rounded-2xl border border-border overflow-x-auto">
              <div className="min-w-[900px]">
                {/* Table header */}
                <div
                  className="grid items-center gap-2 px-4 py-3 border-b border-border text-xs font-semibold text-muted-foreground uppercase tracking-wide"
                  style={{
                    gridTemplateColumns: "2fr 1fr 80px 90px 80px 90px 100px 80px",
                  }}
                >
                  <button
                    onClick={() => handleSort("name")}
                    className="flex items-center gap-1 hover:text-foreground transition-colors text-left"
                  >
                    Name <SortIcon col="name" />
                  </button>
                  <span>Category</span>
                  <button
                    onClick={() => handleSort("price")}
                    className="flex items-center gap-1 hover:text-foreground transition-colors"
                  >
                    Price <SortIcon col="price" />
                  </button>
                  <span>Status</span>
                  <button
                    onClick={() => handleSort("qrScans")}
                    className="flex items-center gap-1 hover:text-foreground transition-colors"
                  >
                    QR Scans <SortIcon col="qrScans" />
                  </button>
                  <span>Views</span>
                  <button
                    onClick={() => handleSort("lastUpdated")}
                    className="flex items-center gap-1 hover:text-foreground transition-colors"
                  >
                    Updated <SortIcon col="lastUpdated" />
                  </button>
                  <span className="text-right">Actions</span>
                </div>

                {paged.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: idx * 0.04 }}
                    className="grid items-center gap-2 px-4 py-3.5 border-b border-border last:border-0 hover:bg-muted/30 transition-colors group"
                    style={{
                      gridTemplateColumns:
                        "2fr 1fr 80px 90px 80px 90px 100px 80px",
                    }}
                  >
                    {/* Name + image */}
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-10 h-10 rounded-lg object-cover flex-shrink-0 border border-border"
                      />
                      <div className="min-w-0">
                        <div className="font-semibold text-sm truncate">
                          {item.name}
                        </div>
                        <div className="text-xs text-muted-foreground truncate flex items-center gap-1.5">
                          <span>{item.cuisine}</span>
                          {item.hasAR && (
                            <span className="inline-flex items-center gap-0.5 text-amber-600 bg-amber-50 px-1.5 rounded-full text-[10px] font-medium">
                              <Camera size={8} />
                              AR
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    {/* Category */}
                    <span className="text-sm text-muted-foreground">
                      {item.category}
                    </span>
                    {/* Price */}
                    <span className="text-sm font-semibold">${item.price}</span>
                    {/* Status */}
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border w-fit ${statusBadge(item.status)}`}
                    >
                      {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                    </span>
                    {/* QR Scans */}
                    <span className="text-sm font-medium">
                      {item.qrScans.toLocaleString()}
                    </span>
                    {/* Views */}
                    <span className="text-sm text-muted-foreground">
                      {item.menuViews.toLocaleString()}
                    </span>
                    {/* Updated */}
                    <span className="text-xs text-muted-foreground">
                      {item.lastUpdated}
                    </span>
                    {/* Actions */}
                    <div className="flex items-center gap-1 justify-end">
                      <button
                        onClick={() => setQrItem(item)}
                        title="View QR"
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-amber-600 hover:bg-amber-50 transition-colors"
                      >
                        <QrCode size={13} />
                      </button>
                      <button
                        onClick={() => notify(`Editing ${item.name}`)}
                        title="Edit"
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-blue-600 hover:bg-blue-50 transition-colors"
                      >
                        <Edit3 size={13} />
                      </button>
                      <button
                        onClick={() => {
                          const dup = {
                            ...item,
                            id: `aib-${Date.now()}`,
                            name: item.name + " (Copy)",
                            status: "draft" as const,
                            qrScans: 0,
                            menuViews: 0,
                            arPreviews: 0,
                            ordersPlaced: 0,
                          };
                          setItems((p) => [dup, ...p]);
                          notify(`Duplicated ${item.name}`);
                        }}
                        title="Duplicate"
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-purple-600 hover:bg-purple-50 transition-colors"
                      >
                        <Copy size={13} />
                      </button>
                      <button
                        onClick={() => {
                          setItems((p) =>
                            p.map((i) =>
                              i.id === item.id
                                ? {
                                    ...i,
                                    status:
                                      item.status === "published"
                                        ? "archived"
                                        : "published",
                                  }
                                : i,
                            ),
                          );
                          notify(
                            item.status === "published"
                              ? `${item.name} archived`
                              : `${item.name} published`,
                          );
                        }}
                        title={
                          item.status === "published" ? "Archive" : "Publish"
                        }
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-emerald-600 hover:bg-emerald-50 transition-colors"
                      >
                        {item.status === "published" ? (
                          <Archive size={13} />
                        ) : (
                          <Globe size={13} />
                        )}
                      </button>
                      <button
                        onClick={() => {
                          setItems((p) => p.filter((i) => i.id !== item.id));
                          notify(`${item.name} deleted`);
                        }}
                        title="Delete"
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-3 px-1">
              <span className="text-xs text-muted-foreground">
                {filtered.length} items
              </span>
              <div className="flex items-center gap-1">
                <button
                  disabled={page === 1}
                  onClick={() => setPage((p) => p - 1)}
                  className="w-7 h-7 rounded-lg flex items-center justify-center border border-border text-sm disabled:opacity-30 hover:bg-muted transition-colors"
                >
                  <ArrowLeft size={13} />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (p) => (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={`w-7 h-7 rounded-lg text-xs font-medium transition-colors ${page === p ? "bg-amber-500 text-black" : "border border-border hover:bg-muted"}`}
                    >
                      {p}
                    </button>
                  ),
                )}
                <button
                  disabled={page === totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  className="w-7 h-7 rounded-lg flex items-center justify-center border border-border text-sm disabled:opacity-30 hover:bg-muted transition-colors"
                >
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* ══ CREATE VIEW — 4-step wizard ══ */}
      {view === "create" && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Step indicator */}
          <div className="flex items-center gap-2 mb-6">
            {(
              [
                ["Basic Info", FileText],
                ["AI Recipe", Wand2],
                ["Media", Upload],
                ["QR & Publish", QrCode],
              ] as [string, React.ElementType][]
            ).map(([label, Icon], i) => {
              const step = i + 1;
              const done = createStep > step;
              const active = createStep === step;
              return (
                <div key={step} className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      aiGenerated || step < createStep
                        ? setCreateStep(step)
                        : undefined
                    }
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${active ? "bg-amber-500 text-black shadow-sm" : done ? "bg-emerald-100 text-emerald-700" : "bg-muted text-muted-foreground"}`}
                  >
                    {done ? <Check size={12} /> : <Icon size={12} />}
                    <span className="hidden sm:block">{label}</span>
                    <span className="sm:hidden">{step}</span>
                  </button>
                  {i < 3 && (
                    <ChevronRight
                      size={14}
                      className="text-muted-foreground flex-shrink-0"
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* Step 1: Basic Info */}
          {createStep === 1 && (
            <div className="max-w-2xl">
              <div className="bg-card rounded-2xl border border-border p-6 space-y-4">
                <h3
                  className="font-semibold text-lg"
                  style={{ fontFamily: "Outfit,sans-serif" }}
                >
                  Menu Item Details
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">
                      Dish Name *
                    </label>
                    <input
                      value={form.name}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, name: e.target.value }))
                      }
                      placeholder="e.g. Truffle Risotto"
                      className="w-full px-3 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/30"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">
                      Category
                    </label>
                    <select
                      value={form.category}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, category: e.target.value }))
                      }
                      className="w-full px-3 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none cursor-pointer"
                    >
                      {AI_CATEGORIES.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">
                      Cuisine Type
                    </label>
                    <select
                      value={form.cuisine}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, cuisine: e.target.value }))
                      }
                      className="w-full px-3 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none cursor-pointer"
                    >
                      {AI_CUISINES.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">
                      Restaurant Branch
                    </label>
                    <select
                      value={form.branch}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, branch: e.target.value }))
                      }
                      className="w-full px-3 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none cursor-pointer"
                    >
                      {AI_BRANCHES.map((b) => (
                        <option key={b}>{b}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">
                    Description
                  </label>
                  <textarea
                    value={form.description}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, description: e.target.value }))
                    }
                    placeholder="A short, appetising description of the dish for the menu…"
                    rows={3}
                    className="w-full px-3 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/30 resize-none"
                  />
                </div>
                <div className="flex justify-end pt-2">
                  <button
                    onClick={() => setCreateStep(2)}
                    className="px-5 py-2.5 bg-amber-500 text-black rounded-xl font-semibold text-sm hover:brightness-105 active:scale-95 transition-all flex items-center gap-2"
                  >
                    Continue to AI Recipe <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: AI Recipe Generator */}
          {createStep === 2 && (
            <div className="max-w-3xl space-y-4">
              {/* AI prompt card */}
              <div className="bg-card rounded-2xl border border-border p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                    <Wand2 size={16} className="text-black" />
                  </div>
                  <div>
                    <h3
                      className="font-semibold text-sm"
                      style={{ fontFamily: "Outfit,sans-serif" }}
                    >
                      AI Recipe Generator
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Describe the dish and AI will generate a full recipe,
                      nutrition info, allergens and pricing
                    </p>
                  </div>
                </div>
                <textarea
                  value={form.aiPrompt}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, aiPrompt: e.target.value }))
                  }
                  placeholder={`Describe the dish for "${form.name || "your dish"}" — ingredients, cooking style, flavour profile, or any specific requirements…`}
                  rows={3}
                  className="w-full px-3 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/30 resize-none mb-3"
                />
                <div className="flex items-center gap-3">
                  <button
                    onClick={triggerAI}
                    disabled={aiGenerating}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all active:scale-95 disabled:opacity-60"
                    style={{
                      background: "linear-gradient(135deg, #D97706, #B91C1C)",
                      color: "#fff",
                    }}
                  >
                    {aiGenerating ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      <Wand2 size={14} />
                    )}
                    {aiGenerating ? "Generating…" : "Generate with AI"}
                  </button>
                  <span className="text-xs text-muted-foreground">
                    or fill in the fields manually below
                  </span>
                </div>
              </div>

              {/* Generating animation */}
              {aiGenerating && (
                <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-5 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center flex-shrink-0">
                    <Loader2
                      size={20}
                      className="text-amber-600 animate-spin"
                    />
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-amber-800">
                      AI is crafting your recipe…
                    </div>
                    <div className="text-xs text-amber-600 mt-0.5">
                      Analysing ingredients, calculating nutrition, estimating
                      pricing
                    </div>
                  </div>
                </div>
              )}

              {/* Generated fields (always visible, pre-populated if generated) */}
              {!aiGenerating && (
                <div className="bg-card rounded-2xl border border-border p-6 space-y-5">
                  {aiGenerated && (
                    <div className="flex items-center gap-2 p-3 bg-emerald-50 border border-emerald-200 rounded-xl mb-2">
                      <CheckCircle
                        size={14}
                        className="text-emerald-600 flex-shrink-0"
                      />
                      <span className="text-xs text-emerald-700 font-medium">
                        Recipe generated! All fields are editable — refine
                        anything before saving.
                      </span>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-4 gap-4">
                    {[
                      { label: "Price ($)", key: "price", type: "number" },
                      {
                        label: "Prep Time (min)",
                        key: "prepTime",
                        type: "number",
                      },
                      {
                        label: "Calories (kcal)",
                        key: "calories",
                        type: "number",
                      },
                      {
                        label: "Serving Size",
                        key: "servingSize",
                        type: "text",
                      },
                    ].map(({ label, key, type }) => (
                      <div key={key}>
                        <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">
                          {label}
                        </label>
                        <input
                          type={type}
                          value={(form as any)[key]}
                          onChange={(e) =>
                            setForm((f) => ({
                              ...f,
                              [key]:
                                type === "number"
                                  ? Number(e.target.value)
                                  : e.target.value,
                            }))
                          }
                          className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/30"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="grid sm:grid-cols-4 gap-4">
                    {(["protein", "carbs", "fat", "fiber"] as const).map(
                      (k) => (
                        <div key={k}>
                          <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">
                            {k} (g)
                          </label>
                          <input
                            type="number"
                            value={form.nutrition[k]}
                            onChange={(e) =>
                              setForm((f) => ({
                                ...f,
                                nutrition: {
                                  ...f.nutrition,
                                  [k]: Number(e.target.value),
                                },
                              }))
                            }
                            className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/30"
                          />
                        </div>
                      ),
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">
                      Ingredients
                    </label>
                    <div className="space-y-2">
                      {(form.ingredients.length ? form.ingredients : [""]).map(
                        (ing, i) => (
                          <div key={i} className="flex gap-2">
                            <input
                              value={ing}
                              onChange={(e) => {
                                const arr = [...form.ingredients];
                                arr[i] = e.target.value;
                                setForm((f) => ({ ...f, ingredients: arr }));
                              }}
                              placeholder={`Ingredient ${i + 1}`}
                              className="flex-1 px-3 py-2 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/30"
                            />
                            <button
                              onClick={() =>
                                setForm((f) => ({
                                  ...f,
                                  ingredients: f.ingredients.filter(
                                    (_, j) => j !== i,
                                  ),
                                }))
                              }
                              className="w-8 h-9 rounded-xl flex items-center justify-center text-muted-foreground hover:text-red-500 hover:bg-red-50 transition-colors border border-border"
                            >
                              <Minus size={13} />
                            </button>
                          </div>
                        ),
                      )}
                      <button
                        onClick={() =>
                          setForm((f) => ({
                            ...f,
                            ingredients: [...f.ingredients, ""],
                          }))
                        }
                        className="flex items-center gap-1.5 text-xs text-amber-600 hover:text-amber-700 font-medium mt-1"
                      >
                        <Plus size={12} /> Add ingredient
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">
                      Preparation Steps
                    </label>
                    <div className="space-y-2">
                      {(form.steps.length ? form.steps : [""]).map(
                        (step, i) => (
                          <div key={i} className="flex gap-2">
                            <div className="w-6 h-9 flex-shrink-0 flex items-center justify-center text-xs font-bold text-muted-foreground">
                              {i + 1}.
                            </div>
                            <input
                              value={step}
                              onChange={(e) => {
                                const arr = [...form.steps];
                                arr[i] = e.target.value;
                                setForm((f) => ({ ...f, steps: arr }));
                              }}
                              placeholder={`Step ${i + 1}…`}
                              className="flex-1 px-3 py-2 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/30"
                            />
                            <button
                              onClick={() =>
                                setForm((f) => ({
                                  ...f,
                                  steps: f.steps.filter((_, j) => j !== i),
                                }))
                              }
                              className="w-8 h-9 rounded-xl flex items-center justify-center text-muted-foreground hover:text-red-500 hover:bg-red-50 transition-colors border border-border"
                            >
                              <Minus size={13} />
                            </button>
                          </div>
                        ),
                      )}
                      <button
                        onClick={() =>
                          setForm((f) => ({ ...f, steps: [...f.steps, ""] }))
                        }
                        className="flex items-center gap-1.5 text-xs text-amber-600 hover:text-amber-700 font-medium mt-1"
                      >
                        <Plus size={12} /> Add step
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">
                      Allergens
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {[
                        "Gluten",
                        "Dairy",
                        "Eggs",
                        "Fish",
                        "Shellfish",
                        "Nuts",
                        "Soy",
                        "Sesame",
                        "Alcohol",
                      ].map((a) => (
                        <button
                          key={a}
                          onClick={() =>
                            setForm((f) => ({
                              ...f,
                              allergens: f.allergens.includes(a)
                                ? f.allergens.filter((x) => x !== a)
                                : [...f.allergens, a],
                            }))
                          }
                          className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${form.allergens.includes(a) ? "bg-red-100 text-red-700 border-red-200" : "border-border text-muted-foreground hover:border-red-200 hover:text-red-600"}`}
                        >
                          {a}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="flex justify-between pt-2">
                <button
                  onClick={() => setCreateStep(1)}
                  className="px-4 py-2 rounded-xl border border-border text-sm text-muted-foreground hover:bg-muted transition-colors flex items-center gap-2"
                >
                  <ArrowLeft size={13} /> Back
                </button>
                <button
                  onClick={() => setCreateStep(3)}
                  disabled={aiGenerating}
                  className="px-5 py-2.5 bg-amber-500 text-black rounded-xl font-semibold text-sm hover:brightness-105 active:scale-95 transition-all flex items-center gap-2 disabled:opacity-50"
                >
                  Continue to Media <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Media */}
          {createStep === 3 && (
            <div className="max-w-2xl space-y-4">
              <div className="bg-card rounded-2xl border border-border p-6 space-y-5">
                <h3
                  className="font-semibold text-lg"
                  style={{ fontFamily: "Outfit,sans-serif" }}
                >
                  Media & 3D Model
                </h3>

                {/* Image upload */}
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">
                    Food Photo
                  </label>
                  <div className="border-2 border-dashed border-border rounded-xl overflow-hidden">
                    <img
                      src={form.image}
                      alt="Preview"
                      className="w-full h-40 object-cover"
                    />
                    <div className="flex items-center gap-3 p-3 border-t border-border bg-muted/30">
                      <button
                        onClick={() => notify("Image upload opened")}
                        className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <Upload size={13} /> Upload new photo
                      </button>
                      <span className="text-muted-foreground text-xs">or</span>
                      <input
                        value={form.image}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, image: e.target.value }))
                        }
                        placeholder="Paste image URL…"
                        className="flex-1 px-2.5 py-1.5 rounded-lg border border-border bg-background text-xs focus:outline-none focus:ring-2 focus:ring-amber-400/30"
                      />
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1.5">
                    Recommended: square JPG or PNG, min 800×800px
                  </p>
                </div>

                {/* GLB / AR model */}
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">
                    3D Model for AR Preview{" "}
                    <span className="text-amber-600 font-normal">
                      (optional)
                    </span>
                  </label>
                  <div className="flex items-center gap-3 p-4 border-2 border-dashed border-border rounded-xl">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${form.hasAR ? "bg-amber-100" : "bg-muted"}`}
                    >
                      <Camera
                        size={18}
                        className={
                          form.hasAR
                            ? "text-amber-600"
                            : "text-muted-foreground"
                        }
                      />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium">
                        {form.hasAR
                          ? "3D model uploaded"
                          : "No 3D model attached"}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        GLB or GLTF format • Max 50MB
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setForm((f) => ({ ...f, hasAR: !f.hasAR }));
                        notify("GLB upload simulated");
                      }}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                    >
                      <Upload size={12} />{" "}
                      {form.hasAR ? "Remove" : "Upload GLB"}
                    </button>
                  </div>
                  {form.hasAR && (
                    <div className="mt-2 flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">
                      <CheckCircle size={12} /> 3D model ready — customers will
                      see an AR Preview button in the customer portal
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() => setCreateStep(2)}
                  className="px-4 py-2 rounded-xl border border-border text-sm text-muted-foreground hover:bg-muted transition-colors flex items-center gap-2"
                >
                  <ArrowLeft size={13} /> Back
                </button>
                <button
                  onClick={() => setCreateStep(4)}
                  className="px-5 py-2.5 bg-amber-500 text-black rounded-xl font-semibold text-sm hover:brightness-105 active:scale-95 transition-all flex items-center gap-2"
                >
                  Continue to Publish <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}

          {/* Step 4: QR & Publish */}
          {createStep === 4 && (
            <div className="max-w-2xl space-y-4">
              <div className="bg-card rounded-2xl border border-border p-6">
                <h3
                  className="font-semibold text-lg mb-5"
                  style={{ fontFamily: "Outfit,sans-serif" }}
                >
                  QR Code & Publish
                </h3>

                <div className="flex flex-col sm:flex-row gap-6">
                  {/* QR preview */}
                  <div className="flex flex-col items-center gap-3 flex-shrink-0">
                    <div className="p-3 bg-white rounded-2xl shadow-md border border-border">
                      <MockQRCode
                        text={form.name || "holoplate-item"}
                        size={140}
                      />
                    </div>
                    <div className="text-xs text-muted-foreground text-center">
                      Scan to preview
                      <br />
                      customer view
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => notify("QR PNG downloaded")}
                        className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-border text-xs text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                      >
                        <Download size={11} /> PNG
                      </button>
                      <button
                        onClick={() => notify("QR SVG downloaded")}
                        className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-border text-xs text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                      >
                        <Download size={11} /> SVG
                      </button>
                      <button
                        onClick={() => notify("Sending to printer…")}
                        className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-border text-xs text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                      >
                        <Printer size={11} /> Print
                      </button>
                    </div>
                  </div>

                  {/* URL + details */}
                  <div className="flex-1 space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">
                        Public URL
                      </label>
                      <div className="flex gap-2">
                        <div className="flex-1 flex items-center gap-2 px-3 py-2.5 bg-muted/50 rounded-xl border border-border text-sm text-muted-foreground">
                          <Globe
                            size={12}
                            className="flex-shrink-0 text-amber-500"
                          />
                          <span className="truncate">
                            holoplate.app/m/
                            {(form.name || "item")
                              .toLowerCase()
                              .replace(/\s+/g, "-")}
                          </span>
                        </div>
                        <button
                          onClick={() => copyUrl(form.name)}
                          className={`px-3 py-2.5 rounded-xl border text-xs font-medium transition-all flex items-center gap-1.5 ${copied ? "bg-emerald-500 text-white border-emerald-500" : "border-border text-muted-foreground hover:text-foreground hover:bg-muted"}`}
                        >
                          {copied ? <Check size={12} /> : <Copy size={12} />}
                          {copied ? "Copied!" : "Copy"}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">
                        Regenerate QR
                      </label>
                      <button
                        onClick={() => notify("QR code regenerated")}
                        className="flex items-center gap-2 px-3 py-2 rounded-xl border border-border text-xs text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                      >
                        <RefreshCw size={12} /> Generate new QR code
                      </button>
                      <p className="text-xs text-muted-foreground mt-1.5">
                        The old QR code will stop working if regenerated
                      </p>
                    </div>

                    {/* Summary */}
                    <div className="rounded-xl border border-border p-3 space-y-1.5 bg-muted/20">
                      {[
                        ["Dish", form.name || "—"],
                        ["Category", form.category],
                        ["Price", form.price ? `$${form.price}` : "—"],
                        ["Branch", form.branch],
                        ["AR Preview", form.hasAR ? "Enabled" : "Disabled"],
                      ].map(([k, v]) => (
                        <div key={k} className="flex justify-between text-xs">
                          <span className="text-muted-foreground">{k}</span>
                          <span className="font-medium">{v}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() => setCreateStep(3)}
                  className="px-4 py-2 rounded-xl border border-border text-sm text-muted-foreground hover:bg-muted transition-colors flex items-center gap-2"
                >
                  <ArrowLeft size={13} /> Back
                </button>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      saveAndPublish();
                    }}
                    className="px-4 py-2 rounded-xl border border-border text-sm text-muted-foreground hover:bg-muted transition-colors"
                  >
                    Save as Draft
                  </button>
                  <button
                    onClick={saveAndPublish}
                    className="px-5 py-2.5 rounded-xl font-semibold text-sm hover:brightness-105 active:scale-95 transition-all flex items-center gap-2 text-white"
                    style={{
                      background: "linear-gradient(135deg, #D97706, #B91C1C)",
                    }}
                  >
                    <Globe size={14} /> Publish & Generate QR
                  </button>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* ══ ANALYTICS VIEW ══ */}
      {view === "analytics" && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="space-y-5"
        >
          {/* KPI strip */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
            {[
              {
                label: "QR Scans",
                value: totalScans.toLocaleString(),
                icon: Scan,
                color: "text-amber-600 bg-amber-50",
                delta: "+23%",
              },
              {
                label: "Menu Views",
                value: totalViews.toLocaleString(),
                icon: Eye,
                color: "text-blue-600 bg-blue-50",
                delta: "+18%",
              },
              {
                label: "AR Previews",
                value: totalAR.toLocaleString(),
                icon: Camera,
                color: "text-purple-600 bg-purple-50",
                delta: "+31%",
              },
              {
                label: "Orders Placed",
                value: totalOrders.toLocaleString(),
                icon: ShoppingCart,
                color: "text-emerald-600 bg-emerald-50",
                delta: "+14%",
              },
              {
                label: "Avg Conversion",
                value: `${(items.filter((i) => i.status === "published").reduce((s, i) => s + i.conversionRate, 0) / Math.max(1, items.filter((i) => i.status === "published").length)).toFixed(1)}%`,
                icon: Percent,
                color: "text-red-600 bg-red-50",
                delta: "+2.1%",
              },
            ].map(({ label, value, icon: Icon, color, delta }) => (
              <div
                key={label}
                className="bg-card rounded-2xl border border-border p-4"
              >
                <div
                  className={`w-9 h-9 rounded-xl ${color} flex items-center justify-center mb-3`}
                >
                  <Icon size={16} />
                </div>
                <div className="text-2xl font-bold">{value}</div>
                <div className="flex items-center justify-between mt-0.5">
                  <span className="text-muted-foreground text-xs">{label}</span>
                  <span className="text-xs font-medium text-emerald-600">
                    {delta}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* QR scan trend */}
          <div className="bg-card rounded-2xl border border-border p-5">
            <div className="flex items-center justify-between mb-4">
              <h3
                className="font-semibold"
                style={{ fontFamily: "Outfit,sans-serif" }}
              >
                QR Scan Trend — Last 7 Days
              </h3>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-amber-500 inline-block" />
                  QR Scans
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-blue-400 inline-block" />
                  Menu Views
                </span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={qrScanTrend}>
                <defs>
                  <linearGradient
                    id="grad-qr-scans"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#D97706" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#D97706" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient
                    id="grad-qr-views"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#60A5FA" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#60A5FA" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(0,0,0,0.05)"
                />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 11, fill: "#78716C" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "#78716C" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid rgba(0,0,0,0.08)",
                    fontSize: 12,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="scans"
                  stroke="#D97706"
                  strokeWidth={2}
                  fill="url(#grad-qr-scans)"
                  name="QR Scans"
                />
                <Area
                  type="monotone"
                  dataKey="views"
                  stroke="#60A5FA"
                  strokeWidth={2}
                  fill="url(#grad-qr-views)"
                  name="Menu Views"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="grid lg:grid-cols-2 gap-5">
            {/* Top performing dishes */}
            <div className="bg-card rounded-2xl border border-border p-5">
              <h3
                className="font-semibold mb-4"
                style={{ fontFamily: "Outfit,sans-serif" }}
              >
                Top Performing Dishes
              </h3>
              <div className="space-y-3">
                {topItems.map((item, i) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <span className="w-5 text-xs font-bold text-muted-foreground text-right flex-shrink-0">
                      {i + 1}
                    </span>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-9 h-9 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium truncate">
                        {item.name}
                      </div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full bg-amber-500"
                            style={{
                              width: `${(item.ordersPlaced / (topItems[0]?.ordersPlaced || 1)) * 100}%`,
                            }}
                          />
                        </div>
                        <span className="text-xs text-muted-foreground flex-shrink-0">
                          {item.ordersPlaced} orders
                        </span>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="text-sm font-bold">${item.price}</div>
                      <div className="text-[10px] text-emerald-600 font-medium">
                        {item.conversionRate}% CVR
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AR vs non-AR conversion */}
            <div className="bg-card rounded-2xl border border-border p-5">
              <h3
                className="font-semibold mb-4"
                style={{ fontFamily: "Outfit,sans-serif" }}
              >
                AR Preview Impact
              </h3>
              <div className="space-y-4">
                {[
                  {
                    label: "Items with AR Preview",
                    value: items.filter(
                      (i) => i.hasAR && i.status === "published",
                    ),
                    color: "#D97706",
                    bg: "bg-amber-500",
                  },
                  {
                    label: "Items without AR",
                    value: items.filter(
                      (i) => !i.hasAR && i.status === "published",
                    ),
                    color: "#78716C",
                    bg: "bg-gray-400",
                  },
                ].map(({ label, value, color, bg }) => {
                  const avgCvr =
                    value.reduce((s, i) => s + i.conversionRate, 0) /
                    Math.max(1, value.length);
                  const avgOrders =
                    value.reduce((s, i) => s + i.ordersPlaced, 0) /
                    Math.max(1, value.length);
                  return (
                    <div
                      key={label}
                      className="rounded-xl border border-border p-4"
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <div className={`w-2 h-2 rounded-full ${bg}`} />
                        <span className="text-sm font-medium">{label}</span>
                        <span className="ml-auto text-xs text-muted-foreground">
                          {value.length} items
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="text-center p-2 bg-muted/40 rounded-lg">
                          <div className="text-lg font-bold" style={{ color }}>
                            {avgCvr.toFixed(1)}%
                          </div>
                          <div className="text-[10px] text-muted-foreground">
                            Avg Conversion
                          </div>
                        </div>
                        <div className="text-center p-2 bg-muted/40 rounded-lg">
                          <div className="text-lg font-bold" style={{ color }}>
                            {avgOrders.toFixed(0)}
                          </div>
                          <div className="text-[10px] text-muted-foreground">
                            Avg Orders
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl">
                  <div className="flex items-center gap-2 mb-1">
                    <Sparkles size={12} className="text-amber-600" />
                    <span className="text-xs font-semibold text-amber-800">
                      AI Insight
                    </span>
                  </div>
                  <p className="text-xs text-amber-700">
                    Dishes with AR preview show{" "}
                    <strong>+38% higher conversion</strong> and{" "}
                    <strong>+52% more views</strong> on average. Enable AR on
                    more items to increase orders.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* ══ QR Modal ══ */}
      <AnimatePresence>
        {qrItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{
              background: "rgba(0,0,0,0.6)",
              backdropFilter: "blur(4px)",
            }}
            onClick={() => setQrItem(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", damping: 26, stiffness: 300 }}
              className="bg-card rounded-2xl border border-border shadow-2xl w-full max-w-sm p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3
                    className="font-semibold"
                    style={{ fontFamily: "Outfit,sans-serif" }}
                  >
                    QR Code
                  </h3>
                  <p className="text-xs text-muted-foreground">{qrItem.name}</p>
                </div>
                <button
                  onClick={() => setQrItem(null)}
                  className="w-7 h-7 rounded-full flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors"
                >
                  <X size={14} />
                </button>
              </div>

              <div className="flex justify-center mb-4">
                <div
                  className="p-4 bg-white rounded-2xl shadow-inner border border-border cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => {
                    if (onLaunchAR) onLaunchAR(qrItem);
                    setQrItem(null);
                  }}
                  title="Click to view AR preview"
                >
                  <MockQRCode text={qrItem.publicUrl} size={160} />
                  <div className="text-center mt-2 text-xs text-amber-600 font-semibold">
                    Click to scan & open AR
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-xl mb-4">
                <Globe size={12} className="text-amber-500 flex-shrink-0" />
                <span className="text-xs text-muted-foreground flex-1 truncate">
                  {qrItem.publicUrl}
                </span>
                <button
                  onClick={() => {
                    copyUrl(qrItem.publicUrl);
                  }}
                  className="text-xs font-medium text-amber-600 hover:text-amber-700 flex-shrink-0 flex items-center gap-1"
                >
                  <Copy size={11} /> {copied ? "Copied!" : "Copy"}
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-4">
                {[
                  {
                    label: "QR Scans",
                    val: qrItem.qrScans.toLocaleString(),
                    icon: Scan,
                  },
                  {
                    label: "Views",
                    val: qrItem.menuViews.toLocaleString(),
                    icon: Eye,
                  },
                  {
                    label: "Orders",
                    val: qrItem.ordersPlaced.toLocaleString(),
                    icon: ShoppingCart,
                  },
                ].map(({ label, val, icon: Icon }) => (
                  <div
                    key={label}
                    className="text-center p-2.5 bg-muted/40 rounded-xl"
                  >
                    <Icon
                      size={13}
                      className="mx-auto mb-1 text-muted-foreground"
                    />
                    <div className="text-sm font-bold">{val}</div>
                    <div className="text-[10px] text-muted-foreground">
                      {label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    notify("QR PNG downloaded");
                  }}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl border border-border text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                >
                  <Download size={12} /> Download PNG
                </button>
                <button
                  onClick={() => {
                    notify("Sending to printer…");
                  }}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl border border-border text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                >
                  <Printer size={12} /> Print
                </button>
                <button
                  onClick={() => {
                    notify("QR regenerated");
                    setQrItem(null);
                  }}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl border border-border text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                >
                  <RefreshCw size={12} /> Regen
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// RESTAURANT DASHBOARD
// ═══════════════════════════════════════════════════════════════════════════════
