// @ts-nocheck
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import "@google/model-viewer";
import logoSrc from "@/imports/image.png";
import {
  QrCode,
  Camera,
  BarChart2,
  Check,
  ChevronDown,
  Zap,
  Play,
  TrendingUp,
  Users,
  Crown,
  Boxes,
  Wand2,
  UserCheck,
  ChevronUp,
  Building2,
  CheckCircle,
  Smartphone,
} from "lucide-react";
import { Portal } from "../types";
import { fadeUp } from "../data";
import { Navbar } from "./Navbar";

export function LandingPage({
  onPortal,
}: Readonly<{ onPortal: (p: Portal) => void }>) {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [arFloat, setArFloat] = useState(0);
  useEffect(() => {
    let f: number;
    let t = 0;
    const tick = () => {
      t += 0.022;
      setArFloat(Math.sin(t) * 5);
      f = requestAnimationFrame(tick);
    };
    f = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(f);
  }, []);

  const features = [
    {
      icon: Wand2,
      label: "AI Menu Builder",
      desc: "Generate complete menus with AI in minutes",
      color: "#D97706",
    },
    {
      icon: QrCode,
      label: "QR Instant Ordering",
      desc: "Scan, browse, order, pay — no app needed",
      color: "#B91C1C",
    },
    {
      icon: Camera,
      label: "WebAR Food Preview",
      desc: "See dishes in augmented reality before ordering",
      color: "#7C3AED",
    },
    {
      icon: Building2,
      label: "Multi-Restaurant Mgmt",
      desc: "Run all your locations from one dashboard",
      color: "#059669",
    },
    {
      icon: Users,
      label: "Staff Portals",
      desc: "Reception, kitchen, and manager portals built-in",
      color: "#0369A1",
    },
    {
      icon: BarChart2,
      label: "Real-time Analytics",
      desc: "Revenue, orders, and QR scan insights live",
      color: "#D97706",
    },
  ];

  const steps = [
    "Register & set up your account",
    "Create your restaurant & upload branding",
    "Build your menu with AI assistance",
    "Generate QR codes for tables & items",
    "Staff go live — customers scan & order",
  ];

  const restaurantTypes = [
    "Fine Dining",
    "Casual Dining",
    "Cafe & Bakery",
    "Cloud Kitchen",
    "Food Court",
    "Hotel & Resort",
    "Bar & Lounge",
    "Fast Food",
  ];

  const testimonials = [
    {
      name: "Marco Bellini",
      role: "Owner, Osteria Centrale · Milan",
      quote:
        "HoloPlate transformed our service. AR preview increased AOV by 24%.",
      metric: "+24% AOV",
      initials: "MB",
    },
    {
      name: "Priya Sharma",
      role: "Director, Saffron Group · Dubai",
      quote:
        "We manage 6 locations from one dashboard. QR ordering cut wait times in half.",
      metric: "−50% wait time",
      initials: "PS",
    },
    {
      name: "James Okafor",
      role: "GM, The Rooftop · Lagos",
      quote:
        "Staff learned the reception portal in an hour. Order errors dropped to near zero.",
      metric: "−98% errors",
      initials: "JO",
    },
  ];

  const faqs = [
    {
      q: "How does the AI Menu Builder work?",
      a: "Our AI analyses your cuisine type, location, and preferences to generate complete menus with descriptions, pricing suggestions, nutrition info, and imagery — in seconds.",
    },
    {
      q: "Do customers need to download an app?",
      a: "No. Customers simply scan your QR code with their smartphone camera. The menu opens instantly in their browser — no app download required.",
    },
    {
      q: "How does WebAR food preview work?",
      a: "Dishes with AR enabled show a '3D Preview' button. Customers tap it and point their phone at any surface to see a life-size 3D render of the dish in their environment.",
    },
    {
      q: "Can I manage multiple restaurants?",
      a: "Yes. The Growth plan supports up to 5 restaurants, and Enterprise is unlimited. All managed from a single owner portal with unified analytics.",
    },
    {
      q: "How long does setup take?",
      a: "Most restaurants are live within 2 hours. Sign up, create your restaurant, run the AI Menu Builder, generate QR codes, and you're ready to serve.",
    },
  ];

  const plans = [
    {
      key: "starter",
      label: "Starter",
      price: "$49",
      highlight: false,
      features: [
        "1 restaurant",
        "50 menu items",
        "QR ordering",
        "Basic analytics",
        "Email support",
      ],
      cta: "Start Free Trial",
    },
    {
      key: "growth",
      label: "Growth",
      price: "$99",
      highlight: true,
      features: [
        "Up to 5 restaurants",
        "Unlimited menu items",
        "AI Menu Builder",
        "WebAR previews",
        "Staff portals",
        "Advanced analytics",
        "Priority support",
      ],
      cta: "Start Free Trial",
    },
    {
      key: "enterprise",
      label: "Enterprise",
      price: "Custom",
      highlight: false,
      features: [
        "Unlimited restaurants",
        "All Growth features",
        "White-label option",
        "API access",
        "Dedicated account manager",
        "SLA guarantee",
      ],
      cta: "Contact Sales",
    },
  ] as const;

  const socialProof = [
    { value: "2,400+", label: "Restaurants" },
    { value: "18M+", label: "Orders Processed" },
    { value: "40", label: "Countries" },
    { value: "4.9★", label: "Average Rating" },
  ];

  return (
    <div
      className="min-h-screen bg-white"
      style={{ fontFamily: "Outfit,sans-serif" }}
    >
      <Navbar onPortal={onPortal} />

      {/* HERO */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16 overflow-hidden"
        style={{ background: "#1C1917" }}
      >
        <div
          className="absolute top-1/3 left-1/3 w-[600px] h-[400px] rounded-full blur-[120px] opacity-20 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse, #B91C1C 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute top-2/3 right-1/4 w-[400px] h-[300px] rounded-full blur-[100px] opacity-15 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse, #D97706 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          {/* Left: copy */}
          <div className="flex-1 text-center lg:text-left space-y-6 max-w-xl mx-auto lg:mx-0">
            <motion.div
              {...fadeUp(0.1)}
              className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/80 text-sm px-4 py-2 rounded-full"
            >
              🚀 AI-Powered Restaurant Platform
            </motion.div>
            <motion.h1
              {...fadeUp(0.2)}
              className="text-4xl sm:text-5xl font-bold text-white leading-tight"
            >
              Build Your Restaurant
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #D97706, #F59E0B)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Empire with AI
              </span>
            </motion.h1>
            <motion.p
              {...fadeUp(0.3)}
              className="text-white/60 text-lg leading-relaxed"
            >
              From QR ordering to WebAR menus — HoloPlate gives every restaurant
              the technology once reserved for global chains.
            </motion.p>
            <motion.div
              {...fadeUp(0.4)}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3"
            >
              <button
                onClick={() => onPortal("auth")}
                className="px-7 py-3.5 rounded-2xl font-bold text-white text-sm transition-all hover:scale-105 hover:shadow-xl"
                style={{
                  background: "linear-gradient(135deg, #D97706, #B45309)",
                }}
              >
                Start Free Trial — 14 days free
              </button>
              <button
                onClick={() => onPortal("ar")}
                className="flex items-center gap-2 px-7 py-3.5 rounded-2xl font-bold text-white border border-white/20 hover:bg-white/10 transition-all text-sm"
              >
                <Camera size={15} style={{ color: "#F59E0B" }} />
                Try AR Demo
              </button>
            </motion.div>
            <motion.div
              {...fadeUp(0.5)}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-5 pt-2"
            >
              {socialProof.map(({ value, label }, i) => (
                <React.Fragment key={label}>
                  {i > 0 && (
                    <span className="text-white/20 hidden sm:block">|</span>
                  )}
                  <div className="text-center lg:text-left">
                    <div className="text-white font-bold text-base">
                      {value}
                    </div>
                    <div className="text-white/40 text-xs">{label}</div>
                  </div>
                </React.Fragment>
              ))}
            </motion.div>
          </div>

          {/* Right: Phone mockup with real 3D model-viewer */}
          <motion.div
            {...fadeUp(0.35)}
            className="flex-shrink-0 relative cursor-pointer"
            onClick={() => onPortal("ar")}
          >
            <div
              style={{
                transform: "rotateY(-8deg) rotateX(3deg)",
                perspective: "1000px",
              }}
            >
              {/* Phone frame */}
              <div
                className="relative w-52 h-[400px] rounded-[2.5rem] overflow-hidden shadow-2xl select-none"
                style={{
                  background: "#0A0908",
                  border: "6px solid #2A2520",
                  boxShadow:
                    "0 40px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04)",
                }}
              >
                {/* Notch */}
                <div
                  className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-5 rounded-full z-20"
                  style={{ background: "#0A0908" }}
                />
                {/* Screen — 3D model fills the phone */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(135deg, #1A1410 0%, #0D0B08 100%)",
                  }}
                >
                  {/* Ambient glow */}
                  <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-44 rounded-full blur-[45px] opacity-30 pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(ellipse, #D97706, transparent 70%)",
                    }}
                  />
                  {/* model-viewer inside phone */}
                  <div
                    className="absolute inset-0"
                    style={{ pointerEvents: "none" }}
                  >
                    <model-viewer
                      src="/sample.glb"
                      ios-src="/usdz/sample.usdz"
                      alt="Food dish 3D model preview"
                      auto-rotate
                      auto-rotate-delay={0}
                      rotation-per-second="30deg"
                      camera-controls={false as any}
                      shadow-intensity="0.8"
                      exposure="1.2"
                      style={
                        {
                          width: "100%",
                          height: "100%",
                          background: "transparent",
                          "--poster-color": "transparent",
                        } as React.CSSProperties
                      }
                    />
                  </div>
                  {/* Corner scan brackets */}
                  <div className="absolute inset-7 pointer-events-none">
                    <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-amber-400 opacity-70 rounded-tl" />
                    <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-amber-400 opacity-70 rounded-tr" />
                    <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-amber-400 opacity-70 rounded-bl" />
                    <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-amber-400 opacity-70 rounded-br" />
                  </div>
                  {/* AR Live badge */}
                  <div className="absolute top-8 left-3 flex items-center gap-1 bg-black/60 backdrop-blur-sm rounded-full px-2 py-1 border border-white/10 pointer-events-none">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-white text-[10px] font-medium">
                      3D Live
                    </span>
                  </div>
                  {/* Dish info bar */}
                  <div className="absolute bottom-6 left-3 right-3 bg-black/70 backdrop-blur-sm rounded-xl px-3 py-2 border border-white/10 pointer-events-none">
                    <div className="text-white text-xs font-bold">
                      "Rice & Curry Plate"
                    </div>
                    <div className="text-amber-400 text-xs font-semibold">
                      $18.00 · Tap to try AR
                    </div>
                  </div>
                </div>
              </div>
              {/* Play button overlay */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{
                    background: "rgba(217,119,6,0.85)",
                    boxShadow: "0 0 30px rgba(217,119,6,0.4)",
                  }}
                >
                  <Play size={18} className="fill-white text-white ml-0.5" />
                </div>
              </div>
            </div>
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-white/30 text-xs whitespace-nowrap flex items-center gap-1">
              <Smartphone size={11} /> Tap to experience full AR
            </div>
            {/* Glow behind phone */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 rounded-full blur-[60px] opacity-12 -z-10"
              style={{ background: "#D97706" }}
            />
          </motion.div>
        </div>

        <div
          className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
          style={{
            background: "linear-gradient(to bottom, transparent, #ffffff)",
          }}
        />
      </section>

      {/* PLATFORM PILLARS */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeUp(0)} className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Everything you need, nothing you don't
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              HoloPlate is the complete operating system for modern restaurants.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Wand2,
                label: "AI Menu Builder",
                desc: "Generate complete menus with AI",
                color: "#D97706",
              },
              {
                icon: QrCode,
                label: "QR Instant Ordering",
                desc: "Scan, browse, order, pay — no app needed",
                color: "#B91C1C",
              },
              {
                icon: Camera,
                label: "WebAR Food Preview",
                desc: "See dishes in augmented reality before ordering",
                color: "#7C3AED",
              },
            ].map(({ icon: Icon, label, desc, color }, i) => (
              <motion.div
                key={label}
                {...fadeUp(i * 0.1)}
                className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-md transition-shadow"
              >
                <div
                  className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center"
                  style={{ background: `${color}15` }}
                >
                  <Icon size={26} style={{ color }} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{label}</h3>
                <p className="text-sm text-gray-500">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeUp(0)} className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Packed with features that scale with you
            </h2>
            <p className="text-gray-500">
              Every tool a restaurant group needs, from day one to expansion.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map(({ icon: Icon, label, desc, color }, i) => (
              <motion.div
                key={label}
                {...fadeUp(i * 0.08)}
                className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all group"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-all"
                  style={{ background: `${color}15` }}
                >
                  <Icon size={22} style={{ color }} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{label}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeUp(0)} className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gray-100 text-gray-600 text-xs font-semibold px-4 py-2 rounded-full mb-4">
              <Boxes size={13} />
              Two powerful products
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Choose the right tool for your restaurant
            </h2>
            <p className="text-gray-500 max-w-lg mx-auto">
              Whether you need a full operations system or just a stunning
              digital menu, we have you covered.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6">
            {/* RMS */}
            <motion.div
              {...fadeUp(0.1)}
              className="rounded-3xl border-2 border-gray-100 p-8 hover:border-red-200 hover:shadow-xl transition-all group"
            >
              <div className="flex items-start justify-between mb-5">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{ background: "rgba(185,28,28,0.08)" }}
                >
                  <Crown size={28} style={{ color: "#B91C1C" }} />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">$99</div>
                  <div className="text-gray-400 text-xs">/month</div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Restaurant Management System
              </h3>
              <p className="text-gray-500 text-sm mb-5 leading-relaxed">
                Complete end-to-end operations — QR ordering, payments, kitchen
                display, table management, staff portals. The complete
                restaurant OS.
              </p>
              <div className="space-y-2 mb-6">
                {[
                  "QR code ordering for dine-in & takeaway",
                  "Reception & table management",
                  "Kitchen display system (KDS)",
                  "Integrated payment processing",
                  "Manager, reception & kitchen portals",
                  "Customer ordering & loyalty portal",
                  "Full revenue & order analytics",
                ].map((f) => (
                  <div
                    key={f}
                    className="flex items-center gap-2.5 text-sm text-gray-700"
                  >
                    <CheckCircle
                      size={14}
                      style={{ color: "#B91C1C" }}
                      className="flex-shrink-0"
                    />
                    {f}
                  </div>
                ))}
              </div>
              <button
                onClick={() => onPortal("auth")}
                className="w-full py-3 rounded-xl font-bold text-sm transition-all border-2 border-red-700 text-red-700 group-hover:bg-red-700 group-hover:text-white"
              >
                Start with RMS — Free 14 days
              </button>
            </motion.div>

            {/* AIB */}
            <motion.div
              {...fadeUp(0.2)}
              className="rounded-3xl border-2 border-amber-200 p-8 hover:border-amber-400 hover:shadow-xl transition-all group relative"
              style={{
                background: "linear-gradient(145deg, #FFFDF8, #FFF9EE)",
              }}
            >
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-500 text-white text-xs font-bold px-4 py-1.5 rounded-full">
                Most Popular
              </div>
              <div className="flex items-start justify-between mb-5">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{ background: "rgba(217,119,6,0.1)" }}
                >
                  <Wand2 size={28} style={{ color: "#D97706" }} />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">$49</div>
                  <div className="text-gray-400 text-xs">/month</div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                AI Menu Builder
              </h3>
              <p className="text-gray-500 text-sm mb-5 leading-relaxed">
                Build a stunning digital menu with AI. Generate QR codes, enable
                WebAR food previews, and share your menu online. No ordering
                system required.
              </p>
              <div className="space-y-2 mb-6">
                {[
                  "AI-generated menu descriptions & pricing",
                  "WebAR 3D food previews per dish",
                  "QR code generator & manager",
                  "Public online menu page with custom URL",
                  "Menu analytics & QR scan tracking",
                  "Browse-only customer experience",
                  "Can be combined with RMS",
                ].map((f) => (
                  <div
                    key={f}
                    className="flex items-center gap-2.5 text-sm text-gray-700"
                  >
                    <CheckCircle
                      size={14}
                      style={{ color: "#D97706" }}
                      className="flex-shrink-0"
                    />
                    {f}
                  </div>
                ))}
              </div>
              <button
                onClick={() => onPortal("auth")}
                className="w-full py-3 rounded-xl font-bold text-sm text-white transition-all hover:opacity-90"
                style={{
                  background: "linear-gradient(135deg, #D97706, #B45309)",
                }}
              >
                Start with AI Builder — Free 14 days
              </button>
            </motion.div>
          </div>
          <motion.p
            {...fadeUp(0.3)}
            className="text-center text-gray-400 text-sm mt-5"
          >
            Not sure?{" "}
            <button
              onClick={() => onPortal("auth")}
              className="text-amber-600 font-semibold hover:underline"
            >
              Create an account
            </button>{" "}
            and choose after — or use both products together.
          </motion.p>
        </div>
      </section>

      {/* WORKFLOW */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeUp(0)} className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Up and running in hours, not weeks
            </h2>
            <p className="text-gray-500">
              From sign-up to serving customers in five simple steps.
            </p>
          </motion.div>
          <div className="relative">
            <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-red-200 via-amber-200 to-emerald-200" />
            <div className="grid md:grid-cols-5 gap-5">
              {[
                {
                  n: 1,
                  icon: UserCheck,
                  label: "Register",
                  desc: "Create your restaurant account in 60 seconds",
                  color: "#B91C1C",
                  bg: "rgba(185,28,28,0.1)",
                },
                {
                  n: 2,
                  icon: Boxes,
                  label: "Choose Product",
                  desc: "Pick RMS for full ops or AI Builder for digital menus",
                  color: "#D97706",
                  bg: "rgba(217,119,6,0.1)",
                },
                {
                  n: 3,
                  icon: Wand2,
                  label: "Build Menu",
                  desc: "AI generates your menu with descriptions and imagery",
                  color: "#7C3AED",
                  bg: "rgba(124,58,237,0.1)",
                },
                {
                  n: 4,
                  icon: QrCode,
                  label: "Generate QR",
                  desc: "Create QR codes for tables, items, and your public menu",
                  color: "#0369A1",
                  bg: "rgba(3,105,161,0.1)",
                },
                {
                  n: 5,
                  icon: Zap,
                  label: "Go Live",
                  desc: "Share your menu or start accepting orders instantly",
                  color: "#059669",
                  bg: "rgba(5,150,105,0.1)",
                },
              ].map(({ n, icon: Icon, label, desc, color, bg }, i) => (
                <motion.div
                  key={n}
                  {...fadeUp(i * 0.1)}
                  className="flex flex-col items-center text-center"
                >
                  <div className="relative mb-4">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-md"
                      style={{
                        background: bg,
                        border: `1.5px solid ${color}20`,
                      }}
                    >
                      <Icon size={24} style={{ color }} />
                    </div>
                    <div
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold shadow"
                      style={{ background: color }}
                    >
                      {n}
                    </div>
                  </div>
                  <div className="font-bold text-gray-900 mb-1.5">{label}</div>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
          <motion.div {...fadeUp(0.6)} className="text-center mt-10">
            <button
              onClick={() => onPortal("auth")}
              className="px-8 py-3.5 rounded-2xl font-bold text-white text-sm transition-all hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #D97706, #B45309)",
              }}
            >
              Get Started Free
            </button>
          </motion.div>
        </div>
      </section>

      {/* RESTAURANT TYPES */}
      <section className="py-16 px-6 bg-gray-50 overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeUp(0)} className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Built for every type of restaurant
            </h2>
          </motion.div>
          <div className="flex flex-wrap justify-center gap-3">
            {restaurantTypes.map((type) => (
              <div
                key={type}
                className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm text-gray-700 font-medium hover:border-amber-400 hover:text-amber-700 transition-all cursor-default"
              >
                {type}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeUp(0)} className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Simple, transparent pricing
            </h2>
            <p className="text-gray-500">
              Start free for 14 days. No credit card required.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map(
              ({ key, label, price, highlight, features: fs, cta }, i) => (
                <motion.div
                  key={key}
                  {...fadeUp(i * 0.1)}
                  className={`bg-white rounded-2xl border-2 p-6 relative flex flex-col ${highlight ? "border-amber-400 shadow-xl shadow-amber-100" : "border-gray-100"}`}
                >
                  {highlight && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-500 text-white text-xs font-bold px-4 py-1 rounded-full">
                      Most Popular
                    </div>
                  )}
                  <div className="font-bold text-gray-900 text-lg">{label}</div>
                  <div className="mt-3 mb-5">
                    <span className="text-4xl font-bold text-gray-900">
                      {price}
                    </span>
                    {key !== "enterprise" && (
                      <span className="text-gray-400">/mo</span>
                    )}
                  </div>
                  <ul className="space-y-2.5 mb-8 flex-1">
                    {fs.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2.5 text-sm text-gray-600"
                      >
                        <Check
                          size={15}
                          className="text-emerald-500 mt-0.5 flex-shrink-0"
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => onPortal("auth")}
                    className={`w-full py-3 rounded-xl font-bold text-sm transition-all ${highlight ? "text-white hover:opacity-90" : "border border-gray-200 text-gray-700 hover:bg-gray-50"}`}
                    style={
                      highlight
                        ? {
                            background:
                              "linear-gradient(135deg, #D97706, #B45309)",
                          }
                        : undefined
                    }
                  >
                    {cta}
                  </button>
                </motion.div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeUp(0)} className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Loved by restaurants worldwide
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map(({ name, role, quote, metric, initials }, i) => (
              <motion.div
                key={name}
                {...fadeUp(i * 0.1)}
                className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-sm">
                    {initials}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">
                      {name}
                    </div>
                    <div className="text-xs text-gray-400">{role}</div>
                  </div>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  "{quote}"
                </p>
                <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1.5 rounded-full">
                  <TrendingUp size={11} />
                  {metric}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-2xl mx-auto">
          <motion.div {...fadeUp(0)} className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Frequently asked questions
            </h2>
          </motion.div>
          <div className="space-y-3">
            {faqs.map(({ q, a }, i) => (
              <motion.div
                key={i}
                {...fadeUp(i * 0.07)}
                className="border border-gray-100 rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 text-sm pr-4">
                    {q}
                  </span>
                  {faqOpen === i ? (
                    <ChevronUp
                      size={16}
                      className="text-gray-400 flex-shrink-0"
                    />
                  ) : (
                    <ChevronDown
                      size={16}
                      className="text-gray-400 flex-shrink-0"
                    />
                  )}
                </button>
                <AnimatePresence>
                  {faqOpen === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-4 text-sm text-gray-500 leading-relaxed">
                        {a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 px-6" style={{ background: "#1C1917" }}>
        <div className="max-w-2xl mx-auto text-center">
          <div className="absolute inset-0 pointer-events-none" />
          <motion.h2
            {...fadeUp(0)}
            className="text-4xl font-bold text-white mb-4"
          >
            Ready to transform your restaurant?
          </motion.h2>
          <motion.p {...fadeUp(0.1)} className="text-white/60 mb-8">
            Join 2,400+ restaurants already running on HoloPlate.
          </motion.p>
          <motion.button
            {...fadeUp(0.2)}
            onClick={() => onPortal("auth")}
            className="px-10 py-4 rounded-2xl font-bold text-white text-base transition-all hover:scale-105 hover:shadow-2xl"
            style={{ background: "linear-gradient(135deg, #D97706, #B45309)" }}
          >
            Start Your Free 14-Day Trial
          </motion.button>
          <motion.p {...fadeUp(0.3)} className="text-white/30 text-sm mt-4">
            No credit card required · Cancel anytime
          </motion.p>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#111" }} className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <ImageWithFallback
                  src={logoSrc}
                  alt="HoloPlate"
                  className="w-8 h-8 rounded-xl object-cover"
                />
                <span className="text-white font-bold text-lg">HoloPlate</span>
              </div>
              <p className="text-white/30 text-sm leading-relaxed">
                The AI-powered restaurant platform for the modern era.
              </p>
            </div>
            {[
              {
                title: "Product",
                links: [
                  "Features",
                  "Pricing",
                  "AI Builder",
                  "QR Manager",
                  "Analytics",
                ],
              },
              {
                title: "Company",
                links: ["About", "Blog", "Careers", "Press"],
              },
              { title: "Legal", links: ["Privacy", "Terms", "GDPR"] },
            ].map(({ title, links }) => (
              <div key={title}>
                <div className="text-white/60 font-semibold text-sm mb-4">
                  {title}
                </div>
                <ul className="space-y-2.5">
                  {links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="text-white/30 text-sm hover:text-white/60 transition-colors"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-white/20 text-xs">
              © 2025 HoloPlate. All rights reserved.
            </div>
            <div className="text-white/20 text-xs">
              Made with ❤️ for restaurants worldwide
            </div>
            <div className="text-white/20 text-xs">
              Powered by{" "}
              <a
                href="https://inflectivex.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 hover:text-white/60 transition-colors font-semibold"
              >
                InflectiveX
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ROOT
// ═══════════════════════════════════════════════════════════════════════════════
