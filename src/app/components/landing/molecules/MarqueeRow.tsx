import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { Star } from "lucide-react";
import { BONE, DISPLAY, INK, RED } from "../tokens";

type Props = { items: string[]; reverse?: boolean; dark?: boolean; duration?: number };

/** Molecule: infinitely scrolling row of display words. */
export function MarqueeRow({ items, reverse = false, dark = false, duration = 38 }: Readonly<Props>) {
  const reduce = useReducedMotion();
  const loop = [...items, ...items, ...items, ...items];
  return (
    <div className="flex overflow-hidden py-4" style={{ background: dark ? INK : BONE, color: dark ? "#fff" : INK }}>
      <motion.div
        className="flex shrink-0 items-center gap-10 pr-10"
        animate={reduce ? undefined : { x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration, repeat: Infinity, ease: "linear" }}
      >
        {loop.map((t, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap text-3xl uppercase md:text-4xl" style={{ fontFamily: DISPLAY }}>
            {t}
            <Star size={18} className="shrink-0" style={{ color: RED, fill: RED }} />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
