import React, { useState } from "react";
import { useNavigate } from "react-router";
import type { AIBuilderItem } from "@/app/types";
import { FOOD_MODELS } from "@/app/data";
import { PublicMenuModelViewer } from "../atoms/PublicMenuModelViewer";
import { Sparkles, ChevronRight } from "lucide-react";

import { useAppContext } from "@/app/context/AppContext";

/**
 * Molecule: card showing a single menu item's 3D model, price, and AR action.
 */
export function PublicMenuCard({
  item,
  restaurantColor,
}: Readonly<{
  item: AIBuilderItem;
  restaurantColor: string;
}>) {
  const navigate = useNavigate();
  const { setArReturnPath } = useAppContext();
  const [showFullDesc, setShowFullDesc] = useState(false);
  const model = FOOD_MODELS[item.name];

  const handleViewAR = () => {
    setArReturnPath(globalThis.location.pathname);
    navigate(`/ar/${item.id}`);
  };

  return (
    <div
      className="rounded-2xl overflow-hidden border-2 transition-all hover:shadow-lg hover:-translate-y-1"
      style={{ borderColor: restaurantColor + "40", background: "#fff" }}
    >
      {/* 3D Model Preview */}
      <div
        className="relative h-56 overflow-hidden"
        style={{
          background: "linear-gradient(to bottom right, #f9fafb, #f3f4f6)",
        }}
      >
        {model && (
          <PublicMenuModelViewer modelSrc={model.glb} alt={item.name} />
        )}
      </div>

      {/* Card Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
            <p className="text-xs text-gray-500">{item.category}</p>
          </div>
          <span
            className="text-lg font-bold"
            style={{ color: restaurantColor }}
          >
            ${item.price}
          </span>
        </div>

        <p
          className={`text-xs text-gray-600 leading-relaxed transition-all ${
            showFullDesc ? "" : "line-clamp-2"
          }`}
        >
          {item.description}
        </p>
        {item.description && item.description.length > 80 && (
          <button
            onClick={() => setShowFullDesc(!showFullDesc)}
            className="text-xs font-semibold text-gray-400 hover:text-gray-600 mt-1"
          >
            {showFullDesc ? "Show less" : "Show more"}
          </button>
        )}

        {/* Stats */}
        <div className="flex gap-3 text-[11px] text-gray-400 my-3 pt-2 border-t border-gray-100">
          <span>📸 {item.menuViews} views</span>
          <span>👁️ {item.arPreviews} AR previews</span>
        </div>

        {/* AR Action */}
        <button
          onClick={handleViewAR}
          className="w-full py-2.5 rounded-lg font-semibold text-white text-sm flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
          style={{ background: restaurantColor }}
        >
          <Sparkles size={14} />
          View in AR
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}
