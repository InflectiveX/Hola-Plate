import React from "react";
import "@google/model-viewer";
import { Routes, Route } from "react-router";
import { PortalSelectPage } from "@/app/components/auth/organisms/PortalSelectPage";
import { CustomerLoginPage } from "@/app/components/auth/organisms/CustomerLoginPage";
import { RMSLoginPage } from "@/app/components/auth/organisms/RMSLoginPage";
import { AIBLoginPage } from "@/app/components/auth/organisms/AIBLoginPage";
import { PlatformAdminLoginPage } from "@/app/components/auth/organisms/PlatformAdminLoginPage";
import { ProductSelectPage } from "@/app/components/auth/organisms/ProductSelectPage";

/**
 * Page: routing + layout only. Each auth screen is a real URL under /auth/*
 * (e.g. /auth/customer, /auth/rms) instead of a client-side view flag, and
 * all form/validation logic lives in the organism components + molecule hooks.
 */
export function AuthRoutes() {
  return (
    <Routes>
      <Route index element={<PortalSelectPage />} />
      <Route path="customer" element={<CustomerLoginPage />} />
      <Route path="rms" element={<RMSLoginPage />} />
      <Route path="aib" element={<AIBLoginPage />} />
      <Route path="admin" element={<PlatformAdminLoginPage />} />
      <Route path="product" element={<ProductSelectPage />} />
    </Routes>
  );
}
