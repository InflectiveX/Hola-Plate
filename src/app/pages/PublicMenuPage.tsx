import React from "react";
import { useParams, useNavigate } from "react-router";
import { motion } from "motion/react";
import { ArrowLeft, Star, MapPin, Utensils } from "lucide-react";
import { usePublicMenu } from "@/app/hooks/usePublicMenu";
import { PublicMenuGrid } from "@/app/components/menu/organisms/PublicMenuGrid";
import { Footer } from "@/app/components/shared/Footer";

/**
 * Page: public menu for a restaurant, showing items with 3D models.
 * Route: /menu/:restaurantId
 */
export function PublicMenuPage() {
  const { restaurantId } = useParams<{ restaurantId: string }>();
  const navigate = useNavigate();
  const data = usePublicMenu(restaurantId);

  if (!data) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6" style={{ background: "#FAFAF9" }}>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Menu Not Found</h1>
          <p className="text-gray-400 mb-6">This restaurant has no items with 3D models yet.</p>
          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600 transition-colors"
          >
            Back to Home
          </button>
        </motion.div>
      </div>
    );
  }

  const { restaurant, items } = data;

  return (
    <div className="flex flex-col min-h-screen" style={{ background: "#FAFAF9", fontFamily: "Outfit,sans-serif" }}>
      {/* Header */}
      <div className="relative h-48 sm:h-64 overflow-hidden">
        <img
          src={restaurant.coverImage}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.7) 100%)" }}
        />
        <button
          onClick={() => navigate("/")}
          className="absolute top-4 left-4 z-10 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
        >
          <ArrowLeft size={20} className="text-white" />
        </button>
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <h1 className="text-3xl sm:text-4xl font-bold mb-2">{restaurant.name}</h1>
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-1">
                <Utensils size={16} />
                {restaurant.cuisine}
              </div>
              <div className="flex items-center gap-1">
                <MapPin size={16} />
                {restaurant.location}
              </div>
              <div className="flex items-center gap-1">
                <Star size={16} className="fill-current" />
                {items.length} items with AR
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Menu Grid */}
      <div className="flex-1 px-4 py-8 max-w-6xl mx-auto w-full">
        <PublicMenuGrid restaurant={restaurant} items={items} />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
