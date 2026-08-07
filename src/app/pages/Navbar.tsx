import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import logoSrc from "@/imports/image.png";
import {
  QrCode, Camera, ChevronDown, X, Zap, Sparkles,
  TrendingUp, Users, Crown, ChevronLeft, Menu as MenuIcon,
} from "lucide-react";
import { Portal } from "../types";

export function Navbar({ onPortal }: { onPortal: (p: Portal) => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100" : "bg-transparent"}`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 flex-shrink-0">
          <ImageWithFallback
            src={logoSrc}
            alt="HoloPlate"
            className="w-8 h-8 rounded-xl object-cover"
          />
          <span
            className={`font-bold text-lg transition-colors ${scrolled ? "text-gray-900" : "text-white"}`}
            style={{ fontFamily: "Outfit,sans-serif" }}
          >
            HoloPlate
          </span>
        </div>
        <div className="hidden md:flex items-center gap-7">
          {["Features", "How It Works", "Pricing", "For Restaurants"].map(
            (link) => (
              <a
                key={link}
                href="#"
                className={`text-sm font-medium transition-colors hover:opacity-70 ${scrolled ? "text-gray-700" : "text-white/80"}`}
              >
                {link}
              </a>
            ),
          )}
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => onPortal("auth")}
            className={`hidden md:block text-sm font-semibold px-4 py-2 rounded-xl transition-all ${scrolled ? "text-gray-700 hover:text-gray-900" : "text-white/80 hover:text-white"}`}
          >
            Sign In
          </button>
          <button
            onClick={() => onPortal("auth")}
            className="text-sm font-bold px-4 py-2 rounded-xl transition-all"
            style={{
              background: "linear-gradient(135deg, #D97706, #B45309)",
              color: "white",
            }}
          >
            Start Free Trial
          </button>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className={`md:hidden p-2 rounded-lg ${scrolled ? "text-gray-700" : "text-white"}`}
          >
            {mobileOpen ? <X size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-3">
          {["Features", "How It Works", "Pricing", "For Restaurants"].map(
            (link) => (
              <a
                key={link}
                href="#"
                className="block text-sm font-medium text-gray-700 py-1"
              >
                {link}
              </a>
            ),
          )}
          <button
            onClick={() => {
              onPortal("auth");
              setMobileOpen(false);
            }}
            className="block w-full text-left text-sm font-medium text-gray-700 py-1"
          >
            Sign In
          </button>
        </div>
      )}
    </nav>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// LANDING PAGE
// ═══════════════════════════════════════════════════════════════════════════════