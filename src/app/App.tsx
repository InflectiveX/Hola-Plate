import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Portal, ProductType, Restaurant, AIBuilderItem } from "./types";
import { LandingPage } from "./pages/LandingPage";
import { AuthPage } from "./pages/AuthPage";
import { OwnerPortal } from "./pages/OwnerPortal";
import { RestaurantDashboard } from "./pages/RestaurantDashboard";
import { CustomerPortal } from "./pages/CustomerPortal";
import { AdminPortal } from "./pages/AdminPortal";
import { ARPage } from "./pages/ARPage";

export default function App() {
  const [portal, setPortal] = useState<Portal>("landing");
  const [activeRestaurant, setActiveRestaurant] = useState<Restaurant | null>(null);
  const [product, setProduct] = useState<ProductType>(null);
  const [arReturnPortal, setArReturnPortal] = useState<Portal>("landing");
  const [arItem, setArItem] = useState<AIBuilderItem | null>(null);

  const goPortal = (p: Portal) => setPortal(p);
  const launchAR = (returnTo: Portal, item?: AIBuilderItem) => {
    if (item) setArItem(item);
    setArReturnPortal(returnTo);
    setPortal("ar");
  };

  return (
    <div className="size-full">
      <AnimatePresence mode="wait">
        {portal === "landing" && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <LandingPage onPortal={goPortal} />
          </motion.div>
        )}
        {portal === "auth" && (
          <motion.div
            key="auth"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <AuthPage
              onPortal={goPortal}
              onEnter={(p) => {
                setProduct(p);
              }}
            />
          </motion.div>
        )}
        {portal === "owner" && (
          <motion.div
            key="owner"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            <OwnerPortal
              onBack={() => setPortal("landing")}
              onLaunchRestaurant={(r) => {
                setActiveRestaurant(r);
                setPortal("restaurant");
              }}
              onLaunchCustomer={() => setPortal("customer")}
              product={product}
              onLaunchAR={(item) => launchAR("owner", item)}
            />
          </motion.div>
        )}
        {portal === "restaurant" && (
          <motion.div
            key="restaurant"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            <RestaurantDashboard
              restaurant={activeRestaurant}
              onBack={() => setPortal("owner")}
              onLaunchAR={(item) => launchAR("restaurant", item)}
            />
          </motion.div>
        )}
        {portal === "customer" && (
          <motion.div
            key="customer"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            <CustomerPortal
              onBack={() => setPortal("landing")}
              onAR={() => launchAR("customer")}
            />
          </motion.div>
        )}
        {portal === "admin" && (
          <motion.div
            key="admin"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            <AdminPortal onBack={() => setPortal("landing")} />
          </motion.div>
        )}
        {portal === "ar" && (
          <motion.div
            key="ar"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <ARPage
              onBack={() => setPortal(arReturnPortal)}
              onSignUp={() => setPortal("auth")}
              item={arItem}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
