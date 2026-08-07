import React from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { Heart, Building2, Wand2, ShieldCheck, ChevronLeft, ArrowRight } from "lucide-react";
import { AuthLogo } from "../atoms/AuthLogo";

const PORTALS = [
  {
    path: "/auth/customer",
    label: "Customer Portal",
    tagline: "Dine, order, and earn rewards",
    desc: "Sign in to browse menus, track your orders, and collect loyalty points at your favourite restaurants.",
    accent: "#F59E0B",
    bg: "from-amber-50 to-orange-50",
    border: "border-amber-200 hover:border-amber-400",
    iconBg: "rgba(245,158,11,0.12)",
    icon: Heart,
    features: ["Browse digital menus", "Track orders", "Loyalty rewards", "Continue as guest"],
  },
  {
    path: "/auth/rms",
    label: "Restaurant Management",
    tagline: "Full operations command centre",
    desc: "Manage your restaurant end-to-end — from QR ordering and kitchen displays to staff, payments, and analytics.",
    accent: "#B91C1C",
    bg: "from-red-50 to-rose-50",
    border: "border-red-200 hover:border-red-400",
    iconBg: "rgba(185,28,28,0.1)",
    icon: Building2,
    features: ["QR ordering system", "Kitchen display", "Table management", "Analytics"],
  },
  {
    path: "/auth/aib",
    label: "AI Menu Builder",
    tagline: "Beautiful menus in minutes",
    desc: "Create stunning AI-powered digital menus with WebAR previews, QR codes, and instant online publishing.",
    accent: "#7C3AED",
    bg: "from-violet-50 to-purple-50",
    border: "border-violet-200 hover:border-violet-400",
    iconBg: "rgba(124,58,237,0.1)",
    icon: Wand2,
    features: ["AI recipe generation", "WebAR food preview", "QR code generator", "Instant publish"],
  },
  {
    path: "/auth/admin",
    label: "Platform Administrator",
    tagline: "Internal HoloPlate console",
    desc: "Restricted access for HoloPlate staff — manage restaurants, billing, users, and platform health.",
    accent: "#0F172A",
    bg: "from-slate-100 to-gray-100",
    border: "border-slate-300 hover:border-slate-500",
    iconBg: "rgba(15,23,42,0.08)",
    icon: ShieldCheck,
    features: ["Restaurant management", "Subscription control", "User oversight", "Security monitoring"],
  },
];

/** Organism: portal picker — the entry screen at /auth. */
export function PortalSelectPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col" style={{ fontFamily: "Outfit,sans-serif", background: "#FAFAF9" }}>
      <div className="flex items-center justify-between px-8 py-5 border-b border-gray-100 bg-white">
        <AuthLogo onHome={() => navigate("/")} />
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-700 transition-colors"
        >
          <ChevronLeft size={15} /> Back to website
        </button>
      </div>

      <div className="text-center px-6 pt-12 pb-10">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">
            <div className="w-4 h-px bg-gray-300" />
            Choose your portal
            <div className="w-4 h-px bg-gray-300" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">Where are you signing in?</h1>
          <p className="text-gray-400 text-base max-w-md mx-auto leading-relaxed">
            Each HoloPlate product has its own dedicated experience. Select the portal that matches your role.
          </p>
        </motion.div>
      </div>

      <div className="flex-1 px-6 pb-12 max-w-5xl mx-auto w-full">
        <div className="grid sm:grid-cols-2 gap-4">
          {PORTALS.map(({ path, label, tagline, desc, accent, bg, border, iconBg, icon: Icon, features }, i) => (
            <motion.div
              key={path}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.07 }}
              onClick={() => navigate(path)}
              className={`group cursor-pointer rounded-2xl border-2 ${border} bg-gradient-to-br ${bg} p-6 flex flex-col transition-all hover:-translate-y-1 hover:shadow-xl`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: iconBg }}>
                  <Icon size={22} style={{ color: accent }} />
                </div>
                <div
                  className="w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all"
                  style={{ borderColor: accent + "40" }}
                >
                  <ArrowRight size={13} style={{ color: accent }} />
                </div>
              </div>
              <div className="font-bold text-gray-900 text-lg leading-tight mb-0.5">{label}</div>
              <div className="text-xs font-semibold mb-3" style={{ color: accent }}>
                {tagline}
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mb-5 flex-1">{desc}</p>
              <div className="flex flex-wrap gap-1.5 mb-5">
                {features.map((f) => (
                  <span key={f} className="text-[11px] font-medium px-2 py-0.5 rounded-full" style={{ background: accent + "14", color: accent }}>
                    {f}
                  </span>
                ))}
              </div>
              <div
                className="w-full py-3 rounded-xl font-bold text-sm text-center transition-all text-white"
                style={{ background: `linear-gradient(135deg, ${accent}, ${accent}CC)` }}
              >
                Enter Portal →
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
