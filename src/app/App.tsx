import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import "@google/model-viewer";
import logoSrc from "@/imports/image.png";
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
  Menu as MenuIcon,
  X,
  Zap,
  Shield,
  Globe,
  Smartphone,
  TrendingUp,
  Users,
  DollarSign,
  Award,
  Play,
  CheckCircle,
  Utensils,
  Package,
  Bell,
  Wifi,
  Sparkles,
  Building2,
  Layers,
  Receipt,
  ChevronRight,
  Plus,
  Minus,
  Search,
  Heart,
  History,
  ClipboardList,
  LogOut,
  Lock,
  Mail,
  User,
  Flame,
  Clock,
  AlertTriangle,
  ArrowLeft,
  Banknote,
  Download,
  RefreshCw,
  Edit3,
  Trash2,
  UserCheck,
  Home,
  ShoppingCart,
  Move,
  RotateCcw,
  Wand2,
  Copy,
  ExternalLink,
  Archive,
  Upload,
  Printer,
  Eye,
  EyeOff,
  Loader2,
  FileText,
  ChevronUp,
  LayoutGrid,
  Scan,
  FlaskConical,
  Tag,
  Percent,
  MoreHorizontal,
  Link,
  BookOpen,
  Crown,
  ShieldCheck,
  Fingerprint,
  ChevronLeft,
  LayoutDashboard,
  Boxes,
  Maximize2,
  SwitchCamera,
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

// ─── Types ────────────────────────────────────────────────────────────────────
type Portal =
  | "landing"
  | "auth"
  | "ar"
  | "owner"
  | "restaurant"
  | "customer"
  | "admin";
type ProductType = "rms" | "aib" | null;

interface MenuItem {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  calories: number;
  prepTime: number;
  rating: number;
  reviews: number;
  allergens: string[];
  ingredients: string[];
  nutrition: { protein: number; carbs: number; fat: number; fiber: number };
  popular?: boolean;
  arModel?: boolean;
  vegetarian?: boolean;
}
interface CartItem extends MenuItem {
  quantity: number;
}
interface Order {
  id: string;
  tableNo: number;
  items: CartItem[];
  status: string;
  total: number;
  time: string;
  customer?: string;
  isPaid?: boolean;
}
interface Table {
  id: number;
  seats: number;
  status: "available" | "occupied" | "reserved" | "cleaning";
  customer?: string;
  order?: string;
  since?: string;
}
interface Restaurant {
  id: string;
  name: string;
  slug: string;
  cuisine: string;
  location: string;
  plan: "starter" | "growth" | "enterprise";
  status: "active" | "trial" | "inactive";
  branches: number;
  staff: number;
  monthlyOrders: number;
  revenue: number;
  qrScans: number;
  menuItems: number;
  createdAt: string;
  coverImage: string;
  color: string;
}
interface StaffMember {
  id: string;
  name: string;
  initials: string;
  role: "manager" | "receptionist" | "chef" | "waiter" | "cashier";
  restaurant: string;
  status: "active" | "inactive";
  email: string;
  joined: string;
  orders: number;
}
interface AIBuilderItem {
  id: string;
  name: string;
  category: string;
  cuisine: string;
  branch: string;
  description: string;
  price: number;
  prepTime: number;
  calories: number;
  servingSize: string;
  ingredients: string[];
  steps: string[];
  allergens: string[];
  nutrition: { protein: number; carbs: number; fat: number; fiber: number };
  image: string;
  hasAR: boolean;
  status: "draft" | "published" | "archived";
  publicUrl: string;
  qrScans: number;
  menuViews: number;
  arPreviews: number;
  ordersPlaced: number;
  conversionRate: number;
  lastUpdated: string;
}

// ─── Shared Data ──────────────────────────────────────────────────────────────
const CATEGORIES = [
  "All",
  "Appetizers",
  "Mains",
  "Seafood",
  "Desserts",
  "Beverages",
];

const MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    name: "Truffle Arancini",
    category: "Appetizers",
    price: 18,
    description:
      "Crispy risotto balls with black truffle, fontina and herb aioli.",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&h=380&fit=crop&auto=format",
    calories: 320,
    prepTime: 12,
    rating: 4.8,
    reviews: 124,
    allergens: ["Gluten", "Dairy", "Eggs"],
    ingredients: [
      "Arborio rice",
      "Black truffle",
      "Fontina cheese",
      "Breadcrumbs",
      "Fresh herbs",
    ],
    nutrition: { protein: 12, carbs: 38, fat: 16, fiber: 2 },
    popular: true,
    arModel: true,
  },
  {
    id: 2,
    name: "Wagyu Beef Burger",
    category: "Mains",
    price: 42,
    description:
      "A5 wagyu patty on brioche with aged cheddar, caramelised onions and truffle mayo.",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=380&fit=crop&auto=format",
    calories: 890,
    prepTime: 18,
    rating: 4.9,
    reviews: 214,
    allergens: ["Gluten", "Dairy", "Eggs"],
    ingredients: [
      "Wagyu patty",
      "Brioche bun",
      "Aged cheddar",
      "Caramelised onions",
      "Truffle mayo",
    ],
    nutrition: { protein: 52, carbs: 48, fat: 56, fiber: 3 },
    popular: true,
    arModel: true,
  },
  {
    id: 3,
    name: "Lobster Bisque",
    category: "Seafood",
    price: 28,
    description:
      "Velvety Maine lobster bisque finished with cream, cognac and chives.",
    image:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500&h=380&fit=crop&auto=format",
    calories: 280,
    prepTime: 10,
    rating: 4.7,
    reviews: 98,
    allergens: ["Shellfish", "Dairy"],
    ingredients: [
      "Maine lobster",
      "Heavy cream",
      "Cognac",
      "Chives",
      "Shallots",
    ],
    nutrition: { protein: 18, carbs: 14, fat: 22, fiber: 1 },
    arModel: true,
  },
  {
    id: 4,
    name: "Miso Glazed Salmon",
    category: "Seafood",
    price: 36,
    description:
      "Wild sockeye salmon with white miso glaze, sesame bok choy and dashi broth.",
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&h=380&fit=crop&auto=format",
    calories: 420,
    prepTime: 15,
    rating: 4.8,
    reviews: 176,
    allergens: ["Fish", "Soy", "Sesame"],
    ingredients: [
      "Sockeye salmon",
      "White miso",
      "Sesame oil",
      "Bok choy",
      "Dashi",
    ],
    nutrition: { protein: 38, carbs: 18, fat: 24, fiber: 4 },
    popular: true,
    arModel: true,
  },
  {
    id: 5,
    name: "Burrata Caprese",
    category: "Appetizers",
    price: 22,
    description:
      "Fresh burrata with heirloom tomatoes, basil oil and aged balsamic.",
    image:
      "https://images.unsplash.com/photo-1608032077018-c9aad9565d29?w=500&h=380&fit=crop&auto=format",
    calories: 240,
    prepTime: 8,
    rating: 4.6,
    reviews: 88,
    allergens: ["Dairy"],
    ingredients: [
      "Burrata",
      "Heirloom tomatoes",
      "Basil",
      "Aged balsamic",
      "Maldon salt",
    ],
    nutrition: { protein: 14, carbs: 8, fat: 18, fiber: 2 },
    vegetarian: true,
    arModel: true,
  },
  {
    id: 6,
    name: "Chocolate Fondant",
    category: "Desserts",
    price: 16,
    description:
      "Warm Valrhona chocolate fondant with vanilla bean ice cream and salted caramel.",
    image:
      "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500&h=380&fit=crop&auto=format",
    calories: 540,
    prepTime: 14,
    rating: 4.9,
    reviews: 203,
    allergens: ["Gluten", "Dairy", "Eggs"],
    ingredients: [
      "Valrhona chocolate",
      "Butter",
      "Eggs",
      "Vanilla bean",
      "Salted caramel",
    ],
    nutrition: { protein: 8, carbs: 62, fat: 34, fiber: 4 },
    popular: true,
    arModel: true,
  },
  {
    id: 7,
    name: "Dry-aged Ribeye",
    category: "Mains",
    price: 68,
    description:
      "45-day dry-aged USDA Prime ribeye, chimichurri, truffle fries and compound butter.",
    image:
      "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=500&h=380&fit=crop&auto=format",
    calories: 980,
    prepTime: 25,
    rating: 4.9,
    reviews: 312,
    allergens: ["Dairy"],
    ingredients: [
      "Dry-aged ribeye",
      "Compound butter",
      "Chimichurri",
      "Truffle oil",
      "Potatoes",
    ],
    nutrition: { protein: 72, carbs: 28, fat: 68, fiber: 3 },
    popular: true,
    arModel: true,
  },
  {
    id: 8,
    name: "Crème Brûlée",
    category: "Desserts",
    price: 14,
    description:
      "Classic vanilla crème brûlée with caramelised sugar crust and fresh berries.",
    image:
      "https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?w=500&h=380&fit=crop&auto=format",
    calories: 380,
    prepTime: 5,
    rating: 4.7,
    reviews: 156,
    allergens: ["Dairy", "Eggs"],
    ingredients: [
      "Heavy cream",
      "Vanilla bean",
      "Egg yolks",
      "Sugar",
      "Fresh berries",
    ],
    nutrition: { protein: 6, carbs: 44, fat: 26, fiber: 1 },
    vegetarian: true,
    arModel: true,
  },
  {
    id: 9,
    name: "Wild Mushroom Risotto",
    category: "Mains",
    price: 34,
    description:
      "Carnaroli risotto with porcini, chanterelles, truffle oil and aged Parmigiano.",
    image:
      "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=500&h=380&fit=crop&auto=format",
    calories: 520,
    prepTime: 22,
    rating: 4.7,
    reviews: 142,
    allergens: ["Dairy"],
    ingredients: [
      "Carnaroli rice",
      "Porcini",
      "Chanterelles",
      "Truffle oil",
      "Parmigiano Reggiano",
    ],
    nutrition: { protein: 18, carbs: 68, fat: 22, fiber: 4 },
    vegetarian: true,
    arModel: true,
  },
  {
    id: 10,
    name: "Craft Negroni",
    category: "Beverages",
    price: 16,
    description:
      "Campari, sweet vermouth, Hendrick's gin and a flamed orange peel.",
    image:
      "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=500&h=380&fit=crop&auto=format",
    calories: 180,
    prepTime: 3,
    rating: 4.8,
    reviews: 88,
    allergens: [],
    ingredients: ["Hendrick's Gin", "Campari", "Sweet vermouth", "Orange peel"],
    nutrition: { protein: 0, carbs: 12, fat: 0, fiber: 0 },
  },
  {
    id: 11,
    name: "Passion Fruit Pavlova",
    category: "Desserts",
    price: 15,
    description:
      "Crisp meringue, whipped cream, passion fruit curd and seasonal berries.",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&h=380&fit=crop&auto=format",
    calories: 290,
    prepTime: 6,
    rating: 4.8,
    reviews: 72,
    allergens: ["Eggs", "Dairy"],
    ingredients: [
      "Egg whites",
      "Sugar",
      "Cream",
      "Passion fruit",
      "Mixed berries",
    ],
    nutrition: { protein: 4, carbs: 48, fat: 14, fiber: 2 },
    vegetarian: true,
    arModel: true,
  },
  {
    id: 12,
    name: "Oysters Rockefeller",
    category: "Seafood",
    price: 32,
    description:
      "Half dozen Gulf oysters baked with spinach, Pernod and Parmesan.",
    image:
      "https://images.unsplash.com/photo-1606197795229-c3c748e2bc9c?w=500&h=380&fit=crop&auto=format",
    calories: 220,
    prepTime: 12,
    rating: 4.5,
    reviews: 64,
    allergens: ["Shellfish", "Dairy", "Gluten"],
    ingredients: [
      "Gulf oysters",
      "Spinach",
      "Pernod",
      "Parmesan",
      "Breadcrumbs",
    ],
    nutrition: { protein: 16, carbs: 12, fat: 12, fiber: 2 },
  },
];

const TABLES: Table[] = [
  {
    id: 1,
    seats: 2,
    status: "occupied",
    customer: "Martinez, R.",
    order: "ORD-001",
    since: "7:32 PM",
  },
  { id: 2, seats: 4, status: "available" },
  {
    id: 3,
    seats: 6,
    status: "reserved",
    customer: "Johnson Family",
    since: "8:00 PM",
  },
  {
    id: 4,
    seats: 2,
    status: "occupied",
    customer: "Chen, L.",
    order: "ORD-002",
    since: "7:55 PM",
  },
  {
    id: 5,
    seats: 8,
    status: "occupied",
    customer: "Williams Party",
    order: "ORD-003",
    since: "7:20 PM",
  },
  { id: 6, seats: 4, status: "cleaning" },
  { id: 7, seats: 2, status: "available" },
  {
    id: 8,
    seats: 4,
    status: "occupied",
    customer: "Thompson, K.",
    order: "ORD-004",
    since: "8:10 PM",
  },
  {
    id: 9,
    seats: 6,
    status: "reserved",
    customer: "Birthday Party",
    since: "9:00 PM",
  },
  { id: 10, seats: 2, status: "available" },
  {
    id: 11,
    seats: 4,
    status: "occupied",
    customer: "Davis, M.",
    order: "ORD-005",
    since: "7:45 PM",
  },
  { id: 12, seats: 8, status: "available" },
];

const LIVE_ORDERS: Order[] = [
  {
    id: "ORD-001",
    tableNo: 1,
    items: [
      { ...MENU_ITEMS[1], quantity: 2 },
      { ...MENU_ITEMS[0], quantity: 1 },
    ],
    status: "preparing",
    total: 102,
    time: "7:34 PM",
    customer: "Martinez, R.",
  },
  {
    id: "ORD-002",
    tableNo: 4,
    items: [
      { ...MENU_ITEMS[3], quantity: 1 },
      { ...MENU_ITEMS[9], quantity: 2 },
    ],
    status: "ready",
    total: 68,
    time: "8:00 PM",
    customer: "Chen, L.",
  },
  {
    id: "ORD-003",
    tableNo: 5,
    items: [
      { ...MENU_ITEMS[6], quantity: 2 },
      { ...MENU_ITEMS[2], quantity: 1 },
      { ...MENU_ITEMS[5], quantity: 3 },
    ],
    status: "served",
    total: 232,
    time: "7:22 PM",
    customer: "Williams Party",
  },
  {
    id: "ORD-004",
    tableNo: 8,
    items: [
      { ...MENU_ITEMS[8], quantity: 2 },
      { ...MENU_ITEMS[7], quantity: 2 },
    ],
    status: "pending",
    total: 96,
    time: "8:12 PM",
    customer: "Thompson, K.",
  },
  {
    id: "ORD-005",
    tableNo: 11,
    items: [
      { ...MENU_ITEMS[4], quantity: 1 },
      { ...MENU_ITEMS[0], quantity: 2 },
    ],
    status: "preparing",
    total: 58,
    time: "7:47 PM",
    customer: "Davis, M.",
  },
];

const salesData = [
  { day: "Mon", revenue: 3420, covers: 48 },
  { day: "Tue", revenue: 2890, covers: 42 },
  { day: "Wed", revenue: 4120, covers: 58 },
  { day: "Thu", revenue: 5340, covers: 74 },
  { day: "Fri", revenue: 7890, covers: 112 },
  { day: "Sat", revenue: 9240, covers: 138 },
  { day: "Sun", revenue: 6120, covers: 94 },
];

const hourlyData = [
  { hour: "12PM", orders: 8 },
  { hour: "1PM", orders: 22 },
  { hour: "2PM", orders: 14 },
  { hour: "5PM", orders: 18 },
  { hour: "6PM", orders: 36 },
  { hour: "7PM", orders: 48 },
  { hour: "8PM", orders: 42 },
  { hour: "9PM", orders: 28 },
  { hour: "10PM", orders: 12 },
];

const categoryRevenue = [
  { name: "Mains", value: 42, color: "#B91C1C" },
  { name: "Seafood", value: 24, color: "#D97706" },
  { name: "Desserts", value: 16, color: "#7C3AED" },
  { name: "Appetizers", value: 12, color: "#059669" },
  { name: "Beverages", value: 6, color: "#1E3A5F" },
];

const weeklyRevenue = [
  { day: "Mon", v: 3420 },
  { day: "Tue", v: 4100 },
  { day: "Wed", v: 5340 },
  { day: "Thu", v: 4820 },
  { day: "Fri", v: 7890 },
  { day: "Sat", v: 9240 },
  { day: "Sun", v: 6120 },
];

const AI_BUILDER_ITEMS: AIBuilderItem[] = [
  {
    id: "aib-1",
    name: "Saffron Lobster Risotto",
    category: "Mains",
    cuisine: "Italian",
    branch: "Main Branch",
    description:
      "Carnaroli risotto with whole Maine lobster, saffron bisque, micro herbs and a drizzle of lobster oil.",
    price: 58,
    prepTime: 28,
    calories: 680,
    servingSize: "380g",
    ingredients: [
      "Carnaroli rice",
      "Maine lobster",
      "Saffron threads",
      "Lobster stock",
      "White wine",
      "Parmesan",
      "Micro herbs",
    ],
    steps: [
      "Sauté shallots in butter until translucent",
      "Toast rice for 2 mins",
      "Deglaze with white wine",
      "Add warm saffron stock ladle by ladle",
      "Fold in parmesan and butter",
      "Top with seared lobster and micro herbs",
    ],
    allergens: ["Shellfish", "Dairy", "Alcohol"],
    nutrition: { protein: 42, carbs: 62, fat: 28, fiber: 3 },
    image:
      "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=500&h=380&fit=crop&auto=format",
    hasAR: true,
    status: "published",
    publicUrl: "holoplate.app/m/saffron-lobster-risotto",
    qrScans: 312,
    menuViews: 1240,
    arPreviews: 428,
    ordersPlaced: 186,
    conversionRate: 15.0,
    lastUpdated: "Jul 24, 2025",
  },
  {
    id: "aib-2",
    name: "Truffle Burrata Flatbread",
    category: "Appetizers",
    cuisine: "Modern European",
    branch: "Main Branch",
    description:
      "Hand-stretched flatbread, whipped burrata, summer truffle shavings, cherry tomato confit and aged balsamic.",
    price: 28,
    prepTime: 14,
    calories: 410,
    servingSize: "260g",
    ingredients: [
      "Flatbread dough",
      "Burrata",
      "Summer truffle",
      "Cherry tomatoes",
      "Aged balsamic",
      "Olive oil",
    ],
    steps: [
      "Stretch dough to 10-inch circle",
      "Bake at 250°C for 8 mins",
      "Spread whipped burrata base",
      "Arrange tomato confit",
      "Shave truffle",
      "Finish with balsamic",
    ],
    allergens: ["Gluten", "Dairy"],
    nutrition: { protein: 18, carbs: 42, fat: 22, fiber: 4 },
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&h=380&fit=crop&auto=format",
    hasAR: true,
    status: "published",
    publicUrl: "holoplate.app/m/truffle-burrata-flatbread",
    qrScans: 228,
    menuViews: 892,
    arPreviews: 314,
    ordersPlaced: 143,
    conversionRate: 16.0,
    lastUpdated: "Jul 23, 2025",
  },
  {
    id: "aib-3",
    name: "Miso Black Cod",
    category: "Seafood",
    cuisine: "Japanese",
    branch: "Harbourside",
    description:
      "48-hour miso-marinated black cod, dashi broth, pickled daikon, yuzu foam and crispy shallots.",
    price: 46,
    prepTime: 20,
    calories: 380,
    servingSize: "320g",
    ingredients: [
      "Black cod fillet",
      "White miso",
      "Mirin",
      "Sake",
      "Dashi stock",
      "Daikon",
      "Yuzu juice",
    ],
    steps: [
      "Marinate cod in miso mix for 48 hours",
      "Wipe clean and grill at high heat",
      "Warm dashi broth with yuzu",
      "Plate with pickled daikon",
      "Spoon foam and garnish",
    ],
    allergens: ["Fish", "Soy", "Alcohol"],
    nutrition: { protein: 38, carbs: 14, fat: 18, fiber: 2 },
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&h=380&fit=crop&auto=format",
    hasAR: false,
    status: "published",
    publicUrl: "holoplate.app/m/miso-black-cod",
    qrScans: 189,
    menuViews: 730,
    arPreviews: 0,
    ordersPlaced: 98,
    conversionRate: 13.4,
    lastUpdated: "Jul 22, 2025",
  },
  {
    id: "aib-4",
    name: "Valrhona Lava Cake",
    category: "Desserts",
    cuisine: "French",
    branch: "Main Branch",
    description:
      "Warm Valrhona 72% dark chocolate fondant, liquid salted caramel centre, vanilla Chantilly and hazelnut praline.",
    price: 19,
    prepTime: 12,
    calories: 560,
    servingSize: "180g",
    ingredients: [
      "Valrhona 72% chocolate",
      "Butter",
      "Eggs",
      "Flour",
      "Salted caramel",
      "Vanilla cream",
    ],
    steps: [
      "Melt chocolate and butter together",
      "Whisk eggs and sugar",
      "Fold in flour",
      "Fill mould with batter and caramel centre",
      "Bake 11 mins at 190°C",
      "Turn out and plate immediately",
    ],
    allergens: ["Gluten", "Dairy", "Eggs", "Nuts"],
    nutrition: { protein: 10, carbs: 64, fat: 36, fiber: 5 },
    image:
      "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500&h=380&fit=crop&auto=format",
    hasAR: true,
    status: "published",
    publicUrl: "holoplate.app/m/valrhona-lava-cake",
    qrScans: 276,
    menuViews: 1080,
    arPreviews: 390,
    ordersPlaced: 221,
    conversionRate: 20.5,
    lastUpdated: "Jul 25, 2025",
  },
  {
    id: "aib-5",
    name: "Yuzu Tart",
    category: "Desserts",
    cuisine: "French-Japanese",
    branch: "Harbourside",
    description:
      "Crisp pâte sablée shell, yuzu cremeux, Italian meringue torched to order, candied yuzu zest.",
    price: 17,
    prepTime: 8,
    calories: 340,
    servingSize: "160g",
    ingredients: [
      "Pâte sablée",
      "Yuzu juice",
      "Butter",
      "Eggs",
      "Italian meringue",
      "Candied zest",
    ],
    steps: [
      "Blind bake tart shell",
      "Whisk yuzu curd until thick",
      "Fill shells",
      "Pipe meringue",
      "Torch to order",
    ],
    allergens: ["Gluten", "Dairy", "Eggs"],
    nutrition: { protein: 6, carbs: 46, fat: 18, fiber: 2 },
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&h=380&fit=crop&auto=format",
    hasAR: false,
    status: "draft",
    publicUrl: "holoplate.app/m/yuzu-tart",
    qrScans: 0,
    menuViews: 12,
    arPreviews: 0,
    ordersPlaced: 0,
    conversionRate: 0,
    lastUpdated: "Jul 25, 2025",
  },
  {
    id: "aib-6",
    name: "Smoked Duck Confit",
    category: "Mains",
    cuisine: "French",
    branch: "Main Branch",
    description:
      "Cherry-smoked duck leg confit, lentilles du Puy, foie gras velouté and crispy duck crackling.",
    price: 52,
    prepTime: 30,
    calories: 820,
    servingSize: "400g",
    ingredients: [
      "Duck legs",
      "Duck fat",
      "Puy lentils",
      "Foie gras",
      "Cherry wood chips",
      "Thyme",
      "Garlic",
    ],
    steps: [
      "Cure duck 24 hours in salt and thyme",
      "Confit in duck fat at 80°C for 8 hours",
      "Cold smoke over cherry wood 20 mins",
      "Crisp skin under grill",
      "Prepare lentil base",
      "Finish with foie velouté",
    ],
    allergens: ["Dairy"],
    nutrition: { protein: 58, carbs: 22, fat: 62, fiber: 6 },
    image:
      "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=500&h=380&fit=crop&auto=format",
    hasAR: true,
    status: "archived",
    publicUrl: "holoplate.app/m/smoked-duck-confit",
    qrScans: 88,
    menuViews: 340,
    arPreviews: 110,
    ordersPlaced: 44,
    conversionRate: 12.9,
    lastUpdated: "Jul 18, 2025",
  },
];

const qrScanTrend = [
  { date: "Jul 19", scans: 86, views: 340 },
  { date: "Jul 20", scans: 124, views: 490 },
  { date: "Jul 21", scans: 198, views: 712 },
  { date: "Jul 22", scans: 163, views: 614 },
  { date: "Jul 23", scans: 247, views: 890 },
  { date: "Jul 24", scans: 312, views: 1140 },
  { date: "Jul 25", scans: 284, views: 1030 },
];

const AI_CUISINES = [
  "Italian",
  "French",
  "Japanese",
  "Modern European",
  "Mediterranean",
  "Asian Fusion",
  "American",
  "Mexican",
  "Indian",
  "Middle Eastern",
];
const AI_BRANCHES = [
  "Main Branch",
  "Harbourside",
  "City Centre",
  "Airport Lounge",
];
const AI_CATEGORIES = [
  "Appetizers",
  "Mains",
  "Seafood",
  "Desserts",
  "Beverages",
  "Salads",
  "Sides",
];

const MOCK_RESTAURANTS: Restaurant[] = [
  {
    id: "r1",
    name: "Osteria Centrale",
    slug: "osteria-centrale",
    cuisine: "Italian Fine Dining",
    location: "Milan, Italy",
    plan: "growth",
    status: "active",
    branches: 2,
    staff: 12,
    monthlyOrders: 1840,
    revenue: 48200,
    qrScans: 3420,
    menuItems: 28,
    createdAt: "Jan 2025",
    coverImage:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=360&fit=crop&auto=format",
    color: "#B91C1C",
  },
  {
    id: "r2",
    name: "Saffron Rooftop",
    slug: "saffron-rooftop",
    cuisine: "Modern Asian Fusion",
    location: "Dubai, UAE",
    plan: "enterprise",
    status: "active",
    branches: 3,
    staff: 24,
    monthlyOrders: 3240,
    revenue: 94800,
    qrScans: 8920,
    menuItems: 42,
    createdAt: "Oct 2024",
    coverImage:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=360&fit=crop&auto=format",
    color: "#D97706",
  },
  {
    id: "r3",
    name: "The Smokehouse",
    slug: "the-smokehouse",
    cuisine: "American BBQ",
    location: "New York, USA",
    plan: "starter",
    status: "trial",
    branches: 1,
    staff: 6,
    monthlyOrders: 420,
    revenue: 12800,
    qrScans: 640,
    menuItems: 16,
    createdAt: "Jul 2025",
    coverImage:
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&h=360&fit=crop&auto=format",
    color: "#7C3AED",
  },
];

const MOCK_STAFF: StaffMember[] = [
  {
    id: "s1",
    name: "Marco Ricci",
    initials: "MR",
    role: "chef",
    restaurant: "Osteria Centrale",
    status: "active",
    email: "marco@osteria.com",
    joined: "Jan 2025",
    orders: 2840,
  },
  {
    id: "s2",
    name: "Amara Osei",
    initials: "AO",
    role: "manager",
    restaurant: "Osteria Centrale",
    status: "active",
    email: "amara@osteria.com",
    joined: "Jan 2025",
    orders: 1240,
  },
  {
    id: "s3",
    name: "Elena Torres",
    initials: "ET",
    role: "waiter",
    restaurant: "Osteria Centrale",
    status: "active",
    email: "elena@osteria.com",
    joined: "Mar 2025",
    orders: 840,
  },
  {
    id: "s4",
    name: "Kai Zhang",
    initials: "KZ",
    role: "receptionist",
    restaurant: "Saffron Rooftop",
    status: "active",
    email: "kai@saffron.com",
    joined: "Oct 2024",
    orders: 3240,
  },
  {
    id: "s5",
    name: "Priya Sharma",
    initials: "PS",
    role: "manager",
    restaurant: "Saffron Rooftop",
    status: "active",
    email: "priya@saffron.com",
    joined: "Oct 2024",
    orders: 2100,
  },
  {
    id: "s6",
    name: "James Walker",
    initials: "JW",
    role: "chef",
    restaurant: "Saffron Rooftop",
    status: "active",
    email: "james@saffron.com",
    joined: "Nov 2024",
    orders: 1890,
  },
  {
    id: "s7",
    name: "Tom Chen",
    initials: "TC",
    role: "waiter",
    restaurant: "The Smokehouse",
    status: "active",
    email: "tom@smokehouse.com",
    joined: "Jul 2025",
    orders: 240,
  },
  {
    id: "s8",
    name: "Sara Kim",
    initials: "SK",
    role: "cashier",
    restaurant: "The Smokehouse",
    status: "inactive",
    email: "sara@smokehouse.com",
    joined: "Jul 2025",
    orders: 180,
  },
];

const PLAN_FEATURES = {
  starter: [
    "1 restaurant",
    "Up to 50 menu items",
    "QR ordering",
    "Basic analytics",
    "Email support",
  ],
  growth: [
    "Up to 5 restaurants",
    "Unlimited menu items",
    "AI Menu Builder",
    "WebAR previews",
    "Staff portals",
    "Advanced analytics",
    "Priority support",
  ],
  enterprise: [
    "Unlimited restaurants",
    "All Growth features",
    "White-label option",
    "Custom integrations",
    "Dedicated account manager",
    "SLA guarantee",
    "API access",
  ],
};

// ─── Utilities ────────────────────────────────────────────────────────────────
const statusColor = (s: string) =>
  ({
    available: "bg-emerald-100 text-emerald-700 border-emerald-200",
    occupied: "bg-red-100 text-red-700 border-red-200",
    reserved: "bg-amber-100 text-amber-700 border-amber-200",
    cleaning: "bg-blue-100 text-blue-700 border-blue-200",
    pending: "bg-amber-100 text-amber-700",
    preparing: "bg-blue-100 text-blue-700",
    ready: "bg-emerald-100 text-emerald-700",
    served: "bg-gray-100 text-gray-600",
    paid: "bg-emerald-100 text-emerald-700",
    rejected: "bg-red-100 text-red-600",
  })[s] || "bg-gray-100 text-gray-600";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay },
});

// ─── AR Preview Modal ─────────────────────────────────────────────────────────
function ARModal({
  item,
  onClose,
  onAddToCart,
}: {
  item: MenuItem;
  onClose: () => void;
  onAddToCart?: (item: MenuItem) => void;
}) {
  const [phase, setPhase] = useState<"scanning" | "placed">("scanning");
  const [viewMode, setViewMode] = useState<"AR" | "3D">("AR");
  const [activeTab, setActiveTab] = useState<
    "Ingredients" | "Nutrition" | "Allergens"
  >("Ingredients");
  const [isFav, setIsFav] = useState(false);
  const [floatY, setFloatY] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setPhase("placed"), 2200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (phase !== "placed") return;
    let start: number | null = null;
    let raf: number;
    const tick = (ts: number) => {
      if (!start) start = ts;
      setFloatY(Math.sin(((ts - start) / 1000) * 0.9) * 8);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  // Inlined AR stage JSX (not an inner component — avoids remount on every floatY update)
  const arStage = (
    <div className="relative w-full h-full overflow-hidden">
      <img
        src={item.image}
        alt="AR environment"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ filter: "brightness(0.5) saturate(0.75)" }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 55%, transparent 25%, rgba(0,0,0,0.7) 100%)",
        }}
      />

      <AnimatePresence>
        {phase === "scanning" && (
          <motion.div
            key="scan"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col items-center justify-center gap-4 z-10"
          >
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ repeat: Infinity, duration: 1.6 }}
              className="w-14 h-14 rounded-full border-2 border-amber-400/70 flex items-center justify-center"
              style={{ boxShadow: "0 0 28px rgba(217,119,6,0.3)" }}
            >
              <Camera size={22} className="text-amber-400" />
            </motion.div>
            <div className="text-amber-300/90 text-xs font-semibold tracking-[0.2em]">
              DETECTING SURFACE…
            </div>
            <div className="w-40 h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                animate={{ x: ["-100%", "200%"] }}
                transition={{
                  repeat: Infinity,
                  duration: 1.4,
                  ease: "easeInOut",
                }}
                className="w-1/2 h-full rounded-full bg-amber-400"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {phase === "placed" && (
          <motion.div
            key="placed"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", damping: 22, stiffness: 200 }}
            className="absolute inset-0 flex items-center justify-center z-10"
          >
            <div
              className="absolute bottom-10 left-1/2 -translate-x-1/2 w-40 h-6 rounded-full"
              style={{
                background:
                  "radial-gradient(ellipse, rgba(0,0,0,0.55) 0%, transparent 70%)",
              }}
            />
            <div style={{ transform: `translateY(${floatY}px)` }}>
              <div className="relative">
                <div
                  className="absolute inset-0 rounded-full blur-2xl opacity-40"
                  style={{
                    background:
                      "radial-gradient(ellipse, rgba(217,119,6,0.9), transparent 70%)",
                    transform: "scale(1.5)",
                  }}
                />
                <div
                  className="absolute -inset-3 rounded-full border border-amber-400/25"
                  style={{ boxShadow: "0 0 24px rgba(217,119,6,0.15)" }}
                />
                <motion.div
                  className="absolute -inset-7 rounded-full border border-amber-400/10"
                  animate={{ scale: [1, 1.12, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ repeat: Infinity, duration: 2.5 }}
                />
                <img
                  src={item.image}
                  alt={item.name}
                  className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full object-cover"
                  style={{
                    border: "3px solid rgba(217,119,6,0.4)",
                    boxShadow: "0 16px 50px rgba(0,0,0,0.7)",
                  }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  // Inlined info panel JSX
  const infoPanel = (compact: boolean) => (
    <>
      <div
        className={`flex items-start gap-3 ${compact ? "p-3" : "p-4"} border-b flex-shrink-0`}
        style={{ borderColor: "rgba(255,255,255,0.07)" }}
      >
        <img
          src={item.image}
          alt={item.name}
          className="w-11 h-11 rounded-xl object-cover flex-shrink-0"
          style={{ border: "1px solid rgba(255,255,255,0.1)" }}
        />
        <div className="flex-1 min-w-0">
          <div
            className="text-white font-semibold text-sm leading-tight"
            style={{ fontFamily: "Outfit,sans-serif" }}
          >
            {item.name}
          </div>
          <div className="text-amber-400 font-bold text-base">
            ${item.price}
          </div>
        </div>
        <div className="flex flex-col items-end gap-1 flex-shrink-0">
          <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star
                key={i}
                size={9}
                className={
                  i <= Math.round(item.rating)
                    ? "fill-amber-400 text-amber-400"
                    : "text-white/20"
                }
              />
            ))}
          </div>
          <span className="text-white/35 text-[10px]">
            {item.rating} ({item.reviews})
          </span>
        </div>
      </div>

      <div
        className="flex border-b flex-shrink-0"
        style={{ borderColor: "rgba(255,255,255,0.07)" }}
      >
        {(["Ingredients", "Nutrition", "Allergens"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className={`flex-1 py-2 text-[10px] font-semibold transition-colors border-b-2 ${
              activeTab === t
                ? "text-amber-400 border-amber-400"
                : "text-white/30 border-transparent hover:text-white/50"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div
        className={`overflow-y-auto ${compact ? "p-3 max-h-40" : "flex-1 p-3"}`}
        style={{ scrollbarWidth: "none" }}
      >
        {activeTab === "Ingredients" && (
          <div className="space-y-2">
            {item.ingredients.map((ing) => (
              <div
                key={ing}
                className="flex items-center gap-2 text-xs text-white/60"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-amber-500/60 flex-shrink-0" />
                {ing}
              </div>
            ))}
            <button className="mt-2 text-[10px] font-bold text-amber-400/80 hover:text-amber-400 transition-colors tracking-wide">
              VIEW FULL RECIPE →
            </button>
          </div>
        )}
        {activeTab === "Nutrition" && (
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(item.nutrition).map(([k, v]) => (
              <div
                key={k}
                className="rounded-lg p-2 text-center"
                style={{ background: "rgba(255,255,255,0.05)" }}
              >
                <div className="text-amber-400 font-bold text-sm">{v}g</div>
                <div className="text-white/30 text-[9px] capitalize mt-0.5">
                  {k}
                </div>
              </div>
            ))}
            <div
              className="col-span-2 rounded-lg p-2 text-center"
              style={{ background: "rgba(255,255,255,0.05)" }}
            >
              <div className="text-amber-400 font-bold text-sm">
                {item.calories}
              </div>
              <div className="text-white/30 text-[9px] mt-0.5">kcal</div>
            </div>
          </div>
        )}
        {activeTab === "Allergens" && (
          <div className="space-y-2">
            {item.allergens.length > 0 ? (
              item.allergens.map((a) => (
                <div
                  key={a}
                  className="flex items-center gap-2 text-xs text-red-300"
                >
                  <AlertTriangle
                    size={9}
                    className="flex-shrink-0 text-red-400"
                  />
                  {a}
                </div>
              ))
            ) : (
              <div className="text-white/30 text-xs">
                No allergens declared.
              </div>
            )}
          </div>
        )}
      </div>

      {!compact && (
        <div className="px-3 pb-2 flex items-center gap-3 text-[10px] text-white/25 flex-shrink-0">
          <span className="flex items-center gap-1">
            <Clock size={9} />
            {item.prepTime} min
          </span>
          <span className="flex items-center gap-1">
            <Package size={9} />
            {item.calories} kcal
          </span>
        </div>
      )}
    </>
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4"
      style={{ background: "rgba(0,0,0,0.88)", backdropFilter: "blur(6px)" }}
      onClick={onClose}
    >
      <motion.div
        initial={{ y: "100%", opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: "100%", opacity: 0 }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
        className="relative flex flex-col w-full overflow-hidden sm:hidden shadow-2xl"
        style={{
          background: "#0E0C0A",
          borderRadius: "20px 20px 0 0",
          maxHeight: "92dvh",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* drag handle */}
        <div className="w-10 h-1 bg-white/20 rounded-full mx-auto mt-2.5 mb-1 flex-shrink-0" />

        {/* top bar */}
        <div className="flex items-center gap-2 px-3 pb-2.5 flex-shrink-0">
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all flex-shrink-0"
          >
            <X size={15} />
          </button>
          <div
            className="text-white font-semibold text-sm flex-1"
            style={{ fontFamily: "Outfit,sans-serif" }}
          >
            AR Preview
          </div>
          <div className="flex items-center bg-white/8 rounded-full p-0.5 border border-white/10">
            {(["AR", "3D"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setViewMode(m)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                  viewMode === m
                    ? "bg-amber-500 text-black shadow"
                    : "text-white/50"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* AR stage */}
        <div className="relative flex-shrink-0" style={{ height: 230 }}>
          {arStage}
          {/* floating controls over stage */}
          <div className="absolute left-3 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-20">
            {(
              [
                { icon: RotateCcw, label: "Rotate" },
                { icon: Move, label: "Move" },
                { icon: Plus, label: "Scale+" },
                { icon: Minus, label: "Scale−" },
              ] as const
            ).map(({ icon: Icon, label }) => (
              <button
                key={label}
                title={label}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white/50 hover:text-amber-400 transition-all"
                style={{
                  background: "rgba(0,0,0,0.5)",
                  border: "1px solid rgba(255,255,255,0.12)",
                }}
              >
                <Icon size={14} />
              </button>
            ))}
          </div>
        </div>

        {/* info panel — scrollable */}
        <div
          className="flex flex-col flex-1 overflow-y-auto"
          style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
        >
          {infoPanel(true)}
        </div>

        {/* action bar */}
        <div
          className="flex items-center gap-2 px-3 py-3 flex-shrink-0"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.07)",
            background: "rgba(255,255,255,0.03)",
          }}
        >
          <div
            className="text-white font-bold text-lg"
            style={{ fontFamily: "Outfit,sans-serif" }}
          >
            ${item.price.toFixed(2)}
          </div>
          <div className="flex items-center gap-2 flex-1 justify-end">
            <button
              onClick={() => {
                onAddToCart?.(item);
                onClose();
              }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all active:scale-95"
              style={{ background: "#D97706", color: "#000" }}
            >
              <ShoppingCart size={14} />
              <span>ADD TO CART</span>
            </button>
            <button
              onClick={() => setIsFav((f) => !f)}
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                border: "1px solid rgba(255,255,255,0.12)",
                background: "rgba(255,255,255,0.04)",
              }}
            >
              <Heart
                size={16}
                className={
                  isFav ? "fill-red-500 text-red-500" : "text-white/40"
                }
              />
            </button>
          </div>
        </div>
      </motion.div>

      {/* ══ DESKTOP modal ══ */}
      <motion.div
        initial={{ scale: 0.93, opacity: 0, y: 16 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.93, opacity: 0, y: 16 }}
        transition={{ type: "spring", damping: 26, stiffness: 280 }}
        className="relative flex-col w-full overflow-hidden shadow-2xl hidden sm:flex"
        style={{
          maxWidth: 860,
          maxHeight: "90vh",
          background: "#0E0C0A",
          borderRadius: 20,
          border: "1px solid rgba(255,255,255,0.07)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* top bar */}
        <div
          className="flex items-center gap-3 px-4 py-3 border-b flex-shrink-0"
          style={{
            borderColor: "rgba(255,255,255,0.07)",
            background: "rgba(255,255,255,0.03)",
          }}
        >
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all"
          >
            <X size={15} />
          </button>
          <div className="flex-1">
            <div
              className="text-white font-semibold text-sm"
              style={{ fontFamily: "Outfit,sans-serif" }}
            >
              AR Preview
            </div>
            <div className="text-white/35 text-[10px]">
              Move your device around to view the dish in your space
            </div>
          </div>
          <div className="flex items-center bg-white/8 rounded-full p-0.5 border border-white/10">
            {(["AR", "3D"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setViewMode(m)}
                className={`px-4 py-1 rounded-full text-xs font-bold transition-all ${
                  viewMode === m
                    ? "bg-amber-500 text-black shadow"
                    : "text-white/50 hover:text-white/80"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* main 3-col body */}
        <div className="flex flex-1 overflow-hidden" style={{ minHeight: 0 }}>
          {/* left sidebar */}
          <div
            className="flex flex-col items-center gap-3 py-5 px-2 border-r flex-shrink-0"
            style={{
              borderColor: "rgba(255,255,255,0.07)",
              background: "rgba(255,255,255,0.02)",
              width: 52,
            }}
          >
            {(
              [
                { icon: RotateCcw, label: "Rotate" },
                { icon: Move, label: "Move" },
                { icon: Plus, label: "Scale+" },
                { icon: Minus, label: "Scale−" },
              ] as const
            ).map(({ icon: Icon, label }) => (
              <button
                key={label}
                title={label}
                className="w-8 h-8 rounded-xl flex items-center justify-center text-white/40 hover:text-amber-400 hover:bg-white/8 transition-all"
              >
                <Icon size={15} />
              </button>
            ))}
            <div className="flex-1" />
            <button
              title="Reset"
              className="w-8 h-8 rounded-xl flex items-center justify-center text-white/30 hover:text-white/60 hover:bg-white/8 transition-all"
            >
              <RotateCcw size={13} />
            </button>
          </div>

          {/* centre AR stage */}
          <div className="relative flex-1 overflow-hidden">
            {arStage}
            {phase === "placed" && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full px-3 py-1.5 border z-20"
                style={{
                  background: "rgba(0,0,0,0.55)",
                  borderColor: "rgba(255,255,255,0.1)",
                  backdropFilter: "blur(8px)",
                  whiteSpace: "nowrap",
                }}
              >
                <Camera size={10} className="text-white/40" />
                <span className="text-white/50 text-[10px]">
                  Point your camera at a flat surface for the best AR experience
                </span>
              </motion.div>
            )}
          </div>

          {/* right info panel */}
          <div
            className="flex flex-col border-l flex-shrink-0 overflow-hidden"
            style={{
              borderColor: "rgba(255,255,255,0.07)",
              background: "rgba(255,255,255,0.02)",
              width: 232,
            }}
          >
            {infoPanel(false)}
          </div>
        </div>

        {/* bottom action bar */}
        <div
          className="flex items-center gap-3 px-4 py-3 border-t flex-shrink-0"
          style={{
            borderColor: "rgba(255,255,255,0.07)",
            background: "rgba(255,255,255,0.03)",
          }}
        >
          <div className="flex items-center gap-1.5 text-white/25 text-xs flex-1">
            <Camera size={11} className="flex-shrink-0" />
            Point your camera at a flat surface (table) for the best AR
            experience
          </div>
          <div
            className="text-white font-bold text-lg flex-shrink-0"
            style={{ fontFamily: "Outfit,sans-serif" }}
          >
            ${item.price.toFixed(2)}
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={() => {
                onAddToCart?.(item);
                onClose();
              }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all hover:brightness-110 active:scale-95"
              style={{ background: "#D97706", color: "#000" }}
            >
              <ShoppingCart size={14} />
              <span>ADD TO CART</span>
            </button>
            <button
              onClick={() => setIsFav((f) => !f)}
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:bg-white/8 flex-shrink-0"
              style={{ border: "1px solid rgba(255,255,255,0.1)" }}
            >
              <Heart
                size={15}
                className={
                  isFav ? "fill-red-500 text-red-500" : "text-white/40"
                }
              />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Menu Card ────────────────────────────────────────────────────────────────
function MenuCard({
  item,
  onAdd,
  onAR,
  fav,
  onFav,
}: {
  item: MenuItem;
  onAdd: (i: MenuItem) => void;
  onAR: (i: MenuItem) => void;
  fav: boolean;
  onFav: (id: number) => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-md transition-shadow group"
    >
      <div className="relative h-40 bg-muted overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        {item.popular && (
          <span className="absolute top-2 left-2 bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5">
            <Flame size={9} />
            Popular
          </span>
        )}
        {item.vegetarian && (
          <span className="absolute top-2 left-2 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
            Veg
          </span>
        )}
        <button
          onClick={() => onFav(item.id)}
          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center shadow-sm hover:scale-110 transition-transform"
        >
          <Heart
            size={13}
            className={fav ? "fill-red-500 text-red-500" : "text-gray-400"}
          />
        </button>
        {item.arModel && (
          <button
            onClick={() => onAR(item)}
            className="absolute bottom-2 right-2 bg-amber-500 text-black text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-0.5 hover:bg-amber-400 transition-colors"
          >
            <Camera size={10} />
            AR
          </button>
        )}
      </div>
      <div className="p-3">
        <div className="flex items-start justify-between mb-1">
          <h4 className="font-semibold text-foreground text-sm leading-snug">
            {item.name}
          </h4>
          <span className="text-primary font-bold text-sm">${item.price}</span>
        </div>
        <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2 mb-2">
          {item.description}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-0.5">
              <Star size={10} className="fill-amber-500 text-amber-500" />
              {item.rating}
            </span>
            <span className="flex items-center gap-0.5">
              <Clock size={10} />
              {item.prepTime}m
            </span>
          </div>
          <button
            onClick={() => onAdd(item)}
            className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center hover:bg-red-700 transition-colors"
          >
            <Plus size={13} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// CUSTOMER PORTAL
// ═══════════════════════════════════════════════════════════════════════════════
function CustomerPortal({
  onBack,
  onAR,
}: {
  onBack: () => void;
  onAR?: () => void;
}) {
  const [tab, setTab] = useState<"menu" | "tracking" | "profile">("menu");
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [favs, setFavs] = useState<number[]>([1, 6]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [tableNo] = useState(7);

  const filtered = MENU_ITEMS.filter(
    (i) =>
      (category === "All" || i.category === category) &&
      (i.name.toLowerCase().includes(search.toLowerCase()) ||
        i.description.toLowerCase().includes(search.toLowerCase())),
  );

  const cartTotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  const addToCart = (item: MenuItem) =>
    setCart((p) => {
      const ex = p.find((c) => c.id === item.id);
      return ex
        ? p.map((c) =>
            c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c,
          )
        : [...p, { ...item, quantity: 1 }];
    });

  const updateQty = (id: number, d: number) =>
    setCart((p) =>
      p
        .map((c) => (c.id === id ? { ...c, quantity: c.quantity + d } : c))
        .filter((c) => c.quantity > 0),
    );

  const placeOrder = () => {
    setOrderPlaced(true);
    setCartOpen(false);
    setCart([]);
    setTab("tracking");
  };

  return (
    <div
      className="min-h-screen bg-background flex flex-col"
      style={{ fontFamily: "Inter,sans-serif" }}
    >
      {/* Header */}
      <header className="sticky top-0 z-30 bg-card/95 backdrop-blur-sm border-b border-border px-4 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={18} />
            <ImageWithFallback
              src={logoSrc}
              alt="HoloPlate"
              className="h-7 w-auto object-contain"
            />
          </button>
          <span className="text-xs bg-muted text-muted-foreground rounded-full px-2.5 py-1 font-medium">
            Table {tableNo}
          </span>
          <div className="flex items-center gap-2">
            {!isLoggedIn && (
              <button
                onClick={() => setShowAuth(true)}
                className="text-xs text-primary font-semibold"
              >
                Sign In
              </button>
            )}
            <button
              onClick={() => setCartOpen(true)}
              className="relative w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center shadow-sm"
            >
              <ShoppingCart size={15} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-500 text-black text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-card border-b border-border sticky top-14 z-20">
        <div className="max-w-5xl mx-auto flex">
          {[
            { k: "menu", l: "Menu", icon: Utensils },
            { k: "tracking", l: "My Order", icon: ClipboardList },
            ...(isLoggedIn ? [{ k: "profile", l: "Profile", icon: User }] : []),
          ].map(({ k, l, icon: Icon }) => (
            <button
              key={k}
              onClick={() => setTab(k as any)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-3 text-sm font-medium border-b-2 transition-colors ${tab === k ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}
            >
              <Icon size={14} />
              {l}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 max-w-5xl mx-auto w-full px-4 py-5">
        {/* MENU */}
        {tab === "menu" && (
          <>
            <div className="flex items-center gap-2 bg-card border border-border rounded-xl px-3 py-2.5 shadow-sm mb-4">
              <Search
                size={15}
                className="text-muted-foreground flex-shrink-0"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search dishes…"
                className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
              />
              {search && (
                <button onClick={() => setSearch("")}>
                  <X size={13} className="text-muted-foreground" />
                </button>
              )}
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 mb-5 scrollbar-none">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium border transition-all ${category === cat ? "bg-primary text-white border-primary shadow-sm" : "bg-card text-muted-foreground border-border hover:border-primary/30"}`}
                >
                  {cat}
                </button>
              ))}
            </div>
            {filtered.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">
                <Search size={32} className="mx-auto mb-2 opacity-30" />
                <p>No dishes found.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {filtered.map((item) => (
                  <MenuCard
                    key={item.id}
                    item={item}
                    onAdd={addToCart}
                    onAR={() => onAR?.()}
                    fav={favs.includes(item.id)}
                    onFav={(id) =>
                      setFavs((p) =>
                        p.includes(id) ? p.filter((f) => f !== id) : [...p, id],
                      )
                    }
                  />
                ))}
              </div>
            )}
          </>
        )}

        {/* TRACKING */}
        {tab === "tracking" && (
          <div className="max-w-lg mx-auto">
            {!orderPlaced ? (
              <div className="text-center py-16">
                <ClipboardList
                  size={40}
                  className="mx-auto mb-3 text-muted-foreground/30"
                />
                <h3
                  className="text-lg font-bold mb-1"
                  style={{ fontFamily: "Outfit,sans-serif" }}
                >
                  No active order
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Browse the menu and place your first order.
                </p>
                <button
                  onClick={() => setTab("menu")}
                  className="bg-primary text-white px-5 py-2 rounded-xl text-sm font-semibold"
                >
                  Browse Menu
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center gap-3">
                  <CheckCircle
                    className="text-emerald-600 flex-shrink-0"
                    size={22}
                  />
                  <div>
                    <div className="font-semibold text-emerald-700">
                      Order Placed!
                    </div>
                    <div className="text-emerald-600 text-xs">
                      Est. 20–25 minutes
                    </div>
                  </div>
                </div>
                <div className="bg-card rounded-2xl border border-border p-5">
                  <h3
                    className="font-bold text-foreground mb-4"
                    style={{ fontFamily: "Outfit,sans-serif" }}
                  >
                    Order #ORD-NEW · Table {tableNo}
                  </h3>
                  {["Pending", "Approved", "Preparing", "Ready"].map(
                    (step, i) => {
                      const done = i <= 1;
                      const active = i === 2;
                      return (
                        <div
                          key={step}
                          className="flex items-center gap-3 mb-4 last:mb-0"
                        >
                          <div
                            className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${done ? "bg-emerald-500" : active ? "bg-amber-500" : "bg-muted"}`}
                          >
                            {done ? (
                              <Check size={13} className="text-white" />
                            ) : active ? (
                              <motion.div
                                animate={{ scale: [1, 1.3, 1] }}
                                transition={{ repeat: Infinity, duration: 1 }}
                                className="w-2.5 h-2.5 rounded-full bg-white"
                              />
                            ) : (
                              <div className="w-2.5 h-2.5 rounded-full bg-muted-foreground/20" />
                            )}
                          </div>
                          <div>
                            <div
                              className={`text-sm font-medium ${done ? "text-foreground" : active ? "text-amber-600" : "text-muted-foreground"}`}
                            >
                              {step}
                            </div>
                            {active && (
                              <div className="text-xs text-amber-600 animate-pulse">
                                In progress…
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    },
                  )}
                </div>
                {isLoggedIn && (
                  <div className="bg-card rounded-2xl border border-border p-4">
                    <div className="font-semibold text-foreground mb-2 text-sm">
                      Loyalty Points
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 bg-muted rounded-full h-2 overflow-hidden">
                        <div className="w-3/5 h-full bg-amber-500 rounded-full" />
                      </div>
                      <span className="text-xs text-muted-foreground">
                        620 / 1000 pts
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      +38 pts from this order
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* PROFILE */}
        {tab === "profile" && isLoggedIn && (
          <div className="max-w-lg mx-auto space-y-4">
            <div className="bg-card rounded-2xl border border-border p-5 flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xl font-bold">
                JD
              </div>
              <div>
                <div
                  className="font-bold text-foreground"
                  style={{ fontFamily: "Outfit,sans-serif" }}
                >
                  Jamie Delacroix
                </div>
                <div className="text-muted-foreground text-sm">
                  jamie.d@email.com
                </div>
                <div className="flex items-center gap-1 mt-1 text-amber-600 text-xs font-medium">
                  <Award size={12} />
                  Gold Member · 620 pts
                </div>
              </div>
            </div>
            <div className="bg-card rounded-2xl border border-border divide-y divide-border">
              {[
                { icon: History, label: "Order History", sub: "12 orders" },
                {
                  icon: Heart,
                  label: "Favourites",
                  sub: `${favs.length} items`,
                },
                {
                  icon: CreditCard,
                  label: "Payment Methods",
                  sub: "Visa ···· 4242",
                },
                { icon: Award, label: "Loyalty Rewards", sub: "620 points" },
              ].map(({ icon: Icon, label, sub }) => (
                <div
                  key={label}
                  className="flex items-center justify-between p-4 hover:bg-muted/30 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <Icon size={17} className="text-primary" />
                    <div>
                      <div className="text-sm font-medium text-foreground">
                        {label}
                      </div>
                      <div className="text-xs text-muted-foreground">{sub}</div>
                    </div>
                  </div>
                  <ChevronRight size={15} className="text-muted-foreground" />
                </div>
              ))}
            </div>
            <button
              onClick={() => setIsLoggedIn(false)}
              className="w-full py-3 rounded-xl border border-border text-muted-foreground text-sm hover:bg-muted/40 transition-colors flex items-center justify-center gap-2"
            >
              <LogOut size={14} />
              Sign Out
            </button>
          </div>
        )}
      </div>

      {/* Cart Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              className="fixed inset-0 bg-black/40 z-40"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="fixed right-0 top-0 bottom-0 w-full sm:w-96 bg-card z-50 flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between p-5 border-b border-border">
                <h3
                  className="font-bold text-lg"
                  style={{ fontFamily: "Outfit,sans-serif" }}
                >
                  Your Cart
                </h3>
                <button
                  onClick={() => setCartOpen(false)}
                  className="w-8 h-8 rounded-full bg-muted flex items-center justify-center"
                >
                  <X size={15} />
                </button>
              </div>
              {cart.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                  <ShoppingCart
                    size={36}
                    className="text-muted-foreground/20 mb-3"
                  />
                  <p className="text-muted-foreground text-sm">
                    Your cart is empty
                  </p>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="mt-3 text-primary text-sm font-semibold"
                  >
                    Browse Menu
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-3 bg-background rounded-xl p-3"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                        />
                        <div className="flex-1">
                          <div className="text-sm font-medium text-foreground">
                            {item.name}
                          </div>
                          <div className="text-primary text-sm font-bold">
                            ${(item.price * item.quantity).toFixed(2)}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQty(item.id, -1)}
                            className="w-6 h-6 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                          >
                            <Minus size={11} />
                          </button>
                          <span className="text-sm font-semibold w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQty(item.id, 1)}
                            className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center hover:bg-red-700 transition-colors"
                          >
                            <Plus size={11} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-5 border-t border-border space-y-4">
                    <div className="space-y-1.5 text-sm">
                      <div className="flex justify-between text-muted-foreground">
                        <span>Subtotal</span>
                        <span>${cartTotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-muted-foreground">
                        <span>Service (10%)</span>
                        <span>${(cartTotal * 0.1).toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between font-bold text-foreground border-t border-border pt-2">
                        <span>Total</span>
                        <span>${(cartTotal * 1.1).toFixed(2)}</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      {[
                        { icon: CreditCard, l: "Card" },
                        { icon: Smartphone, l: "Apple Pay" },
                        { icon: Banknote, l: "Cash" },
                      ].map(({ icon: Icon, l }) => (
                        <button
                          key={l}
                          className="flex flex-col items-center gap-1 py-2 rounded-xl border border-border hover:border-primary/40 hover:bg-primary/5 transition-all text-muted-foreground hover:text-primary"
                        >
                          <Icon size={15} />
                          {l}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={placeOrder}
                      className="w-full bg-primary text-white py-3.5 rounded-xl font-semibold hover:bg-red-700 transition-colors shadow-sm"
                    >
                      Place Order · ${(cartTotal * 1.1).toFixed(2)}
                    </button>
                    {!isLoggedIn && (
                      <p className="text-xs text-muted-foreground text-center">
                        <button
                          onClick={() => {
                            setCartOpen(false);
                            setShowAuth(true);
                          }}
                          className="text-primary font-medium"
                        >
                          Sign in
                        </button>{" "}
                        to earn loyalty points
                      </p>
                    )}
                  </div>
                </>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Auth Modal */}
      <AnimatePresence>
        {showAuth && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              className="bg-card rounded-2xl p-6 w-full max-w-sm shadow-xl border border-border"
            >
              <div className="flex items-center justify-between mb-5">
                <h3
                  className="font-bold text-xl"
                  style={{ fontFamily: "Outfit,sans-serif" }}
                >
                  {authMode === "login" ? "Welcome back" : "Create account"}
                </h3>
                <button onClick={() => setShowAuth(false)}>
                  <X size={17} className="text-muted-foreground" />
                </button>
              </div>
              <div className="space-y-3">
                {authMode === "register" && (
                  <div className="relative">
                    <User
                      size={14}
                      className="absolute left-3 top-3.5 text-muted-foreground"
                    />
                    <input
                      placeholder="Full name"
                      className="w-full pl-9 pr-3 py-3 bg-muted rounded-xl text-sm outline-none"
                    />
                  </div>
                )}
                <div className="relative">
                  <Mail
                    size={14}
                    className="absolute left-3 top-3.5 text-muted-foreground"
                  />
                  <input
                    type="email"
                    placeholder="Email address"
                    className="w-full pl-9 pr-3 py-3 bg-muted rounded-xl text-sm outline-none"
                  />
                </div>
                <div className="relative">
                  <Lock
                    size={14}
                    className="absolute left-3 top-3.5 text-muted-foreground"
                  />
                  <input
                    type="password"
                    placeholder="Password"
                    className="w-full pl-9 pr-3 py-3 bg-muted rounded-xl text-sm outline-none"
                  />
                </div>
                <button
                  onClick={() => {
                    setIsLoggedIn(true);
                    setShowAuth(false);
                    setTab("profile");
                  }}
                  className="w-full bg-primary text-white py-3 rounded-xl font-semibold hover:bg-red-700 transition-colors"
                >
                  {authMode === "login" ? "Sign In" : "Create Account"}
                </button>
                <button
                  onClick={() =>
                    setAuthMode((m) => (m === "login" ? "register" : "login"))
                  }
                  className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors text-center"
                >
                  {authMode === "login"
                    ? "Don't have an account? Register"
                    : "Already have an account? Sign in"}
                </button>
                {authMode === "login" && (
                  <button
                    onClick={() => setShowAuth(false)}
                    className="w-full text-xs text-muted-foreground hover:text-foreground text-center"
                  >
                    Continue as guest
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// RECEPTION PORTAL
// ═══════════════════════════════════════════════════════════════════════════════
function ReceptionPortal({ onBack }: { onBack: () => void }) {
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
      icon: ClipboardList,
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
    { k: "orders", l: "Orders", icon: ClipboardList },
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
function MockQRCode({
  text = "holoplate",
  size = 120,
}: {
  text?: string;
  size?: number;
}) {
  const cells = 21;
  const seed = text
    .split("")
    .reduce((a, c, i) => a + c.charCodeAt(0) * (i + 1), 0);
  const rand = (i: number) => ((seed ^ (i * 2654435761)) >>> 0) % 3 !== 0;

  const finderCell = (r: number, c: number): boolean => {
    if (r === 0 || r === 6 || c === 0 || c === 6) return true;
    if (r >= 2 && r <= 4 && c >= 2 && c <= 4) return true;
    return false;
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${cells} ${cells}`}
      shapeRendering="crispEdges"
    >
      <rect width={cells} height={cells} fill="white" />
      {Array.from({ length: cells }, (_, r) =>
        Array.from({ length: cells }, (_, c) => {
          let filled = false;
          if (r < 7 && c < 7) filled = finderCell(r, c);
          else if (r < 7 && c >= cells - 7)
            filled = finderCell(r, c - (cells - 7));
          else if (r >= cells - 7 && c < 7)
            filled = finderCell(r - (cells - 7), c);
          else if ((r === 6 || c === 6) && !(r >= cells - 7 && c >= cells - 7))
            filled = (r + c) % 2 === 0;
          else if (r >= 8 && c >= 8 && r < cells - 7 && c < cells - 7) {
            if (r >= 9 && r <= 11 && c >= 9 && c <= 11)
              filled = (r + c) % 2 === 0;
            else filled = rand(r * cells + c);
          } else filled = rand(r * cells + c);
          return filled ? (
            <rect
              key={`${r}-${c}`}
              x={c}
              y={r}
              width={1}
              height={1}
              fill="#1C1917"
            />
          ) : null;
        }),
      )}
    </svg>
  );
}

// ─── AI Menu Builder ───────────────────────────────────────────────────────────
function AIMenuBuilder({ notify, onLaunchAR }: { notify: (msg: string) => void; onLaunchAR?: (item: AIBuilderItem) => void }) {
  const [view, setView] = useState<"library" | "create" | "analytics">(
    "library",
  );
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
  const pageSize = 5;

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
          </div>

          {/* Table */}
          <div className="bg-card rounded-2xl border border-border overflow-hidden">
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

            {paged.length === 0 && (
              <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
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

            {paged.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: idx * 0.04 }}
                className="grid items-center gap-2 px-4 py-3.5 border-b border-border last:border-0 hover:bg-muted/30 transition-colors group"
                style={{
                  gridTemplateColumns: "2fr 1fr 80px 90px 80px 90px 100px 80px",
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
                    title={item.status === "published" ? "Archive" : "Publish"}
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
                <div className="p-4 bg-white rounded-2xl shadow-inner border border-border cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => {
                    if (onLaunchAR) onLaunchAR(qrItem);
                    setQrItem(null);
                  }}
                  title="Click to view AR preview">
                  <MockQRCode text={qrItem.publicUrl} size={160} />
                  <div className="text-center mt-2 text-xs text-amber-600 font-semibold">Click to scan & open AR</div>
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
function RestaurantDashboard({
  restaurant,
  onBack,
  onLaunchAR,
}: {
  restaurant: Restaurant | null;
  onBack: () => void;
  onLaunchAR?: (item: AIBuilderItem) => void;
}) {
  const [tab, setTab] = useState<"reception" | "menu" | "manager" | "kitchen">(
    "reception",
  );
  const [orders, setOrders] = useState<Order[]>(LIVE_ORDERS);
  const [menuItems, setMenuItems] = useState<typeof MENU_ITEMS>(MENU_ITEMS);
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
      icon: ClipboardList,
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
                            <Edit3 size={12} />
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
                          <Edit3 size={14} />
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
function OwnerPortal({
  onBack,
  onLaunchRestaurant,
  onLaunchCustomer,
  product,
  onLaunchAR,
}: {
  onBack: () => void;
  onLaunchRestaurant: (r: Restaurant) => void;
  onLaunchCustomer: () => void;
  product?: ProductType;
  onLaunchAR?: (item: AIBuilderItem) => void;
}) {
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
            icon: ClipboardList,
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
      <div
        className="w-64 flex-shrink-0 flex flex-col"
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
            <div>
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
                              <Edit3 size={13} />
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
          {tab === "aibuilder" && <AIMenuBuilder notify={notify} onLaunchAR={onLaunchAR} />}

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
                              <Edit3 size={13} />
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
function ARDemoModal({
  onClose,
  onSignUp,
}: {
  onClose: () => void;
  onSignUp: () => void;
}) {
  const [floatY, setFloatY] = useState(0);
  const [rotY, setRotY] = useState(-15);
  const [scale, setScale] = useState(1);
  const [activeCtrl, setActiveCtrl] = useState<string | null>(null);
  const [scanPct, setScanPct] = useState(0);
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    let f: number;
    let t = 0;
    const tick = () => {
      t += 0.018;
      setFloatY(Math.sin(t) * 8);
      f = requestAnimationFrame(tick);
    };
    f = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(f);
  }, []);

  useEffect(() => {
    if (scanned) return;
    const iv = setInterval(
      () =>
        setScanPct((p) => {
          if (p >= 100) {
            clearInterval(iv);
            setScanned(true);
            return 100;
          }
          return p + 2.5;
        }),
      40,
    );
    return () => clearInterval(iv);
  }, [scanned]);

  const pulse = (id: string) => {
    setActiveCtrl(id);
    setTimeout(() => setActiveCtrl(null), 350);
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.88)", backdropFilter: "blur(14px)" }}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.92, opacity: 0 }}
        transition={{ type: "spring", stiffness: 340, damping: 30 }}
        className="w-full max-w-4xl rounded-3xl overflow-hidden"
        style={{
          background: "#0F0E0D",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/8">
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ background: "rgba(217,119,6,0.2)" }}
            >
              <Camera size={16} style={{ color: "#D97706" }} />
            </div>
            <div>
              <div
                className="text-white font-bold text-sm"
                style={{ fontFamily: "Outfit,sans-serif" }}
              >
                WebAR Food Preview
              </div>
              <div className="text-white/30 text-xs">
                Interactive Demo — no account needed
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl flex items-center justify-center hover:bg-white/10 transition-colors text-white/50 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex flex-col md:flex-row">
          {/* AR Stage */}
          <div
            className="relative flex-1 overflow-hidden"
            style={{
              minHeight: 360,
              background: "linear-gradient(135deg, #1A1208 0%, #0D0B08 100%)",
            }}
          >
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full blur-[80px] opacity-25 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse, #D97706 0%, transparent 70%)",
              }}
            />
            <div
              className="absolute bottom-10 left-1/2 -translate-x-1/2 w-48 h-6 rounded-full opacity-20 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse, #D97706 0%, transparent 70%)",
                filter: "blur(8px)",
              }}
            />

            {/* Scanning phase */}
            {!scanned && (
              <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                <div className="relative w-40 h-40">
                  <div className="absolute inset-0 rounded-xl border-2 border-amber-400/50" />
                  <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-amber-400 rounded-tl" />
                  <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-amber-400 rounded-tr" />
                  <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-amber-400 rounded-bl" />
                  <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-amber-400 rounded-br" />
                  <div
                    className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent transition-all duration-100"
                    style={{ top: `${scanPct}%` }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center text-amber-400/50 text-xs font-mono">
                    detecting surface…
                  </div>
                </div>
                <p className="text-white/30 text-xs mt-3">
                  Scanning environment
                </p>
              </div>
            )}

            {/* AR Dish */}
            {scanned && (
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{ perspective: "900px" }}
              >
                <div
                  style={{
                    transform: `translateY(${floatY}px) rotateY(${rotY}deg) scale(${scale})`,
                    transition: "transform 0.35s ease",
                  }}
                >
                  <div
                    className="relative flex items-center justify-center"
                    style={{ width: 200, height: 200 }}
                  >
                    {[1, 0.6, 0.3].map((o, i) => (
                      <div
                        key={i}
                        className="absolute rounded-full border border-amber-400 animate-ping"
                        style={{
                          width: 80 + i * 44,
                          height: 80 + i * 44,
                          opacity: o * 0.15,
                          animationDelay: `${i * 0.45}s`,
                          animationDuration: "2.2s",
                        }}
                      />
                    ))}
                    <div
                      className="absolute bottom-4 w-36 h-36 rounded-full"
                      style={{
                        background:
                          "radial-gradient(circle, #2A2318 60%, #1A1510)",
                        boxShadow: "0 10px 40px rgba(0,0,0,0.6)",
                      }}
                    />
                    <div
                      className="relative z-10 w-28 h-28 rounded-full overflow-hidden"
                      style={{
                        marginBottom: 10,
                        boxShadow:
                          "0 14px 40px rgba(0,0,0,0.8), 0 0 24px rgba(217,119,6,0.3)",
                      }}
                    >
                      <img
                        src="https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&h=400&fit=crop"
                        alt="Rice and Curry Plate"
                        className="w-full h-full object-cover"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.35))",
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {scanned && (
              <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-black/60 backdrop-blur-sm rounded-full px-3 py-1.5 border border-white/10">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-white text-xs font-medium">AR Live</span>
              </div>
            )}

            {/* Controls */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
              {[
                {
                  id: "rotate",
                  label: "Rotate",
                  icon: RotateCcw,
                  action: () => {
                    setRotY((r) => r + 35);
                    pulse("rotate");
                  },
                },
                {
                  id: "move",
                  label: "Move",
                  icon: Move,
                  action: () => pulse("move"),
                },
                {
                  id: "scale+",
                  label: "Scale+",
                  icon: Plus,
                  action: () => {
                    setScale((s) => Math.min(1.4, s + 0.15));
                    pulse("scale+");
                  },
                },
                {
                  id: "scale-",
                  label: "Scale−",
                  icon: Minus,
                  action: () => {
                    setScale((s) => Math.max(0.7, s - 0.15));
                    pulse("scale-");
                  },
                },
                {
                  id: "reset",
                  label: "Reset",
                  icon: RefreshCw,
                  action: () => {
                    setScanPct(0);
                    setScanned(false);
                    setRotY(-15);
                    setScale(1);
                    pulse("reset");
                  },
                },
              ].map(({ id, label, icon: Icon, action }) => (
                <button
                  key={id}
                  onClick={action}
                  className="flex flex-col items-center gap-1 px-3 py-2 rounded-xl border transition-all"
                  style={{
                    background:
                      activeCtrl === id
                        ? "rgba(217,119,6,0.25)"
                        : "rgba(0,0,0,0.55)",
                    borderColor:
                      activeCtrl === id
                        ? "rgba(217,119,6,0.6)"
                        : "rgba(255,255,255,0.1)",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  <Icon size={13} className="text-white/70" />
                  <span className="text-white/45 text-[10px]">{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Info panel */}
          <div className="w-full md:w-72 flex flex-col p-6 border-t md:border-t-0 md:border-l border-white/8">
            <div className="mb-5">
              <div
                className="text-white font-bold text-lg mb-1"
                style={{ fontFamily: "Outfit,sans-serif" }}
              >
                "Rice & Curry Plate"
              </div>
              <div className="text-amber-400 font-bold mb-2">$18</div>
              <div className="text-white/40 text-xs leading-relaxed">
                Fragrant basmati rice with slow-cooked chicken curry, dal,
                papadum and house-made mango chutney.
              </div>
            </div>
            <div className="space-y-3 flex-1">
              {[
                {
                  icon: Camera,
                  label: "Life-size AR preview",
                  desc: "See the dish at actual scale",
                },
                {
                  icon: RotateCcw,
                  label: "360° model rotation",
                  desc: "Inspect from every angle",
                },
                {
                  icon: Smartphone,
                  label: "No app required",
                  desc: "Works in any mobile browser",
                },
                {
                  icon: Zap,
                  label: "Instant load",
                  desc: "AR experience in under 2s",
                },
              ].map(({ icon: Icon, label, desc }) => (
                <div key={label} className="flex items-start gap-3">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: "rgba(217,119,6,0.15)" }}
                  >
                    <Icon size={13} style={{ color: "#D97706" }} />
                  </div>
                  <div>
                    <div className="text-white/80 text-xs font-semibold">
                      {label}
                    </div>
                    <div className="text-white/35 text-xs">{desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 space-y-2.5">
              <button
                onClick={onSignUp}
                className="w-full py-3 rounded-xl font-bold text-white text-sm hover:opacity-90 transition-opacity"
                style={{
                  background: "linear-gradient(135deg, #D97706, #B45309)",
                }}
              >
                Start Free Trial
              </button>
              <div className="text-white/25 text-xs text-center">
                No credit card required
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// AR PAGE — Full-screen immersive AR experience
// ═══════════════════════════════════════════════════════════════════════════════
function ARPage({
  onBack,
  onSignUp,
  item,
}: {
  onBack: () => void;
  onSignUp: () => void;
  item?: AIBuilderItem | null;
}) {
  const [cameraReady, setCameraReady] = useState<
    "loading" | "active" | "denied"
  >("loading");
  const [phase, setPhase] = useState<"scanning" | "placed">("scanning");
  const [view, setView] = useState<"ar" | "3d">("ar");
  const [activeMode, setActiveMode] = useState<
    "move" | "rotate" | "scale" | "reset" | null
  >(null);
  const [captureMode, setCaptureMode] = useState<"photo" | "video">("photo");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [flashVisible, setFlashVisible] = useState(false);
  const [showHowItWorks, setShowHowItWorks] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Request camera access
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: "environment" },
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
        setCameraReady("active");
      } catch {
        if (!cancelled) setCameraReady("denied");
      }
    })();
    return () => {
      cancelled = true;
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    };
  }, []);

  // Auto scan → place animation
  useEffect(() => {
    if (cameraReady === "loading") return;
    let prog = 0;
    const iv = setInterval(() => {
      prog += 2;
      setScanProgress(Math.min(prog, 100));
      if (prog >= 100) {
        clearInterval(iv);
        setTimeout(() => setPhase("placed"), 500);
      }
    }, 50);
    return () => clearInterval(iv);
  }, [cameraReady]);

  const pulse = (id: typeof activeMode) => {
    setActiveMode(id);
    setTimeout(() => setActiveMode(null), 400);
  };
  const handleCapture = () => {
    setFlashVisible(true);
    setTimeout(() => setFlashVisible(false), 250);
  };

  const handleReset = () => {
    pulse("reset");
    setPhase("scanning");
    setScanProgress(0);
    let prog = 0;
    const iv = setInterval(() => {
      prog += 2;
      setScanProgress(Math.min(prog, 100));
      if (prog >= 100) {
        clearInterval(iv);
        setTimeout(() => setPhase("placed"), 500);
      }
    }, 50);
  };

  const modelViewerRef = useRef<any>(null);
  const orbitYRef = useRef(0);
  const scaleFactorRef = useRef(1);

  const toolbarItems = [
    {
      id: "move" as const,
      label: "Move",
      icon: Move,
      action: () => {
        pulse("move");
        // nudge camera orbit horizontally to simulate "move"
        if (modelViewerRef.current) {
          orbitYRef.current += 20;
          modelViewerRef.current.cameraOrbit = `${orbitYRef.current}deg 75deg 105%`;
        }
      },
    },
    {
      id: "rotate" as const,
      label: "Rotate",
      icon: RotateCcw,
      action: () => {
        pulse("rotate");
        if (modelViewerRef.current) {
          orbitYRef.current -= 35;
          modelViewerRef.current.cameraOrbit = `${orbitYRef.current}deg 75deg 105%`;
        }
      },
    },
    {
      id: "scale" as const,
      label: "Scale",
      icon: Maximize2,
      action: () => {
        pulse("scale");
        if (modelViewerRef.current) {
          scaleFactorRef.current =
            scaleFactorRef.current < 1.5 ? scaleFactorRef.current + 0.2 : 0.7;
          const pct = Math.round(scaleFactorRef.current * 100);
          modelViewerRef.current.cameraOrbit = `${orbitYRef.current}deg 75deg ${Math.round(105 / scaleFactorRef.current)}%`;
        }
      },
    },
    {
      id: "reset" as const,
      label: "Reset",
      icon: RefreshCw,
      action: () => {
        handleReset();
        orbitYRef.current = 0;
        scaleFactorRef.current = 1;
        if (modelViewerRef.current) {
          modelViewerRef.current.cameraOrbit = "0deg 75deg 105%";
        }
      },
    },
  ];

  const glbSrc = item ? (item.name === "Valrhona Lava Cake" ? "/lava cake.glb" : `/${item.name}.glb`) : "/sample.glb";

  return (
    <div
      className="fixed inset-0 z-[300] overflow-hidden select-none"
      style={{ fontFamily: "Outfit,sans-serif" }}
    >
      {/* ── BACKGROUND: live camera OR fallback image ── */}
      <div className="absolute inset-0">
        {/* Live camera video */}
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            opacity: cameraReady === "active" ? 1 : 0,
            transition: "opacity 0.6s ease",
            filter: "brightness(0.85) saturate(0.9)",
          }}
        />
        {/* Fallback image when camera denied/loading — local table background */}
        <img
          src="/table.jpg"
          alt="Restaurant table"
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            opacity: cameraReady === "active" ? 0 : 1,
            transition: "opacity 0.6s ease",
            filter: "brightness(0.65) saturate(0.85)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 40%, transparent 35%, rgba(0,0,0,0.45) 100%)",
          }}
        />
      </div>

      {/* Camera permission denied banner */}
      <AnimatePresence>
        {cameraReady === "denied" && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5 px-4 py-2.5 rounded-2xl text-xs"
            style={{
              background: "rgba(185,28,28,0.85)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255,100,100,0.3)",
            }}
          >
            <Camera size={13} className="text-white/70" />
            <span className="text-white/90 font-medium">
              Camera blocked — showing 3D preview instead
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Capture flash */}
      {flashVisible && (
        <div
          className="absolute inset-0 z-50 pointer-events-none"
          style={{ background: "rgba(255,255,255,0.7)" }}
        />
      )}

      {/* ── TOP BAR ── */}
      <div className="absolute top-0 left-0 right-0 z-20 px-4 py-4">
        <div className="flex items-start gap-3">
          {/* Close */}
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
            style={{
              background: "rgba(0,0,0,0.6)",
              backdropFilter: "blur(14px)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            <X size={18} className="text-white" />
          </button>

          {/* Center status */}
          <div className="flex-1 text-center pt-1">
            <div className="text-white font-bold text-base tracking-tight">
              AR Food Preview
            </div>
            <div className="text-white/50 text-xs mt-0.5">
              Powered by your device camera
            </div>
            <div className="flex items-center justify-center gap-1.5 mt-1">
              {cameraReady === "loading" ? (
                <>
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                  <span className="text-blue-300/80 text-[10px]">
                    Requesting camera…
                  </span>
                </>
              ) : cameraReady === "active" && phase === "scanning" ? (
                <>
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                  <span className="text-amber-400/80 text-[10px]">
                    Scanning surface…
                  </span>
                </>
              ) : cameraReady === "active" ? (
                <>
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span className="text-emerald-400 text-[10px] font-medium">
                    AR Live · Surface detected
                  </span>
                </>
              ) : (
                <>
                  <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
                  <span className="text-red-300/80 text-[10px]">
                    3D Preview Mode
                  </span>
                </>
              )}
            </div>
          </div>

          {/* How it works */}
          <button
            onClick={() => setShowHowItWorks(true)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-full text-white text-xs font-medium flex-shrink-0"
            style={{
              background: "rgba(0,0,0,0.6)",
              backdropFilter: "blur(14px)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            <div className="w-4 h-4 rounded-full border border-white/50 flex items-center justify-center text-[9px] font-bold leading-none">
              ?
            </div>
            <span className="hidden sm:block">How it works?</span>
          </button>
        </div>

        {/* Dish card + AR/3D toggle */}
        <div className="mt-3 flex items-center gap-2">
          <div
            className="inline-flex items-center gap-3 px-3 py-2.5 rounded-2xl flex-1"
            style={{
              background: "rgba(0,0,0,0.62)",
              backdropFilter: "blur(16px)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0 shadow-lg">
              <img
                src={item?.image || "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=120&h=120&fit=crop"}
                alt="Rice and Curry"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <div className="text-white font-bold text-sm leading-tight">
                {item?.name || "Rice & Curry Plate"}
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <span
                  className="text-[10px] font-medium text-white/45 px-1.5 py-0.5 rounded-full"
                  style={{ background: "rgba(255,255,255,0.1)" }}
                >
                  GLB Model
                </span>
                <span className="text-amber-400 font-bold text-sm">${item?.price ? item.price.toFixed(2) : "18.00"}</span>
              </div>
            </div>
          </div>
          {/* AR / 3D view toggle */}
          <div
            className="flex items-center rounded-2xl p-1 gap-1"
            style={{
              background: "rgba(0,0,0,0.62)",
              backdropFilter: "blur(14px)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            {(["ar", "3d"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setView(m)}
                className="px-3 py-1.5 rounded-xl text-xs font-bold transition-all uppercase"
                style={
                  view === m
                    ? {
                        background: "linear-gradient(135deg,#D97706,#B45309)",
                        color: "white",
                      }
                    : { color: "rgba(255,255,255,0.4)" }
                }
              >
                {m === "ar" ? (
                  <>
                    <Camera size={10} className="inline mr-1" />
                    AR
                  </>
                ) : (
                  <>3D</>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── MAIN 3D / AR SCENE via model-viewer ── */}
      <div
        className="absolute inset-0"
        style={{
          paddingTop: 160,
          paddingBottom: sheetOpen ? 300 : 160,
          pointerEvents: phase === "placed" ? "auto" : "none",
        }}
      >
        {/* Scanning overlay */}
        <AnimatePresence>
          {phase === "scanning" && (
            <motion.div
              key="scan"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none"
            >
              <div className="flex flex-col items-center gap-4">
                <div className="relative w-52 h-52">
                  <div
                    className="absolute inset-0 rounded-2xl"
                    style={{ border: "1.5px solid rgba(217,119,6,0.4)" }}
                  />
                  <div className="absolute top-0 left-0 w-7 h-7 border-t-2 border-l-2 border-amber-400 rounded-tl-xl" />
                  <div className="absolute top-0 right-0 w-7 h-7 border-t-2 border-r-2 border-amber-400 rounded-tr-xl" />
                  <div className="absolute bottom-0 left-0 w-7 h-7 border-b-2 border-l-2 border-amber-400 rounded-bl-xl" />
                  <div className="absolute bottom-0 right-0 w-7 h-7 border-b-2 border-r-2 border-amber-400 rounded-br-xl" />
                  <div
                    className="absolute left-3 right-3 h-px"
                    style={{
                      top: `${scanProgress}%`,
                      background:
                        "linear-gradient(to right, transparent, rgba(251,191,36,0.95), transparent)",
                      boxShadow: "0 0 8px rgba(251,191,36,0.6)",
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-amber-400/70 text-xs font-mono mb-1">
                        {Math.round(scanProgress)}%
                      </div>
                      <div className="text-white/40 text-[11px]">
                        initialising model…
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* model-viewer — shows after scan, fills available space */}
        <AnimatePresence>
          {phase === "placed" && (
            <motion.div
              key="mv"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ type: "spring", damping: 22, stiffness: 200 }}
              className="absolute inset-0 flex items-center justify-center"
              style={{ paddingTop: 160, paddingBottom: sheetOpen ? 300 : 160 }}
            >
              {/* AR placement ring glow */}
              <div
                className="absolute"
                style={{
                  bottom: sheetOpen ? 310 : 170,
                  left: "50%",
                  translate: "-50% 0",
                  width: 280,
                  height: 60,
                  perspective: "200px",
                  pointerEvents: "none",
                }}
              >
                <div
                  style={{
                    transform: "rotateX(72deg)",
                    width: "100%",
                    height: "100%",
                    position: "relative",
                  }}
                >
                  <div
                    className="absolute inset-0 rounded-full animate-pulse"
                    style={{ border: "1.5px solid rgba(217,119,6,0.5)" }}
                  />
                  <div
                    className="absolute inset-4 rounded-full"
                    style={{ border: "1px solid rgba(217,119,6,0.2)" }}
                  />
                </div>
              </div>

              {/* The actual 3D GLB viewer */}
              <model-viewer
                ref={modelViewerRef}
                src={glbSrc}
                alt="Rice and Curry Plate 3D model"
                ar={view === "ar" ? true : undefined}
                ar-modes="webxr scene-viewer quick-look"
                ar-placement="floor"
                camera-controls
                auto-rotate
                auto-rotate-delay={2000}
                rotation-per-second="20deg"
                shadow-intensity="1.2"
                shadow-softness="0.8"
                exposure="1.1"
                interaction-prompt="auto"
                camera-orbit="0deg 75deg 105%"
                style={
                  {
                    width: "100%",
                    height: "100%",
                    background: "transparent",
                    "--poster-color": "transparent",
                  } as React.CSSProperties
                }
              />

              {/* AR launch hint for supported devices */}
              {view === "ar" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 }}
                  className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] pointer-events-none"
                  style={{
                    bottom: sheetOpen ? 320 : 170,
                    background: "rgba(0,0,0,0.6)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(217,119,6,0.3)",
                    color: "rgba(251,191,36,0.9)",
                  }}
                >
                  <Sparkles size={10} />
                  Tap the AR button inside the viewer to place in your space
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── RIGHT TOOLBAR ── */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-2">
        {toolbarItems.map(({ id, label, icon: Icon, action }) => (
          <button
            key={id}
            onClick={action}
            className="w-14 flex flex-col items-center gap-1.5 py-3 rounded-2xl transition-all"
            style={{
              background:
                activeMode === id ? "rgba(217,119,6,0.28)" : "rgba(0,0,0,0.62)",
              backdropFilter: "blur(16px)",
              border: `1px solid ${activeMode === id ? "rgba(217,119,6,0.55)" : "rgba(255,255,255,0.1)"}`,
              boxShadow:
                activeMode === id ? "0 0 16px rgba(217,119,6,0.2)" : "none",
            }}
          >
            <Icon size={17} className="text-white" />
            <span className="text-white/55 text-[10px] font-medium">
              {label}
            </span>
          </button>
        ))}
      </div>

      {/* ── SURFACE HINT ── */}
      {phase === "placed" && (
        <div
          className="absolute z-20 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2.5 rounded-full"
          style={{
            bottom: sheetOpen ? 320 : 134,
            background: "rgba(0,0,0,0.58)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.08)",
            transition: "bottom 0.3s ease",
          }}
        >
          <Smartphone size={13} className="text-white/45" />
          <span className="text-xs text-white/45">
            {view === "ar"
              ? "Drag to rotate · Pinch to scale · Tap AR to place in real space"
              : "Drag to rotate · Pinch to scale"}
          </span>
        </div>
      )}

      {/* ── BOTTOM BAR ── */}
      <div className="absolute bottom-0 left-0 right-0 z-20 px-3 pb-4">
        <div
          className="flex items-center gap-3 px-4 py-3 rounded-2xl"
          style={{
            background: "rgba(0,0,0,0.72)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          {/* Dish info */}
          <button
            onClick={() => setSheetOpen((s) => !s)}
            className="flex items-center gap-2.5 flex-1 min-w-0"
          >
            <div className="w-9 h-9 rounded-xl overflow-hidden flex-shrink-0 shadow-md">
              <img
                src={item?.image || "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=80&h=80&fit=crop"}
                alt="Rice and Curry"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-white font-bold text-xs truncate">
                {item?.name || "Rice & Curry Plate"} · GLB Model
              </div>
              <div className="text-amber-400 text-xs font-semibold">${item?.price ? item.price.toFixed(2) : "18.00"}</div>
            </div>
            <ChevronRight
              size={14}
              className={`text-white/35 flex-shrink-0 transition-transform ${sheetOpen ? "-rotate-90" : ""}`}
            />
          </button>

          <div className="w-px h-9 bg-white/10 flex-shrink-0" />

          {/* Camera controls */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <button
              onClick={() => setCaptureMode("photo")}
              className={`text-xs font-medium transition-colors ${captureMode === "photo" ? "text-white" : "text-white/35"}`}
            >
              Photo
            </button>
            <button
              onClick={handleCapture}
              className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ border: "2.5px solid rgba(255,255,255,0.8)" }}
            >
              <div className="w-10 h-10 rounded-full bg-white" />
            </button>
            <button
              onClick={() => setCaptureMode("video")}
              className={`flex items-center gap-1 text-xs font-medium transition-colors ${captureMode === "video" ? "text-white" : "text-white/35"}`}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-current flex-shrink-0" />
              Video
            </button>
          </div>

          <div className="w-px h-9 bg-white/10 flex-shrink-0" />

          {/* CTA */}
          <button
            onClick={onSignUp}
            className="flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-white transition-all hover:opacity-90"
            style={{ background: "linear-gradient(135deg, #D97706, #B45309)" }}
          >
            <Star size={11} className="fill-white" />
            Get Full AR
          </button>
        </div>
      </div>

      {/* ── BOTTOM SHEET ── */}
      <AnimatePresence>
        {sheetOpen && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 38 }}
            className="absolute bottom-0 left-0 right-0 z-30 rounded-t-3xl overflow-hidden"
            style={{
              background: "rgba(8,6,4,0.93)",
              backdropFilter: "blur(24px)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <div
              className="flex justify-center pt-3 pb-1 cursor-pointer"
              onClick={() => setSheetOpen(false)}
            >
              <div className="w-10 h-1 rounded-full bg-white/20" />
            </div>
            <div className="px-5 pt-2 pb-8">
              <h3 className="text-white font-bold text-base mb-1.5">
                About this dish
              </h3>
              <p className="text-white/50 text-sm leading-relaxed mb-5">
                Fragrant basmati rice paired with slow-cooked chicken curry,
                creamy dal, crispy papadum and house-made mango chutney. A
                classic South Asian favourite — comfort food at its finest.
              </p>
              <div className="grid grid-cols-3 gap-2.5 mb-5">
                {[
                  {
                    icon: Clock,
                    label: "Preparation Time",
                    value: "20–25 min",
                  },
                  { icon: Flame, label: "Calories", value: "620 kcal" },
                  {
                    icon: Package,
                    label: "Ingredients",
                    value: "12 Items",
                    link: "View Ingredients",
                  },
                ].map(({ icon: Icon, label, value, link }) => (
                  <div
                    key={label}
                    className="rounded-2xl p-3.5"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    <Icon size={17} className="text-white/45 mb-2" />
                    <div className="text-white font-bold text-sm">{value}</div>
                    {link ? (
                      <button className="text-amber-400 text-xs font-semibold mt-0.5">
                        {link}
                      </button>
                    ) : (
                      <div className="text-white/30 text-[11px] mt-0.5">
                        {label}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className="mb-5">
                <div className="text-white/35 text-[11px] font-semibold uppercase tracking-wider mb-2">
                  Allergens
                </div>
                <div className="flex flex-wrap gap-2">
                  {["Gluten", "Nuts", "Dairy"].map((a) => (
                    <span
                      key={a}
                      className="px-2.5 py-1 rounded-full text-xs font-medium"
                      style={{
                        background: "rgba(217,119,6,0.14)",
                        color: "#D97706",
                        border: "1px solid rgba(217,119,6,0.22)",
                      }}
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2 mb-5">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      size={13}
                      className={
                        s <= 5
                          ? "fill-amber-400 text-amber-400"
                          : "text-white/20"
                      }
                    />
                  ))}
                </div>
                <span className="text-white/50 text-xs">5.0 · 187 reviews</span>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={onSignUp}
                  className="flex-1 py-3.5 rounded-2xl font-bold text-white text-sm"
                  style={{
                    background: "linear-gradient(135deg, #D97706, #B45309)",
                  }}
                >
                  Add to Cart — ${item?.price ? item.price.toFixed(2) : "18.00"}
                </button>
                <button
                  onClick={onSignUp}
                  className="px-5 py-3.5 rounded-2xl font-semibold text-sm text-white/65 border border-white/15 hover:bg-white/8 transition-colors"
                >
                  Details
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── HOW IT WORKS OVERLAY ── */}
      <AnimatePresence>
        {showHowItWorks && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-40 flex items-center justify-center p-6"
            style={{
              background: "rgba(0,0,0,0.75)",
              backdropFilter: "blur(10px)",
            }}
          >
            <motion.div
              initial={{ scale: 0.92, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 12 }}
              className="w-full max-w-sm rounded-3xl p-6"
              style={{
                background: "rgba(12,9,6,0.96)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-white font-bold text-lg">
                  How AR Preview works
                </h3>
                <button
                  onClick={() => setShowHowItWorks(false)}
                  className="w-8 h-8 rounded-xl flex items-center justify-center text-white/50 hover:text-white"
                  style={{ background: "rgba(255,255,255,0.08)" }}
                >
                  <X size={16} />
                </button>
              </div>
              {[
                {
                  n: 1,
                  title: "Camera opens automatically",
                  desc: "Your device camera activates for the live AR feed",
                },
                {
                  n: 2,
                  title: "3D model loads",
                  desc: "The real GLB food model loads in the viewer",
                },
                {
                  n: 3,
                  title: "Tap AR button in viewer",
                  desc: "Hit the AR button inside model-viewer to place on a surface",
                },
                {
                  n: 4,
                  title: "Interact freely",
                  desc: "Drag to rotate, pinch to scale, walk around the dish",
                },
              ].map(({ n, title, desc }) => (
                <div key={n} className="flex items-start gap-3 mb-4 last:mb-0">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                    style={{
                      background: "linear-gradient(135deg, #D97706, #B45309)",
                    }}
                  >
                    {n}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">
                      {title}
                    </div>
                    <div className="text-white/40 text-xs mt-0.5 leading-relaxed">
                      {desc}
                    </div>
                  </div>
                </div>
              ))}
              <button
                onClick={() => setShowHowItWorks(false)}
                className="w-full py-3 rounded-xl font-bold text-white text-sm mt-5"
                style={{
                  background: "linear-gradient(135deg, #D97706, #B45309)",
                }}
              >
                Got it, let me try!
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// AUTH PAGE — Portal hub + four independent login experiences
// ═══════════════════════════════════════════════════════════════════════════════

type AuthView =
  | "select"
  | "customer"
  | "rms"
  | "aib"
  | "platform-admin"
  | "product";

// ── Shared form hook ──────────────────────────────────────────────────────────
function useAuthForm(onSuccess: () => void) {
  const [tab, setTab] = useState<"signin" | "register" | "forgot">("signin");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    restaurant: "",
  });
  const submit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSuccess();
    }, 1100);
  };
  return { tab, setTab, showPass, setShowPass, loading, form, setForm, submit };
}

// ── Shared logo bar ───────────────────────────────────────────────────────────
function AuthLogo({
  onHome,
  light = false,
}: {
  onHome: () => void;
  light?: boolean;
}) {
  return (
    <button onClick={onHome} className="flex items-center gap-2.5 group">
      <ImageWithFallback
        src={logoSrc}
        alt="HoloPlate"
        className="w-8 h-8 rounded-xl object-cover"
      />
      <span
        className={`font-bold text-lg tracking-tight ${light ? "text-white" : "text-gray-900"}`}
      >
        HoloPlate
      </span>
    </button>
  );
}

// ── Shared input ──────────────────────────────────────────────────────────────
function AuthInput({
  icon: Icon,
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  accent = "#B91C1C",
  children,
}: {
  icon: React.ElementType;
  label: string;
  type?: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  accent?: string;
  children?: React.ReactNode;
}) {
  return (
    <div>
      <label
        className="block text-xs font-semibold mb-1.5"
        style={{ color: "#6B7280" }}
      >
        {label}
      </label>
      <div className="relative">
        <Icon
          size={15}
          className="absolute left-3.5 top-1/2 -translate-y-1/2"
          style={{ color: "#9CA3AF" }}
        />
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none transition-colors bg-white"
          style={{ "--tw-ring-color": accent } as React.CSSProperties}
          onFocus={(e) => (e.target.style.borderColor = accent + "66")}
          onBlur={(e) => (e.target.style.borderColor = "#E5E7EB")}
        />
        {children}
      </div>
    </div>
  );
}

// ── Portal Selection Hub ──────────────────────────────────────────────────────
function PortalSelectPage({
  onSelect,
  onHome,
}: {
  onSelect: (v: AuthView) => void;
  onHome: () => void;
}) {
  const portals = [
    {
      id: "customer" as AuthView,
      label: "Customer Portal",
      tagline: "Dine, order, and earn rewards",
      desc: "Sign in to browse menus, track your orders, and collect loyalty points at your favourite restaurants.",
      accent: "#F59E0B",
      bg: "from-amber-50 to-orange-50",
      border: "border-amber-200 hover:border-amber-400",
      iconBg: "rgba(245,158,11,0.12)",
      icon: Heart,
      features: [
        "Browse digital menus",
        "Track orders",
        "Loyalty rewards",
        "Continue as guest",
      ],
    },
    {
      id: "rms" as AuthView,
      label: "Restaurant Management",
      tagline: "Full operations command centre",
      desc: "Manage your restaurant end-to-end — from QR ordering and kitchen displays to staff, payments, and analytics.",
      accent: "#B91C1C",
      bg: "from-red-50 to-rose-50",
      border: "border-red-200 hover:border-red-400",
      iconBg: "rgba(185,28,28,0.1)",
      icon: Building2,
      features: [
        "QR ordering system",
        "Kitchen display",
        "Table management",
        "Analytics",
      ],
    },
    {
      id: "aib" as AuthView,
      label: "AI Menu Builder",
      tagline: "Beautiful menus in minutes",
      desc: "Create stunning AI-powered digital menus with WebAR previews, QR codes, and instant online publishing.",
      accent: "#7C3AED",
      bg: "from-violet-50 to-purple-50",
      border: "border-violet-200 hover:border-violet-400",
      iconBg: "rgba(124,58,237,0.1)",
      icon: Wand2,
      features: [
        "AI recipe generation",
        "WebAR food preview",
        "QR code generator",
        "Instant publish",
      ],
    },
    {
      id: "platform-admin" as AuthView,
      label: "Platform Administrator",
      tagline: "Internal HoloPlate console",
      desc: "Restricted access for HoloPlate staff — manage restaurants, billing, users, and platform health.",
      accent: "#0F172A",
      bg: "from-slate-100 to-gray-100",
      border: "border-slate-300 hover:border-slate-500",
      iconBg: "rgba(15,23,42,0.08)",
      icon: ShieldCheck,
      features: [
        "Restaurant management",
        "Subscription control",
        "User oversight",
        "Security monitoring",
      ],
    },
  ];

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ fontFamily: "Outfit,sans-serif", background: "#FAFAF9" }}
    >
      {/* Top nav */}
      <div className="flex items-center justify-between px-8 py-5 border-b border-gray-100 bg-white">
        <AuthLogo onHome={onHome} />
        <button
          onClick={onHome}
          className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-700 transition-colors"
        >
          <ChevronLeft size={15} /> Back to website
        </button>
      </div>

      {/* Hero */}
      <div className="text-center px-6 pt-12 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">
            <div className="w-4 h-px bg-gray-300" />
            Choose your portal
            <div className="w-4 h-px bg-gray-300" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Where are you signing in?
          </h1>
          <p className="text-gray-400 text-base max-w-md mx-auto leading-relaxed">
            Each HoloPlate product has its own dedicated experience. Select the
            portal that matches your role.
          </p>
        </motion.div>
      </div>

      {/* Cards */}
      <div className="flex-1 px-6 pb-12 max-w-5xl mx-auto w-full">
        <div className="grid sm:grid-cols-2 gap-4">
          {portals.map(
            (
              {
                id,
                label,
                tagline,
                desc,
                accent,
                bg,
                border,
                iconBg,
                icon: Icon,
                features,
              },
              i,
            ) => (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.07 }}
                onClick={() => onSelect(id)}
                className={`group cursor-pointer rounded-2xl border-2 ${border} bg-gradient-to-br ${bg} p-6 flex flex-col transition-all hover:-translate-y-1 hover:shadow-xl`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ background: iconBg }}
                  >
                    <Icon size={22} style={{ color: accent }} />
                  </div>
                  <div
                    className="w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all"
                    style={{ borderColor: accent + "40" }}
                  >
                    <ArrowRight size={13} style={{ color: accent }} />
                  </div>
                </div>
                <div className="font-bold text-gray-900 text-lg leading-tight mb-0.5">
                  {label}
                </div>
                <div
                  className="text-xs font-semibold mb-3"
                  style={{ color: accent }}
                >
                  {tagline}
                </div>
                <p className="text-gray-500 text-sm leading-relaxed mb-5 flex-1">
                  {desc}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {features.map((f) => (
                    <span
                      key={f}
                      className="text-[11px] font-medium px-2 py-0.5 rounded-full"
                      style={{ background: accent + "14", color: accent }}
                    >
                      {f}
                    </span>
                  ))}
                </div>
                <div
                  className="w-full py-3 rounded-xl font-bold text-sm text-center transition-all text-white"
                  style={{
                    background: `linear-gradient(135deg, ${accent}, ${accent}CC)`,
                  }}
                >
                  Enter Portal →
                </div>
              </motion.div>
            ),
          )}
        </div>
      </div>
    </div>
  );
}

// ── 1. Customer Login ─────────────────────────────────────────────────────────
function CustomerLoginPage({
  onBack,
  onEnter,
  onPortal,
}: {
  onBack: () => void;
  onEnter: () => void;
  onPortal: (p: Portal) => void;
}) {
  const { tab, setTab, showPass, setShowPass, loading, form, setForm, submit } =
    useAuthForm(() => {
      onEnter();
      onPortal("customer");
    });

  return (
    <div
      className="min-h-screen flex"
      style={{ fontFamily: "Outfit,sans-serif" }}
    >
      {/* Left — warm food photography hero */}
      <div className="hidden lg:flex flex-col w-[48%] relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&h=1200&fit=crop&auto=format"
          alt="Restaurant atmosphere"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(160deg, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.72) 100%)",
          }}
        />
        <div className="absolute inset-0 flex flex-col justify-between p-10 z-10">
          <div className="flex items-center justify-between">
            <AuthLogo onHome={() => onPortal("landing")} light />
            <button
              onClick={onBack}
              className="text-white/50 hover:text-white text-xs flex items-center gap-1 transition-colors"
            >
              <ChevronLeft size={13} /> All portals
            </button>
          </div>
          <div>
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold text-white/80 mb-5"
              style={{
                background: "rgba(245,158,11,0.25)",
                border: "1px solid rgba(245,158,11,0.3)",
              }}
            >
              <Heart size={11} className="fill-amber-400 text-amber-400" />{" "}
              Customer Portal
            </div>
            <h2 className="text-4xl font-bold text-white leading-tight mb-3">
              Continue your dining experience
            </h2>
            <p className="text-white/60 text-sm leading-relaxed mb-8">
              Browse menus, track your orders, and earn loyalty points — all in
              one place.
            </p>
            <div className="space-y-3">
              {[
                { icon: History, t: "View your full order history" },
                { icon: Heart, t: "Save your favourite dishes & restaurants" },
                { icon: Star, t: "Earn loyalty points with every order" },
                { icon: Bell, t: "Get real-time order tracking updates" },
              ].map(({ icon: Icon, t }) => (
                <div key={t} className="flex items-center gap-3">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(245,158,11,0.22)" }}
                  >
                    <Icon size={13} className="text-amber-400" />
                  </div>
                  <span className="text-white/65 text-sm">{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right — form */}
      <div
        className="flex-1 flex flex-col items-center justify-center px-6 py-12 overflow-y-auto"
        style={{ background: "#FFFDF8" }}
      >
        <div className="w-full max-w-md">
          <div className="flex items-center justify-between mb-8 lg:hidden">
            <AuthLogo onHome={() => onPortal("landing")} />
            <button
              onClick={onBack}
              className="text-gray-400 hover:text-gray-700 text-xs flex items-center gap-1"
            >
              <ChevronLeft size={13} /> Back
            </button>
          </div>

          <div className="mb-7">
            <div className="flex items-center gap-2 mb-1.5">
              <div
                className="w-6 h-6 rounded-lg flex items-center justify-center"
                style={{ background: "rgba(245,158,11,0.12)" }}
              >
                <Heart size={12} className="text-amber-500" />
              </div>
              <span className="text-xs font-bold text-amber-600 uppercase tracking-wide">
                Customer Portal
              </span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">
              {tab === "signin"
                ? "Welcome back"
                : tab === "register"
                  ? "Create your account"
                  : "Reset your password"}
            </h1>
            <p className="text-gray-400 text-sm">
              {tab === "signin"
                ? "Sign in to continue your dining journey."
                : tab === "register"
                  ? "Join thousands of diners on HoloPlate."
                  : "We'll send a reset link to your email."}
            </p>
          </div>

          {/* Sub-tabs */}
          {tab !== "forgot" && (
            <div
              className="flex gap-0 mb-6 rounded-2xl overflow-hidden border border-amber-200 p-1"
              style={{ background: "#FFF8EE" }}
            >
              {(
                [
                  ["signin", "Sign In"],
                  ["register", "Create Account"],
                ] as [string, string][]
              ).map(([t, l]) => (
                <button
                  key={t}
                  onClick={() => setTab(t as typeof tab)}
                  className="flex-1 py-2 rounded-xl text-xs font-bold transition-all"
                  style={
                    tab === t
                      ? { background: "#F59E0B", color: "white" }
                      : { color: "#92400E" }
                  }
                >
                  {l}
                </button>
              ))}
            </div>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.18 }}
            >
              <div className="space-y-4">
                {tab === "register" && (
                  <AuthInput
                    icon={User}
                    label="Full Name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(v) => setForm((f) => ({ ...f, name: v }))}
                    accent="#F59E0B"
                  />
                )}
                <AuthInput
                  icon={Mail}
                  label="Email Address"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(v) => setForm((f) => ({ ...f, email: v }))}
                  accent="#F59E0B"
                />
                {tab !== "forgot" && (
                  <AuthInput
                    icon={Lock}
                    label="Password"
                    type={showPass ? "text" : "password"}
                    placeholder="Your password"
                    value={form.password}
                    onChange={(v) => setForm((f) => ({ ...f, password: v }))}
                    accent="#F59E0B"
                  >
                    <button
                      onClick={() => setShowPass((v) => !v)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </AuthInput>
                )}
                {tab === "signin" && (
                  <div className="flex justify-end -mt-2">
                    <button
                      onClick={() => setTab("forgot")}
                      className="text-xs text-gray-400 hover:text-amber-600 transition-colors"
                    >
                      Forgot password?
                    </button>
                  </div>
                )}
              </div>

              <button
                onClick={submit}
                disabled={loading}
                className="w-full mt-5 py-3.5 rounded-xl font-bold text-white text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-70"
                style={{
                  background: "linear-gradient(135deg, #F59E0B, #D97706)",
                }}
              >
                {loading && <Loader2 size={15} className="animate-spin" />}
                {loading
                  ? "Please wait…"
                  : tab === "signin"
                    ? "Sign In"
                    : tab === "register"
                      ? "Create Account"
                      : "Send Reset Link"}
              </button>

              {tab !== "forgot" && (
                <button
                  onClick={() => {
                    onPortal("customer");
                  }}
                  className="w-full mt-3 py-3 rounded-xl text-sm font-semibold text-gray-500 border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  Continue as Guest
                </button>
              )}
              {tab === "forgot" && (
                <button
                  onClick={() => setTab("signin")}
                  className="w-full mt-3 py-3 rounded-xl text-sm font-semibold text-gray-500 border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  Back to Sign In
                </button>
              )}
            </motion.div>
          </AnimatePresence>
          <p className="text-center text-xs text-gray-300 mt-6">
            By continuing you agree to our Terms &amp; Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}

// ── 2. Restaurant Management Login ────────────────────────────────────────────
function RMSLoginPage({
  onBack,
  onEnter,
  onPortal,
}: {
  onBack: () => void;
  onEnter: () => void;
  onPortal: (p: Portal) => void;
}) {
  const { tab, setTab, showPass, setShowPass, loading, form, setForm, submit } =
    useAuthForm(onEnter);

  return (
    <div
      className="min-h-screen flex"
      style={{ fontFamily: "Outfit,sans-serif" }}
    >
      {/* Left — pro dashboard hero */}
      <div
        className="hidden lg:flex flex-col w-[52%] relative overflow-hidden"
        style={{ background: "#1C1917" }}
      >
        <img
          src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=900&h=1200&fit=crop&auto=format"
          alt="Restaurant operations"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(160deg, rgba(28,25,23,0.65) 0%, rgba(28,25,23,0.97) 100%)",
          }}
        />
        {/* Decorative glow */}
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-80 rounded-full blur-[120px] opacity-20 pointer-events-none"
          style={{ background: "#B91C1C" }}
        />
        <div className="absolute inset-0 flex flex-col justify-between p-10 z-10">
          <div className="flex items-center justify-between">
            <AuthLogo onHome={() => onPortal("landing")} light />
            <button
              onClick={onBack}
              className="text-white/45 hover:text-white text-xs flex items-center gap-1 transition-colors"
            >
              <ChevronLeft size={13} /> All portals
            </button>
          </div>

          {/* Mini dashboard mockup */}
          <div className="my-8">
            <div
              className="rounded-2xl overflow-hidden shadow-2xl border border-white/10"
              style={{ background: "rgba(255,255,255,0.04)" }}
            >
              <div
                className="flex items-center gap-2 px-4 py-2.5 border-b border-white/8"
                style={{ background: "rgba(255,255,255,0.03)" }}
              >
                <div className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <span className="text-white/25 text-[10px] ml-2">
                  HoloPlate RMS — Dashboard
                </span>
              </div>
              <div className="p-4 grid grid-cols-3 gap-2">
                {[
                  { l: "Revenue", v: "$12,450", c: "#10B981" },
                  { l: "Orders", v: "248", c: "#3B82F6" },
                  { l: "Tables", v: "18/24", c: "#F59E0B" },
                ].map(({ l, v, c }) => (
                  <div
                    key={l}
                    className="rounded-xl p-2.5"
                    style={{ background: "rgba(255,255,255,0.06)" }}
                  >
                    <div className="text-white/35 text-[9px] mb-0.5">{l}</div>
                    <div className="font-bold text-sm" style={{ color: c }}>
                      {v}
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-4 pb-4">
                <div
                  className="rounded-xl p-3"
                  style={{ background: "rgba(255,255,255,0.04)" }}
                >
                  {[
                    "Table 4 — Wagyu Burger × 2",
                    "Table 7 — Salmon Sashimi",
                    "Bar — Cocktail Set",
                  ].map((o, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between py-1.5 border-b border-white/5 last:border-0"
                    >
                      <span className="text-white/50 text-[10px]">{o}</span>
                      <span className="text-emerald-400 text-[10px] font-bold">
                        Active
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div>
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold text-white/75 mb-4"
              style={{
                background: "rgba(185,28,28,0.22)",
                border: "1px solid rgba(185,28,28,0.3)",
              }}
            >
              <Building2 size={11} className="text-red-400" /> Restaurant
              Management System
            </div>
            <h2 className="text-3xl font-bold text-white leading-tight mb-2">
              Manage your restaurant from one intelligent platform
            </h2>
            <p className="text-white/45 text-sm leading-relaxed mb-6">
              QR ordering, kitchen display, table management, staff portals, and
              real-time analytics — all in one.
            </p>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  ["Reception Portal", Receipt],
                  ["Kitchen Display", ChefHat],
                  ["Table Management", Table2],
                  ["Revenue Analytics", BarChart2],
                ] as [string, React.ElementType][]
              ).map(([label, Icon]) => (
                <div
                  key={label}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl"
                  style={{ background: "rgba(255,255,255,0.06)" }}
                >
                  <Icon size={13} className="text-red-400 flex-shrink-0" />
                  <span className="text-white/55 text-xs">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right — form */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 bg-white overflow-y-auto">
        <div className="w-full max-w-md">
          <div className="flex items-center justify-between mb-8 lg:hidden">
            <AuthLogo onHome={() => onPortal("landing")} />
            <button
              onClick={onBack}
              className="text-gray-400 hover:text-gray-700 text-xs flex items-center gap-1"
            >
              <ChevronLeft size={13} /> Back
            </button>
          </div>

          <div className="mb-7">
            <div className="flex items-center gap-2 mb-1.5">
              <div
                className="w-6 h-6 rounded-lg flex items-center justify-center"
                style={{ background: "rgba(185,28,28,0.08)" }}
              >
                <Building2 size={12} className="text-red-700" />
              </div>
              <span className="text-xs font-bold text-red-700 uppercase tracking-wide">
                Restaurant Management
              </span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">
              {tab === "signin"
                ? "Restaurant Login"
                : tab === "register"
                  ? "Register your restaurant"
                  : "Reset password"}
            </h1>
            <p className="text-gray-400 text-sm">
              {tab === "signin"
                ? "Access your operations dashboard."
                : tab === "register"
                  ? "Start your 14-day free trial today."
                  : "We'll send a reset link to your email."}
            </p>
          </div>

          {tab !== "forgot" && (
            <div
              className="flex gap-0 mb-6 rounded-2xl overflow-hidden border border-red-200 p-1"
              style={{ background: "#FEF2F2" }}
            >
              {(
                [
                  ["signin", "Sign In"],
                  ["register", "Register Restaurant"],
                ] as [string, string][]
              ).map(([t, l]) => (
                <button
                  key={t}
                  onClick={() => setTab(t as typeof tab)}
                  className="flex-1 py-2 rounded-xl text-xs font-bold transition-all"
                  style={
                    tab === t
                      ? { background: "#B91C1C", color: "white" }
                      : { color: "#991B1B" }
                  }
                >
                  {l}
                </button>
              ))}
            </div>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.18 }}
            >
              <div className="space-y-4">
                {tab === "register" && (
                  <AuthInput
                    icon={User}
                    label="Your Name"
                    placeholder="Full name"
                    value={form.name}
                    onChange={(v) => setForm((f) => ({ ...f, name: v }))}
                    accent="#B91C1C"
                  />
                )}
                {tab === "register" && (
                  <AuthInput
                    icon={Building2}
                    label="Restaurant Name"
                    placeholder="e.g. The Golden Table"
                    value={form.restaurant}
                    onChange={(v) => setForm((f) => ({ ...f, restaurant: v }))}
                    accent="#B91C1C"
                  />
                )}
                <AuthInput
                  icon={Mail}
                  label="Business Email"
                  type="email"
                  placeholder="you@restaurant.com"
                  value={form.email}
                  onChange={(v) => setForm((f) => ({ ...f, email: v }))}
                  accent="#B91C1C"
                />
                {tab !== "forgot" && (
                  <AuthInput
                    icon={Lock}
                    label="Password"
                    type={showPass ? "text" : "password"}
                    placeholder="Your password"
                    value={form.password}
                    onChange={(v) => setForm((f) => ({ ...f, password: v }))}
                    accent="#B91C1C"
                  >
                    <button
                      onClick={() => setShowPass((v) => !v)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </AuthInput>
                )}
                {tab === "signin" && (
                  <div className="flex justify-between -mt-2">
                    <button
                      onClick={() => onPortal("ar")}
                      className="text-xs text-gray-400 hover:text-red-700 transition-colors"
                    >
                      Request Demo
                    </button>
                    <button
                      onClick={() => setTab("forgot")}
                      className="text-xs text-gray-400 hover:text-red-700 transition-colors"
                    >
                      Forgot password?
                    </button>
                  </div>
                )}
              </div>

              <button
                onClick={submit}
                disabled={loading}
                className="w-full mt-5 py-3.5 rounded-xl font-bold text-white text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-70"
                style={{
                  background: "linear-gradient(135deg, #B91C1C, #991B1B)",
                }}
              >
                {loading && <Loader2 size={15} className="animate-spin" />}
                {loading
                  ? "Please wait…"
                  : tab === "signin"
                    ? "Restaurant Login"
                    : tab === "register"
                      ? "Create Restaurant Account"
                      : "Send Reset Link"}
              </button>

              {tab === "forgot" && (
                <button
                  onClick={() => setTab("signin")}
                  className="w-full mt-3 py-3 rounded-xl text-sm font-semibold text-gray-500 border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  Back to Sign In
                </button>
              )}
            </motion.div>
          </AnimatePresence>

          <p className="text-center text-xs text-gray-300 mt-6">
            By continuing you agree to our Terms &amp; Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}

// ── 3. AI Menu Builder Login ──────────────────────────────────────────────────
function AIBLoginPage({
  onBack,
  onEnter,
  onPortal,
}: {
  onBack: () => void;
  onEnter: () => void;
  onPortal: (p: Portal) => void;
}) {
  const { tab, setTab, showPass, setShowPass, loading, form, setForm, submit } =
    useAuthForm(onEnter);

  return (
    <div
      className="min-h-screen flex"
      style={{ fontFamily: "Outfit,sans-serif" }}
    >
      {/* Left — futuristic gradient hero */}
      <div
        className="hidden lg:flex flex-col w-[52%] relative overflow-hidden"
        style={{ background: "#0F0A1E" }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 30% 20%, rgba(124,58,237,0.35) 0%, transparent 60%), radial-gradient(ellipse at 80% 80%, rgba(99,102,241,0.25) 0%, transparent 55%)",
          }}
        />
        {/* Animated grid */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(rgba(124,58,237,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.4) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="absolute inset-0 flex flex-col justify-between p-10 z-10">
          <div className="flex items-center justify-between">
            <AuthLogo onHome={() => onPortal("landing")} light />
            <button
              onClick={onBack}
              className="text-white/40 hover:text-white text-xs flex items-center gap-1 transition-colors"
            >
              <ChevronLeft size={13} /> All portals
            </button>
          </div>

          {/* Feature cards */}
          <div className="my-6 space-y-2.5">
            {[
              {
                icon: Wand2,
                label: "AI Recipe Generation",
                desc: "Describe your dish — AI writes the perfect menu copy",
              },
              {
                icon: Camera,
                label: "WebAR Food Preview",
                desc: "Customers see dishes in 3D before they order",
              },
              {
                icon: QrCode,
                label: "Instant QR Publishing",
                desc: "Generate QR codes and go live in seconds",
              },
            ].map(({ icon: Icon, label, desc }) => (
              <div
                key={label}
                className="flex items-center gap-3.5 px-4 py-3.5 rounded-2xl"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(124,58,237,0.2)",
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(124,58,237,0.22)" }}
                >
                  <Icon size={17} className="text-violet-400" />
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">
                    {label}
                  </div>
                  <div className="text-white/40 text-xs mt-0.5">{desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div>
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold text-violet-300 mb-4"
              style={{
                background: "rgba(124,58,237,0.2)",
                border: "1px solid rgba(124,58,237,0.3)",
              }}
            >
              <Sparkles size={11} className="text-violet-400" /> AI Menu Builder
            </div>
            <h2 className="text-3xl font-bold text-white leading-tight mb-2">
              Create beautiful menus in minutes
            </h2>
            <p className="text-white/45 text-sm leading-relaxed mb-5">
              AI writes the copy, WebAR brings it to life, and QR codes get it
              on every table — instantly.
            </p>
            <div className="flex items-center gap-4">
              {[
                { v: "10k+", l: "Menus created" },
                { v: "500k+", l: "AR previews" },
                { v: "4.9★", l: "Rated" },
              ].map(({ v, l }) => (
                <div key={l}>
                  <div className="text-white font-bold text-sm">{v}</div>
                  <div className="text-white/30 text-[11px]">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right — form */}
      <div
        className="flex-1 flex flex-col items-center justify-center px-6 py-12 overflow-y-auto"
        style={{ background: "#FDFBFF" }}
      >
        <div className="w-full max-w-md">
          <div className="flex items-center justify-between mb-8 lg:hidden">
            <AuthLogo onHome={() => onPortal("landing")} />
            <button
              onClick={onBack}
              className="text-gray-400 hover:text-gray-700 text-xs flex items-center gap-1"
            >
              <ChevronLeft size={13} /> Back
            </button>
          </div>

          <div className="mb-7">
            <div className="flex items-center gap-2 mb-1.5">
              <div
                className="w-6 h-6 rounded-lg flex items-center justify-center"
                style={{ background: "rgba(124,58,237,0.1)" }}
              >
                <Wand2 size={12} className="text-violet-600" />
              </div>
              <span className="text-xs font-bold text-violet-600 uppercase tracking-wide">
                AI Menu Builder
              </span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">
              {tab === "signin"
                ? "Welcome back"
                : tab === "register"
                  ? "Start building for free"
                  : "Reset your password"}
            </h1>
            <p className="text-gray-400 text-sm">
              {tab === "signin"
                ? "Access your AI menu dashboard."
                : tab === "register"
                  ? "14-day free trial. No credit card required."
                  : "We'll send a reset link to your email."}
            </p>
          </div>

          {tab !== "forgot" && (
            <div
              className="flex gap-0 mb-6 rounded-2xl overflow-hidden border border-violet-200 p-1"
              style={{ background: "#F5F3FF" }}
            >
              {(
                [
                  ["signin", "Login"],
                  ["register", "Free Trial"],
                ] as [string, string][]
              ).map(([t, l]) => (
                <button
                  key={t}
                  onClick={() => setTab(t as typeof tab)}
                  className="flex-1 py-2 rounded-xl text-xs font-bold transition-all"
                  style={
                    tab === t
                      ? { background: "#7C3AED", color: "white" }
                      : { color: "#6D28D9" }
                  }
                >
                  {l}
                </button>
              ))}
            </div>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.18 }}
            >
              <div className="space-y-4">
                {tab === "register" && (
                  <AuthInput
                    icon={User}
                    label="Your Name"
                    placeholder="Full name"
                    value={form.name}
                    onChange={(v) => setForm((f) => ({ ...f, name: v }))}
                    accent="#7C3AED"
                  />
                )}
                {tab === "register" && (
                  <AuthInput
                    icon={Building2}
                    label="Restaurant Name"
                    placeholder="e.g. Sakura Kitchen"
                    value={form.restaurant}
                    onChange={(v) => setForm((f) => ({ ...f, restaurant: v }))}
                    accent="#7C3AED"
                  />
                )}
                <AuthInput
                  icon={Mail}
                  label="Email Address"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(v) => setForm((f) => ({ ...f, email: v }))}
                  accent="#7C3AED"
                />
                {tab !== "forgot" && (
                  <AuthInput
                    icon={Lock}
                    label="Password"
                    type={showPass ? "text" : "password"}
                    placeholder="Your password"
                    value={form.password}
                    onChange={(v) => setForm((f) => ({ ...f, password: v }))}
                    accent="#7C3AED"
                  >
                    <button
                      onClick={() => setShowPass((v) => !v)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </AuthInput>
                )}
                {tab === "signin" && (
                  <div className="flex justify-end -mt-2">
                    <button
                      onClick={() => setTab("forgot")}
                      className="text-xs text-gray-400 hover:text-violet-600 transition-colors"
                    >
                      Forgot password?
                    </button>
                  </div>
                )}
              </div>

              <button
                onClick={submit}
                disabled={loading}
                className="w-full mt-5 py-3.5 rounded-xl font-bold text-white text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-70"
                style={{
                  background: "linear-gradient(135deg, #7C3AED, #6D28D9)",
                }}
              >
                {loading && <Loader2 size={15} className="animate-spin" />}
                {loading
                  ? "Please wait…"
                  : tab === "signin"
                    ? "Login"
                    : tab === "register"
                      ? "Start Free Trial"
                      : "Send Reset Link"}
              </button>

              {tab === "forgot" && (
                <button
                  onClick={() => setTab("signin")}
                  className="w-full mt-3 py-3 rounded-xl text-sm font-semibold text-gray-500 border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  Back to Login
                </button>
              )}
            </motion.div>
          </AnimatePresence>

          <p className="text-center text-xs text-gray-300 mt-6">
            By continuing you agree to our Terms &amp; Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}

// ── 4. Platform Admin Login ───────────────────────────────────────────────────
function PlatformAdminLoginPage({
  onBack,
  onPortal,
}: {
  onBack: () => void;
  onPortal: (p: Portal) => void;
}) {
  const { showPass, setShowPass, loading, form, setForm, submit } = useAuthForm(
    () => onPortal("admin"),
  );
  const [twoFA, setTwoFA] = useState("");
  const [forgotMode, setForgotMode] = useState(false);

  return (
    <div
      className="min-h-screen flex"
      style={{ fontFamily: "Outfit,sans-serif" }}
    >
      {/* Left — dark enterprise hero */}
      <div
        className="hidden lg:flex flex-col w-[48%] relative overflow-hidden"
        style={{ background: "#030712" }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 30%, rgba(15,23,42,0) 0%, rgba(3,7,18,0.9) 80%)",
          }}
        />
        {/* Security grid */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(rgba(148,163,184,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.6) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Corner scan lines */}
        <div
          className="absolute top-0 left-0 w-32 h-32"
          style={{
            background:
              "linear-gradient(135deg, rgba(99,102,241,0.12) 0%, transparent 60%)",
          }}
        />
        <div
          className="absolute bottom-0 right-0 w-48 h-48"
          style={{
            background:
              "radial-gradient(circle at 100% 100%, rgba(99,102,241,0.08) 0%, transparent 60%)",
          }}
        />

        <div className="absolute inset-0 flex flex-col justify-between p-10 z-10">
          <div className="flex items-center justify-between">
            <AuthLogo onHome={() => onPortal("landing")} light />
            <button
              onClick={onBack}
              className="text-white/30 hover:text-white text-xs flex items-center gap-1 transition-colors"
            >
              <ChevronLeft size={13} /> All portals
            </button>
          </div>

          {/* Security badges */}
          <div className="my-6 space-y-3">
            {[
              {
                icon: ShieldCheck,
                label: "2FA Required",
                desc: "Multi-factor authentication enforced for all admin sessions",
              },
              {
                icon: Fingerprint,
                label: "Biometric Ready",
                desc: "Supports hardware security keys and biometric auth",
              },
              {
                icon: Lock,
                label: "Zero-Trust Access",
                desc: "Every session verified with role-based access control",
              },
              {
                icon: Globe,
                label: "Audit Logging",
                desc: "All admin actions logged with full audit trail",
              },
            ].map(({ icon: Icon, label, desc }) => (
              <div
                key={label}
                className="flex items-center gap-3.5 px-4 py-3 rounded-xl"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(99,102,241,0.15)" }}
                >
                  <Icon size={14} style={{ color: "#818CF8" }} />
                </div>
                <div>
                  <div className="text-white/80 font-semibold text-xs">
                    {label}
                  </div>
                  <div className="text-white/25 text-[11px] mt-0.5 leading-relaxed">
                    {desc}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div>
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-4"
              style={{
                background: "rgba(99,102,241,0.15)",
                border: "1px solid rgba(99,102,241,0.2)",
                color: "#818CF8",
              }}
            >
              <ShieldCheck size={11} /> Platform Administration
            </div>
            <h2 className="text-3xl font-bold text-white leading-tight mb-2">
              Internal HoloPlate console
            </h2>
            <p className="text-white/30 text-sm leading-relaxed">
              Restricted access. Authorised HoloPlate staff only. All sessions
              are monitored and logged.
            </p>
          </div>
        </div>
      </div>

      {/* Right — form (dark) */}
      <div
        className="flex-1 flex flex-col items-center justify-center px-6 py-12 overflow-y-auto"
        style={{ background: "#0F172A" }}
      >
        <div className="w-full max-w-sm">
          <div className="flex items-center justify-between mb-10 lg:hidden">
            <AuthLogo onHome={() => onPortal("landing")} light />
            <button
              onClick={onBack}
              className="text-white/30 hover:text-white text-xs flex items-center gap-1"
            >
              <ChevronLeft size={13} /> Back
            </button>
          </div>

          <div className="mb-8">
            <div className="flex items-center gap-2 mb-2">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{
                  background: "rgba(99,102,241,0.15)",
                  border: "1px solid rgba(99,102,241,0.2)",
                }}
              >
                <ShieldCheck size={15} style={{ color: "#818CF8" }} />
              </div>
              <div>
                <div
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: "#818CF8" }}
                >
                  Platform Administrator
                </div>
                <div className="text-white/20 text-[10px]">
                  Restricted Access
                </div>
              </div>
            </div>
            <h1 className="text-xl font-bold text-white mb-1 mt-4">
              {forgotMode
                ? "Reset administrator password"
                : "Administrator Login"}
            </h1>
            <p className="text-sm" style={{ color: "rgba(148,163,184,0.5)" }}>
              {forgotMode
                ? "Contact your platform security team to reset credentials."
                : "Authorised HoloPlate staff only."}
            </p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={forgotMode ? "forgot" : "login"}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              {forgotMode ? (
                <div className="space-y-4">
                  <div
                    className="p-4 rounded-xl text-sm"
                    style={{
                      background: "rgba(99,102,241,0.08)",
                      border: "1px solid rgba(99,102,241,0.15)",
                      color: "#A5B4FC",
                    }}
                  >
                    For security, admin password resets require direct contact
                    with the HoloPlate security team via your registered
                    enterprise channel.
                  </div>
                  <button
                    onClick={() => setForgotMode(false)}
                    className="w-full py-3 rounded-xl text-sm font-semibold border transition-colors"
                    style={{
                      borderColor: "rgba(255,255,255,0.1)",
                      color: "rgba(148,163,184,0.6)",
                    }}
                  >
                    Back to Login
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Email */}
                  <div>
                    <label
                      className="block text-xs font-semibold mb-1.5"
                      style={{ color: "rgba(148,163,184,0.5)" }}
                    >
                      Administrator Email
                    </label>
                    <div className="relative">
                      <Mail
                        size={14}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2"
                        style={{ color: "rgba(99,102,241,0.5)" }}
                      />
                      <input
                        type="email"
                        placeholder="admin@holoplate.com"
                        value={form.email}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, email: e.target.value }))
                        }
                        className="w-full pl-10 pr-4 py-3 rounded-xl text-sm text-white focus:outline-none transition-colors"
                        style={{
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid rgba(255,255,255,0.08)",
                          caretColor: "#818CF8",
                        }}
                        onFocus={(e) =>
                          (e.target.style.borderColor = "rgba(99,102,241,0.4)")
                        }
                        onBlur={(e) =>
                          (e.target.style.borderColor =
                            "rgba(255,255,255,0.08)")
                        }
                      />
                    </div>
                  </div>
                  {/* Password */}
                  <div>
                    <label
                      className="block text-xs font-semibold mb-1.5"
                      style={{ color: "rgba(148,163,184,0.5)" }}
                    >
                      Password
                    </label>
                    <div className="relative">
                      <Lock
                        size={14}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2"
                        style={{ color: "rgba(99,102,241,0.5)" }}
                      />
                      <input
                        type={showPass ? "text" : "password"}
                        placeholder="••••••••••"
                        value={form.password}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, password: e.target.value }))
                        }
                        className="w-full pl-10 pr-11 py-3 rounded-xl text-sm text-white focus:outline-none transition-colors"
                        style={{
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid rgba(255,255,255,0.08)",
                          caretColor: "#818CF8",
                        }}
                        onFocus={(e) =>
                          (e.target.style.borderColor = "rgba(99,102,241,0.4)")
                        }
                        onBlur={(e) =>
                          (e.target.style.borderColor =
                            "rgba(255,255,255,0.08)")
                        }
                      />
                      <button
                        onClick={() => setShowPass((v) => !v)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2"
                        style={{ color: "rgba(148,163,184,0.35)" }}
                      >
                        {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                      </button>
                    </div>
                  </div>
                  {/* 2FA */}
                  <div>
                    <label
                      className="block text-xs font-semibold mb-1.5"
                      style={{ color: "rgba(148,163,184,0.5)" }}
                    >
                      Authenticator Code
                    </label>
                    <div className="relative">
                      <Fingerprint
                        size={14}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2"
                        style={{ color: "rgba(99,102,241,0.5)" }}
                      />
                      <input
                        type="text"
                        placeholder="6-digit code"
                        maxLength={6}
                        value={twoFA}
                        onChange={(e) => setTwoFA(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl text-sm text-white font-mono tracking-[0.35em] focus:outline-none transition-colors"
                        style={{
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid rgba(255,255,255,0.08)",
                          caretColor: "#818CF8",
                        }}
                        onFocus={(e) =>
                          (e.target.style.borderColor = "rgba(99,102,241,0.4)")
                        }
                        onBlur={(e) =>
                          (e.target.style.borderColor =
                            "rgba(255,255,255,0.08)")
                        }
                      />
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {!forgotMode && (
            <>
              <button
                onClick={submit}
                disabled={loading}
                className="w-full mt-6 py-3.5 rounded-xl font-bold text-white text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-70"
                style={{
                  background: "linear-gradient(135deg, #4338CA, #3730A3)",
                }}
              >
                {loading && <Loader2 size={15} className="animate-spin" />}
                {loading ? "Verifying…" : "Administrator Login"}
              </button>
              <button
                onClick={() => setForgotMode(true)}
                className="w-full mt-3 text-center text-xs transition-colors"
                style={{ color: "rgba(148,163,184,0.3)" }}
              >
                <span className="hover:text-indigo-400">Forgot password?</span>
              </button>
            </>
          )}

          <div
            className="mt-8 flex items-center justify-center gap-2 text-[11px]"
            style={{ color: "rgba(148,163,184,0.2)" }}
          >
            <Lock size={10} />
            <span>Secured with end-to-end encryption</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Product Selection (post-register) ────────────────────────────────────────
function ProductSelectPage({
  onChoose,
}: {
  onChoose: (p: ProductType) => void;
}) {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 py-16"
      style={{ fontFamily: "Outfit,sans-serif", background: "#FAFAF9" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl"
      >
        <div className="text-center mb-10">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
            style={{ background: "rgba(16,185,129,0.1)" }}
          >
            <CheckCircle size={28} style={{ color: "#10B981" }} />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Account created!
          </h1>
          <p className="text-gray-400 text-sm max-w-xs mx-auto">
            Choose the HoloPlate product that fits your restaurant. You can
            upgrade anytime.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          <div
            onClick={() => onChoose("rms")}
            className="group cursor-pointer rounded-2xl border-2 border-gray-200 hover:border-red-300 hover:shadow-xl p-6 flex flex-col transition-all hover:-translate-y-0.5"
          >
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
              style={{ background: "rgba(185,28,28,0.08)" }}
            >
              <Crown size={24} style={{ color: "#B91C1C" }} />
            </div>
            <div className="text-lg font-bold text-gray-900 mb-1">
              Restaurant Management
            </div>
            <div className="text-gray-400 text-xs mb-4 leading-relaxed">
              Full end-to-end restaurant operations — QR ordering, kitchen,
              payments, and staff portals.
            </div>
            <div className="mb-1">
              <span className="text-2xl font-bold text-gray-900">$99</span>
              <span className="text-sm text-gray-400">/mo</span>
            </div>
            <ul className="space-y-1.5 mt-3 flex-1">
              {[
                "QR ordering for dine-in",
                "Reception & table management",
                "Kitchen display system",
                "Full revenue analytics",
              ].map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-2 text-xs text-gray-600"
                >
                  <Check size={12} className="text-emerald-500 flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-5 w-full py-2.5 rounded-xl font-bold text-sm text-center border-2 border-red-700 text-red-700 group-hover:bg-red-700 group-hover:text-white transition-all">
              Choose RMS
            </div>
          </div>
          <div
            onClick={() => onChoose("aib")}
            className="group cursor-pointer rounded-2xl border-2 border-amber-200 hover:border-amber-400 hover:shadow-xl p-6 flex flex-col transition-all hover:-translate-y-0.5 relative"
            style={{ background: "linear-gradient(145deg, #FFFDF8, #FFF9EE)" }}
          >
            <div className="absolute -top-3.5 right-5 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full">
              Popular
            </div>
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
              style={{ background: "rgba(217,119,6,0.1)" }}
            >
              <Wand2 size={24} style={{ color: "#D97706" }} />
            </div>
            <div className="text-lg font-bold text-gray-900 mb-1">
              AI Menu Builder
            </div>
            <div className="text-gray-400 text-xs mb-4 leading-relaxed">
              Digital menus with AI copy, WebAR previews, and QR codes. No
              ordering system needed.
            </div>
            <div className="mb-1">
              <span className="text-2xl font-bold text-gray-900">$49</span>
              <span className="text-sm text-gray-400">/mo</span>
            </div>
            <ul className="space-y-1.5 mt-3 flex-1">
              {[
                "AI-generated menu descriptions",
                "WebAR 3D food previews",
                "QR code generator",
                "Menu & scan analytics",
              ].map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-2 text-xs text-gray-600"
                >
                  <Check size={12} className="text-emerald-500 flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-5 w-full py-2.5 rounded-xl font-bold text-sm text-center border-2 border-amber-500 text-amber-600 group-hover:bg-amber-500 group-hover:text-white transition-all">
              Choose AI Builder
            </div>
          </div>
        </div>
        <p className="text-center text-xs text-gray-300 mt-5">
          You can switch products anytime from account settings.
        </p>
      </motion.div>
    </div>
  );
}

// ── AuthPage orchestrator ─────────────────────────────────────────────────────
function AuthPage({
  onPortal,
  onEnter,
}: {
  onPortal: (p: Portal) => void;
  onEnter: (product: ProductType) => void;
}) {
  const [view, setView] = useState<AuthView>("select");

  const goOwner = (product: ProductType) => {
    onEnter(product);
    onPortal("owner");
  };

  return (
    <AnimatePresence mode="wait">
      {view === "select" && (
        <motion.div
          key="select"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
        >
          <PortalSelectPage
            onSelect={setView}
            onHome={() => onPortal("landing")}
          />
        </motion.div>
      )}
      {view === "customer" && (
        <motion.div
          key="customer"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.22 }}
        >
          <CustomerLoginPage
            onBack={() => setView("select")}
            onEnter={() => onEnter(null)}
            onPortal={onPortal}
          />
        </motion.div>
      )}
      {view === "rms" && (
        <motion.div
          key="rms"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.22 }}
        >
          <RMSLoginPage
            onBack={() => setView("select")}
            onEnter={() => {
              onEnter("rms");
              onPortal("owner");
            }}
            onPortal={onPortal}
          />
        </motion.div>
      )}
      {view === "aib" && (
        <motion.div
          key="aib"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.22 }}
        >
          <AIBLoginPage
            onBack={() => setView("select")}
            onEnter={() => {
              onEnter("aib");
              onPortal("owner");
            }}
            onPortal={onPortal}
          />
        </motion.div>
      )}
      {view === "platform-admin" && (
        <motion.div
          key="admin"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.22 }}
        >
          <PlatformAdminLoginPage
            onBack={() => setView("select")}
            onPortal={onPortal}
          />
        </motion.div>
      )}
      {view === "product" && (
        <motion.div
          key="product"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.22 }}
        >
          <ProductSelectPage onChoose={goOwner} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ADMIN PORTAL
// ═══════════════════════════════════════════════════════════════════════════════
function AdminPortal({ onBack }: { onBack: () => void }) {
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
function Navbar({ onPortal }: { onPortal: (p: Portal) => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100" : "bg-transparent"}`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 flex-shrink-0">
          <ImageWithFallback
            src={logoSrc}
            alt="HoloPlate"
            className="w-8 h-8 rounded-xl object-cover"
          />
          <span
            className={`font-bold text-lg transition-colors ${scrolled ? "text-gray-900" : "text-white"}`}
            style={{ fontFamily: "Outfit,sans-serif" }}
          >
            HoloPlate
          </span>
        </div>
        <div className="hidden md:flex items-center gap-7">
          {["Features", "How It Works", "Pricing", "For Restaurants"].map(
            (link) => (
              <a
                key={link}
                href="#"
                className={`text-sm font-medium transition-colors hover:opacity-70 ${scrolled ? "text-gray-700" : "text-white/80"}`}
              >
                {link}
              </a>
            ),
          )}
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => onPortal("auth")}
            className={`hidden md:block text-sm font-semibold px-4 py-2 rounded-xl transition-all ${scrolled ? "text-gray-700 hover:text-gray-900" : "text-white/80 hover:text-white"}`}
          >
            Sign In
          </button>
          <button
            onClick={() => onPortal("auth")}
            className="text-sm font-bold px-4 py-2 rounded-xl transition-all"
            style={{
              background: "linear-gradient(135deg, #D97706, #B45309)",
              color: "white",
            }}
          >
            Start Free Trial
          </button>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className={`md:hidden p-2 rounded-lg ${scrolled ? "text-gray-700" : "text-white"}`}
          >
            {mobileOpen ? <X size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-3">
          {["Features", "How It Works", "Pricing", "For Restaurants"].map(
            (link) => (
              <a
                key={link}
                href="#"
                className="block text-sm font-medium text-gray-700 py-1"
              >
                {link}
              </a>
            ),
          )}
          <button
            onClick={() => {
              onPortal("auth");
              setMobileOpen(false);
            }}
            className="block w-full text-left text-sm font-medium text-gray-700 py-1"
          >
            Sign In
          </button>
        </div>
      )}
    </nav>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// LANDING PAGE
// ═══════════════════════════════════════════════════════════════════════════════
function LandingPage({ onPortal }: { onPortal: (p: Portal) => void }) {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [arFloat, setArFloat] = useState(0);

  useEffect(() => {
    let f: number;
    let t = 0;
    const tick = () => {
      t += 0.022;
      setArFloat(Math.sin(t) * 5);
      f = requestAnimationFrame(tick);
    };
    f = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(f);
  }, []);

  const features = [
    {
      icon: Wand2,
      label: "AI Menu Builder",
      desc: "Generate complete menus with AI in minutes",
      color: "#D97706",
    },
    {
      icon: QrCode,
      label: "QR Instant Ordering",
      desc: "Scan, browse, order, pay — no app needed",
      color: "#B91C1C",
    },
    {
      icon: Camera,
      label: "WebAR Food Preview",
      desc: "See dishes in augmented reality before ordering",
      color: "#7C3AED",
    },
    {
      icon: Building2,
      label: "Multi-Restaurant Mgmt",
      desc: "Run all your locations from one dashboard",
      color: "#059669",
    },
    {
      icon: Users,
      label: "Staff Portals",
      desc: "Reception, kitchen, and manager portals built-in",
      color: "#0369A1",
    },
    {
      icon: BarChart2,
      label: "Real-time Analytics",
      desc: "Revenue, orders, and QR scan insights live",
      color: "#D97706",
    },
  ];

  const steps = [
    "Register & set up your account",
    "Create your restaurant & upload branding",
    "Build your menu with AI assistance",
    "Generate QR codes for tables & items",
    "Staff go live — customers scan & order",
  ];

  const restaurantTypes = [
    "Fine Dining",
    "Casual Dining",
    "Cafe & Bakery",
    "Cloud Kitchen",
    "Food Court",
    "Hotel & Resort",
    "Bar & Lounge",
    "Fast Food",
  ];

  const testimonials = [
    {
      name: "Marco Bellini",
      role: "Owner, Osteria Centrale · Milan",
      quote:
        "HoloPlate transformed our service. AR preview increased AOV by 24%.",
      metric: "+24% AOV",
      initials: "MB",
    },
    {
      name: "Priya Sharma",
      role: "Director, Saffron Group · Dubai",
      quote:
        "We manage 6 locations from one dashboard. QR ordering cut wait times in half.",
      metric: "−50% wait time",
      initials: "PS",
    },
    {
      name: "James Okafor",
      role: "GM, The Rooftop · Lagos",
      quote:
        "Staff learned the reception portal in an hour. Order errors dropped to near zero.",
      metric: "−98% errors",
      initials: "JO",
    },
  ];

  const faqs = [
    {
      q: "How does the AI Menu Builder work?",
      a: "Our AI analyses your cuisine type, location, and preferences to generate complete menus with descriptions, pricing suggestions, nutrition info, and imagery — in seconds.",
    },
    {
      q: "Do customers need to download an app?",
      a: "No. Customers simply scan your QR code with their smartphone camera. The menu opens instantly in their browser — no app download required.",
    },
    {
      q: "How does WebAR food preview work?",
      a: "Dishes with AR enabled show a '3D Preview' button. Customers tap it and point their phone at any surface to see a life-size 3D render of the dish in their environment.",
    },
    {
      q: "Can I manage multiple restaurants?",
      a: "Yes. The Growth plan supports up to 5 restaurants, and Enterprise is unlimited. All managed from a single owner portal with unified analytics.",
    },
    {
      q: "How long does setup take?",
      a: "Most restaurants are live within 2 hours. Sign up, create your restaurant, run the AI Menu Builder, generate QR codes, and you're ready to serve.",
    },
  ];

  const plans = [
    {
      key: "starter",
      label: "Starter",
      price: "$49",
      highlight: false,
      features: [
        "1 restaurant",
        "50 menu items",
        "QR ordering",
        "Basic analytics",
        "Email support",
      ],
      cta: "Start Free Trial",
    },
    {
      key: "growth",
      label: "Growth",
      price: "$99",
      highlight: true,
      features: [
        "Up to 5 restaurants",
        "Unlimited menu items",
        "AI Menu Builder",
        "WebAR previews",
        "Staff portals",
        "Advanced analytics",
        "Priority support",
      ],
      cta: "Start Free Trial",
    },
    {
      key: "enterprise",
      label: "Enterprise",
      price: "Custom",
      highlight: false,
      features: [
        "Unlimited restaurants",
        "All Growth features",
        "White-label option",
        "API access",
        "Dedicated account manager",
        "SLA guarantee",
      ],
      cta: "Contact Sales",
    },
  ] as const;

  const socialProof = [
    { value: "2,400+", label: "Restaurants" },
    { value: "18M+", label: "Orders Processed" },
    { value: "40", label: "Countries" },
    { value: "4.9★", label: "Average Rating" },
  ];

  return (
    <div
      className="min-h-screen bg-white"
      style={{ fontFamily: "Outfit,sans-serif" }}
    >
      <Navbar onPortal={onPortal} />

      {/* HERO */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16 overflow-hidden"
        style={{ background: "#1C1917" }}
      >
        <div
          className="absolute top-1/3 left-1/3 w-[600px] h-[400px] rounded-full blur-[120px] opacity-20 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse, #B91C1C 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute top-2/3 right-1/4 w-[400px] h-[300px] rounded-full blur-[100px] opacity-15 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse, #D97706 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          {/* Left: copy */}
          <div className="flex-1 text-center lg:text-left space-y-6 max-w-xl mx-auto lg:mx-0">
            <motion.div
              {...fadeUp(0.1)}
              className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/80 text-sm px-4 py-2 rounded-full"
            >
              🚀 AI-Powered Restaurant Platform
            </motion.div>
            <motion.h1
              {...fadeUp(0.2)}
              className="text-4xl sm:text-5xl font-bold text-white leading-tight"
            >
              Build Your Restaurant
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #D97706, #F59E0B)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Empire with AI
              </span>
            </motion.h1>
            <motion.p
              {...fadeUp(0.3)}
              className="text-white/60 text-lg leading-relaxed"
            >
              From QR ordering to WebAR menus — HoloPlate gives every restaurant
              the technology once reserved for global chains.
            </motion.p>
            <motion.div
              {...fadeUp(0.4)}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3"
            >
              <button
                onClick={() => onPortal("auth")}
                className="px-7 py-3.5 rounded-2xl font-bold text-white text-sm transition-all hover:scale-105 hover:shadow-xl"
                style={{
                  background: "linear-gradient(135deg, #D97706, #B45309)",
                }}
              >
                Start Free Trial — 14 days free
              </button>
              <button
                onClick={() => onPortal("ar")}
                className="flex items-center gap-2 px-7 py-3.5 rounded-2xl font-bold text-white border border-white/20 hover:bg-white/10 transition-all text-sm"
              >
                <Camera size={15} style={{ color: "#F59E0B" }} />
                Try AR Demo
              </button>
            </motion.div>
            <motion.div
              {...fadeUp(0.5)}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-5 pt-2"
            >
              {socialProof.map(({ value, label }, i) => (
                <React.Fragment key={label}>
                  {i > 0 && (
                    <span className="text-white/20 hidden sm:block">|</span>
                  )}
                  <div className="text-center lg:text-left">
                    <div className="text-white font-bold text-base">
                      {value}
                    </div>
                    <div className="text-white/40 text-xs">{label}</div>
                  </div>
                </React.Fragment>
              ))}
            </motion.div>
          </div>

          {/* Right: Phone mockup with real 3D model-viewer */}
          <motion.div
            {...fadeUp(0.35)}
            className="flex-shrink-0 relative cursor-pointer"
            onClick={() => onPortal("ar")}
          >
            <div
              style={{
                transform: "rotateY(-8deg) rotateX(3deg)",
                perspective: "1000px",
              }}
            >
              {/* Phone frame */}
              <div
                className="relative w-52 h-[400px] rounded-[2.5rem] overflow-hidden shadow-2xl select-none"
                style={{
                  background: "#0A0908",
                  border: "6px solid #2A2520",
                  boxShadow:
                    "0 40px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04)",
                }}
              >
                {/* Notch */}
                <div
                  className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-5 rounded-full z-20"
                  style={{ background: "#0A0908" }}
                />
                {/* Screen — 3D model fills the phone */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(135deg, #1A1410 0%, #0D0B08 100%)",
                  }}
                >
                  {/* Ambient glow */}
                  <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-44 rounded-full blur-[45px] opacity-30 pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(ellipse, #D97706, transparent 70%)",
                    }}
                  />
                  {/* model-viewer inside phone */}
                  <div
                    className="absolute inset-0"
                    style={{ pointerEvents: "none" }}
                  >
                    <model-viewer
                      src="/sample.glb"
                      alt="Food dish 3D model preview"
                      auto-rotate
                      auto-rotate-delay={0}
                      rotation-per-second="30deg"
                      camera-controls={false as any}
                      shadow-intensity="0.8"
                      exposure="1.2"
                      style={
                        {
                          width: "100%",
                          height: "100%",
                          background: "transparent",
                          "--poster-color": "transparent",
                        } as React.CSSProperties
                      }
                    />
                  </div>
                  {/* Corner scan brackets */}
                  <div className="absolute inset-7 pointer-events-none">
                    <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-amber-400 opacity-70 rounded-tl" />
                    <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-amber-400 opacity-70 rounded-tr" />
                    <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-amber-400 opacity-70 rounded-bl" />
                    <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-amber-400 opacity-70 rounded-br" />
                  </div>
                  {/* AR Live badge */}
                  <div className="absolute top-8 left-3 flex items-center gap-1 bg-black/60 backdrop-blur-sm rounded-full px-2 py-1 border border-white/10 pointer-events-none">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-white text-[10px] font-medium">
                      3D Live
                    </span>
                  </div>
                  {/* Dish info bar */}
                  <div className="absolute bottom-6 left-3 right-3 bg-black/70 backdrop-blur-sm rounded-xl px-3 py-2 border border-white/10 pointer-events-none">
                    <div className="text-white text-xs font-bold">
                      "Rice & Curry Plate"
                    </div>
                    <div className="text-amber-400 text-xs font-semibold">
                      $18.00 · Tap to try AR
                    </div>
                  </div>
                </div>
              </div>
              {/* Play button overlay */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{
                    background: "rgba(217,119,6,0.85)",
                    boxShadow: "0 0 30px rgba(217,119,6,0.4)",
                  }}
                >
                  <Play size={18} className="fill-white text-white ml-0.5" />
                </div>
              </div>
            </div>
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-white/30 text-xs whitespace-nowrap flex items-center gap-1">
              <Smartphone size={11} /> Tap to experience full AR
            </div>
            {/* Glow behind phone */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 rounded-full blur-[60px] opacity-12 -z-10"
              style={{ background: "#D97706" }}
            />
          </motion.div>
        </div>

        <div
          className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
          style={{
            background: "linear-gradient(to bottom, transparent, #ffffff)",
          }}
        />
      </section>

      {/* PLATFORM PILLARS */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeUp(0)} className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Everything you need, nothing you don't
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              HoloPlate is the complete operating system for modern restaurants.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Wand2,
                label: "AI Menu Builder",
                desc: "Generate complete menus with AI",
                color: "#D97706",
              },
              {
                icon: QrCode,
                label: "QR Instant Ordering",
                desc: "Scan, browse, order, pay — no app needed",
                color: "#B91C1C",
              },
              {
                icon: Camera,
                label: "WebAR Food Preview",
                desc: "See dishes in augmented reality before ordering",
                color: "#7C3AED",
              },
            ].map(({ icon: Icon, label, desc, color }, i) => (
              <motion.div
                key={label}
                {...fadeUp(i * 0.1)}
                className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-md transition-shadow"
              >
                <div
                  className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center"
                  style={{ background: `${color}15` }}
                >
                  <Icon size={26} style={{ color }} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{label}</h3>
                <p className="text-sm text-gray-500">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeUp(0)} className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Packed with features that scale with you
            </h2>
            <p className="text-gray-500">
              Every tool a restaurant group needs, from day one to expansion.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map(({ icon: Icon, label, desc, color }, i) => (
              <motion.div
                key={label}
                {...fadeUp(i * 0.08)}
                className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all group"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-all"
                  style={{ background: `${color}15` }}
                >
                  <Icon size={22} style={{ color }} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{label}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeUp(0)} className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gray-100 text-gray-600 text-xs font-semibold px-4 py-2 rounded-full mb-4">
              <Boxes size={13} />
              Two powerful products
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Choose the right tool for your restaurant
            </h2>
            <p className="text-gray-500 max-w-lg mx-auto">
              Whether you need a full operations system or just a stunning
              digital menu, we have you covered.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6">
            {/* RMS */}
            <motion.div
              {...fadeUp(0.1)}
              className="rounded-3xl border-2 border-gray-100 p-8 hover:border-red-200 hover:shadow-xl transition-all group"
            >
              <div className="flex items-start justify-between mb-5">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{ background: "rgba(185,28,28,0.08)" }}
                >
                  <Crown size={28} style={{ color: "#B91C1C" }} />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">$99</div>
                  <div className="text-gray-400 text-xs">/month</div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Restaurant Management System
              </h3>
              <p className="text-gray-500 text-sm mb-5 leading-relaxed">
                Complete end-to-end operations — QR ordering, payments, kitchen
                display, table management, staff portals. The complete
                restaurant OS.
              </p>
              <div className="space-y-2 mb-6">
                {[
                  "QR code ordering for dine-in & takeaway",
                  "Reception & table management",
                  "Kitchen display system (KDS)",
                  "Integrated payment processing",
                  "Manager, reception & kitchen portals",
                  "Customer ordering & loyalty portal",
                  "Full revenue & order analytics",
                ].map((f) => (
                  <div
                    key={f}
                    className="flex items-center gap-2.5 text-sm text-gray-700"
                  >
                    <CheckCircle
                      size={14}
                      style={{ color: "#B91C1C" }}
                      className="flex-shrink-0"
                    />
                    {f}
                  </div>
                ))}
              </div>
              <button
                onClick={() => onPortal("auth")}
                className="w-full py-3 rounded-xl font-bold text-sm transition-all border-2 border-red-700 text-red-700 group-hover:bg-red-700 group-hover:text-white"
              >
                Start with RMS — Free 14 days
              </button>
            </motion.div>

            {/* AIB */}
            <motion.div
              {...fadeUp(0.2)}
              className="rounded-3xl border-2 border-amber-200 p-8 hover:border-amber-400 hover:shadow-xl transition-all group relative"
              style={{
                background: "linear-gradient(145deg, #FFFDF8, #FFF9EE)",
              }}
            >
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-500 text-white text-xs font-bold px-4 py-1.5 rounded-full">
                Most Popular
              </div>
              <div className="flex items-start justify-between mb-5">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{ background: "rgba(217,119,6,0.1)" }}
                >
                  <Wand2 size={28} style={{ color: "#D97706" }} />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">$49</div>
                  <div className="text-gray-400 text-xs">/month</div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                AI Menu Builder
              </h3>
              <p className="text-gray-500 text-sm mb-5 leading-relaxed">
                Build a stunning digital menu with AI. Generate QR codes, enable
                WebAR food previews, and share your menu online. No ordering
                system required.
              </p>
              <div className="space-y-2 mb-6">
                {[
                  "AI-generated menu descriptions & pricing",
                  "WebAR 3D food previews per dish",
                  "QR code generator & manager",
                  "Public online menu page with custom URL",
                  "Menu analytics & QR scan tracking",
                  "Browse-only customer experience",
                  "Can be combined with RMS",
                ].map((f) => (
                  <div
                    key={f}
                    className="flex items-center gap-2.5 text-sm text-gray-700"
                  >
                    <CheckCircle
                      size={14}
                      style={{ color: "#D97706" }}
                      className="flex-shrink-0"
                    />
                    {f}
                  </div>
                ))}
              </div>
              <button
                onClick={() => onPortal("auth")}
                className="w-full py-3 rounded-xl font-bold text-sm text-white transition-all hover:opacity-90"
                style={{
                  background: "linear-gradient(135deg, #D97706, #B45309)",
                }}
              >
                Start with AI Builder — Free 14 days
              </button>
            </motion.div>
          </div>
          <motion.p
            {...fadeUp(0.3)}
            className="text-center text-gray-400 text-sm mt-5"
          >
            Not sure?{" "}
            <button
              onClick={() => onPortal("auth")}
              className="text-amber-600 font-semibold hover:underline"
            >
              Create an account
            </button>{" "}
            and choose after — or use both products together.
          </motion.p>
        </div>
      </section>

      {/* WORKFLOW */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeUp(0)} className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Up and running in hours, not weeks
            </h2>
            <p className="text-gray-500">
              From sign-up to serving customers in five simple steps.
            </p>
          </motion.div>
          <div className="relative">
            <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-red-200 via-amber-200 to-emerald-200" />
            <div className="grid md:grid-cols-5 gap-5">
              {[
                {
                  n: 1,
                  icon: UserCheck,
                  label: "Register",
                  desc: "Create your restaurant account in 60 seconds",
                  color: "#B91C1C",
                  bg: "rgba(185,28,28,0.1)",
                },
                {
                  n: 2,
                  icon: Boxes,
                  label: "Choose Product",
                  desc: "Pick RMS for full ops or AI Builder for digital menus",
                  color: "#D97706",
                  bg: "rgba(217,119,6,0.1)",
                },
                {
                  n: 3,
                  icon: Wand2,
                  label: "Build Menu",
                  desc: "AI generates your menu with descriptions and imagery",
                  color: "#7C3AED",
                  bg: "rgba(124,58,237,0.1)",
                },
                {
                  n: 4,
                  icon: QrCode,
                  label: "Generate QR",
                  desc: "Create QR codes for tables, items, and your public menu",
                  color: "#0369A1",
                  bg: "rgba(3,105,161,0.1)",
                },
                {
                  n: 5,
                  icon: Zap,
                  label: "Go Live",
                  desc: "Share your menu or start accepting orders instantly",
                  color: "#059669",
                  bg: "rgba(5,150,105,0.1)",
                },
              ].map(({ n, icon: Icon, label, desc, color, bg }, i) => (
                <motion.div
                  key={n}
                  {...fadeUp(i * 0.1)}
                  className="flex flex-col items-center text-center"
                >
                  <div className="relative mb-4">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-md"
                      style={{
                        background: bg,
                        border: `1.5px solid ${color}20`,
                      }}
                    >
                      <Icon size={24} style={{ color }} />
                    </div>
                    <div
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold shadow"
                      style={{ background: color }}
                    >
                      {n}
                    </div>
                  </div>
                  <div className="font-bold text-gray-900 mb-1.5">{label}</div>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
          <motion.div {...fadeUp(0.6)} className="text-center mt-10">
            <button
              onClick={() => onPortal("auth")}
              className="px-8 py-3.5 rounded-2xl font-bold text-white text-sm transition-all hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #D97706, #B45309)",
              }}
            >
              Get Started Free
            </button>
          </motion.div>
        </div>
      </section>

      {/* RESTAURANT TYPES */}
      <section className="py-16 px-6 bg-gray-50 overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeUp(0)} className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Built for every type of restaurant
            </h2>
          </motion.div>
          <div className="flex flex-wrap justify-center gap-3">
            {restaurantTypes.map((type) => (
              <div
                key={type}
                className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm text-gray-700 font-medium hover:border-amber-400 hover:text-amber-700 transition-all cursor-default"
              >
                {type}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeUp(0)} className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Simple, transparent pricing
            </h2>
            <p className="text-gray-500">
              Start free for 14 days. No credit card required.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map(
              ({ key, label, price, highlight, features: fs, cta }, i) => (
                <motion.div
                  key={key}
                  {...fadeUp(i * 0.1)}
                  className={`bg-white rounded-2xl border-2 p-6 relative flex flex-col ${highlight ? "border-amber-400 shadow-xl shadow-amber-100" : "border-gray-100"}`}
                >
                  {highlight && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-500 text-white text-xs font-bold px-4 py-1 rounded-full">
                      Most Popular
                    </div>
                  )}
                  <div className="font-bold text-gray-900 text-lg">{label}</div>
                  <div className="mt-3 mb-5">
                    <span className="text-4xl font-bold text-gray-900">
                      {price}
                    </span>
                    {key !== "enterprise" && (
                      <span className="text-gray-400">/mo</span>
                    )}
                  </div>
                  <ul className="space-y-2.5 mb-8 flex-1">
                    {fs.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2.5 text-sm text-gray-600"
                      >
                        <Check
                          size={15}
                          className="text-emerald-500 mt-0.5 flex-shrink-0"
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => onPortal("auth")}
                    className={`w-full py-3 rounded-xl font-bold text-sm transition-all ${highlight ? "text-white hover:opacity-90" : "border border-gray-200 text-gray-700 hover:bg-gray-50"}`}
                    style={
                      highlight
                        ? {
                            background:
                              "linear-gradient(135deg, #D97706, #B45309)",
                          }
                        : undefined
                    }
                  >
                    {cta}
                  </button>
                </motion.div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeUp(0)} className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Loved by restaurants worldwide
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map(({ name, role, quote, metric, initials }, i) => (
              <motion.div
                key={name}
                {...fadeUp(i * 0.1)}
                className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-sm">
                    {initials}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">
                      {name}
                    </div>
                    <div className="text-xs text-gray-400">{role}</div>
                  </div>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  "{quote}"
                </p>
                <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1.5 rounded-full">
                  <TrendingUp size={11} />
                  {metric}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-2xl mx-auto">
          <motion.div {...fadeUp(0)} className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Frequently asked questions
            </h2>
          </motion.div>
          <div className="space-y-3">
            {faqs.map(({ q, a }, i) => (
              <motion.div
                key={i}
                {...fadeUp(i * 0.07)}
                className="border border-gray-100 rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 text-sm pr-4">
                    {q}
                  </span>
                  {faqOpen === i ? (
                    <ChevronUp
                      size={16}
                      className="text-gray-400 flex-shrink-0"
                    />
                  ) : (
                    <ChevronDown
                      size={16}
                      className="text-gray-400 flex-shrink-0"
                    />
                  )}
                </button>
                <AnimatePresence>
                  {faqOpen === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-4 text-sm text-gray-500 leading-relaxed">
                        {a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 px-6" style={{ background: "#1C1917" }}>
        <div className="max-w-2xl mx-auto text-center">
          <div className="absolute inset-0 pointer-events-none" />
          <motion.h2
            {...fadeUp(0)}
            className="text-4xl font-bold text-white mb-4"
          >
            Ready to transform your restaurant?
          </motion.h2>
          <motion.p {...fadeUp(0.1)} className="text-white/60 mb-8">
            Join 2,400+ restaurants already running on HoloPlate.
          </motion.p>
          <motion.button
            {...fadeUp(0.2)}
            onClick={() => onPortal("auth")}
            className="px-10 py-4 rounded-2xl font-bold text-white text-base transition-all hover:scale-105 hover:shadow-2xl"
            style={{ background: "linear-gradient(135deg, #D97706, #B45309)" }}
          >
            Start Your Free 14-Day Trial
          </motion.button>
          <motion.p {...fadeUp(0.3)} className="text-white/30 text-sm mt-4">
            No credit card required · Cancel anytime
          </motion.p>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#111" }} className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <ImageWithFallback
                  src={logoSrc}
                  alt="HoloPlate"
                  className="w-8 h-8 rounded-xl object-cover"
                />
                <span className="text-white font-bold text-lg">HoloPlate</span>
              </div>
              <p className="text-white/30 text-sm leading-relaxed">
                The AI-powered restaurant platform for the modern era.
              </p>
            </div>
            {[
              {
                title: "Product",
                links: [
                  "Features",
                  "Pricing",
                  "AI Builder",
                  "QR Manager",
                  "Analytics",
                ],
              },
              {
                title: "Company",
                links: ["About", "Blog", "Careers", "Press"],
              },
              { title: "Legal", links: ["Privacy", "Terms", "GDPR"] },
            ].map(({ title, links }) => (
              <div key={title}>
                <div className="text-white/60 font-semibold text-sm mb-4">
                  {title}
                </div>
                <ul className="space-y-2.5">
                  {links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="text-white/30 text-sm hover:text-white/60 transition-colors"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-white/20 text-xs">
              © 2025 HoloPlate. All rights reserved.
            </div>
            <div className="text-white/20 text-xs">
              Made with ❤️ for restaurants worldwide
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ROOT
// ═══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [portal, setPortal] = useState<Portal>("landing");
  const [activeRestaurant, setActiveRestaurant] = useState<Restaurant | null>(
    null,
  );
  const [product, setProduct] = useState<ProductType>(null);
  const [arReturnPortal, setArReturnPortal] = useState<Portal>("landing");
  const [arItem, setArItem] = useState<AIBuilderItem | null>(null);

  const goPortal = (p: Portal) => setPortal(p);
  const launchAR = (returnTo: Portal, item?: AIBuilderItem) => {
    if (item) setArItem(item);
    setArReturnPortal(returnTo);
    setPortal("ar");
  };

  return (
    <div className="size-full">
      <AnimatePresence mode="wait">
        {portal === "landing" && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <LandingPage onPortal={goPortal} />
          </motion.div>
        )}
        {portal === "auth" && (
          <motion.div
            key="auth"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <AuthPage
              onPortal={goPortal}
              onEnter={(p) => {
                setProduct(p);
              }}
            />
          </motion.div>
        )}
        {portal === "owner" && (
          <motion.div
            key="owner"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            <OwnerPortal
              onBack={() => setPortal("landing")}
              onLaunchRestaurant={(r) => {
                setActiveRestaurant(r);
                setPortal("restaurant");
              }}
              onLaunchCustomer={() => setPortal("customer")}
              product={product}
              onLaunchAR={(item) => launchAR("owner", item)}
            />
          </motion.div>
        )}
        {portal === "restaurant" && (
          <motion.div
            key="restaurant"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            <RestaurantDashboard
              restaurant={activeRestaurant}
              onBack={() => setPortal("owner")}
              onLaunchAR={(item) => launchAR("restaurant", item)}
            />
          </motion.div>
        )}
        {portal === "customer" && (
          <motion.div
            key="customer"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            <CustomerPortal
              onBack={() => setPortal("landing")}
              onAR={() => launchAR("customer")}
            />
          </motion.div>
        )}
        {portal === "admin" && (
          <motion.div
            key="admin"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            <AdminPortal onBack={() => setPortal("landing")} />
          </motion.div>
        )}
        {portal === "ar" && (
          <motion.div
            key="ar"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <ARPage
              onBack={() => setPortal(arReturnPortal)}
              onSignUp={() => setPortal("auth")}
              item={arItem}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
