import React, { useRef } from "react";
import { motion, useScroll } from "motion/react";
import { useMotionRange } from "@/app/hooks/useMotionRange";
import type { Portal } from "../../../types";
import { Reveal } from "../atoms/Reveal";
import { ProductCard } from "../molecules/ProductCard";
import { StatCircle } from "../molecules/StatCircle";
import { platformStats, products } from "../data";
import { DISPLAY } from "../tokens";

type Props = { onPortal: (p: Portal) => void };

/** Organism: stat circles, sliding "Built for Restaurateurs" type, product cards. */
export function ProductsSection({ onPortal }: Readonly<Props>) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 20%"] });
  const lineA = useMotionRange(scrollYProgress, [0, 1], [-320, 0]);
  const lineB = useMotionRange(scrollYProgress, [0, 1], [320, 0]);
  const big = "clamp(2.75rem, 13vw, 9.5rem)";

  return (
    <section id="for-restaurants" ref={ref} className="relative overflow-hidden bg-white px-6 pb-28 pt-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-center gap-4">
          {platformStats.map((s, i) => (
            <StatCircle key={s.top} {...s} delay={i * 0.12} />
          ))}
        </div>

        <h2 className="mt-12 uppercase leading-[0.85] text-stone-900" style={{ fontFamily: DISPLAY }}>
          <motion.span style={{ x: lineA }} className="flex items-baseline gap-4">
            <span style={{ fontSize: big }}>Built</span>
            <span className="text-stone-400" style={{ fontSize: "clamp(1.5rem, 4vw, 3.5rem)" }}>
              for
            </span>
          </motion.span>
          <motion.span style={{ x: lineB, fontSize: big }} className="block text-right">
            Restaurateurs
          </motion.span>
        </h2>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {products.map((p, i) => (
            <Reveal key={p.tag} delay={i * 0.12}>
              <ProductCard {...p} onStart={() => onPortal("auth")} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
