// @ts-nocheck
import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
} from "motion/react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import "@google/model-viewer";
import logoSrc from "@/imports/image.png";
import {
  QrCode,
  Camera,
  BarChart2,
  Check,
  Plus,
  Minus,
  Zap,
  Users,
  Crown,
  Boxes,
  Wand2,
  UserCheck,
  Building2,
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Star,
} from "lucide-react";
import { Portal } from "../types";
import { Navbar } from "./Navbar";

// ─── Design tokens ───────────────────────────────────────────────────────────
// Red / ink / bone palette: brand red from theme.css, editorial neutrals
// borrowed from the cinema reference, saturated hero borrowed from BURGY.
const RED = "#B91C1C";
const RED_HOT = "#DC2626";
const AMBER = "#D97706";
const INK = "#141110";
const BONE = "#F4F1EC";
const DISPLAY = "'Anton', 'Bebas Neue', Impact, sans-serif";
const EASE = [0.22, 1, 0.36, 1] as const;

// ─── Content ─────────────────────────────────────────────────────────────────
const features = [
  { icon: Wand2, label: "AI Menu Builder", desc: "Generate complete menus — descriptions, pricing and imagery — in minutes." },
  { icon: QrCode, label: "QR Instant Ordering", desc: "Scan, browse, order, pay. No app download, no waiting for a server." },
  { icon: Camera, label: "WebAR Food Preview", desc: "Guests see a life-size 3D dish on their table before they order it." },
  { icon: Building2, label: "Multi-Restaurant", desc: "Run every location from one owner dashboard with unified reporting." },
  { icon: Users, label: "Staff Portals", desc: "Reception, kitchen and manager portals built in from day one." },
  { icon: BarChart2, label: "Real-time Analytics", desc: "Revenue, orders and QR-scan insights, live as service happens." },
];

const steps = [
  { icon: UserCheck, label: "Register", desc: "Create your restaurant account in 60 seconds." },
  { icon: Boxes, label: "Choose product", desc: "RMS for full operations, or AI Builder for digital menus." },
  { icon: Wand2, label: "Build menu", desc: "AI writes descriptions, suggests pricing and adds imagery." },
  { icon: QrCode, label: "Generate QR", desc: "Codes for tables, single items and your public menu." },
  { icon: Zap, label: "Go live", desc: "Share the menu or start accepting orders instantly." },
];

const restaurantTypes = [
  "Fine Dining", "Casual Dining", "Cafe & Bakery", "Cloud Kitchen",
  "Food Court", "Hotel & Resort", "Bar & Lounge", "Fast Food",
];

const testimonials = [
  { name: "Marco Bellini", role: "Owner, Osteria Centrale · Milan", quote: "HoloPlate transformed our service. AR preview increased AOV by 24%.", metric: "+24% AOV", initials: "MB" },
  { name: "Priya Sharma", role: "Director, Saffron Group · Dubai", quote: "We manage 6 locations from one dashboard. QR ordering cut wait times in half.", metric: "−50% wait time", initials: "PS" },
  { name: "James Okafor", role: "GM, The Rooftop · Lagos", quote: "Staff learned the reception portal in an hour. Order errors dropped to near zero.", metric: "−98% errors", initials: "JO" },
];

const faqs = [
  { q: "How does the AI Menu Builder work?", a: "Our AI analyses your cuisine type, location, and preferences to generate complete menus with descriptions, pricing suggestions, nutrition info, and imagery — in seconds." },
  { q: "Do customers need to download an app?", a: "No. Customers simply scan your QR code with their smartphone camera. The menu opens instantly in their browser — no app download required." },
  { q: "How does WebAR food preview work?", a: "Dishes with AR enabled show a '3D Preview' button. Customers tap it and point their phone at any surface to see a life-size 3D render of the dish in their environment." },
  { q: "Can I manage multiple restaurants?", a: "Yes. The Growth plan supports up to 5 restaurants, and Enterprise is unlimited. All managed from a single owner portal with unified analytics." },
  { q: "How long does setup take?", a: "Most restaurants are live within 2 hours. Sign up, create your restaurant, run the AI Menu Builder, generate QR codes, and you're ready to serve." },
];

const plans = [
  { key: "starter", label: "Starter", price: "$49", highlight: false, features: ["1 restaurant", "50 menu items", "QR ordering", "Basic analytics", "Email support"], cta: "Start Free Trial" },
  { key: "growth", label: "Growth", price: "$99", highlight: true, features: ["Up to 5 restaurants", "Unlimited menu items", "AI Menu Builder", "WebAR previews", "Staff portals", "Advanced analytics", "Priority support"], cta: "Start Free Trial" },
  { key: "enterprise", label: "Enterprise", price: "Custom", highlight: false, features: ["Unlimited restaurants", "All Growth features", "White-label option", "API access", "Dedicated account manager", "SLA guarantee"], cta: "Contact Sales" },
] as const;

const socialProof = [
  { value: "2,400+", label: "Restaurants" },
  { value: "18M+", label: "Orders processed" },
  { value: "40", label: "Countries" },
  { value: "4.9★", label: "Average rating" },
];

const dishPhotos = [
  "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&h=620&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500&h=620&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&h=620&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=500&h=620&fit=crop&auto=format",
];

// ─── Small building blocks ───────────────────────────────────────────────────
type Go = (p: Portal) => void;

/** Fades/slides content in once when it enters the viewport. */
function Reveal({ children, delay = 0, y = 32, x = 0, className = "", as = "div" }: any) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </Comp>
  );
}

/** Small uppercase label with a red dot — from the cinema reference. */
function Kicker({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div className={`inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] ${light ? "text-white/60" : "text-stone-500"}`}>
      <span className="relative flex h-3 w-3 items-center justify-center rounded-full border" style={{ borderColor: RED }}>
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: RED }} />
      </span>
      {children}
    </div>
  );
}

/** Values that animate on scroll collapse to a constant for reduced-motion users. */
function useMotionRange(progress, input, output) {
  const reduce = useReducedMotion();
  return useTransform(progress, input, reduce ? output.map(() => output[0]) : output);
}

// ─── 1. Hero (BURGY: saturated field, giant type split around the product) ──
function Hero({ onPortal }: { onPortal: Go }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const leftX = useMotionRange(scrollYProgress, [0, 1], [0, -260]);
  const rightX = useMotionRange(scrollYProgress, [0, 1], [0, 260]);
  const dishScale = useMotionRange(scrollYProgress, [0, 1], [1, 1.35]);
  const dishY = useMotionRange(scrollYProgress, [0, 1], [0, 140]);
  const ghostY = useMotionRange(scrollYProgress, [0, 1], [0, -120]);
  const fade = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  const words = { fontFamily: DISPLAY, fontSize: "clamp(4.5rem, 15vw, 14rem)", lineHeight: 0.85 };

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden pt-24 pb-10"
      style={{ background: `radial-gradient(120% 90% at 50% 35%, ${RED_HOT} 0%, ${RED} 45%, #6B1212 100%)` }}
    >
      {/* Ghost outline words in the background */}
      <motion.div style={{ y: ghostY }} className="pointer-events-none absolute inset-x-0 top-20 select-none text-center" aria-hidden>
        <div
          style={{ ...words, fontSize: "clamp(6rem, 22vw, 20rem)", WebkitTextStroke: "2px rgba(255,255,255,0.12)", color: "transparent" }}
        >
          HOLOPLATE
        </div>
      </motion.div>

      <div className="relative mx-auto flex max-w-7xl flex-col px-6">
        {/* Giant split headline */}
        <div className="relative h-[62vh] min-h-[420px]">
          <motion.h1
            style={{ ...words, x: leftX, opacity: fade }}
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: EASE }}
            className="absolute left-0 top-[4%] z-0 text-white"
          >
            TASTE
            <span className="sr-only"> it in 3D — the AI-powered restaurant platform</span>
          </motion.h1>
          <motion.div
            style={{ ...words, x: rightX, opacity: fade }}
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: EASE }}
            className="absolute right-0 top-[42%] z-20 text-white"
            aria-hidden
          >
            IN 3D
          </motion.div>

          {/* The dish — real 3D model, spinning */}
          <motion.div
            style={{ scale: dishScale, y: dishY }}
            initial={{ opacity: 0, scale: 0.7, rotate: -12 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, delay: 0.15, ease: EASE }}
            className="absolute left-1/2 top-1/2 z-10 h-[min(70vw,520px)] w-[min(70vw,520px)] -translate-x-1/2 -translate-y-1/2"
          >
            <div className="absolute inset-[12%] rounded-full blur-3xl" style={{ background: "rgba(255,190,120,0.35)" }} />
            <div className="absolute inset-[6%] rounded-full border border-white/15" />
            <div className="absolute inset-0 rounded-full border border-dashed border-white/10" />
            <div className="pointer-events-none absolute inset-0">
              <model-viewer
                src="/sample.glb"
                ios-src="/usdz/sample.usdz"
                alt="Rotating 3D model of a plated dish"
                auto-rotate
                auto-rotate-delay={0}
                rotation-per-second="24deg"
                camera-controls={false as any}
                shadow-intensity="1"
                exposure="1.15"
                style={{ width: "100%", height: "100%", background: "transparent", "--poster-color": "transparent" } as React.CSSProperties}
              />
            </div>
          </motion.div>

          {/* Callout lines with nodes */}
          <motion.div
            style={{ opacity: fade }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="absolute left-0 top-[68%] z-20 hidden w-[34%] lg:block"
          >
            <div className="text-sm font-semibold text-white">Scan your table</div>
            <div className="text-xs text-white/60">no app, no waiting</div>
            <div className="mt-2 flex items-center">
              <div className="h-px flex-1 bg-white/40" />
              <div className="h-3.5 w-3.5 rounded-full border-2 border-white bg-white/20" />
            </div>
          </motion.div>
          <motion.div
            style={{ opacity: fade }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.05, duration: 0.8 }}
            className="absolute right-0 top-[80%] z-20 hidden w-[32%] text-right lg:block"
          >
            <div className="text-sm font-semibold text-white">See it before you order</div>
            <div className="text-xs text-white/60">life-size WebAR on any table</div>
            <div className="mt-2 flex items-center">
              <div className="h-3.5 w-3.5 rounded-full border-2 border-white bg-white/20" />
              <div className="h-px flex-1 bg-white/40" />
            </div>
          </motion.div>
        </div>

        {/* White info strip + dark stat card */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
          className="relative z-30 mt-6 grid items-end gap-4 md:grid-cols-[1fr_auto]"
        >
          <div className="flex flex-col items-center gap-5 rounded-[2rem] bg-white px-6 py-6 text-center shadow-2xl md:flex-row md:justify-between md:px-10 md:text-left">
            <button
              onClick={() => onPortal("ar")}
              className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-xs font-bold uppercase tracking-[0.2em] underline decoration-2 underline-offset-4"
              style={{ color: RED }}
            >
              <Camera size={14} /> Try the AR demo
            </button>
            <p className="max-w-sm text-lg font-medium leading-snug text-stone-800">
              The restaurant OS for those who want more than just a menu.
            </p>
            <button
              onClick={() => onPortal("auth")}
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-transform hover:scale-105"
              style={{ background: INK }}
            >
              Start free trial <ArrowRight size={16} />
            </button>
          </div>
          <div
            className="relative flex flex-col items-center justify-center rounded-[2rem] px-10 py-7 text-white shadow-2xl md:-mt-16"
            style={{ background: INK }}
          >
            <div style={{ fontFamily: DISPLAY }} className="text-5xl leading-none">2,400+</div>
            <div className="mt-1 text-xs text-white/60">restaurants already live</div>
            <div className="mt-3 flex -space-x-2">
              {testimonials.map((t, i) => (
                <div
                  key={t.initials}
                  className="flex h-8 w-8 items-center justify-center rounded-full border-2 text-[10px] font-bold"
                  style={{ borderColor: INK, background: [RED, AMBER, "#F5F5F4"][i], color: i === 2 ? INK : "#fff" }}
                >
                  {t.initials}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── 2. Marquee ──────────────────────────────────────────────────────────────
function Marquee() {
  const reduce = useReducedMotion();
  const items = [...restaurantTypes, ...restaurantTypes];
  const row = (reverse: boolean, dark: boolean) => (
    <div className={`flex overflow-hidden py-4 ${dark ? "text-white" : ""}`} style={{ background: dark ? INK : BONE, color: dark ? undefined : INK }}>
      <motion.div
        className="flex shrink-0 items-center gap-10 pr-10"
        animate={reduce ? undefined : { x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
      >
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap text-3xl uppercase md:text-4xl" style={{ fontFamily: DISPLAY }}>
            {t}
            <Star size={18} className="shrink-0" style={{ color: RED, fill: RED }} />
          </span>
        ))}
      </motion.div>
    </div>
  );
  return (
    <section aria-label="Built for every type of restaurant" className="relative -rotate-1 scale-[1.02]">
      {row(false, true)}
      {row(true, false)}
    </section>
  );
}

// ─── 3. Editorial spread (Cinema: numbered corners, circle guides, ticket) ──
function Editorial({ onPortal }: { onPortal: Go }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useMotionRange(scrollYProgress, [0, 1], [0, 90]);
  const cardScale = useMotionRange(scrollYProgress, [0.1, 0.45], [0.85, 1]);
  const cardRotate = useMotionRange(scrollYProgress, [0.1, 0.45], [-6, 0]);
  const leftY = useMotionRange(scrollYProgress, [0, 1], [120, -120]);
  const rightY = useMotionRange(scrollYProgress, [0, 1], [180, -60]);

  return (
    <section ref={ref} className="relative overflow-hidden px-6 py-28" style={{ background: BONE }}>
      {/* circle guides */}
      <motion.div style={{ rotate }} className="pointer-events-none absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2" aria-hidden>
        <div className="absolute inset-0 rounded-full border border-stone-300/70" />
        <div className="absolute inset-[18%] rounded-full border border-dashed border-stone-300/70" />
        <div className="absolute left-1/2 top-0 h-full w-px bg-stone-300/50" />
        <div className="absolute left-0 top-1/2 h-px w-full bg-stone-300/50" />
        <div className="absolute left-1/2 top-[-6px] h-3 w-3 -translate-x-1/2 rounded-full" style={{ background: RED }} />
      </motion.div>

      {/* numbered corners */}
      {["01", "02", "03", "04"].map((n, i) => (
        <div
          key={n}
          className={`absolute hidden font-semibold text-stone-400 md:block ${["left-8 top-8", "left-24 top-8", "right-24 top-8", "right-8 top-8"][i]}`}
          style={{ fontFamily: DISPLAY }}
        >
          {n}
        </div>
      ))}

      <div className="relative mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Kicker>The platform</Kicker>
          <h2 className="mt-5 uppercase leading-[0.95] text-stone-900" style={{ fontFamily: DISPLAY, fontSize: "clamp(2.5rem, 6vw, 4.75rem)" }}>
            One platform. Every table,
            <br />
            every order, every location.
          </h2>
          <div className="mt-6 flex items-center justify-center gap-3 text-stone-400">
            <ArrowLeft size={22} strokeWidth={1.25} />
            <span className="h-px w-16" style={{ background: RED }} />
            <ArrowRight size={22} strokeWidth={1.25} style={{ color: RED }} />
          </div>
        </Reveal>

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-[1fr_auto_1fr]">
          {/* Left column */}
          <div className="space-y-10">
            <Reveal x={-40} className="max-w-xs">
              <Kicker>AI Menu</Kicker>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">
                <span className="font-semibold text-stone-900">Part A.</span> Describe your cuisine and the AI drafts the whole menu —
                dishes, descriptions, pricing suggestions and imagery.
              </p>
            </Reveal>
            <motion.div style={{ y: leftY }} className="relative hidden h-72 lg:block">
              <div className="absolute left-0 top-0 h-52 w-40 overflow-hidden rounded-xl shadow-xl">
                <ImageWithFallback src={dishPhotos[0]} alt="Plated pizza" className="h-full w-full object-cover" />
              </div>
              <div className="absolute left-28 top-24 h-48 w-36 overflow-hidden rounded-xl border-4 shadow-xl" style={{ borderColor: BONE }}>
                <ImageWithFallback src={dishPhotos[1]} alt="Bowl of soup" className="h-full w-full object-cover" />
              </div>
            </motion.div>
          </div>

          {/* Center: order "ticket" card */}
          <motion.div style={{ scale: cardScale, rotate: cardRotate }} className="relative mx-auto w-[300px]">
            <div className="absolute -top-5 left-1/2 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full text-white shadow-lg" style={{ background: RED }}>
              <QrCode size={18} />
            </div>
            <div className="rounded-[1.75rem] p-5 pt-8 text-white shadow-2xl" style={{ background: INK }}>
              <div className="text-center text-[10px] uppercase tracking-[0.3em] text-white/50">Table</div>
              <div className="text-center text-5xl leading-none" style={{ fontFamily: DISPLAY }}>
                12
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <div className="col-span-2 flex items-center justify-between rounded-xl bg-white/5 p-3">
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-white/40">Now viewing</div>
                    <div className="text-sm font-semibold">Rice &amp; Curry Plate</div>
                  </div>
                  <div className="rounded-full px-2 py-1 text-[10px] font-bold" style={{ background: "rgba(220,38,38,0.2)", color: "#FCA5A5" }}>
                    3D
                  </div>
                </div>
                {[
                  ["Guests", "4"],
                  ["Time", "7:30 PM"],
                  ["Kitchen", "Ready"],
                  ["Total", "$62.00"],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-xl bg-white/5 p-3 text-center">
                    <div className="text-[10px] uppercase tracking-widest text-white/40">{k}</div>
                    <div className="text-sm font-semibold">{v}</div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => onPortal("ar")}
                className="mt-3 flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-opacity hover:opacity-90"
                style={{ background: RED }}
              >
                Preview in AR <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>

          {/* Right column */}
          <div className="space-y-10 lg:text-right">
            <Reveal x={40} className="max-w-xs lg:ml-auto">
              <Kicker>WebAR</Kicker>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">
                <span className="font-semibold text-stone-900">Part B.</span> Guests tap “3D Preview” and place a life-size dish on
                their table — straight from the browser.
              </p>
            </Reveal>
            <motion.div style={{ y: rightY }} className="relative hidden h-72 lg:block">
              <div className="absolute right-0 top-0 h-52 w-40 overflow-hidden rounded-xl shadow-xl">
                <ImageWithFallback src={dishPhotos[2]} alt="Salad and grilled dish" className="h-full w-full object-cover" />
              </div>
              <div className="absolute right-28 top-24 h-48 w-36 overflow-hidden rounded-xl border-4 shadow-xl" style={{ borderColor: BONE }}>
                <ImageWithFallback src={dishPhotos[3]} alt="Steak dinner" className="h-full w-full object-cover" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── 4. Pinned horizontal feature gallery ───────────────────────────────────
function FeatureGallery() {
  const ref = useRef(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const distance = useMotionValue(0);
  const [active, setActive] = useState(1);

  useEffect(() => {
    const measure = () => {
      if (trackRef.current) distance.set(Math.max(0, trackRef.current.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [distance]);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const x = useTransform([smooth, distance], ([p, d]) => -p * d);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useMotionValueEvent(scrollYProgress, "change", (v) =>
    setActive(Math.min(features.length, Math.floor(v * features.length) + 1)),
  );

  return (
    <section ref={ref} className="relative" style={{ height: `${features.length * 55 + 100}vh`, background: INK }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="mx-auto mb-10 flex w-full max-w-7xl items-end justify-between gap-6 px-6">
          <div>
            <Kicker light>Features</Kicker>
            <h2 className="mt-4 uppercase leading-[0.9] text-white" style={{ fontFamily: DISPLAY, fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
              Packed for service.
              <br />
              <span style={{ color: RED_HOT }}>Built to scale.</span>
            </h2>
          </div>
          <div className="hidden text-right text-white/50 sm:block">
            <div className="text-[10px] uppercase tracking-[0.3em]">Feature</div>
            <div className="text-white" style={{ fontFamily: DISPLAY, fontSize: "2.5rem", lineHeight: 1 }}>
              {String(active).padStart(2, "0")}
              <span className="text-white/30"> / {String(features.length).padStart(2, "0")}</span>
            </div>
          </div>
        </div>

        <motion.div ref={trackRef} style={{ x }} className="flex w-max gap-6 px-6 md:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]">
          {features.map(({ icon: Icon, label, desc }, i) => (
            <article
              key={label}
              className="group relative flex h-[52vh] min-h-[340px] w-[78vw] flex-col justify-between overflow-hidden rounded-[2rem] border border-white/10 p-8 sm:w-[420px]"
              style={{ background: i % 2 ? "#1E1A18" : "#191514" }}
            >
              <div
                className="pointer-events-none absolute -right-6 -top-10 select-none text-white/[0.04]"
                style={{ fontFamily: DISPLAY, fontSize: "14rem", lineHeight: 1 }}
                aria-hidden
              >
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl" style={{ background: "rgba(220,38,38,0.15)" }}>
                <Icon size={26} style={{ color: "#F87171" }} />
              </div>
              <div>
                <div className="mb-4 h-px w-12" style={{ background: RED_HOT }} />
                <h3 className="text-3xl uppercase text-white" style={{ fontFamily: DISPLAY }}>
                  {label}
                </h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/60">{desc}</p>
              </div>
            </article>
          ))}
        </motion.div>

        <div className="mx-auto mt-10 w-full max-w-7xl px-6">
          <div className="h-px w-full bg-white/10">
            <motion.div className="h-px" style={{ width: bar, background: RED_HOT }} />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── 5. Products (Cinema: stat circles + huge sliding type) ─────────────────
function Products({ onPortal }: { onPortal: Go }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 20%"] });
  const lineA = useMotionRange(scrollYProgress, [0, 1], [-320, 0]);
  const lineB = useMotionRange(scrollYProgress, [0, 1], [320, 0]);

  const circles = [
    { top: "AI menu", big: "60s", bg: "#fff", fg: INK, border: true },
    { top: "WebAR", big: "3D", bg: RED, fg: "#fff" },
    { top: "Apps needed", big: "0", bg: INK, fg: "#fff" },
  ];

  const products = [
    {
      icon: Crown,
      name: "Restaurant Management System",
      tag: "RMS",
      price: "$99",
      desc: "End-to-end operations — QR ordering, payments, kitchen display, table management and staff portals.",
      list: ["QR ordering for dine-in & takeaway", "Reception & table management", "Kitchen display system", "Integrated payments", "Manager, reception & kitchen portals", "Full revenue & order analytics"],
      cta: "Start with RMS",
      dark: true,
    },
    {
      icon: Wand2,
      name: "AI Menu Builder",
      tag: "AIB",
      price: "$49",
      desc: "A stunning digital menu built by AI, with QR codes, WebAR previews and a public menu page. No ordering system required.",
      list: ["AI descriptions & pricing", "WebAR 3D previews per dish", "QR code generator & manager", "Public menu with custom URL", "Menu & QR-scan analytics", "Combine with RMS anytime"],
      cta: "Start with AI Builder",
      dark: false,
    },
  ];

  return (
    <section ref={ref} className="relative overflow-hidden bg-white px-6 pb-28 pt-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-center gap-4">
          {circles.map((c, i) => (
            <motion.div
              key={c.top}
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: EASE }}
              className={`flex h-28 w-28 flex-col items-center justify-center rounded-full shadow-lg ${c.border ? "border border-stone-200" : ""}`}
              style={{ background: c.bg, color: c.fg }}
            >
              <div className="text-[10px] uppercase tracking-widest opacity-70">{c.top}</div>
              <div className="text-4xl leading-none" style={{ fontFamily: DISPLAY }}>
                {c.big}
              </div>
            </motion.div>
          ))}
        </div>

        <h2 className="mt-12 uppercase leading-[0.85] text-stone-900" style={{ fontFamily: DISPLAY }}>
          <motion.span style={{ x: lineA }} className="flex items-baseline gap-4" >
            <span style={{ fontSize: "clamp(3.5rem, 11vw, 9.5rem)" }}>Built</span>
            <span className="text-stone-400" style={{ fontSize: "clamp(1.5rem, 4vw, 3.5rem)" }}>for</span>
          </motion.span>
          <motion.span style={{ x: lineB, fontSize: "clamp(3.5rem, 11vw, 9.5rem)" }} className="block text-right">
            Restaurateurs
          </motion.span>
        </h2>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {products.map((p, i) => (
            <Reveal key={p.tag} delay={i * 0.12}>
              <div
                className={`group flex h-full flex-col rounded-[2rem] p-8 transition-transform duration-500 hover:-translate-y-2 ${p.dark ? "text-white" : "border border-stone-200 text-stone-900"}`}
                style={{ background: p.dark ? INK : BONE }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl" style={{ background: p.dark ? "rgba(220,38,38,0.15)" : "rgba(185,28,28,0.08)" }}>
                    <p.icon size={26} style={{ color: p.dark ? "#F87171" : RED }} />
                  </div>
                  <div className="text-right">
                    <div className="text-4xl leading-none" style={{ fontFamily: DISPLAY }}>
                      {p.price}
                    </div>
                    <div className="text-xs opacity-50">/month</div>
                  </div>
                </div>
                <div className="mt-6 text-[11px] font-semibold uppercase tracking-[0.25em]" style={{ color: p.dark ? "#F87171" : RED }}>
                  {p.tag}
                </div>
                <h3 className="mt-1 text-3xl uppercase" style={{ fontFamily: DISPLAY }}>
                  {p.name}
                </h3>
                <p className={`mt-3 text-sm leading-relaxed ${p.dark ? "text-white/60" : "text-stone-600"}`}>{p.desc}</p>
                <ul className="mt-6 flex-1 space-y-2.5">
                  {p.list.map((f) => (
                    <li key={f} className={`flex items-center gap-2.5 text-sm ${p.dark ? "text-white/80" : "text-stone-700"}`}>
                      <Check size={15} className="shrink-0" style={{ color: p.dark ? "#F87171" : RED }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => onPortal("auth")}
                  className="mt-8 flex items-center justify-between rounded-full px-6 py-3.5 text-sm font-bold uppercase tracking-wider transition-opacity hover:opacity-90"
                  style={{ background: p.dark ? RED : INK, color: "#fff" }}
                >
                  {p.cta} — free 14 days <ArrowUpRight size={18} />
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 6. Workflow with a scroll-drawn timeline ───────────────────────────────
function Workflow({ onPortal }: { onPortal: Go }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  return (
    <section ref={ref} className="relative px-6 py-28" style={{ background: BONE }}>
      <div className="mx-auto max-w-5xl">
        <Reveal className="text-center">
          <Kicker>How it works</Kicker>
          <h2 className="mt-5 uppercase leading-[0.95] text-stone-900" style={{ fontFamily: DISPLAY, fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}>
            Live in hours, not weeks
          </h2>
        </Reveal>

        <div className="relative mt-20">
          <div className="absolute bottom-0 left-6 top-0 w-px bg-stone-300 md:left-1/2" />
          <motion.div
            className="absolute bottom-0 left-6 top-0 w-px origin-top md:left-1/2"
            style={{ scaleY, background: RED }}
          />
          <div className="space-y-16">
            {steps.map(({ icon: Icon, label, desc }, i) => {
              const right = i % 2 === 1;
              return (
                <div key={label} className="relative grid items-center md:grid-cols-2">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "-120px" }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="absolute left-6 top-1/2 z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-white shadow-lg md:left-1/2"
                    style={{ background: i === steps.length - 1 ? RED : INK }}
                  >
                    <Icon size={20} />
                  </motion.div>
                  <Reveal
                    x={right ? 60 : -60}
                    y={0}
                    className={`pl-16 md:pl-0 ${right ? "md:col-start-2 md:pl-16" : "md:pr-16 md:text-right"}`}
                  >
                    <div className="text-stone-300" style={{ fontFamily: DISPLAY, fontSize: "4rem", lineHeight: 1 }}>
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <h3 className="text-2xl uppercase text-stone-900" style={{ fontFamily: DISPLAY }}>
                      {label}
                    </h3>
                    <p className="mt-1 text-sm text-stone-600">{desc}</p>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>

        <Reveal className="mt-20 text-center">
          <button
            onClick={() => onPortal("auth")}
            className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-bold uppercase tracking-wider text-white transition-transform hover:scale-105"
            style={{ background: RED }}
          >
            Get started free <ArrowRight size={16} />
          </button>
        </Reveal>
      </div>
    </section>
  );
}

// ─── 7. Pricing ──────────────────────────────────────────────────────────────
function Pricing({ onPortal }: { onPortal: Go }) {
  return (
    <section className="px-6 py-28" style={{ background: INK }}>
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Kicker light>Pricing</Kicker>
            <h2 className="mt-5 uppercase leading-[0.9] text-white" style={{ fontFamily: DISPLAY, fontSize: "clamp(2.5rem, 6vw, 4.75rem)" }}>
              Simple. Transparent.
            </h2>
          </div>
          <p className="max-w-xs text-sm text-white/50">Start free for 14 days. No credit card required. Cancel anytime.</p>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {plans.map(({ key, label, price, highlight, features: fs, cta }, i) => (
            <Reveal key={key} delay={i * 0.1} y={50}>
              <div
                className={`relative flex h-full flex-col rounded-[2rem] p-8 ${highlight ? "text-white md:-translate-y-4" : "border border-white/10 text-white"}`}
                style={{ background: highlight ? `linear-gradient(160deg, ${RED_HOT}, ${RED} 55%, #7F1D1D)` : "#1B1716" }}
              >
                {highlight && (
                  <div className="absolute right-6 top-6 rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest" style={{ color: RED }}>
                    Most popular
                  </div>
                )}
                <div className="text-[11px] font-semibold uppercase tracking-[0.25em] text-white/60">{label}</div>
                <div className="mt-4 flex items-baseline gap-1">
                  <span style={{ fontFamily: DISPLAY, fontSize: "4rem", lineHeight: 1 }}>{price}</span>
                  {key !== "enterprise" && <span className="text-white/50">/mo</span>}
                </div>
                <ul className="mb-8 mt-8 flex-1 space-y-3">
                  {fs.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-white/80">
                      <Check size={15} className="mt-0.5 shrink-0" style={{ color: highlight ? "#fff" : "#F87171" }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => onPortal("auth")}
                  className={`w-full rounded-full py-3.5 text-sm font-bold uppercase tracking-wider transition-opacity hover:opacity-90 ${highlight ? "bg-white" : "border border-white/20 text-white hover:bg-white/5"}`}
                  style={highlight ? { color: RED } : undefined}
                >
                  {cta}
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 8. Testimonials (Cinema: red-bar pull quotes) ──────────────────────────
function Testimonials() {
  return (
    <section className="bg-white px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Kicker>Restaurateurs say</Kicker>
        </Reveal>
        <div className="mt-12 grid gap-12 md:grid-cols-3">
          {testimonials.map(({ name, role, quote, metric, initials }, i) => (
            <Reveal key={name} delay={i * 0.12}>
              <figure className="flex h-full flex-col border-l-4 pl-6" style={{ borderColor: RED }}>
                <blockquote className="flex-1 text-2xl uppercase leading-tight text-stone-900" style={{ fontFamily: DISPLAY }}>
                  “{quote}”
                </blockquote>
                <div className="mt-6 inline-flex w-fit rounded-full px-3 py-1 text-xs font-bold" style={{ background: "rgba(185,28,28,0.08)", color: RED }}>
                  {metric}
                </div>
                <figcaption className="mt-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold text-white" style={{ background: INK }}>
                    {initials}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-stone-900">{name}</div>
                    <div className="text-xs text-stone-500">{role}</div>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 9. FAQ ──────────────────────────────────────────────────────────────────
function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="px-6 py-28" style={{ background: BONE }}>
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <Kicker>FAQ</Kicker>
          <h2 className="mt-5 uppercase leading-[0.95] text-stone-900" style={{ fontFamily: DISPLAY, fontSize: "clamp(2.5rem, 5vw, 4rem)" }}>
            Questions,
            <br />
            answered.
          </h2>
        </Reveal>
        <div className="divide-y divide-stone-300 border-y border-stone-300">
          {faqs.map(({ q, a }, i) => (
            <Reveal key={q} delay={i * 0.05} y={20}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                className="flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className="text-lg font-semibold text-stone-900">{q}</span>
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors"
                  style={{ background: open === i ? RED : "transparent", color: open === i ? "#fff" : INK, border: open === i ? "none" : "1px solid #d6d3d1" }}
                >
                  {open === i ? <Minus size={14} /> : <Plus size={14} />}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-xl pb-6 text-sm leading-relaxed text-stone-600">{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 10. Final CTA + footer ─────────────────────────────────────────────────
function FinalCta({ onPortal }: { onPortal: Go }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const scale = useMotionRange(scrollYProgress, [0, 1], [0.7, 1]);
  const words = ["Scan.", "Savor.", "Scale."];

  return (
    <section
      ref={ref}
      className="relative overflow-hidden px-6 py-32 text-center"
      style={{ background: `radial-gradient(120% 90% at 50% 100%, ${RED_HOT} 0%, ${RED} 45%, #6B1212 100%)` }}
    >
      <motion.h2 style={{ scale }} className="uppercase leading-[0.85] text-white" >
        {words.map((w, i) => (
          <motion.span
            key={w}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.12, ease: EASE }}
            className="block"
            style={{ fontFamily: DISPLAY, fontSize: "clamp(4rem, 14vw, 12rem)" }}
          >
            {w}
          </motion.span>
        ))}
      </motion.h2>
      <Reveal delay={0.3} className="mt-10">
        <p className="mx-auto max-w-md text-white/70">Join 2,400+ restaurants already running on HoloPlate.</p>
        <button
          onClick={() => onPortal("auth")}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-10 py-4 text-sm font-bold uppercase tracking-wider transition-transform hover:scale-105"
          style={{ color: RED }}
        >
          Start your free 14-day trial <ArrowRight size={16} />
        </button>
        <p className="mt-4 text-xs text-white/50">No credit card required · Cancel anytime</p>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-6 pb-10 pt-16" style={{ background: INK }}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-3 flex items-center gap-2.5">
              <ImageWithFallback src={logoSrc} alt="HoloPlate" className="h-8 w-8 rounded-xl object-cover" />
              <span className="text-lg font-bold text-white">HoloPlate</span>
            </div>
            <p className="text-sm leading-relaxed text-white/40">The AI-powered restaurant platform for the modern era.</p>
          </div>
          {[
            { title: "Product", links: ["Features", "Pricing", "AI Builder", "QR Manager", "Analytics"] },
            { title: "Company", links: ["About", "Blog", "Careers", "Press"] },
            { title: "Legal", links: ["Privacy", "Terms", "GDPR"] },
          ].map(({ title, links }) => (
            <div key={title}>
              <div className="mb-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/60">{title}</div>
              <ul className="space-y-2.5">
                {links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-white/40 transition-colors hover:text-white/80">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div
          className="select-none overflow-hidden whitespace-nowrap text-center uppercase leading-none text-white/[0.06]"
          style={{ fontFamily: DISPLAY, fontSize: "clamp(4rem, 17vw, 15rem)" }}
          aria-hidden
        >
          HoloPlate
        </div>
        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/30 sm:flex-row">
          <div>© 2025 HoloPlate. All rights reserved.</div>
          <div>Made with ❤️ for restaurants worldwide</div>
          <div>
            Powered by{" "}
            <a href="https://inflectivex.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-white/50 transition-colors hover:text-white/80">
              InflectiveX
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────
export function LandingPage({ onPortal }: Readonly<{ onPortal: (p: Portal) => void }>) {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });

  return (
    // overflow-x: clip (not hidden) so the sticky gallery keeps working
    <div className="min-h-screen bg-white" style={{ fontFamily: "Outfit,sans-serif", overflowX: "clip" }}>
      <motion.div
        className="fixed left-0 right-0 top-0 z-[60] h-[3px] origin-left"
        style={{ scaleX: progress, background: AMBER }}
        aria-hidden
      />
      <Navbar onPortal={onPortal} />
      <Hero onPortal={onPortal} />
      <Marquee />
      <Editorial onPortal={onPortal} />
      <FeatureGallery />
      <Products onPortal={onPortal} />
      <Workflow onPortal={onPortal} />
      <Pricing onPortal={onPortal} />
      <Testimonials />
      <Faq />
      <FinalCta onPortal={onPortal} />
      <Footer />
    </div>
  );
}
