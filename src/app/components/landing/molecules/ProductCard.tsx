import React from "react";
import { ArrowUpRight, Check } from "lucide-react";
import type { Product } from "../data";
import { BONE, DISPLAY, INK, RED, RED_SOFT } from "../tokens";

type Props = Product & { onStart: () => void };

/** Molecule: product (RMS / AI Builder) card in dark or light treatment. */
export function ProductCard({ icon: Icon, name, tag, price, desc, list, cta, dark, soon, onStart }: Readonly<Props>) {
  const accent = dark ? RED_SOFT : RED;
  return (
    <div
      className={`flex h-full flex-col rounded-[2rem] p-8 transition-transform duration-500 hover:-translate-y-2 ${dark ? "text-white" : "border border-stone-200 text-stone-900"}`}
      style={{ background: dark ? INK : BONE }}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl" style={{ background: dark ? "rgba(220,38,38,0.15)" : "rgba(185,28,28,0.08)" }}>
          <Icon size={26} style={{ color: accent }} />
        </div>
        <div className="text-right">
          <div className="whitespace-nowrap text-3xl leading-none sm:text-4xl" style={{ fontFamily: DISPLAY }}>
            {price}
          </div>
          {!soon && <div className="text-xs opacity-50">price on request</div>}
        </div>
      </div>
      <div className="mt-6 text-[11px] font-semibold uppercase tracking-[0.25em]" style={{ color: accent }}>
        {tag}
      </div>
      <h3 className="mt-1 text-3xl uppercase" style={{ fontFamily: DISPLAY }}>
        {name}
      </h3>
      <p className={`mt-3 text-sm leading-relaxed ${dark ? "text-white/60" : "text-stone-600"}`}>{desc}</p>
      <ul className="mt-6 flex-1 space-y-2.5">
        {list.map((f) => (
          <li key={f} className={`flex items-center gap-2.5 text-sm ${dark ? "text-white/80" : "text-stone-700"}`}>
            <Check size={15} className="shrink-0" style={{ color: accent }} />
            {f}
          </li>
        ))}
      </ul>
      <button
        onClick={onStart}
        disabled={soon}
        className="mt-8 flex items-center justify-between rounded-full px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
        style={{ background: dark ? RED : INK }}
      >
        {cta} {!soon && <ArrowUpRight size={18} />}
      </button>
    </div>
  );
}
