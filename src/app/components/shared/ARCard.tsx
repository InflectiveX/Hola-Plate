import React from "react";
import { Camera, Sparkles } from "lucide-react";
import { AIBuilderItem } from "@/app/types";

interface ARCardProps {
  item: AIBuilderItem;
  onLaunchAR?: (item: AIBuilderItem) => void;
  showRestaurantName?: boolean;
  restaurantName?: string;
}

export function ARCard({
  item,
  onLaunchAR,
  showRestaurantName = false,
  restaurantName,
}: Readonly<ARCardProps>) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-all group flex flex-col">
      <div className="relative h-44 overflow-hidden bg-gray-100">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />

        <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
          <span className="bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
            <Sparkles size={10} className="text-amber-400" />
            3D Ready
          </span>
          <span
            className={`text-[10px] font-bold px-2 py-0.5 rounded-full capitalize ${
              item.status === "published"
                ? "bg-emerald-500/90 text-white"
                : "bg-amber-500/90 text-white"
            }`}
          >
            {item.status}
          </span>
        </div>

        {onLaunchAR && (
          <button
            onClick={() => onLaunchAR(item)}
            className="absolute bottom-3 right-3 bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold px-3 py-1.5 rounded-xl shadow-lg flex items-center gap-1.5 transition-all transform group-hover:scale-105"
          >
            <Camera size={13} />
            View in AR
          </button>
        )}
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-1">
            <h3
              className="font-bold text-gray-900 text-base group-hover:text-amber-600 transition-colors"
              style={{ fontFamily: "Outfit,sans-serif" }}
            >
              {item.name}
            </h3>
            <span className="font-extrabold text-gray-900 text-base">
              ${item.price.toFixed(2)}
            </span>
          </div>
          {showRestaurantName && restaurantName && (
            <p className="text-xs text-amber-600 font-medium mb-1">
              {restaurantName}
            </p>
          )}
          <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed mb-3">
            {item.description}
          </p>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-gray-50 text-[11px] text-gray-400 font-medium">
          <span>Category: {item.category}</span>
          <span>{item.arViews ?? 0} AR Views</span>
        </div>
      </div>
    </div>
  );
}
