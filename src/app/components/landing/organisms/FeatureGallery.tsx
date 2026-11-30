import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { DisplayHeading } from "../atoms/DisplayHeading";
import { Kicker } from "../atoms/Kicker";
import { FeatureCard } from "../molecules/FeatureCard";
import { features } from "../data";
import { DISPLAY, INK, RED_HOT, pad2 } from "../tokens";

/** Organism: pinned section whose cards scroll horizontally with page scroll. */
export function FeatureGallery() {
  const ref = useRef<HTMLElement>(null);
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
  const smooth = useSpring(scrollYProgress, { stiffness: 70, damping: 24, mass: 0.6 });
  const x = useTransform([smooth, distance], ([p, d]: number[]) => -p * d);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(features.length, Math.floor(v * features.length) + 1)));

  return (
    <section id="features" ref={ref} className="relative" style={{ height: `${features.length * 95 + 100}vh`, background: INK }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="mx-auto mb-10 flex w-full max-w-7xl items-end justify-between gap-6 px-6">
          <div>
            <Kicker light>Features</Kicker>
            <DisplayHeading className="mt-4 leading-[0.9] text-white" size="clamp(2.5rem, 6vw, 5rem)">
              Packed for service.
              <br />
              <span style={{ color: RED_HOT }}>Built to scale.</span>
            </DisplayHeading>
          </div>
          <div className="hidden text-right text-white/50 sm:block" aria-live="polite">
            <div className="text-[10px] uppercase tracking-[0.3em]">Feature</div>
            <div className="text-white" style={{ fontFamily: DISPLAY, fontSize: "2.5rem", lineHeight: 1 }}>
              {pad2(active)}
              <span className="text-white/30"> / {pad2(features.length)}</span>
            </div>
          </div>
        </div>

        <motion.div ref={trackRef} style={{ x }} className="flex w-max gap-6 px-6 md:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]">
          {features.map((f, i) => (
            <FeatureCard key={f.label} {...f} index={i} />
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
