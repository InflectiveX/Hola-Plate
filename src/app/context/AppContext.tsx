import React, { createContext, useContext, useMemo, useState } from "react";
import type { Portal, ProductType, Restaurant, AIBuilderItem } from "../types";

interface AppContextValue {
  product: ProductType;
  setProduct: (p: ProductType) => void;
  activeRestaurant: Restaurant | null;
  setActiveRestaurant: (r: Restaurant | null) => void;
  arReturnPath: string;
  setArReturnPath: (path: string) => void;
  arItem: AIBuilderItem | null;
  setArItem: (item: AIBuilderItem | null) => void;
  /** @deprecated legacy portal-string kept only for components not yet migrated off it */
  legacyPortal: Portal;
  setLegacyPortal: (p: Portal) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [product, setProduct] = useState<ProductType>(null);
  const [activeRestaurant, setActiveRestaurant] = useState<Restaurant | null>(null);
  const [arReturnPath, setArReturnPath] = useState<string>("/");
  const [arItem, setArItem] = useState<AIBuilderItem | null>(null);
  const [legacyPortal, setLegacyPortal] = useState<Portal>("landing");

  const value = useMemo(
    () => ({
      product,
      setProduct,
      activeRestaurant,
      setActiveRestaurant,
      arReturnPath,
      setArReturnPath,
      arItem,
      setArItem,
      legacyPortal,
      setLegacyPortal,
    }),
    [product, activeRestaurant, arReturnPath, arItem, legacyPortal],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used within AppProvider");
  return ctx;
}
