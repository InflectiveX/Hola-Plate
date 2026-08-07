import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router";
import { ChevronLeft, User, Mail, Lock, Eye, EyeOff, Loader2, History, Heart, Star, Bell } from "lucide-react";
import { AuthLogo } from "../atoms/AuthLogo";
import { AuthInput } from "../atoms/AuthInput";
import { useAuthForm } from "../molecules/useAuthForm";
import { useAppContext } from "@/app/context/AppContext";

/** Organism: customer sign-in / register / forgot-password screen at /auth/customer. */
export function CustomerLoginPage() {
  const navigate = useNavigate();
  const { setProduct } = useAppContext();
  const { tab, setTab, showPass, setShowPass, loading, signInForm, registerForm, forgotForm, submit } = useAuthForm(
    () => {
      setProduct(null);
      navigate("/customer");
    },
  );
  const form = tab === "signin" ? signInForm : tab === "register" ? registerForm : forgotForm;
  const { formState } = form;
  const register = form.register as unknown as (name: string) => ReturnType<typeof form.register>;
  const errors = formState.errors as Record<string, { message?: string } | undefined>;

  return (
    <div className="min-h-screen flex" style={{ fontFamily: "Outfit,sans-serif" }}>
      <div className="hidden lg:flex flex-col w-[48%] relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&h=1200&fit=crop&auto=format"
          alt="Restaurant atmosphere"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(160deg, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.72) 100%)" }}
        />
        <div className="absolute inset-0 flex flex-col justify-between p-10 z-10">
          <div className="flex items-center justify-between">
            <AuthLogo onHome={() => navigate("/")} light />
            <button onClick={() => navigate("/auth")} className="text-white/50 hover:text-white text-xs flex items-center gap-1 transition-colors">
              <ChevronLeft size={13} /> All portals
            </button>
          </div>
          <div>
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold text-white/80 mb-5"
              style={{ background: "rgba(245,158,11,0.25)", border: "1px solid rgba(245,158,11,0.3)" }}
            >
              <Heart size={11} className="fill-amber-400 text-amber-400" /> Customer Portal
            </div>
            <h2 className="text-4xl font-bold text-white leading-tight mb-3">Continue your dining experience</h2>
            <p className="text-white/60 text-sm leading-relaxed mb-8">
              Browse menus, track your orders, and earn loyalty points — all in one place.
            </p>
            <div className="space-y-3">
              {[
                { icon: History, t: "View your full order history" },
                { icon: Heart, t: "Save your favourite dishes & restaurants" },
                { icon: Star, t: "Earn loyalty points with every order" },
                { icon: Bell, t: "Get real-time order tracking updates" },
              ].map(({ icon: Icon, t }) => (
                <div key={t} className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "rgba(245,158,11,0.22)" }}>
                    <Icon size={13} className="text-amber-400" />
                  </div>
                  <span className="text-white/65 text-sm">{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 overflow-y-auto" style={{ background: "#FFFDF8" }}>
        <div className="w-full max-w-md">
          <div className="flex items-center justify-between mb-8 lg:hidden">
            <AuthLogo onHome={() => navigate("/")} />
            <button onClick={() => navigate("/auth")} className="text-gray-400 hover:text-gray-700 text-xs flex items-center gap-1">
              <ChevronLeft size={13} /> Back
            </button>
          </div>

          <div className="mb-7">
            <div className="flex items-center gap-2 mb-1.5">
              <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: "rgba(245,158,11,0.12)" }}>
                <Heart size={12} className="text-amber-500" />
              </div>
              <span className="text-xs font-bold text-amber-600 uppercase tracking-wide">Customer Portal</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">
              {tab === "signin" ? "Welcome back" : tab === "register" ? "Create your account" : "Reset your password"}
            </h1>
            <p className="text-gray-400 text-sm">
              {tab === "signin"
                ? "Sign in to continue your dining journey."
                : tab === "register"
                  ? "Join thousands of diners on HoloPlate."
                  : "We'll send a reset link to your email."}
            </p>
          </div>

          {tab !== "forgot" && (
            <div className="flex gap-0 mb-6 rounded-2xl overflow-hidden border border-amber-200 p-1" style={{ background: "#FFF8EE" }}>
              {(
                [
                  ["signin", "Sign In"],
                  ["register", "Create Account"],
                ] as const
              ).map(([t, l]) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className="flex-1 py-2 rounded-xl text-xs font-bold transition-all"
                  style={tab === t ? { background: "#F59E0B", color: "white" } : { color: "#92400E" }}
                >
                  {l}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={submit}>
            <AnimatePresence mode="wait">
              <motion.div key={tab} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }} transition={{ duration: 0.18 }}>
                <div className="space-y-4">
                  {tab === "register" && (
                    <AuthInput icon={User} label="Full Name" placeholder="Your name" accent="#F59E0B" maxLength={50} error={errors.name?.message} {...register("name" as never)} />
                  )}
                  <AuthInput icon={Mail} label="Email Address" type="email" placeholder="you@example.com" accent="#F59E0B" error={errors.email?.message} {...register("email")} />
                  {tab !== "forgot" && (
                    <AuthInput
                      icon={Lock}
                      label="Password"
                      type={showPass ? "text" : "password"}
                      placeholder="Your password"
                      accent="#F59E0B"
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
                    <div className="flex justify-end -mt-2">
                      <button type="button" onClick={() => setTab("forgot")} className="text-xs text-gray-400 hover:text-amber-600 transition-colors">
                        Forgot password?
                      </button>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-5 py-3.5 rounded-xl font-bold text-white text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-70"
                  style={{ background: "linear-gradient(135deg, #F59E0B, #D97706)" }}
                >
                  {loading && <Loader2 size={15} className="animate-spin" />}
                  {loading ? "Please wait…" : tab === "signin" ? "Sign In" : tab === "register" ? "Create Account" : "Send Reset Link"}
                </button>

                {tab !== "forgot" && (
                  <button
                    type="button"
                    onClick={() => {
                      setProduct(null);
                      navigate("/customer");
                    }}
                    className="w-full mt-3 py-3 rounded-xl text-sm font-semibold text-gray-500 border border-gray-200 hover:bg-gray-50 transition-colors"
                  >
                    Continue as Guest
                  </button>
                )}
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
          <p className="text-center text-xs text-gray-300 mt-6">By continuing you agree to our Terms &amp; Privacy Policy.</p>
        </div>
      </div>
    </div>
  );
}
