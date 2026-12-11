import React from "react";
import { Check } from "lucide-react";
import type { Plan } from "../data";
import { DISPLAY, RED, RED_HOT, RED_SOFT } from "../tokens";

type Props = Omit<Plan, "key"> & { onSelect: () => void };

/** Molecule: pricing plan card; the highlighted plan gets the red field. */
export function PlanCard({ label, price, highlight, features, cta, onSelect }: Readonly<Props>) {
  const custom = price === "Custom";
  return (
    <div
      className={`relative flex h-full flex-col rounded-[2rem] p-8 text-white ${highlight ? "md:-translate-y-4" : "border border-white/10"}`}
      style={{ background: highlight ? `linear-gradient(160deg, ${RED_HOT}, ${RED} 55%, #7F1D1D)` : "#1B1716" }}
    >
      {highlight && (
        <div className="absolute right-6 top-6 rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest" style={{ color: RED }}>
          Most popular
        </div>
      )}
      <div className="text-[11px] font-semibold uppercase tracking-[0.25em] text-white/60">{label}</div>
      <div className="mt-4 flex items-baseline gap-1">
        <span style={{ fontFamily: DISPLAY, fontSize: "clamp(2.5rem, 11vw, 3.25rem)", lineHeight: 1 }}>{price}</span>
        {!custom && <span className="text-white/50">/mo</span>}
      </div>
      <ul className="mb-8 mt-8 flex-1 space-y-3">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm text-white/80">
            <Check size={15} className="mt-0.5 shrink-0" style={{ color: highlight ? "#fff" : RED_SOFT }} />
            {f}
          </li>
        ))}
      </ul>
      <button
        onClick={onSelect}
        className={`w-full rounded-full py-3.5 text-sm font-bold uppercase tracking-wider transition-opacity hover:opacity-90 ${highlight ? "bg-white" : "border border-white/20 text-white hover:bg-white/5"}`}
        style={highlight ? { color: RED } : undefined}
      >
        {cta}
      </button>
    </div>
  );
}
