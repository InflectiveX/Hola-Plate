import React from "react";
import { motion } from "motion/react";
import type { Restaurant, AIBuilderItem } from "@/app/types";
import { PublicMenuCard } from "../molecules/PublicMenuCard";

/**
 * Organism: grid of menu items with 3D model previews and AR action.
 */
export function PublicMenuGrid({
  restaurant,
  items,
}: {
  restaurant: Restaurant;
  items: AIBuilderItem[];
}) {
  return (
    <div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Dishes</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i }}
            >
              <PublicMenuCard item={item} restaurantColor={restaurant.color} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
