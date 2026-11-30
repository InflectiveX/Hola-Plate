import React from "react";
import { motion } from "motion/react";
import { DISPLAY, EASE, INK, RED } from "../tokens";

type Props = { top: string; big: string; variant: "light" | "red" | "dark"; delay?: number };

const look = {
  light: { background: "#fff", color: INK, border: "1px solid #e7e5e4" },
  red: { background: RED, color: "#fff" },
  dark: { background: INK, color: "#fff" },
};

/** Molecule: round stat badge that pops in on view. */
export function StatCircle({ top, big, variant, delay = 0 }: Readonly<Props>) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: EASE }}
      className="flex h-28 w-28 flex-col items-center justify-center rounded-full shadow-lg"
      style={look[variant]}
    >
      <div className="text-[10px] uppercase tracking-widest opacity-70">{top}</div>
      <div className="text-4xl leading-none" style={{ fontFamily: DISPLAY }}>
        {big}
      </div>
    </motion.div>
  );
}
