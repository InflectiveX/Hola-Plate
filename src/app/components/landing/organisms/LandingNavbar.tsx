import React, { useEffect, useState } from "react";
import { Menu as MenuIcon, X } from "lucide-react";
import type { Portal } from "../../../types";
import { HoloPlateLogo } from "../atoms/HoloPlateLogo";
import { navLinks } from "../data";
import { handleSectionLink } from "../scrollToSection";
import { AMBER } from "../tokens";

type Props = { onPortal: (p: Portal) => void };

/** Organism: fixed landing navbar — transparent over the hero, solid once scrolled. */
export function LandingNavbar({ onPortal }: Readonly<Props>) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const backToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.history.replaceState(null, "", window.location.pathname);
  };

  return (
    <nav
      aria-label="Main"
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-gray-100 bg-white/90 shadow-sm backdrop-blur-md" : "bg-transparent"}`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6">
        <a href="#top" onClick={backToTop} className="shrink-0" aria-label="HoloPlate — back to top">
          <HoloPlateLogo tone={scrolled ? "dark" : "light"} size={38} animation="idle" />
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={handleSectionLink}
              className={`text-sm font-medium transition-colors hover:opacity-70 ${scrolled ? "text-gray-700" : "text-white/80"}`}
            >
              {label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-1 sm:gap-3">
          <button
            onClick={() => onPortal("auth")}
            className={`hidden rounded-xl px-4 py-2 text-sm font-semibold transition-all md:block ${scrolled ? "text-gray-700 hover:text-gray-900" : "text-white/80 hover:text-white"}`}
          >
            Sign In
          </button>
          <button
            onClick={() => onPortal("contact")}
            className="whitespace-nowrap rounded-xl px-3 py-2 text-xs font-bold text-white transition-all sm:px-4 sm:text-sm"
            style={{ background: `linear-gradient(135deg, ${AMBER}, #B45309)` }}
          >
            Get 5 Dishes Free
          </button>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className={`rounded-lg p-2 md:hidden ${scrolled ? "text-gray-700" : "text-white"}`}
          >
            {mobileOpen ? <X size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <div className="space-y-3 border-t border-gray-100 bg-white px-6 py-4 md:hidden">
          {navLinks.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={(e) => {
                handleSectionLink(e);
                setMobileOpen(false);
              }}
              className="block py-1 text-sm font-medium text-gray-700"
            >
              {label}
            </a>
          ))}
          <button
            onClick={() => {
              onPortal("auth");
              setMobileOpen(false);
            }}
            className="block w-full py-1 text-left text-sm font-medium text-gray-700"
          >
            Sign In
          </button>
        </div>
      )}
    </nav>
  );
}
