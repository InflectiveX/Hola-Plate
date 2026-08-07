import React from "react";
import { Outlet, useNavigate } from "react-router";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import logoSrc from "@/imports/image.png";
import { ArrowLeft, ShoppingBag } from "lucide-react";

export function CustomerLayout() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-[Outfit]">
      <header className="bg-stone-900 text-white px-6 py-4 flex items-center justify-between sticky top-0 z-30 shadow-md">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/")}
            className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-xl transition-colors flex items-center gap-1.5 text-xs font-semibold"
          >
            <ArrowLeft size={16} />
            Back
          </button>
          <div className="h-4 w-px bg-white/15" />
          <div className="flex items-center gap-2">
            <ImageWithFallback
              src={logoSrc}
              alt="HoloPlate"
              className="w-7 h-7 rounded-lg object-cover"
            />
            <span className="font-bold text-base tracking-wide">
              HoloPlate Customer Portal
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/auth")}
            className="text-xs text-amber-400 hover:text-amber-300 font-semibold px-3 py-1.5 rounded-lg border border-amber-400/30 hover:border-amber-400 transition-colors"
          >
            Sign In / Register
          </button>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-stone-900 text-white/50 text-xs py-6 border-t border-white/10 text-center">
        <p>
          © {new Date().getFullYear()} HoloPlate. Next-Gen 3D & AR Smart
          Restaurant Management.
        </p>
      </footer>
    </div>
  );
}
