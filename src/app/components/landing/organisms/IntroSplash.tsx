import React, { useEffect } from "react";
import { motion } from "motion/react";
import { HoloPlateMark } from "../atoms/HoloPlateLogo";
import { EASE, INK, RED } from "../tokens";

type Props = { onDone: () => void };

const WORD = ["H", "o", "l", "o", "P", "l", "a", "t", "e"];
const HOLD_MS = 2600;

/**
 * Organism: full-screen intro played on page load — the logo builds itself
 * (plate → ring → beam → cube), the wordmark rises in, then the curtain lifts.
 * Click or press any key to skip. Render inside <AnimatePresence> for the exit.
 */
export function IntroSplash({ onDone }: Readonly<Props>) {
  useEffect(() => {
    const t = window.setTimeout(onDone, HOLD_MS);
    const skip = () => onDone();
    window.addEventListener("keydown", skip);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", skip);
      document.body.style.overflow = prevOverflow;
    };
  }, [onDone]);

  return (
    <motion.div
      key="intro"
      role="status"
      aria-label="Loading HoloPlate"
      onClick={onDone}
      className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center"
      style={{ background: `radial-gradient(60% 50% at 50% 45%, #2A1513 0%, ${INK} 70%)` }}
      exit={{ y: "-100%", transition: { duration: 0.8, ease: EASE } }}
    >
      {/* soft red glow that blooms with the beam */}
      <motion.div
        className="pointer-events-none absolute h-[27rem] w-[27rem] rounded-full blur-3xl"
        style={{ background: RED }}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 0.28, scale: 1 }}
        transition={{ delay: 0.8, duration: 1.2, ease: EASE }}
      />

      <div className="relative">
        <HoloPlateMark size={204} animation="intro" />
      </div>

      <div className="relative mt-7 flex overflow-hidden text-6xl tracking-tight" style={{ fontFamily: "Outfit, sans-serif" }}>
        {WORD.map((ch, i) => (
          <motion.span
            key={i}
            className={i < 4 ? "font-extrabold text-white" : "font-light text-white"}
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ delay: 1.45 + i * 0.04, duration: 0.6, ease: EASE }}
          >
            {ch}
          </motion.span>
        ))}
      </div>

      <motion.div
        className="relative mt-4 text-[13px] font-semibold uppercase tracking-[0.4em] text-white/50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.9, duration: 0.6 }}
      >
        Taste it in 3D
      </motion.div>

      {/* progress hairline */}
      <div className="absolute bottom-12 h-px w-40 overflow-hidden bg-white/10">
        <motion.div
          className="h-full origin-left"
          style={{ background: RED }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: HOLD_MS / 1000, ease: "linear" }}
        />
      </div>
    </motion.div>
  );
}
