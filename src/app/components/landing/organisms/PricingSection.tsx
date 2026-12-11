import React from "react";
import type { Portal } from "../../../types";
import { DisplayHeading } from "../atoms/DisplayHeading";
import { Kicker } from "../atoms/Kicker";
import { Reveal } from "../atoms/Reveal";
import { PlanCard } from "../molecules/PlanCard";
import { plans } from "../data";
import { INK } from "../tokens";

type Props = { onPortal: (p: Portal) => void };

/** Organism: dark pricing section. */
export function PricingSection({ onPortal }: Readonly<Props>) {
  return (
    <section id="pricing" className="px-6 py-28" style={{ background: INK }}>
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Kicker light>Pricing</Kicker>
            <DisplayHeading className="mt-5 leading-[0.9] text-white">Pay once.</DisplayHeading>
          </div>
          <p className="max-w-xs text-sm text-white/50">Your first 5 dishes in 3D are free. After that you pay once, per dish or per restaurant. No monthly fees.</p>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-3xl gap-5 md:grid-cols-2">
          {plans.map(({ key, ...plan }, i) => (
            <Reveal key={key} delay={i * 0.1} y={50}>
              <PlanCard {...plan} onSelect={() => onPortal("contact")} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
