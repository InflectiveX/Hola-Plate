import React from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { CheckCircle, Crown, Wand2, Check } from "lucide-react";
import { useAppContext } from "@/app/context/AppContext";

/** Organism: post-registration product picker at /auth/product. */
export function ProductSelectPage() {
  const navigate = useNavigate();
  const { setProduct } = useAppContext();

  const choose = (p: "rms" | "aib") => {
    setProduct(p);
    if (p === "rms") {
      navigate("/restaurant");
    } else {
      navigate("/aib");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-16" style={{ fontFamily: "Outfit,sans-serif", background: "#FAFAF9" }}>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-2xl">
        <div className="text-center mb-10">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: "rgba(16,185,129,0.1)" }}>
            <CheckCircle size={28} style={{ color: "#10B981" }} />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Account created!</h1>
          <p className="text-gray-400 text-sm max-w-xs mx-auto">
            Choose the HoloPlate product that fits your restaurant. You can upgrade anytime.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          <div
            onClick={() => choose("rms")}
            className="group cursor-pointer rounded-2xl border-2 border-gray-200 hover:border-red-300 hover:shadow-xl p-6 flex flex-col transition-all hover:-translate-y-0.5"
          >
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4" style={{ background: "rgba(185,28,28,0.08)" }}>
              <Crown size={24} style={{ color: "#B91C1C" }} />
            </div>
            <div className="text-lg font-bold text-gray-900 mb-1">Restaurant Management</div>
            <div className="text-gray-400 text-xs mb-4 leading-relaxed">
              Full end-to-end restaurant operations — QR ordering, kitchen, payments, and staff portals.
            </div>
            <div className="mb-1">
              <span className="text-2xl font-bold text-gray-900">$99</span>
              <span className="text-sm text-gray-400">/mo</span>
            </div>
            <ul className="space-y-1.5 mt-3 flex-1">
              {["QR ordering for dine-in", "Reception & table management", "Kitchen display system", "Full revenue analytics"].map((f) => (
                <li key={f} className="flex items-center gap-2 text-xs text-gray-600">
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
            onClick={() => choose("aib")}
            className="group cursor-pointer rounded-2xl border-2 border-amber-200 hover:border-amber-400 hover:shadow-xl p-6 flex flex-col transition-all hover:-translate-y-0.5 relative"
            style={{ background: "linear-gradient(145deg, #FFFDF8, #FFF9EE)" }}
          >
            <div className="absolute -top-3.5 right-5 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full">Popular</div>
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4" style={{ background: "rgba(217,119,6,0.1)" }}>
              <Wand2 size={24} style={{ color: "#D97706" }} />
            </div>
            <div className="text-lg font-bold text-gray-900 mb-1">AI Menu Builder</div>
            <div className="text-gray-400 text-xs mb-4 leading-relaxed">
              Digital menus with AI copy, WebAR previews, and QR codes. No ordering system needed.
            </div>
            <div className="mb-1">
              <span className="text-2xl font-bold text-gray-900">$49</span>
              <span className="text-sm text-gray-400">/mo</span>
            </div>
            <ul className="space-y-1.5 mt-3 flex-1">
              {["AI-generated menu descriptions", "WebAR 3D food previews", "QR code generator", "Menu & scan analytics"].map((f) => (
                <li key={f} className="flex items-center gap-2 text-xs text-gray-600">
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
        <p className="text-center text-xs text-gray-300 mt-5">You can switch products anytime from account settings.</p>
      </motion.div>
    </div>
  );
}
