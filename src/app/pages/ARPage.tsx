// @ts-nocheck
import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import "@google/model-viewer";
import {
  Camera,
  Star,
  X,
  Sparkles,
  RefreshCw,
  ChevronRight,
  Clock,
  Package,
  Maximize2,
  Smartphone,
  RotateCcw,
  Move,
  Flame,
} from "lucide-react";
import { AIBuilderItem, AuthView } from "../types";

export function ARPage({
  onBack,
  onSignUp,
  item,
}: Readonly<{
  onBack: () => void;
  onSignUp: () => void;
  item?: AIBuilderItem | null;
}>) {
  const [cameraReady, setCameraReady] = useState<
    "loading" | "active" | "denied"
  >("loading");
  const [phase, setPhase] = useState<"scanning" | "placed">("scanning");
  const [view, setView] = useState<"ar" | "3d">("ar");
  const [activeMode, setActiveMode] = useState<
    "move" | "rotate" | "scale" | "reset" | null
  >(null);
  const [captureMode, setCaptureMode] = useState<"photo" | "video">("photo");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [flashVisible, setFlashVisible] = useState(false);
  const [showHowItWorks, setShowHowItWorks] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Request camera access
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: "environment" },
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
        setCameraReady("active");
      } catch {
        if (!cancelled) setCameraReady("denied");
      }
    })();
    return () => {
      cancelled = true;
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    };
  }, []);

  // Auto scan → place animation
  useEffect(() => {
    if (cameraReady === "loading") return;
    let prog = 0;
    const iv = setInterval(() => {
      prog += 2;
      setScanProgress(Math.min(prog, 100));
      if (prog >= 100) {
        clearInterval(iv);
        setTimeout(() => setPhase("placed"), 500);
      }
    }, 50);
    return () => clearInterval(iv);
  }, [cameraReady]);

  const pulse = (id: typeof activeMode) => {
    setActiveMode(id);
    setTimeout(() => setActiveMode(null), 400);
  };
  const handleCapture = () => {
    setFlashVisible(true);
    setTimeout(() => setFlashVisible(false), 250);
  };

  const handleReset = () => {
    pulse("reset");
    setPhase("scanning");
    setScanProgress(0);
    let prog = 0;
    const iv = setInterval(() => {
      prog += 2;
      setScanProgress(Math.min(prog, 100));
      if (prog >= 100) {
        clearInterval(iv);
        setTimeout(() => setPhase("placed"), 500);
      }
    }, 50);
  };

  const modelViewerRef = useRef<any>(null);
  const orbitYRef = useRef(0);
  const scaleFactorRef = useRef(1);

  const toolbarItems = [
    {
      id: "move" as const,
      label: "Move",
      icon: Move,
      action: () => {
        pulse("move");
        // nudge camera orbit horizontally to simulate "move"
        if (modelViewerRef.current) {
          orbitYRef.current += 20;
          modelViewerRef.current.cameraOrbit = `${orbitYRef.current}deg 75deg 105%`;
        }
      },
    },
    {
      id: "rotate" as const,
      label: "Rotate",
      icon: RotateCcw,
      action: () => {
        pulse("rotate");
        if (modelViewerRef.current) {
          orbitYRef.current -= 35;
          modelViewerRef.current.cameraOrbit = `${orbitYRef.current}deg 75deg 105%`;
        }
      },
    },
    {
      id: "scale" as const,
      label: "Scale",
      icon: Maximize2,
      action: () => {
        pulse("scale");
        if (modelViewerRef.current) {
          scaleFactorRef.current =
            scaleFactorRef.current < 1.5 ? scaleFactorRef.current + 0.2 : 0.7;
          const pct = Math.round(scaleFactorRef.current * 100);
          modelViewerRef.current.cameraOrbit = `${orbitYRef.current}deg 75deg ${Math.round(105 / scaleFactorRef.current)}%`;
        }
      },
    },
    {
      id: "reset" as const,
      label: "Reset",
      icon: RefreshCw,
      action: () => {
        handleReset();
        orbitYRef.current = 0;
        scaleFactorRef.current = 1;
        if (modelViewerRef.current) {
          modelViewerRef.current.cameraOrbit = "0deg 75deg 105%";
        }
      },
    },
  ];

  const glbSrc = item
    ? item.name === "Valrhona Lava Cake"
      ? "/lava cake.glb"
      : `/${item.name}.glb`
    : "/sample.glb";
  // iOS Quick Look only launches real (plane-anchored) AR for .usdz files — a
  // .glb alone makes Quick Look fall back to its non-AR object viewer, and a
  // dangling ios-src (pointing at a .usdz that doesn't exist) makes the AR
  // button silently do nothing instead. Converted models live in /public/usdz;
  // add a basename here the moment its .usdz lands there — until then we omit
  // ios-src on purpose so the button keeps working (as the non-AR fallback)
  // rather than dying silently.
  const USDZ_READY = new Set<string>(["lava cake", "Miso Black Cod", "Saffron Lobster Risotto", "sample"]);
  const glbBasename = glbSrc.replace(/^\//, "").replace(/\.glb$/, "");
  const iosSrc = USDZ_READY.has(glbBasename)
    ? `/usdz/${encodeURIComponent(glbBasename)}.usdz`
    : undefined;

  // model-viewer's own AR button hands the USDZ to Quick Look in a way that
  // leaves iOS stuck in Object-only mode. Linking straight at the .usdz with
  // rel="ar" is Apple's documented path and does open real AR, so on iOS we
  // drive Quick Look ourselves and keep model-viewer purely as the 3D preview.
  const isIOS = useMemo(
    () =>
      typeof navigator !== "undefined" &&
      (/iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)),
    [],
  );
  const canQuickLookAR = isIOS && Boolean(iosSrc);

  return (
    <div
      className="fixed inset-0 z-[300] overflow-hidden select-none"
      style={{ fontFamily: "Outfit,sans-serif" }}
    >
      {/* ── BACKGROUND: live camera OR fallback image ── */}
      <div className="absolute inset-0">
        {/* Live camera video */}
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            opacity: cameraReady === "active" ? 1 : 0,
            transition: "opacity 0.6s ease",
            filter: "brightness(0.85) saturate(0.9)",
          }}
        />
        {/* Fallback image when camera denied/loading — local table background */}
        <img
          src="/table.jpg"
          alt="Restaurant table"
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            opacity: cameraReady === "active" ? 0 : 1,
            transition: "opacity 0.6s ease",
            filter: "brightness(0.65) saturate(0.85)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 40%, transparent 35%, rgba(0,0,0,0.45) 100%)",
          }}
        />
      </div>

      {/* Camera permission denied banner */}
      <AnimatePresence>
        {cameraReady === "denied" && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5 px-4 py-2.5 rounded-2xl text-xs"
            style={{
              background: "rgba(185,28,28,0.85)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255,100,100,0.3)",
            }}
          >
            <Camera size={13} className="text-white/70" />
            <span className="text-white/90 font-medium">
              Camera blocked — showing 3D preview instead
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Capture flash */}
      {flashVisible && (
        <div
          className="absolute inset-0 z-50 pointer-events-none"
          style={{ background: "rgba(255,255,255,0.7)" }}
        />
      )}

      {/* ── TOP BAR ── */}
      <div className="absolute top-0 left-0 right-0 z-20 px-4 py-4">
        <div className="flex items-start gap-3">
          {/* Close */}
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
            style={{
              background: "rgba(0,0,0,0.6)",
              backdropFilter: "blur(14px)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            <X size={18} className="text-white" />
          </button>

          {/* Center status */}
          <div className="flex-1 text-center pt-1">
            <div className="text-white font-bold text-base tracking-tight">
              AR Food Preview
            </div>
            <div className="text-white/50 text-xs mt-0.5">
              Powered by your device camera
            </div>
            <div className="flex items-center justify-center gap-1.5 mt-1">
              {cameraReady === "loading" ? (
                <>
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                  <span className="text-blue-300/80 text-[10px]">
                    Requesting camera…
                  </span>
                </>
              ) : cameraReady === "active" && phase === "scanning" ? (
                <>
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                  <span className="text-amber-400/80 text-[10px]">
                    Scanning surface…
                  </span>
                </>
              ) : cameraReady === "active" ? (
                <>
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span className="text-emerald-400 text-[10px] font-medium">
                    AR Live · Surface detected
                  </span>
                </>
              ) : (
                <>
                  <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
                  <span className="text-red-300/80 text-[10px]">
                    3D Preview Mode
                  </span>
                </>
              )}
            </div>
          </div>

          {/* How it works */}
          <button
            onClick={() => setShowHowItWorks(true)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-full text-white text-xs font-medium flex-shrink-0"
            style={{
              background: "rgba(0,0,0,0.6)",
              backdropFilter: "blur(14px)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            <div className="w-4 h-4 rounded-full border border-white/50 flex items-center justify-center text-[9px] font-bold leading-none">
              ?
            </div>
            <span className="hidden sm:block">How it works?</span>
          </button>
        </div>

        {/* Dish card + AR/3D toggle */}
        <div className="mt-3 flex items-center gap-2">
          <div
            className="inline-flex items-center gap-3 px-3 py-2.5 rounded-2xl flex-1"
            style={{
              background: "rgba(0,0,0,0.62)",
              backdropFilter: "blur(16px)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0 shadow-lg">
              <img
                src={
                  item?.image ||
                  "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=120&h=120&fit=crop"
                }
                alt="Rice and Curry"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <div className="text-white font-bold text-sm leading-tight">
                {item?.name || "Rice & Curry Plate"}
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <span
                  className="text-[10px] font-medium text-white/45 px-1.5 py-0.5 rounded-full"
                  style={{ background: "rgba(255,255,255,0.1)" }}
                >
                  GLB Model
                </span>
                <span className="text-amber-400 font-bold text-sm">
                  ${item?.price ? item.price.toFixed(2) : "18.00"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── MAIN 3D / AR SCENE via model-viewer ── */}
      <div
        className="absolute inset-0"
        style={{
          paddingTop: 160,
          paddingBottom: sheetOpen ? 300 : 160,
          pointerEvents: phase === "placed" ? "auto" : "none",
        }}
      >
        {/* Scanning overlay */}
        <AnimatePresence>
          {phase === "scanning" && (
            <motion.div
              key="scan"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none"
            >
              <div className="flex flex-col items-center gap-4">
                <div className="relative w-52 h-52">
                  <div
                    className="absolute inset-0 rounded-2xl"
                    style={{ border: "1.5px solid rgba(217,119,6,0.4)" }}
                  />
                  <div className="absolute top-0 left-0 w-7 h-7 border-t-2 border-l-2 border-amber-400 rounded-tl-xl" />
                  <div className="absolute top-0 right-0 w-7 h-7 border-t-2 border-r-2 border-amber-400 rounded-tr-xl" />
                  <div className="absolute bottom-0 left-0 w-7 h-7 border-b-2 border-l-2 border-amber-400 rounded-bl-xl" />
                  <div className="absolute bottom-0 right-0 w-7 h-7 border-b-2 border-r-2 border-amber-400 rounded-br-xl" />
                  <div
                    className="absolute left-3 right-3 h-px"
                    style={{
                      top: `${scanProgress}%`,
                      background:
                        "linear-gradient(to right, transparent, rgba(251,191,36,0.95), transparent)",
                      boxShadow: "0 0 8px rgba(251,191,36,0.6)",
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-amber-400/70 text-xs font-mono mb-1">
                        {Math.round(scanProgress)}%
                      </div>
                      <div className="text-white/40 text-[11px]">
                        initialising model…
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* model-viewer — shows after scan, fills available space */}
        <AnimatePresence>
          {phase === "placed" && (
            <motion.div
              key="mv"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ type: "spring", damping: 22, stiffness: 200 }}
              className="absolute inset-0 flex items-center justify-center"
              style={{ paddingTop: 160, paddingBottom: sheetOpen ? 300 : 160 }}
            >
              {/* AR placement ring glow */}
              <div
                className="absolute"
                style={{
                  bottom: sheetOpen ? 310 : 170,
                  left: "50%",
                  translate: "-50% 0",
                  width: 280,
                  height: 60,
                  perspective: "200px",
                  pointerEvents: "none",
                }}
              >
                <div
                  style={{
                    transform: "rotateX(72deg)",
                    width: "100%",
                    height: "100%",
                    position: "relative",
                  }}
                >
                  <div
                    className="absolute inset-0 rounded-full animate-pulse"
                    style={{ border: "1.5px solid rgba(217,119,6,0.5)" }}
                  />
                  <div
                    className="absolute inset-4 rounded-full"
                    style={{ border: "1px solid rgba(217,119,6,0.2)" }}
                  />
                </div>
              </div>

              {/* The actual 3D GLB viewer */}
              <model-viewer
                ref={modelViewerRef}
                src={glbSrc}
                ios-src={canQuickLookAR ? undefined : iosSrc}
                alt="Rice and Curry Plate 3D model"
                ar={view === "ar" && !canQuickLookAR ? true : undefined}
                ar-modes="webxr scene-viewer quick-look"
                ar-placement="floor"
                camera-controls
                auto-rotate
                auto-rotate-delay={2000}
                rotation-per-second="20deg"
                shadow-intensity="1.2"
                shadow-softness="0.8"
                exposure="1.1"
                interaction-prompt="auto"
                camera-orbit="0deg 75deg 105%"
                style={
                  {
                    width: "100%",
                    height: "100%",
                    background: "transparent",
                    "--poster-color": "transparent",
                  } as React.CSSProperties
                }
              />

              {/* AR launch control for supported devices */}
              {view === "ar" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 }}
                  className="absolute left-1/2 -translate-x-1/2"
                  style={{ bottom: sheetOpen ? 320 : 170 }}
                >
                  {canQuickLookAR ? (
                    /* Apple requires rel="ar" anchors to wrap an <img>, or
                       Safari won't intercept the tap and open Quick Look. */
                    <a
                      rel="ar"
                      href={iosSrc}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold"
                      style={{
                        background: "linear-gradient(135deg, #F59E0B, #D97706)",
                        color: "white",
                        boxShadow: "0 6px 20px rgba(217,119,6,0.45)",
                      }}
                    >
                      <img
                        src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'/%3E"
                        alt=""
                        width={1}
                        height={1}
                        style={{ display: "block", width: 0, height: 0 }}
                      />
                      <Sparkles size={13} />
                      View in your space
                    </a>
                  ) : (
                    <div
                      className="flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] pointer-events-none"
                      style={{
                        background: "rgba(0,0,0,0.6)",
                        backdropFilter: "blur(10px)",
                        border: "1px solid rgba(217,119,6,0.3)",
                        color: "rgba(251,191,36,0.9)",
                      }}
                    >
                      <Sparkles size={10} />
                      Tap the AR button inside the viewer to place in your space
                    </div>
                  )}
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── BOTTOM BAR ── */}
      <div className="absolute bottom-0 left-0 right-0 z-20 px-3 pb-4">
        <div
          className="flex items-center gap-3 px-4 py-3 rounded-2xl"
          style={{
            background: "rgba(0,0,0,0.72)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          {/* Dish info */}
          <button
            onClick={() => setSheetOpen((s) => !s)}
            className="flex items-center gap-2.5 flex-1 min-w-0"
          >
            <div className="w-9 h-9 rounded-xl overflow-hidden flex-shrink-0 shadow-md">
              <img
                src={
                  item?.image ||
                  "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=80&h=80&fit=crop"
                }
                alt="Rice and Curry"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-white font-bold text-xs truncate">
                {item?.name || "Rice & Curry Plate"} · GLB Model
              </div>
              <div className="text-amber-400 text-xs font-semibold">
                ${item?.price ? item.price.toFixed(2) : "18.00"}
              </div>
            </div>
            <ChevronRight
              size={14}
              className={`text-white/35 flex-shrink-0 transition-transform ${sheetOpen ? "-rotate-90" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* ── BOTTOM SHEET ── */}
      <AnimatePresence>
        {sheetOpen && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 38 }}
            className="absolute bottom-0 left-0 right-0 z-30 rounded-t-3xl overflow-hidden"
            style={{
              background: "rgba(8,6,4,0.93)",
              backdropFilter: "blur(24px)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <div
              className="flex justify-center pt-3 pb-1 cursor-pointer"
              onClick={() => setSheetOpen(false)}
            >
              <div className="w-10 h-1 rounded-full bg-white/20" />
            </div>
            <div className="px-5 pt-2 pb-8">
              <h3 className="text-white font-bold text-base mb-1.5">
                About this dish
              </h3>
              <p className="text-white/50 text-sm leading-relaxed mb-5">
                Fragrant basmati rice paired with slow-cooked chicken curry,
                creamy dal, crispy papadum and house-made mango chutney. A
                classic South Asian favourite — comfort food at its finest.
              </p>
              <div className="grid grid-cols-3 gap-2.5 mb-5">
                {[
                  {
                    icon: Clock,
                    label: "Preparation Time",
                    value: "20–25 min",
                  },
                  { icon: Flame, label: "Calories", value: "620 kcal" },
                  {
                    icon: Package,
                    label: "Ingredients",
                    value: "12 Items",
                    link: "View Ingredients",
                  },
                ].map(({ icon: Icon, label, value, link }) => (
                  <div
                    key={label}
                    className="rounded-2xl p-3.5"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    <Icon size={17} className="text-white/45 mb-2" />
                    <div className="text-white font-bold text-sm">{value}</div>
                    {link ? (
                      <button className="text-amber-400 text-xs font-semibold mt-0.5">
                        {link}
                      </button>
                    ) : (
                      <div className="text-white/30 text-[11px] mt-0.5">
                        {label}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className="mb-5">
                <div className="text-white/35 text-[11px] font-semibold uppercase tracking-wider mb-2">
                  Allergens
                </div>
                <div className="flex flex-wrap gap-2">
                  {["Gluten", "Nuts", "Dairy"].map((a) => (
                    <span
                      key={a}
                      className="px-2.5 py-1 rounded-full text-xs font-medium"
                      style={{
                        background: "rgba(217,119,6,0.14)",
                        color: "#D97706",
                        border: "1px solid rgba(217,119,6,0.22)",
                      }}
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2 mb-5">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      size={13}
                      className={
                        s <= 5
                          ? "fill-amber-400 text-amber-400"
                          : "text-white/20"
                      }
                    />
                  ))}
                </div>
                <span className="text-white/50 text-xs">5.0 · 187 reviews</span>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={onSignUp}
                  className="flex-1 py-3.5 rounded-2xl font-bold text-white text-sm"
                  style={{
                    background: "linear-gradient(135deg, #D97706, #B45309)",
                  }}
                >
                  Add to Cart — ${item?.price ? item.price.toFixed(2) : "18.00"}
                </button>
                <button
                  onClick={onSignUp}
                  className="px-5 py-3.5 rounded-2xl font-semibold text-sm text-white/65 border border-white/15 hover:bg-white/8 transition-colors"
                >
                  Details
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── HOW IT WORKS OVERLAY ── */}
      <AnimatePresence>
        {showHowItWorks && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-40 flex items-center justify-center p-6"
            style={{
              background: "rgba(0,0,0,0.75)",
              backdropFilter: "blur(10px)",
            }}
          >
            <motion.div
              initial={{ scale: 0.92, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 12 }}
              className="w-full max-w-sm rounded-3xl p-6"
              style={{
                background: "rgba(12,9,6,0.96)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-white font-bold text-lg">
                  How AR Preview works
                </h3>
                <button
                  onClick={() => setShowHowItWorks(false)}
                  className="w-8 h-8 rounded-xl flex items-center justify-center text-white/50 hover:text-white"
                  style={{ background: "rgba(255,255,255,0.08)" }}
                >
                  <X size={16} />
                </button>
              </div>
              {[
                {
                  n: 1,
                  title: "Camera opens automatically",
                  desc: "Your device camera activates for the live AR feed",
                },
                {
                  n: 2,
                  title: "3D model loads",
                  desc: "The real GLB food model loads in the viewer",
                },
                {
                  n: 3,
                  title: canQuickLookAR
                    ? "Tap “View in your space”"
                    : "Tap AR button in viewer",
                  desc: canQuickLookAR
                    ? "Opens AR Quick Look so you can place the dish on a surface"
                    : "Hit the AR button inside model-viewer to place on a surface",
                },
                {
                  n: 4,
                  title: "Interact freely",
                  desc: "Drag to rotate, pinch to scale, walk around the dish",
                },
              ].map(({ n, title, desc }) => (
                <div key={n} className="flex items-start gap-3 mb-4 last:mb-0">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                    style={{
                      background: "linear-gradient(135deg, #D97706, #B45309)",
                    }}
                  >
                    {n}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">
                      {title}
                    </div>
                    <div className="text-white/40 text-xs mt-0.5 leading-relaxed">
                      {desc}
                    </div>
                  </div>
                </div>
              ))}
              <button
                onClick={() => setShowHowItWorks(false)}
                className="w-full py-3 rounded-xl font-bold text-white text-sm mt-5"
                style={{
                  background: "linear-gradient(135deg, #D97706, #B45309)",
                }}
              >
                Got it, let me try!
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// AUTH PAGE — Portal hub + four independent login experiences
// ═══════════════════════════════════════════════════════════════════════════════

type AuthView =
  | "select"
  | "customer"
  | "rms"
  | "aib"
  | "platform-admin"
  | "product";

// ── Shared form hook ──────────────────────────────────────────────────────────
