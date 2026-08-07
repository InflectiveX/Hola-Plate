export type Portal =
  | "landing"
  | "auth"
  | "ar"
  | "aib"
  | "rms"
  | "customer"
  | "admin";
export type ProductType = "rms" | "aib" | null;

export interface MenuItem {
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
export interface CartItem extends MenuItem {
  quantity: number;
}
export interface Order {
  id: string;
  tableNo: number;
  items: CartItem[];
  status: string;
  total: number;
  time: string;
  customer?: string;
  isPaid?: boolean;
}
export interface Table {
  id: number;
  seats: number;
  status: "available" | "occupied" | "reserved" | "cleaning";
  customer?: string;
  order?: string;
  since?: string;
}
export interface Restaurant {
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
export interface StaffMember {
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
/** 3D assets backing a dish. `glb` drives the web viewer, `usdz` iOS Quick Look AR. */
export interface FoodModel {
  glb: string;
  usdz?: string;
}

export interface AIBuilderItem {
  id: string;
  name: string;
  category: string;
  cuisine: string;
  /** Owning restaurant — see MOCK_RESTAURANTS. Drives the public menu at /menu/:restaurantId. */
  restaurantId: string;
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
export type AuthView = "portal-select" | "customer-login" | "rms-login" | "aib-login" | "platform-admin-login" | "product-select";

export interface MenuCard { id: number; name: string; description: string; price: number; category: string; image?: string; rating?: number; }
