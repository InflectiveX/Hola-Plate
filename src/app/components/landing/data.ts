import {
  BarChart2,
  Camera,
  Crown,
  QrCode,
  UserCheck,
  Wand2,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type HeroDish = {
  id: string;
  name: string;
  price: string;
  src: string;
  /** model-viewer camera-orbit, tuned per model (fallback dish only) */
  orbit?: string;
  /** glTF nodes to hide, e.g. the side of fries in the burger file */
  hideNodes?: string[];
};

/** Hero centrepiece: a layered burger that spreads apart and stacks back up. */
export const heroBurger: HeroDish = {
  id: "burger",
  name: "Double Cheeseburger",
  price: "LKR 2,450",
  src: "/models/burger.glb",
  hideNodes: ["Cube.016"],
};

/** Shown with model-viewer if the burger cannot be loaded. */
export const heroFallback: HeroDish = { id: "tart", name: "Yuzu Tart", price: "LKR 1,250", src: "/Yuzu Tart.glb", orbit: "0deg 72deg 105%" };

/**
 * Credits for third-party 3D models shown on the page (rendered in the footer).
 * TODO: public/models/burger.glb is "Photoreal Hamburger procedural and baked fast
 * food" from CGTrader — add its author, page URL and licence once confirmed.
 */
export const modelCredits: { work: string; author: string; url: string; license: string; licenseUrl: string }[] = [];

export type Feature = { icon: LucideIcon; label: string; desc: string };

export type FeatureVisualId = "ai-menu" | "qr" | "ar" | "analytics";
export type FeatureTone = "red" | "bone" | "photo" | "ink" | "amber";

export type GalleryFeature = Feature & { id: FeatureVisualId; tone: FeatureTone };

export const features: GalleryFeature[] = [
  { id: "ai-menu", tone: "red", icon: Wand2, label: "AI Menu Builder", desc: "Generate complete menus — descriptions, pricing and imagery — in minutes." },
  { id: "qr", tone: "bone", icon: QrCode, label: "QR Menu", desc: "Scan and browse. No app download, no printed menus." },
  { id: "ar", tone: "photo", icon: Camera, label: "WebAR Food Preview", desc: "Guests see a life-size 3D dish on their table before they order it." },
  { id: "analytics", tone: "amber", icon: BarChart2, label: "Menu Analytics", desc: "See QR scans and which dishes guests like most." },
];

export const arCardPhoto =
  "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&h=1100&fit=crop&auto=format";

export const steps: Feature[] = [
  { icon: UserCheck, label: "Register", desc: "Create your restaurant account in 60 seconds." },
  { icon: Wand2, label: "Build menu", desc: "AI writes descriptions, suggests pricing and adds imagery." },
  { icon: QrCode, label: "Generate QR", desc: "Codes for tables, single items and your public menu." },
  { icon: Zap, label: "Go live", desc: "Share your menu with guests instantly." },
];

export const restaurantTypes = [
  "Fine Dining", "Casual Dining", "Cafe & Bakery", "Cloud Kitchen",
  "Food Court", "Hotel & Resort", "Bar & Lounge", "Fast Food",
];

export type Testimonial = { name: string; role: string; quote: string; metric: string; initials: string };

export const testimonials: Testimonial[] = [
  { name: "Marco Bellini", role: "Owner, Osteria Centrale · Milan", quote: "HoloPlate transformed our service. AR preview increased AOV by 24%.", metric: "+24% AOV", initials: "MB" },
  { name: "Priya Sharma", role: "Director, Saffron Group · Dubai", quote: "We manage 6 locations from one dashboard. QR ordering cut wait times in half.", metric: "−50% wait time", initials: "PS" },
  { name: "James Okafor", role: "GM, The Rooftop · Lagos", quote: "Staff learned the reception portal in an hour. Order errors dropped to near zero.", metric: "−98% errors", initials: "JO" },
];

export const faqs = [
  { q: "How does the AI Menu Builder work?", a: "Our AI analyses your cuisine type, location, and preferences to generate complete menus with descriptions, pricing suggestions, nutrition info, and imagery — in seconds." },
  { q: "Do customers need to download an app?", a: "No. Customers simply scan your QR code with their smartphone camera. The menu opens instantly in their browser — no app download required." },
  { q: "How does WebAR food preview work?", a: "Dishes with AR enabled show a '3D Preview' button. Customers tap it and point their phone at any surface to see a life-size 3D render of the dish in their environment." },
  { q: "Can I manage multiple restaurants?", a: "Yes. Each restaurant is paid for once, with no monthly fee, and we give one quote for a group of restaurants." },
  { q: "Is there a monthly fee?", a: "No. You pay once, per dish or per restaurant, and your first 5 dishes in 3D are free." },
  { q: "How long does setup take?", a: "Most restaurants are live within 2 hours. Sign up, create your restaurant, run the AI Menu Builder, generate QR codes, and you're ready to serve." },
];

export type Plan = {
  key: string;
  label: string;
  /** Headline in place of a price: prices are quoted, not listed. */
  price: string;
  /** How it's paid, shown under the headline. */
  note: string;
  highlight: boolean;
  features: string[];
  cta: string;
};

export const plans: Plan[] = [
  { key: "dish", label: "Per dish", price: "5 free", note: "Then a one-time price for each dish", highlight: false, features: ["Your dish made into a 3D model", "Guests place it on their table in AR", "Shown on your QR menu", "No monthly fee"], cta: "Get 5 dishes free" },
  { key: "restaurant", label: "Per restaurant", price: "One-time", note: "One payment for the whole restaurant", highlight: true, features: ["Digital menu with photos and 3D", "QR codes for your tables", "Public menu page", "Menu and QR-scan analytics", "No monthly fee"], cta: "Get a quote" },
];

export type Product = {
  icon: LucideIcon;
  name: string;
  tag: string;
  price: string;
  desc: string;
  list: string[];
  cta: string;
  dark: boolean;
  /** Not on sale yet: no price, button disabled. */
  soon?: boolean;
};

export const products: Product[] = [
  {
    icon: Wand2,
    name: "AI Menu Builder",
    tag: "AIB",
    price: "One-time",
    desc: "A stunning digital menu built by AI, with QR codes, WebAR previews and a public menu page.",
    list: ["AI descriptions & pricing", "WebAR 3D previews per dish", "QR code generator & manager", "Public menu with custom URL", "Menu & QR-scan analytics", "No ordering system needed"],
    cta: "Start with AI Builder",
    dark: true,
  },
  {
    icon: Crown,
    name: "Restaurant Management System",
    tag: "RMS",
    price: "Soon",
    desc: "End-to-end operations — QR ordering, payments, kitchen display, table management and staff portals.",
    list: ["QR ordering for dine-in & takeaway", "Reception & table management", "Kitchen display system", "Integrated payments", "Manager, reception & kitchen portals", "Full revenue & order analytics"],
    cta: "Coming soon",
    dark: false,
    soon: true,
  },
];

export const platformStats = [
  { top: "AI menu", big: "60s", variant: "light" as const },
  { top: "WebAR", big: "3D", variant: "red" as const },
  { top: "Apps needed", big: "0", variant: "dark" as const },
];

export const dishPhotos = [
  { src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&h=620&fit=crop&auto=format", alt: "Plated pizza" },
  { src: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500&h=620&fit=crop&auto=format", alt: "Bowl of soup" },
  { src: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&h=620&fit=crop&auto=format", alt: "Salad and grilled dish" },
  { src: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=500&h=620&fit=crop&auto=format", alt: "Steak dinner" },
];

/** In-page sections; ids are set on the matching organisms. */
export const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "For Restaurants", href: "#for-restaurants" },
];
