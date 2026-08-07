import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router";
import { ChevronLeft, User, Building2, Mail, Lock, Eye, EyeOff, Loader2, Wand2, Camera, QrCode, Sparkles } from "lucide-react";
import { AuthLogo } from "../atoms/AuthLogo";
import { AuthInput } from "../atoms/AuthInput";
import { useAuthForm } from "../molecules/useAuthForm";
import { useAppContext } from "@/app/context/AppContext";

/** Organism: AI Menu Builder sign-in / register / forgot-password screen at /auth/aib. */
export function AIBLoginPage() {
  const navigate = useNavigate();
  const { setProduct } = useAppContext();
  const { tab, setTab, showPass, setShowPass, loading, signInForm, registerForm, forgotForm, submit } = useAuthForm(
    () => {
      setProduct("aib");
      navigate("/aib/builder");
    },
  );
  const form = tab === "signin" ? signInForm : tab === "register" ? registerForm : forgotForm;
  const { formState } = form;
  const register = form.register as unknown as (name: string) => ReturnType<typeof form.register>;
  const errors = formState.errors as Record<string, { message?: string } | undefined>;

  return (
    <div className="min-h-screen flex" style={{ fontFamily: "Outfit,sans-serif" }}>
      <div className="hidden lg:flex flex-col w-[52%] relative overflow-hidden" style={{ background: "#0F0A1E" }}>
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 30% 20%, rgba(124,58,237,0.35) 0%, transparent 60%), radial-gradient(ellipse at 80% 80%, rgba(99,102,241,0.25) 0%, transparent 55%)",
          }}
        />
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
            <AuthLogo onHome={() => navigate("/")} light />
            <button onClick={() => navigate("/auth")} className="text-white/40 hover:text-white text-xs flex items-center gap-1 transition-colors">
              <ChevronLeft size={13} /> All portals
            </button>
          </div>

          <div className="my-6 space-y-2.5">
            {[
              { icon: Wand2, label: "AI Recipe Generation", desc: "Describe your dish — AI writes the perfect menu copy" },
              { icon: Camera, label: "WebAR Food Preview", desc: "Customers see dishes in 3D before they order" },
              { icon: QrCode, label: "Instant QR Publishing", desc: "Generate QR codes and go live in seconds" },
            ].map(({ icon: Icon, label, desc }) => (
              <div
                key={label}
                className="flex items-center gap-3.5 px-4 py-3.5 rounded-2xl"
                style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(124,58,237,0.2)" }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "rgba(124,58,237,0.22)" }}>
                  <Icon size={17} className="text-violet-400" />
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{label}</div>
                  <div className="text-white/40 text-xs mt-0.5">{desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div>
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold text-violet-300 mb-4"
              style={{ background: "rgba(124,58,237,0.2)", border: "1px solid rgba(124,58,237,0.3)" }}
            >
              <Sparkles size={11} className="text-violet-400" /> AI Menu Builder
            </div>
            <h2 className="text-3xl font-bold text-white leading-tight mb-2">Create beautiful menus in minutes</h2>
            <p className="text-white/45 text-sm leading-relaxed mb-5">
              AI writes the copy, WebAR brings it to life, and QR codes get it on every table — instantly.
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

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 overflow-y-auto" style={{ background: "#FDFBFF" }}>
        <div className="w-full max-w-md">
          <div className="flex items-center justify-between mb-8 lg:hidden">
            <AuthLogo onHome={() => navigate("/")} />
            <button onClick={() => navigate("/auth")} className="text-gray-400 hover:text-gray-700 text-xs flex items-center gap-1">
              <ChevronLeft size={13} /> Back
            </button>
          </div>

          <div className="mb-7">
            <div className="flex items-center gap-2 mb-1.5">
              <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: "rgba(124,58,237,0.1)" }}>
                <Wand2 size={12} className="text-violet-600" />
              </div>
              <span className="text-xs font-bold text-violet-600 uppercase tracking-wide">AI Menu Builder</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">
              {tab === "signin" ? "Welcome back" : tab === "register" ? "Start building for free" : "Reset your password"}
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
            <div className="flex gap-0 mb-6 rounded-2xl overflow-hidden border border-violet-200 p-1" style={{ background: "#F5F3FF" }}>
              {(
                [
                  ["signin", "Login"],
                  ["register", "Free Trial"],
                ] as const
              ).map(([t, l]) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className="flex-1 py-2 rounded-xl text-xs font-bold transition-all"
                  style={tab === t ? { background: "#7C3AED", color: "white" } : { color: "#6D28D9" }}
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
                    <AuthInput icon={User} label="Your Name" placeholder="Full name" accent="#7C3AED" maxLength={50} error={errors.name?.message} {...register("name" as never)} />
                  )}
                  {tab === "register" && (
                    <AuthInput
                      icon={Building2}
                      label="Restaurant Name"
                      placeholder="e.g. Sakura Kitchen"
                      accent="#7C3AED"
                      maxLength={50}
                      error={errors.restaurant?.message}
                      {...register("restaurant" as never)}
                    />
                  )}
                  <AuthInput icon={Mail} label="Email Address" type="email" placeholder="you@example.com" accent="#7C3AED" error={errors.email?.message} {...register("email")} />
                  {tab !== "forgot" && (
                    <AuthInput
                      icon={Lock}
                      label="Password"
                      type={showPass ? "text" : "password"}
                      placeholder="Your password"
                      accent="#7C3AED"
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
                      <button type="button" onClick={() => setTab("forgot")} className="text-xs text-gray-400 hover:text-violet-600 transition-colors">
                        Forgot password?
                      </button>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-5 py-3.5 rounded-xl font-bold text-white text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-70"
                  style={{ background: "linear-gradient(135deg, #7C3AED, #6D28D9)" }}
                >
                  {loading && <Loader2 size={15} className="animate-spin" />}
                  {loading ? "Please wait…" : tab === "signin" ? "Login" : tab === "register" ? "Start Free Trial" : "Send Reset Link"}
                </button>

                {tab === "forgot" && (
                  <button
                    type="button"
                    onClick={() => setTab("signin")}
                    className="w-full mt-3 py-3 rounded-xl text-sm font-semibold text-gray-500 border border-gray-200 hover:bg-gray-50 transition-colors"
                  >
                    Back to Login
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
