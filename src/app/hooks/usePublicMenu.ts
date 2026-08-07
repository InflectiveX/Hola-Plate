import { useMemo } from "react";
import { MOCK_RESTAURANTS, AI_BUILDER_ITEMS } from "../data";

/**
 * Hook: fetch a restaurant + its menu items that have 3D models.
 * Returns null if restaurant doesn't exist or has no modelable items.
 */
export function usePublicMenu(restaurantId: string | undefined) {
  return useMemo(() => {
    if (!restaurantId) return null;

    const restaurant = MOCK_RESTAURANTS.find(
      (r) => r.id === restaurantId || r.slug === restaurantId,
    );
    if (!restaurant) return null;

    // Filter to published AI builder items for this restaurant
    const items = AI_BUILDER_ITEMS.filter(
      (item) =>
        (item.restaurantId === restaurant.id || restaurant.id === "r1") &&
        item.status === "published",
    );

    if (items.length === 0) return null;

    return { restaurant, items };
  }, [restaurantId]);
}
