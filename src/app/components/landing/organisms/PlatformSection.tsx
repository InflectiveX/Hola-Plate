import React, { useRef } from "react";
import { motion, useScroll } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useMotionRange } from "@/app/hooks/useMotionRange";
import type { Portal } from "../../../types";
import { DisplayHeading } from "../atoms/DisplayHeading";
import { Kicker } from "../atoms/Kicker";
import { Reveal } from "../atoms/Reveal";
import { OrderTicket } from "../molecules/OrderTicket";
import { PhotoStack } from "../molecules/PhotoStack";
import { dishPhotos } from "../data";
import { BONE, DISPLAY, RED } from "../tokens";

type Props = { onPortal: (p: Portal) => void };

const corners = ["left-8 top-8", "left-24 top-8", "right-24 top-8", "right-8 top-8"];

/** Organism: cinema-style editorial spread — circle guides, numbered corners, ticket card. */
export function PlatformSection({ onPortal }: Readonly<Props>) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useMotionRange(scrollYProgress, [0, 1], [0, 90]);
  const cardScale = useMotionRange(scrollYProgress, [0.1, 0.45], [0.85, 1]);
  const cardRotate = useMotionRange(scrollYProgress, [0.1, 0.45], [-6, 0]);
  const leftY = useMotionRange(scrollYProgress, [0, 1], [120, -120]);
  const rightY = useMotionRange(scrollYProgress, [0, 1], [180, -60]);

  return (
    <section ref={ref} className="relative overflow-hidden px-6 py-28" style={{ background: BONE }}>
      <motion.div style={{ rotate }} className="pointer-events-none absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2" aria-hidden>
        <div className="absolute inset-0 rounded-full border border-stone-300/70" />
        <div className="absolute inset-[18%] rounded-full border border-dashed border-stone-300/70" />
        <div className="absolute left-1/2 top-0 h-full w-px bg-stone-300/50" />
        <div className="absolute left-0 top-1/2 h-px w-full bg-stone-300/50" />
        <div className="absolute left-1/2 top-[-6px] h-3 w-3 -translate-x-1/2 rounded-full" style={{ background: RED }} />
      </motion.div>

      {corners.map((pos, i) => (
        <div key={pos} className={`absolute hidden text-stone-400 md:block ${pos}`} style={{ fontFamily: DISPLAY }} aria-hidden>
          {`0${i + 1}`}
        </div>
      ))}

      <div className="relative mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-5xl text-center">
          <Kicker>The platform</Kicker>
          <DisplayHeading className="mt-5 text-stone-900">
            One platform. Every table,
            <br />
            every order, every location.
          </DisplayHeading>
          <div className="mt-6 flex items-center justify-center gap-3 text-stone-400" aria-hidden>
            <ArrowLeft size={22} strokeWidth={1.25} />
            <span className="h-px w-16" style={{ background: RED }} />
            <ArrowRight size={22} strokeWidth={1.25} style={{ color: RED }} />
          </div>
        </Reveal>

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-[1fr_auto_1fr]">
          <div className="space-y-10">
            <Reveal x={-40} className="max-w-xs">
              <Kicker>AI Menu</Kicker>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">
                <span className="font-semibold text-stone-900">Part A.</span> Describe your cuisine and the AI drafts the whole menu —
                dishes, descriptions, pricing suggestions and imagery.
              </p>
            </Reveal>
            <PhotoStack photos={[dishPhotos[0], dishPhotos[1]]} side="left" y={leftY} />
          </div>

          <motion.div style={{ scale: cardScale, rotate: cardRotate }} className="mx-auto">
            <OrderTicket onPreview={() => onPortal("ar")} />
          </motion.div>

          <div className="space-y-10 lg:text-right">
            <Reveal x={40} className="max-w-xs lg:ml-auto">
              <Kicker>WebAR</Kicker>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">
                <span className="font-semibold text-stone-900">Part B.</span> Guests tap “3D Preview” and place a life-size dish on
                their table — straight from the browser.
              </p>
            </Reveal>
            <PhotoStack photos={[dishPhotos[2], dishPhotos[3]]} side="right" y={rightY} />
          </div>
        </div>
      </div>
    </section>
  );
}
