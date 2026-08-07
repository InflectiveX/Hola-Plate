import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronLeft, Mail, Lock, Eye, EyeOff, Loader2, ShieldCheck, Fingerprint, Globe } from "lucide-react";
import { AuthLogo } from "../atoms/AuthLogo";
import { AuthInput } from "../atoms/AuthInput";
import { adminSignInSchema, type AdminSignInValues } from "../molecules/authSchemas";
import { useAppContext } from "@/app/context/AppContext";

/** Organism: restricted platform-administrator sign-in screen at /auth/admin. */
export function PlatformAdminLoginPage() {
  const navigate = useNavigate();
  const { setLegacyPortal } = useAppContext();
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [forgotMode, setForgotMode] = useState(false);
  const { register, handleSubmit, formState } = useForm<AdminSignInValues>({
    resolver: zodResolver(adminSignInSchema),
    defaultValues: { email: "", password: "", twoFA: "" },
  });
  const errors = formState.errors;

  const submit = handleSubmit(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setLegacyPortal("admin");
      navigate("/admin");
    }, 1100);
  });

  return (
    <div className="min-h-screen flex" style={{ fontFamily: "Outfit,sans-serif" }}>
      <div className="hidden lg:flex flex-col w-[48%] relative overflow-hidden" style={{ background: "#030712" }}>
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse at 50% 30%, rgba(15,23,42,0) 0%, rgba(3,7,18,0.9) 80%)" }}
        />
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(rgba(148,163,184,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.6) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div
          className="absolute top-0 left-0 w-32 h-32"
          style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.12) 0%, transparent 60%)" }}
        />
        <div
          className="absolute bottom-0 right-0 w-48 h-48"
          style={{ background: "radial-gradient(circle at 100% 100%, rgba(99,102,241,0.08) 0%, transparent 60%)" }}
        />

        <div className="absolute inset-0 flex flex-col justify-between p-10 z-10">
          <div className="flex items-center justify-between">
            <AuthLogo onHome={() => navigate("/")} light />
            <button onClick={() => navigate("/auth")} className="text-white/30 hover:text-white text-xs flex items-center gap-1 transition-colors">
              <ChevronLeft size={13} /> All portals
            </button>
          </div>

          <div className="my-6 space-y-3">
            {[
              { icon: ShieldCheck, label: "2FA Required", desc: "Multi-factor authentication enforced for all admin sessions" },
              { icon: Fingerprint, label: "Biometric Ready", desc: "Supports hardware security keys and biometric auth" },
              { icon: Lock, label: "Zero-Trust Access", desc: "Every session verified with role-based access control" },
              { icon: Globe, label: "Audit Logging", desc: "All admin actions logged with full audit trail" },
            ].map(({ icon: Icon, label, desc }) => (
              <div
                key={label}
                className="flex items-center gap-3.5 px-4 py-3 rounded-xl"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
              >
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "rgba(99,102,241,0.15)" }}>
                  <Icon size={14} style={{ color: "#818CF8" }} />
                </div>
                <div>
                  <div className="text-white/80 font-semibold text-xs">{label}</div>
                  <div className="text-white/25 text-[11px] mt-0.5 leading-relaxed">{desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div>
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-4"
              style={{ background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.2)", color: "#818CF8" }}
            >
              <ShieldCheck size={11} /> Platform Administration
            </div>
            <h2 className="text-3xl font-bold text-white leading-tight mb-2">Internal HoloPlate console</h2>
            <p className="text-white/30 text-sm leading-relaxed">
              Restricted access. Authorised HoloPlate staff only. All sessions are monitored and logged.
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 overflow-y-auto" style={{ background: "#0F172A" }}>
        <div className="w-full max-w-sm">
          <div className="flex items-center justify-between mb-10 lg:hidden">
            <AuthLogo onHome={() => navigate("/")} light />
            <button onClick={() => navigate("/auth")} className="text-white/30 hover:text-white text-xs flex items-center gap-1">
              <ChevronLeft size={13} /> Back
            </button>
          </div>

          <div className="mb-8">
            <div className="flex items-center gap-2 mb-2">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.2)" }}
              >
                <ShieldCheck size={15} style={{ color: "#818CF8" }} />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest" style={{ color: "#818CF8" }}>
                  Platform Administrator
                </div>
                <div className="text-white/20 text-[10px]">Restricted Access</div>
              </div>
            </div>
            <h1 className="text-xl font-bold text-white mb-1 mt-4">{forgotMode ? "Reset administrator password" : "Administrator Login"}</h1>
            <p className="text-sm" style={{ color: "rgba(148,163,184,0.5)" }}>
              {forgotMode ? "Contact your platform security team to reset credentials." : "Authorised HoloPlate staff only."}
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
                    style={{ background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.15)", color: "#A5B4FC" }}
                  >
                    For security, admin password resets require direct contact with the HoloPlate security team via your registered enterprise
                    channel.
                  </div>
                  <button
                    onClick={() => setForgotMode(false)}
                    className="w-full py-3 rounded-xl text-sm font-semibold border transition-colors"
                    style={{ borderColor: "rgba(255,255,255,0.1)", color: "rgba(148,163,184,0.6)" }}
                  >
                    Back to Login
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: "rgba(148,163,184,0.5)" }}>
                      Administrator Email
                    </label>
                    <div className="relative">
                      <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: "rgba(99,102,241,0.5)" }} />
                      <input
                        type="email"
                        placeholder="admin@holoplate.com"
                        className="w-full pl-10 pr-4 py-3 rounded-xl text-sm text-white focus:outline-none transition-colors"
                        style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", caretColor: "#818CF8" }}
                        onFocus={(e) => (e.target.style.borderColor = "rgba(99,102,241,0.4)")}
                        onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.08)")}
                        {...register("email")}
                      />
                    </div>
                    {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: "rgba(148,163,184,0.5)" }}>
                      Password
                    </label>
                    <div className="relative">
                      <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: "rgba(99,102,241,0.5)" }} />
                      <input
                        type={showPass ? "text" : "password"}
                        placeholder="••••••••••"
                        className="w-full pl-10 pr-11 py-3 rounded-xl text-sm text-white focus:outline-none transition-colors"
                        style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", caretColor: "#818CF8" }}
                        onFocus={(e) => (e.target.style.borderColor = "rgba(99,102,241,0.4)")}
                        onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.08)")}
                        {...register("password")}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPass((v) => !v)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2"
                        style={{ color: "rgba(148,163,184,0.35)" }}
                      >
                        {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                      </button>
                    </div>
                    {errors.password && <p className="mt-1 text-xs text-red-400">{errors.password.message}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: "rgba(148,163,184,0.5)" }}>
                      Authenticator Code
                    </label>
                    <div className="relative">
                      <Fingerprint size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: "rgba(99,102,241,0.5)" }} />
                      <input
                        type="text"
                        placeholder="6-digit code"
                        maxLength={6}
                        className="w-full pl-10 pr-4 py-3 rounded-xl text-sm text-white font-mono tracking-[0.35em] focus:outline-none transition-colors"
                        style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", caretColor: "#818CF8" }}
                        onFocus={(e) => (e.target.style.borderColor = "rgba(99,102,241,0.4)")}
                        onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.08)")}
                        {...register("twoFA")}
                      />
                    </div>
                    {errors.twoFA && <p className="mt-1 text-xs text-red-400">{errors.twoFA.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full mt-2 py-3.5 rounded-xl font-bold text-white text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-70"
                    style={{ background: "linear-gradient(135deg, #4338CA, #3730A3)" }}
                  >
                    {loading && <Loader2 size={15} className="animate-spin" />}
                    {loading ? "Verifying…" : "Administrator Login"}
                  </button>
                  <button type="button" onClick={() => setForgotMode(true)} className="w-full mt-1 text-center text-xs transition-colors" style={{ color: "rgba(148,163,184,0.3)" }}>
                    <span className="hover:text-indigo-400">Forgot password?</span>
                  </button>
                </form>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-center gap-2 text-[11px]" style={{ color: "rgba(148,163,184,0.2)" }}>
            <Lock size={10} />
            <span>Secured with end-to-end encryption</span>
          </div>
        </div>
      </div>
    </div>
  );
}
