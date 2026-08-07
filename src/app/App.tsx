import React from "react";
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { AppProvider, useAppContext } from "./context/AppContext";
import { Portal } from "./types";
import { LandingPage } from "./pages/LandingPage";
import { AuthRoutes } from "./pages/AuthPage";
import { OwnerPortal } from "./pages/OwnerPortal";
import { RestaurantDashboard } from "./pages/RestaurantDashboard";
import { CustomerPortal } from "./pages/CustomerPortal";
import { AdminPortal } from "./pages/AdminPortal";
import { ARPage } from "./pages/ARPage";

const fade = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.25 },
};

function Page({ children }: { children: React.ReactNode }) {
  return <motion.div {...fade}>{children}</motion.div>;
}

/** Maps the legacy `Portal` union onto real URLs, for pages not yet migrated to useNavigate directly. */
const PORTAL_PATH: Record<Portal, string> = {
  landing: "/",
  auth: "/auth",
  ar: "/ar",
  owner: "/owner",
  restaurant: "/restaurant",
  customer: "/customer",
  admin: "/admin",
};

function LandingRoute() {
  const navigate = useNavigate();
  return <LandingPage onPortal={(p) => navigate(PORTAL_PATH[p])} />;
}

function OwnerRoute() {
  const navigate = useNavigate();
  const { product, setActiveRestaurant, setArReturnPath, setArItem } = useAppContext();
  return (
    <OwnerPortal
      onBack={() => navigate("/")}
      onLaunchRestaurant={(r) => {
        setActiveRestaurant(r);
        navigate("/restaurant");
      }}
      onLaunchCustomer={() => navigate("/customer")}
      product={product}
      onLaunchAR={(item) => {
        setArItem(item);
        setArReturnPath("/owner");
        navigate("/ar");
      }}
    />
  );
}

function RestaurantRoute() {
  const navigate = useNavigate();
  const { activeRestaurant, setArReturnPath, setArItem } = useAppContext();
  if (!activeRestaurant) return <Navigate to="/owner" replace />;
  return (
    <RestaurantDashboard
      restaurant={activeRestaurant}
      onBack={() => navigate("/owner")}
      onLaunchAR={(item) => {
        setArItem(item);
        setArReturnPath("/restaurant");
        navigate("/ar");
      }}
    />
  );
}

function CustomerRoute() {
  const navigate = useNavigate();
  const { setArReturnPath } = useAppContext();
  return (
    <CustomerPortal
      onBack={() => navigate("/")}
      onAR={() => {
        setArReturnPath("/customer");
        navigate("/ar");
      }}
    />
  );
}

function AdminRoute() {
  const navigate = useNavigate();
  return <AdminPortal onBack={() => navigate("/")} />;
}

function ARRoute() {
  const navigate = useNavigate();
  const { arReturnPath, arItem } = useAppContext();
  return (
    <ARPage
      onBack={() => navigate(arReturnPath)}
      onSignUp={() => navigate("/auth")}
      item={arItem ?? undefined}
    />
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="size-full">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Page><LandingRoute /></Page>} />
              <Route path="/auth/*" element={<AuthRoutes />} />
              <Route path="/owner" element={<Page><OwnerRoute /></Page>} />
              <Route path="/restaurant" element={<Page><RestaurantRoute /></Page>} />
              <Route path="/customer" element={<Page><CustomerRoute /></Page>} />
              <Route path="/admin" element={<Page><AdminRoute /></Page>} />
              <Route path="/ar" element={<Page><ARRoute /></Page>} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AnimatePresence>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}
