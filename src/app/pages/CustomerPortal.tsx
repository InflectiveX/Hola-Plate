// @ts-nocheck
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import "@google/model-viewer";
import logoSrc from "@/imports/image.png";
import { CreditCard, Check, X, Plus, Minus, Search, LogOut, User, ChevronRight, Lock, Award, Mail, ArrowLeft, Utensils, ClipboardList, Banknote, CheckCircle, Smartphone, ShoppingCart, Heart, Flame, Camera, Star, Clock, ChevronDown, ChevronUp, ShoppingBag, Trash2, MapPin } from 'lucide-react';
import { MenuItem, CartItem, AIBuilderItem } from "../types";
import { CATEGORIES, MENU_ITEMS, AI_BUILDER_ITEMS, FOOD_MODELS } from "../data";

export function CustomerPortal({
  onBack,
  onAR,
}: {
  onBack?: () => void;
  onAR?: (item: MenuItem | AIBuilderItem) => void;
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

  // Show only AI_BUILDER_ITEMS that:
  // 1. Have a 3D model in FOOD_MODELS registry
  // 2. Are published
  // 3. Match category and search filters
  const filtered = AI_BUILDER_ITEMS.filter(
    (i) =>
      FOOD_MODELS[i.name] &&
      i.status === "published" &&
      (category === "All" || i.category === category) &&
      (i.name.toLowerCase().includes(search.toLowerCase()) ||
        i.description.toLowerCase().includes(search.toLowerCase())),
  );

  const cartTotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  const addToCart = (item: MenuItem | AIBuilderItem) =>
    setCart((p) => {
      const ex = p.find((c) => c.id === item.id);
      return ex
        ? p.map((c) =>
            c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c,
          )
        : [...p, { ...item, quantity: 1 } as CartItem];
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
                    onAR={() => onAR?.(item)}
                    fav={favs.includes(item.id as any)}
                    onFav={(id) =>
                      setFavs((p) =>
                        p.includes(id as number) ? p.filter((f) => f !== id) : [...p, id as number],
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


function MenuCard({
  item,
  onAdd,
  onAR,
  fav,
  onFav,
}: {
  item: MenuItem | AIBuilderItem;
  onAdd: (i: MenuItem | AIBuilderItem) => void;
  onAR: (i: MenuItem | AIBuilderItem) => void;
  fav: boolean;
  onFav: (id: number | string) => void;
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
        {("hasAR" in item ? item.hasAR : item.arModel) && (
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

// ΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉ
// CUSTOMER PORTAL
// ΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉ
