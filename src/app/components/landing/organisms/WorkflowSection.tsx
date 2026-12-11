import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { ArrowRight } from "lucide-react";
import type { Portal } from "../../../types";
import { DisplayHeading } from "../atoms/DisplayHeading";
import { Kicker } from "../atoms/Kicker";
import { PillButton } from "../atoms/PillButton";
import { Reveal } from "../atoms/Reveal";
import { TimelineStep } from "../molecules/TimelineStep";
import { steps } from "../data";
import { BONE, RED } from "../tokens";

type Props = { onPortal: (p: Portal) => void };

/** Organism: vertical timeline whose red line draws with scroll. */
export function WorkflowSection({ onPortal }: Readonly<Props>) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  return (
    <section id="how-it-works" ref={ref} className="relative px-6 py-28" style={{ background: BONE }}>
      <div className="mx-auto max-w-5xl">
        <Reveal className="text-center">
          <Kicker>How it works</Kicker>
          <DisplayHeading className="mt-5 text-stone-900" size="clamp(2.5rem, 6vw, 4.5rem)">
            Live in hours, not weeks
          </DisplayHeading>
        </Reveal>

        <div className="relative mt-20">
          <div className="absolute bottom-0 left-6 top-0 w-px bg-stone-300 md:left-1/2" />
          <motion.div className="absolute bottom-0 left-6 top-0 w-px origin-top md:left-1/2" style={{ scaleY, background: RED }} />
          <div className="space-y-16">
            {steps.map((s, i) => (
              <TimelineStep key={s.label} {...s} index={i} last={i === steps.length - 1} />
            ))}
          </div>
        </div>

        <Reveal className="mt-20 text-center">
          <PillButton variant="red" className="px-8 py-4" onClick={() => onPortal("contact")} icon={<ArrowRight size={16} />}>
            Get started free
          </PillButton>
        </Reveal>
      </div>
    </section>
  );
}
