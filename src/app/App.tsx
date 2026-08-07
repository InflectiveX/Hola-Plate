import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
  useParams,
} from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { AppProvider, useAppContext } from "./context/AppContext";
import { Portal } from "./types";
import { AI_BUILDER_ITEMS } from "./data";
import { LandingPage } from "./pages/LandingPage";
import { AuthRoutes } from "./pages/AuthPage";
import { PublicMenuPage } from "./pages/PublicMenuPage";
import { ARPage } from "./pages/ARPage";

// Layout Wrappers
import { AIBLayout } from "./layouts/AIBLayout";
import { RMSLayout } from "./layouts/RMSLayout";
import { CustomerLayout } from "./layouts/CustomerLayout";
import { AdminLayout } from "./layouts/AdminLayout";

// Sub-Page Components
import { AIMenuBuilder } from "./pages/AIMenuBuilder";
import { QRManagerPage } from "./pages/subpages/QRManagerPage";
import { PublicMenuSettingsPage } from "./pages/subpages/PublicMenuSettingsPage";
import { ReceptionPage } from "./pages/subpages/ReceptionPage";
import { MenuManagementPage } from "./pages/subpages/MenuManagementPage";
import { AnalyticsPage } from "./pages/subpages/AnalyticsPage";
import { KitchenDisplayPage } from "./pages/subpages/KitchenDisplayPage";

import { CustomerPortal } from "./pages/CustomerPortal";
import { AdminPortal } from "./pages/AdminPortal";

const fade = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.25 },
};

function Page({ children }: Readonly<{ children: React.ReactNode }>) {
  return <motion.div {...fade}>{children}</motion.div>;
}

const PORTAL_PATH: Record<Portal, string> = {
  landing: "/",
  auth: "/auth",
  ar: "/ar",
  aib: "/aib/builder",
  rms: "/rms/reception",
  customer: "/customer",
  admin: "/admin",
};

function LandingRoute() {
  const navigate = useNavigate();
  return <LandingPage onPortal={(p) => navigate(PORTAL_PATH[p])} />;
}

function ARRoute() {
  const navigate = useNavigate();
  const { arReturnPath } = useAppContext();
  const { itemId } = useParams<{ itemId: string }>();

  const item = itemId
    ? (AI_BUILDER_ITEMS.find((i) => i.id === itemId) ?? undefined)
    : undefined;

  return (
    <ARPage
      onBack={() => {
        if (arReturnPath) {
          navigate(arReturnPath);
        } else {
          navigate(-1);
        }
      }}
      onSignUp={() => navigate("/auth")}
      item={item}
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
              {/* Landing & Public Routes */}
              <Route
                path="/"
                element={
                  <Page>
                    <LandingRoute />
                  </Page>
                }
              />
              <Route path="/auth/*" element={<AuthRoutes />} />
              <Route
                path="/menu/:restaurantId"
                element={
                  <Page>
                    <PublicMenuPage />
                  </Page>
                }
              />

              {/* 1. AIB Layout & Sub-Routes */}
              <Route path="/aib" element={<AIBLayout />}>
                <Route index element={<Navigate to="builder" replace />} />
                <Route path="builder" element={<AIMenuBuilder />} />
                <Route path="qr" element={<QRManagerPage />} />
                <Route
                  path="public-menu"
                  element={<PublicMenuSettingsPage />}
                />
              </Route>

              {/* 2. RMS Layout & Sub-Routes (Integrated with full AIB features) */}
              <Route path="/rms" element={<RMSLayout />}>
                <Route index element={<Navigate to="reception" replace />} />
                <Route path="reception" element={<ReceptionPage />} />
                <Route path="menu" element={<MenuManagementPage />} />
                <Route path="aibuilder" element={<AIMenuBuilder />} />
                <Route path="qr" element={<QRManagerPage />} />
                <Route
                  path="public-menu"
                  element={<PublicMenuSettingsPage />}
                />
                <Route path="analytics" element={<AnalyticsPage />} />
                <Route path="kitchen" element={<KitchenDisplayPage />} />
              </Route>

              {/* Legacy /restaurant fallback redirecting to /rms */}
              <Route
                path="/restaurant/*"
                element={<Navigate to="/rms/reception" replace />}
              />
              <Route
                path="/owner/*"
                element={<Navigate to="/aib/builder" replace />}
              />

              {/* 3. Customer Layout & Routes */}
              <Route path="/customer" element={<CustomerLayout />}>
                <Route index element={<CustomerPortal />} />
              </Route>

              {/* 4. Admin Layout & Routes */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminPortal />} />
              </Route>

              {/* AR Routes */}
              <Route
                path="/ar/:itemId"
                element={
                  <Page>
                    <ARRoute />
                  </Page>
                }
              />
              <Route
                path="/ar"
                element={
                  <Page>
                    <ARRoute />
                  </Page>
                }
              />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AnimatePresence>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}
