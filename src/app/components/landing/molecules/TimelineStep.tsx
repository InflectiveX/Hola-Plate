import React from "react";
import { motion } from "motion/react";
import type { Feature } from "../data";
import { Reveal } from "../atoms/Reveal";
import { DISPLAY, EASE, INK, RED, pad2 } from "../tokens";

type Props = Feature & { index: number; last: boolean };

/** Molecule: one step on the vertical timeline, alternating sides on desktop. */
export function TimelineStep({ icon: Icon, label, desc, index, last }: Readonly<Props>) {
  const right = index % 2 === 1;
  return (
    <div className="relative grid items-center md:grid-cols-2">
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 0.5, ease: EASE }}
        className="absolute left-6 top-1/2 z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-white shadow-lg md:left-1/2"
        style={{ background: last ? RED : INK }}
      >
        <Icon size={20} />
      </motion.div>
      <Reveal x={right ? 60 : -60} y={0} className={`pl-16 md:pl-0 ${right ? "md:col-start-2 md:pl-16" : "md:pr-16 md:text-right"}`}>
        <div className="text-stone-300" style={{ fontFamily: DISPLAY, fontSize: "4rem", lineHeight: 1 }}>
          {pad2(index + 1)}
        </div>
        <h3 className="text-2xl uppercase text-stone-900" style={{ fontFamily: DISPLAY }}>
          {label}
        </h3>
        <p className="mt-1 text-sm text-stone-600">{desc}</p>
      </Reveal>
    </div>
  );
}
