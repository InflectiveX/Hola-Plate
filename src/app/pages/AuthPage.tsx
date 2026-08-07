// @ts-nocheck
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import "@google/model-viewer";
import { Portal, ProductType, AuthView } from "../types";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import logoSrc from "@/imports/image.png";
import {
  Heart,
  Building2,
  Wand2,
  ShieldCheck,
  ChevronLeft,
  ArrowRight,
  Star,
  Bell,
  User,
  Mail,
  EyeOff,
  Eye,
  Loader2,
  Receipt,
  ChefHat,
  Table2,
  BarChart2,
  QrCode,
  Camera,
  Sparkles,
  Fingerprint,
  Globe,
  Lock,
  CheckCircle,
  Crown,
  Check,
} from "lucide-react";

export function AuthPage({
  onPortal,
  onEnter,
}: Readonly<{
  onPortal: (p: Portal) => void;
  onEnter: (product: ProductType) => void;
}>) {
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
      desc: "Manage your restaurant end-to-end ΓÇö from QR ordering and kitchen displays to staff, payments, and analytics.",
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
      desc: "Restricted access for HoloPlate staff ΓÇö manage restaurants, billing, users, and platform health.",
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
                  Enter Portal ΓåÆ
                </div>
              </motion.div>
            ),
          )}
        </div>
      </div>
    </div>
  );
}

// ΓöÇΓöÇ 1. Customer Login ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇ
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
      {/* Left ΓÇö warm food photography hero */}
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
              Browse menus, track your orders, and earn loyalty points ΓÇö all
              in one place.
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

      {/* Right ΓÇö form */}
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
                  ? "Please waitΓÇª"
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

// ΓöÇΓöÇ 2. Restaurant Management Login ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇ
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
      {/* Left ΓÇö pro dashboard hero */}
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
                  HoloPlate RMS ΓÇö Dashboard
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
                    "Table 4 ΓÇö Wagyu Burger ├ù 2",
                    "Table 7 ΓÇö Salmon Sashimi",
                    "Bar ΓÇö Cocktail Set",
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
              real-time analytics ΓÇö all in one.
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

      {/* Right ΓÇö form */}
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
                  ? "Please waitΓÇª"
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

// ΓöÇΓöÇ 3. AI Menu Builder Login ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇ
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
      {/* Left ΓÇö futuristic gradient hero */}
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
                desc: "Describe your dish ΓÇö AI writes the perfect menu copy",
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
              on every table ΓÇö instantly.
            </p>
            <div className="flex items-center gap-4">
              {[
                { v: "10k+", l: "Menus created" },
                { v: "500k+", l: "AR previews" },
                { v: "4.9Γÿà", l: "Rated" },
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

      {/* Right ΓÇö form */}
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
                  ? "Please waitΓÇª"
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

// ΓöÇΓöÇ 4. Platform Admin Login ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇ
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
      {/* Left ΓÇö dark enterprise hero */}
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

      {/* Right ΓÇö form (dark) */}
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
                        placeholder="ΓÇóΓÇóΓÇóΓÇóΓÇóΓÇóΓÇóΓÇóΓÇóΓÇó"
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
                {loading ? "VerifyingΓÇª" : "Administrator Login"}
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

// ΓöÇΓöÇ Product Selection (post-register) ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇ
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
              Full end-to-end restaurant operations ΓÇö QR ordering, kitchen,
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

// ΓöÇΓöÇ AuthPage orchestrator ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇ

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

// ΓöÇΓöÇ Shared logo bar ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇ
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

// ΓöÇΓöÇ Portal Selection Hub ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇ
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

// ΓöÇΓöÇ Shared input ΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇΓöÇ
