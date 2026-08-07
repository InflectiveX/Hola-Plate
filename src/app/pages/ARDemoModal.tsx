import { useState, useEffect } from "react";
import { motion } from "motion/react";
import "@google/model-viewer";
import {
  Camera,
  X,
  Zap,
  Plus,
  Minus,
  RefreshCw,
  Smartphone,
  RotateCcw,
  Move,
} from "lucide-react";

export function ARDemoModal({
  onClose,
  onSignUp,
}: {
  onClose: () => void;
  onSignUp: () => void;
}) {
  const [floatY, setFloatY] = useState(0);
  const [rotY, setRotY] = useState(-15);
  const [scale, setScale] = useState(1);
  const [activeCtrl, setActiveCtrl] = useState<string | null>(null);
  const [scanPct, setScanPct] = useState(0);
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    let f: number;
    let t = 0;
    const tick = () => {
      t += 0.018;
      setFloatY(Math.sin(t) * 8);
      f = requestAnimationFrame(tick);
    };
    f = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(f);
  }, []);

  useEffect(() => {
    if (scanned) return;
    const iv = setInterval(
      () =>
        setScanPct((p) => {
          if (p >= 100) {
            clearInterval(iv);
            setScanned(true);
            return 100;
          }
          return p + 2.5;
        }),
      40,
    );
    return () => clearInterval(iv);
  }, [scanned]);

  const pulse = (id: string) => {
    setActiveCtrl(id);
    setTimeout(() => setActiveCtrl(null), 350);
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.88)", backdropFilter: "blur(14px)" }}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.92, opacity: 0 }}
        transition={{ type: "spring", stiffness: 340, damping: 30 }}
        className="w-full max-w-4xl rounded-3xl overflow-hidden"
        style={{
          background: "#0F0E0D",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/8">
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ background: "rgba(217,119,6,0.2)" }}
            >
              <Camera size={16} style={{ color: "#D97706" }} />
            </div>
            <div>
              <div
                className="text-white font-bold text-sm"
                style={{ fontFamily: "Outfit,sans-serif" }}
              >
                WebAR Food Preview
              </div>
              <div className="text-white/30 text-xs">
                Interactive Demo — no account needed
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl flex items-center justify-center hover:bg-white/10 transition-colors text-white/50 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex flex-col md:flex-row">
          {/* AR Stage */}
          <div
            className="relative flex-1 overflow-hidden"
            style={{
              minHeight: 360,
              background: "linear-gradient(135deg, #1A1208 0%, #0D0B08 100%)",
            }}
          >
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full blur-[80px] opacity-25 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse, #D97706 0%, transparent 70%)",
              }}
            />
            <div
              className="absolute bottom-10 left-1/2 -translate-x-1/2 w-48 h-6 rounded-full opacity-20 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse, #D97706 0%, transparent 70%)",
                filter: "blur(8px)",
              }}
            />

            {/* Scanning phase */}
            {!scanned && (
              <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                <div className="relative w-40 h-40">
                  <div className="absolute inset-0 rounded-xl border-2 border-amber-400/50" />
                  <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-amber-400 rounded-tl" />
                  <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-amber-400 rounded-tr" />
                  <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-amber-400 rounded-bl" />
                  <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-amber-400 rounded-br" />
                  <div
                    className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent transition-all duration-100"
                    style={{ top: `${scanPct}%` }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center text-amber-400/50 text-xs font-mono">
                    detecting surface…
                  </div>
                </div>
                <p className="text-white/30 text-xs mt-3">
                  Scanning environment
                </p>
              </div>
            )}

            {/* AR Dish */}
            {scanned && (
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{ perspective: "900px" }}
              >
                <div
                  style={{
                    transform: `translateY(${floatY}px) rotateY(${rotY}deg) scale(${scale})`,
                    transition: "transform 0.35s ease",
                  }}
                >
                  <div
                    className="relative flex items-center justify-center"
                    style={{ width: 200, height: 200 }}
                  >
                    {[1, 0.6, 0.3].map((o, i) => (
                      <div
                        key={i}
                        className="absolute rounded-full border border-amber-400 animate-ping"
                        style={{
                          width: 80 + i * 44,
                          height: 80 + i * 44,
                          opacity: o * 0.15,
                          animationDelay: `${i * 0.45}s`,
                          animationDuration: "2.2s",
                        }}
                      />
                    ))}
                    <div
                      className="absolute bottom-4 w-36 h-36 rounded-full"
                      style={{
                        background:
                          "radial-gradient(circle, #2A2318 60%, #1A1510)",
                        boxShadow: "0 10px 40px rgba(0,0,0,0.6)",
                      }}
                    />
                    <div
                      className="relative z-10 w-28 h-28 rounded-full overflow-hidden"
                      style={{
                        marginBottom: 10,
                        boxShadow:
                          "0 14px 40px rgba(0,0,0,0.8), 0 0 24px rgba(217,119,6,0.3)",
                      }}
                    >
                      <img
                        src="https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&h=400&fit=crop"
                        alt="Rice and Curry Plate"
                        className="w-full h-full object-cover"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.35))",
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {scanned && (
              <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-black/60 backdrop-blur-sm rounded-full px-3 py-1.5 border border-white/10">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-white text-xs font-medium">AR Live</span>
              </div>
            )}

            {/* Controls */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
              {[
                {
                  id: "rotate",
                  label: "Rotate",
                  icon: RotateCcw,
                  action: () => {
                    setRotY((r) => r + 35);
                    pulse("rotate");
                  },
                },
                {
                  id: "move",
                  label: "Move",
                  icon: Move,
                  action: () => pulse("move"),
                },
                {
                  id: "scale+",
                  label: "Scale+",
                  icon: Plus,
                  action: () => {
                    setScale((s) => Math.min(1.4, s + 0.15));
                    pulse("scale+");
                  },
                },
                {
                  id: "scale-",
                  label: "Scale−",
                  icon: Minus,
                  action: () => {
                    setScale((s) => Math.max(0.7, s - 0.15));
                    pulse("scale-");
                  },
                },
                {
                  id: "reset",
                  label: "Reset",
                  icon: RefreshCw,
                  action: () => {
                    setScanPct(0);
                    setScanned(false);
                    setRotY(-15);
                    setScale(1);
                    pulse("reset");
                  },
                },
              ].map(({ id, label, icon: Icon, action }) => (
                <button
                  key={id}
                  onClick={action}
                  className="flex flex-col items-center gap-1 px-3 py-2 rounded-xl border transition-all"
                  style={{
                    background:
                      activeCtrl === id
                        ? "rgba(217,119,6,0.25)"
                        : "rgba(0,0,0,0.55)",
                    borderColor:
                      activeCtrl === id
                        ? "rgba(217,119,6,0.6)"
                        : "rgba(255,255,255,0.1)",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  <Icon size={13} className="text-white/70" />
                  <span className="text-white/45 text-[10px]">{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Info panel */}
          <div className="w-full md:w-72 flex flex-col p-6 border-t md:border-t-0 md:border-l border-white/8">
            <div className="mb-5">
              <div
                className="text-white font-bold text-lg mb-1"
                style={{ fontFamily: "Outfit,sans-serif" }}
              >
                "Rice & Curry Plate"
              </div>
              <div className="text-amber-400 font-bold mb-2">$18</div>
              <div className="text-white/40 text-xs leading-relaxed">
                Fragrant basmati rice with slow-cooked chicken curry, dal,
                papadum and house-made mango chutney.
              </div>
            </div>
            <div className="space-y-3 flex-1">
              {[
                {
                  icon: Camera,
                  label: "Life-size AR preview",
                  desc: "See the dish at actual scale",
                },
                {
                  icon: RotateCcw,
                  label: "360° model rotation",
                  desc: "Inspect from every angle",
                },
                {
                  icon: Smartphone,
                  label: "No app required",
                  desc: "Works in any mobile browser",
                },
                {
                  icon: Zap,
                  label: "Instant load",
                  desc: "AR experience in under 2s",
                },
              ].map(({ icon: Icon, label, desc }) => (
                <div key={label} className="flex items-start gap-3">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: "rgba(217,119,6,0.15)" }}
                  >
                    <Icon size={13} style={{ color: "#D97706" }} />
                  </div>
                  <div>
                    <div className="text-white/80 text-xs font-semibold">
                      {label}
                    </div>
                    <div className="text-white/35 text-xs">{desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 space-y-2.5">
              <button
                onClick={onSignUp}
                className="w-full py-3 rounded-xl font-bold text-white text-sm hover:opacity-90 transition-opacity"
                style={{
                  background: "linear-gradient(135deg, #D97706, #B45309)",
                }}
              >
                Start Free Trial
              </button>
              <div className="text-white/25 text-xs text-center">
                No credit card required
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// AR PAGE — Full-screen immersive AR experience
// ═══════════════════════════════════════════════════════════════════════════════
