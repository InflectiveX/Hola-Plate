import React from "react";
import { InitialsAvatar } from "../atoms/InitialsAvatar";
import { AMBER, DISPLAY, INK, RED } from "../tokens";

type Props = { value: string; label: string; initials: string[] };

/** Molecule: dark stat card with a stacked avatar row. */
export function StatCard({ value, label, initials }: Readonly<Props>) {
  const fills = [RED, AMBER, "#F5F5F4"];
  return (
    <div className="flex flex-col items-center justify-center rounded-[2rem] px-10 py-7 text-white shadow-2xl" style={{ background: INK }}>
      <div style={{ fontFamily: DISPLAY }} className="text-5xl leading-none">
        {value}
      </div>
      <div className="mt-1 text-xs text-white/60">{label}</div>
      <div className="mt-3 flex -space-x-2">
        {initials.map((ini, i) => (
          <InitialsAvatar key={ini} initials={ini} size={32} bg={fills[i % 3]} fg={i % 3 === 2 ? INK : "#fff"} ring={INK} />
        ))}
      </div>
    </div>
  );
}
