import React, { useState } from "react";
import { useNavigate } from "react-router";
import { AI_BUILDER_ITEMS, AI_CATEGORIES } from "@/app/data";
import { ARCard } from "@/app/components/shared/ARCard";
import { useAppContext } from "@/app/context/AppContext";
import { Search, Plus } from "lucide-react";

export function MenuManagementPage() {
  const navigate = useNavigate();
  const { activeRestaurant, setArReturnPath } = useAppContext();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const baseItems = activeRestaurant
    ? AI_BUILDER_ITEMS.filter((i) => i.restaurantId === activeRestaurant.id || i.status === "published")
    : AI_BUILDER_ITEMS;

  const categories = ["All", ...Array.from(new Set(AI_BUILDER_ITEMS.map((i) => i.category)))];

  const filtered = baseItems
    .filter((i) => category === "All" || i.category === category)
    .filter((i) => i.name.toLowerCase().includes(search.toLowerCase()));

  const handleLaunchAR = (item: any) => {
    setArReturnPath("/rms/menu");
    navigate(`/ar/${item.id}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2
            className="text-2xl font-bold text-gray-900"
            style={{ fontFamily: "Outfit,sans-serif" }}
          >
            Menu Catalog Management
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Organize published AI-generated AR dishes, prices, and availability
          </p>
        </div>
        <button
          onClick={() => navigate("/rms/aibuilder")}
          className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors shadow-sm"
        >
          <Plus size={16} /> Create AI Dish
        </button>
      </div>

      <div className="flex items-center justify-between flex-wrap gap-3 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-xl border border-gray-200 flex-1 max-w-sm">
          <Search size={16} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search AI catalog dishes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent text-sm outline-none w-full"
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                category === c
                  ? "bg-amber-500 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((item) => (
          <ARCard
            key={item.id}
            item={item}
            onLaunchAR={handleLaunchAR}
            showRestaurantName={!activeRestaurant}
            restaurantName={activeRestaurant?.name}
          />
        ))}
      </div>
    </div>
  );
}

