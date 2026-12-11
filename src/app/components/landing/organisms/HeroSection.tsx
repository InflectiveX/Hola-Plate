import React, { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Camera, Hand } from "lucide-react";
import { useMotionRange } from "@/app/hooks/useMotionRange";
import type { Portal } from "../../../types";
import { DishModel } from "../atoms/DishModel";
import { ExplodingModel } from "../atoms/ExplodingModel";
import { PillButton } from "../atoms/PillButton";
import { HeroCallout } from "../molecules/HeroCallout";
import { StatCard } from "../molecules/StatCard";
import { heroBurger, heroFallback, testimonials } from "../data";
import { DISPLAY, EASE, RED, redField } from "../tokens";

type Props = {
  onPortal: (p: Portal) => void;
  /** Entrance animations wait for this (set when the intro splash ends). */
  play?: boolean;
};

const giant = { fontFamily: DISPLAY, fontSize: "clamp(4.5rem, 15vw, 14rem)", lineHeight: 0.85 };

/**
 * Organism: BURGY-style hero — giant split type around a realistic 3D burger.
 * The burger arrives spread into its layers and stacks itself; scrolling
 * spreads it apart again.
 */
export function HeroSection({ onPortal, play = true }: Readonly<Props>) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const leftX = useMotionRange(scrollYProgress, [0, 1], [0, -260]);
  const rightX = useMotionRange(scrollYProgress, [0, 1], [0, 260]);
  const dishY = useMotionRange(scrollYProgress, [0, 1], [0, 120]);
  const ghostY = useMotionRange(scrollYProgress, [0, 1], [0, -120]);
  const fade = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");
  const [progress, setProgress] = useState(0);

  // 1 = spread, 0 = stacked. Starts spread; assembles once visible and loaded.
  const assembly = useMotionValue(reduce ? 0 : 1);
  const scrollSpread = useMotionRange(scrollYProgress, [0, 0.7], [0, 1]);
  const explode = useTransform([assembly, scrollSpread], ([a, s]: number[]) => Math.max(a, s));

  useEffect(() => {
    if (!play || status !== "ready" || reduce) return;
    const controls = animate(assembly, 0, { duration: 2.4, delay: 0.5, ease: [0.65, 0, 0.35, 1] });
    return () => controls.stop();
  }, [play, status, reduce, assembly]);

  const dish = status === "failed" ? heroFallback : heroBurger;

  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden pb-10 pt-24" style={{ background: redField() }}>
      {/* Ghost outline wordmark */}
      <motion.div style={{ y: ghostY }} className="pointer-events-none absolute inset-x-0 top-20 select-none text-center" aria-hidden>
        <div style={{ ...giant, fontSize: "clamp(6rem, 22vw, 20rem)", WebkitTextStroke: "2px rgba(255,255,255,0.12)", color: "transparent" }}>
          HOLOPLATE
        </div>
      </motion.div>

      <div className="relative mx-auto flex max-w-7xl flex-col px-6">
        <div className="relative h-[66vh] min-h-[460px]">
          <motion.h1
            style={{ ...giant, x: leftX, opacity: fade }}
            initial={{ opacity: 0, x: -80 }}
            animate={play ? { opacity: 1, x: 0 } : undefined}
            transition={{ duration: 1, ease: EASE }}
            className="pointer-events-none absolute left-0 top-[4%] z-0 text-white"
          >
            TASTE
            <span className="sr-only"> it in 3D — the AI menu builder for restaurants</span>
          </motion.h1>
          <motion.div
            style={{ ...giant, x: rightX, opacity: fade }}
            initial={{ opacity: 0, x: 80 }}
            animate={play ? { opacity: 1, x: 0 } : undefined}
            transition={{ duration: 1, delay: 0.1, ease: EASE }}
            className="pointer-events-none absolute right-0 top-[48%] z-20 text-white"
            aria-hidden
          >
            IN 3D
          </motion.div>

          {/* The burger */}
          <motion.div
            style={{ y: dishY }}
            className="absolute left-1/2 top-1/2 z-10 h-[min(80vw,600px)] w-[min(80vw,600px)] -translate-x-1/2 -translate-y-1/2"
          >
            <div className="pointer-events-none absolute inset-[18%] rounded-full blur-3xl" style={{ background: "rgba(255,190,120,0.35)" }} />
            <div className="pointer-events-none absolute inset-[8%] rounded-full border border-white/15" />
            <div className="pointer-events-none absolute inset-[2%] rounded-full border border-dashed border-white/10" />
            {/* soft contact shadow */}
            <div className="pointer-events-none absolute bottom-[14%] left-1/2 h-8 w-1/2 -translate-x-1/2 rounded-[50%] bg-black/30 blur-xl" />

            {status === "loading" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white" role="status">
                <div className="relative h-24 w-24">
                  <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                    <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="4" />
                    <circle
                      cx="50"
                      cy="50"
                      r="44"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray={276.5}
                      strokeDashoffset={276.5 * (1 - progress)}
                      style={{ transition: "stroke-dashoffset 0.2s" }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center text-sm font-bold">{Math.round(progress * 100)}%</div>
                </div>
                <div className="mt-3 text-[11px] uppercase tracking-[0.3em] text-white/60">Plating your burger</div>
              </div>
            )}

            {status !== "failed" ? (
              <motion.div
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: status === "ready" ? 1 : 0 }}
                transition={{ duration: 0.6 }}
              >
                <ExplodingModel
                  src={heroBurger.src}
                  hideNodes={heroBurger.hideNodes}
                  explode={explode}
                  onProgress={setProgress}
                  onLoad={() => setStatus("ready")}
                  onError={() => setStatus("failed")}
                />
              </motion.div>
            ) : (
              <div className="pointer-events-none absolute inset-0">
                <DishModel src={heroFallback.src} alt={`Rotating 3D model of ${heroFallback.name}`} orbit={heroFallback.orbit} />
              </div>
            )}

            {/* Dish label + AR link */}
            <motion.button
              onClick={() => onPortal("ar")}
              initial={{ opacity: 0, y: 10 }}
              animate={play ? { opacity: 1, y: 0 } : undefined}
              transition={{ delay: 1.1 }}
              className="absolute bottom-[4%] left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-black/35 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-black/50"
            >
              <Camera size={13} />
              {dish.name} · {dish.price}
              <span className="text-white/60">— view in AR</span>
            </motion.button>
          </motion.div>

          <motion.div
            style={{ opacity: fade }}
            initial={{ opacity: 0 }}
            animate={play ? { opacity: 1 } : undefined}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="pointer-events-none absolute left-0 top-[68%] z-20 hidden w-[30%] lg:block"
          >
            <HeroCallout title="Scan your table" subtitle="no app, no waiting" />
          </motion.div>
          <motion.div
            style={{ opacity: fade }}
            initial={{ opacity: 0 }}
            animate={play ? { opacity: 1 } : undefined}
            transition={{ delay: 1.05, duration: 0.8 }}
            className="pointer-events-none absolute right-0 top-[84%] z-20 hidden w-[28%] lg:block"
          >
            <HeroCallout title="See every layer" subtitle="life-size WebAR on any table" align="right" />
          </motion.div>
        </div>

        {/* Info strip + stat card */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={play ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
          className="relative z-30 mt-6 grid items-end gap-4 md:grid-cols-[1fr_auto]"
        >
          <div className="flex flex-col items-center gap-5 rounded-[2rem] bg-white px-6 py-6 text-center shadow-2xl md:flex-row md:justify-between md:px-8 md:text-left">
            <div className="flex flex-col gap-2">
              <button
                onClick={() => onPortal("ar")}
                className="inline-flex items-center gap-2 whitespace-nowrap text-xs font-bold uppercase tracking-[0.2em] underline decoration-2 underline-offset-4"
                style={{ color: RED }}
              >
                <Camera size={14} /> Try the AR demo
              </button>
              <span className="inline-flex items-center gap-1.5 text-[11px] text-stone-400">
                <Hand size={12} /> Drag the burger to spin it
              </span>
            </div>
            <p className="max-w-xs text-lg font-medium leading-snug text-stone-800">
              The AI menu builder for restaurants that want more than a PDF.
            </p>
            <PillButton variant="ink" onClick={() => onPortal("contact")} icon={<ArrowRight size={16} />}>
              Get 5 dishes free
            </PillButton>
          </div>
          <div className="md:-mt-16">
            <StatCard value="2,400+" label="restaurants already live" initials={testimonials.map((t) => t.initials)} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
