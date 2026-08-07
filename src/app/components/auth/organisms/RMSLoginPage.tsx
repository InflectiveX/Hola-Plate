import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router";
import {
  ChevronLeft,
  User,
  Building2,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  Receipt,
  ChefHat,
  Table2,
  BarChart2,
} from "lucide-react";
import { AuthLogo } from "../atoms/AuthLogo";
import { AuthInput } from "../atoms/AuthInput";
import { useAuthForm } from "../molecules/useAuthForm";
import { useAppContext } from "@/app/context/AppContext";
import { MOCK_RESTAURANTS } from "@/app/data";

/** Organism: restaurant-management sign-in / register / forgot-password screen at /auth/rms. */
export function RMSLoginPage() {
  const navigate = useNavigate();
  const { setActiveRestaurant } = useAppContext();
  const {
    tab,
    setTab,
    showPass,
    setShowPass,
    loading,
    signInForm,
    registerForm,
    forgotForm,
    submit,
  } = useAuthForm(() => {
    setActiveRestaurant(MOCK_RESTAURANTS[0]);
    navigate("/rms/reception");
  });
  const form =
    tab === "signin"
      ? signInForm
      : tab === "register"
        ? registerForm
        : forgotForm;
  const { formState } = form;
  const register = form.register as unknown as (name: string) => ReturnType<typeof form.register>;
  const errors = formState.errors as Record<
    string,
    { message?: string } | undefined
  >;

  return (
    <div
      className="min-h-screen flex"
      style={{ fontFamily: "Outfit,sans-serif" }}
    >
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
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-80 rounded-full blur-[120px] opacity-20 pointer-events-none"
          style={{ background: "#B91C1C" }}
        />
        <div className="absolute inset-0 flex flex-col justify-between p-10 z-10">
          <div className="flex items-center justify-between">
            <AuthLogo onHome={() => navigate("/")} light />
            <button
              onClick={() => navigate("/auth")}
              className="text-white/45 hover:text-white text-xs flex items-center gap-1 transition-colors"
            >
              <ChevronLeft size={13} /> All portals
            </button>
          </div>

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
                  ].map((o) => (
                    <div
                      key={o}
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

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 bg-white overflow-y-auto">
        <div className="w-full max-w-md">
          <div className="flex items-center justify-between mb-8 lg:hidden">
            <AuthLogo onHome={() => navigate("/")} />
            <button
              onClick={() => navigate("/auth")}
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
                ] as const
              ).map(([t, l]) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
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

          <form onSubmit={submit}>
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
                      accent="#B91C1C"
                      maxLength={50}
                      error={errors.name?.message}
                      {...register("name" as never)}
                    />
                  )}
                  {tab === "register" && (
                    <AuthInput
                      icon={Building2}
                      label="Restaurant Name"
                      placeholder="e.g. The Golden Table"
                      accent="#B91C1C"
                      maxLength={50}
                      error={errors.restaurant?.message}
                      {...register("restaurant" as never)}
                    />
                  )}
                  <AuthInput
                    icon={Mail}
                    label="Business Email"
                    type="email"
                    placeholder="you@restaurant.com"
                    accent="#B91C1C"
                    error={errors.email?.message}
                    {...register("email")}
                  />
                  {tab !== "forgot" && (
                    <AuthInput
                      icon={Lock}
                      label="Password"
                      type={showPass ? "text" : "password"}
                      placeholder="Your password"
                      accent="#B91C1C"
                      error={errors.password?.message}
                      {...register("password" as never)}
                    >
                      <button
                        type="button"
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
                        type="button"
                        onClick={() => navigate("/ar")}
                        className="text-xs text-gray-400 hover:text-red-700 transition-colors"
                      >
                        Request Demo
                      </button>
                      <button
                        type="button"
                        onClick={() => setTab("forgot")}
                        className="text-xs text-gray-400 hover:text-red-700 transition-colors"
                      >
                        Forgot password?
                      </button>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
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
                    type="button"
                    onClick={() => setTab("signin")}
                    className="w-full mt-3 py-3 rounded-xl text-sm font-semibold text-gray-500 border border-gray-200 hover:bg-gray-50 transition-colors"
                  >
                    Back to Sign In
                  </button>
                )}
              </motion.div>
            </AnimatePresence>
          </form>

          <p className="text-center text-xs text-gray-300 mt-6">
            By continuing you agree to our Terms &amp; Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}
