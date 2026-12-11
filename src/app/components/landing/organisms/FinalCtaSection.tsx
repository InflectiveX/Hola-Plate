import React, { useRef } from "react";
import { motion, useScroll } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useMotionRange } from "@/app/hooks/useMotionRange";
import type { Portal } from "../../../types";
import { PillButton } from "../atoms/PillButton";
import { Reveal } from "../atoms/Reveal";
import { DISPLAY, EASE, redField } from "../tokens";

type Props = { onPortal: (p: Portal) => void };

const words = ["Scan.", "Savor.", "Scale."];

/** Organism: closing call to action with stacked, scaling display words. */
export function FinalCtaSection({ onPortal }: Readonly<Props>) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const scale = useMotionRange(scrollYProgress, [0, 1], [0.7, 1]);

  return (
    <section ref={ref} className="relative overflow-hidden px-6 py-32 text-center" style={{ background: redField("50% 100%") }}>
      <motion.h2 style={{ scale }} className="uppercase leading-[0.85] text-white">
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
        <PillButton variant="white" className="mt-8 px-10 py-4 max-sm:whitespace-normal max-sm:px-6" onClick={() => onPortal("auth")} icon={<ArrowRight size={16} />}>
          Start your free 14-day trial
        </PillButton>
        <p className="mt-4 text-xs text-white/50">No credit card required · Cancel anytime</p>
      </Reveal>
    </section>
  );
}
