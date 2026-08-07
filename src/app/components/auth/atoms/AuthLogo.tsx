import React from "react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import logoSrc from "@/imports/image.png";

/** Atom: pure logo mark + wordmark button. No business logic. */
export function AuthLogo({
  onHome,
  light = false,
}: Readonly<{
  onHome: () => void;
  light?: boolean;
}>) {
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
