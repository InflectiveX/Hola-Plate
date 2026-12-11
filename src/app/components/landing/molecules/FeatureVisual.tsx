import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { Sparkles } from "lucide-react";
import type { FeatureVisualId } from "../data";
import { DISPLAY, INK, RED } from "../tokens";

/** Loop helper: returns undefined animation for reduced-motion users. */
function useLoop() {
  const reduce = useReducedMotion();
  return (animate: Record<string, unknown>, transition: Record<string, unknown>) =>
    reduce ? {} : { animate, transition: { repeat: Infinity, ...transition } };
}

// ── AI menu: a menu card that "writes itself" ───────────────────────────────
function AiMenuVisual() {
  const loop = useLoop();
  const rows = [
    ["72%", "18%"],
    ["58%", "16%"],
    ["80%", "18%"],
    ["50%", "14%"],
  ];
  return (
    <div className="relative w-56 -rotate-3 rounded-2xl bg-white p-5 shadow-2xl">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-lg uppercase" style={{ fontFamily: DISPLAY, color: INK }}>
          Spring menu
        </span>
        <motion.span {...loop({ rotate: [0, 18, -10, 0], scale: [1, 1.2, 1] }, { duration: 2.4, repeatDelay: 1 })}>
          <Sparkles size={18} style={{ color: RED }} />
        </motion.span>
      </div>
      <div className="space-y-3">
        {rows.map(([name, price], i) => (
          <div key={i} className="flex items-center justify-between gap-3">
            <motion.div
              className="h-2.5 rounded-full bg-stone-800"
              initial={{ width: name }}
              {...loop({ width: ["0%", name, name] }, { duration: 4, times: [0, 0.35, 1], delay: i * 0.3, ease: "easeOut" })}
            />
            <motion.div
              className="h-2.5 rounded-full"
              style={{ background: RED, width: price }}
              {...loop({ opacity: [0, 0, 1, 1] }, { duration: 4, times: [0, 0.3, 0.4, 1], delay: i * 0.3 })}
            />
          </div>
        ))}
      </div>
      <div className="mt-4 h-2 w-2/3 rounded-full bg-stone-200" />
    </div>
  );
}

// ── QR: code with a sweeping scan line ──────────────────────────────────────
const QR_SIZE = 11;
const isFinder = (r: number, c: number) => {
  const inBox = (r0: number, c0: number) => r >= r0 && r < r0 + 3 && c >= c0 && c < c0 + 3;
  return inBox(0, 0) || inBox(0, QR_SIZE - 3) || inBox(QR_SIZE - 3, 0);
};
const qrCells = Array.from({ length: QR_SIZE * QR_SIZE }, (_, i) => {
  const r = Math.floor(i / QR_SIZE);
  const c = i % QR_SIZE;
  return isFinder(r, c) || (r * 7 + c * 13 + r * c) % 5 < 2;
});

function QrVisual() {
  const loop = useLoop();
  return (
    <div className="relative rounded-3xl bg-white p-5 shadow-2xl">
      <div className="grid gap-[3px]" style={{ gridTemplateColumns: `repeat(${QR_SIZE}, 12px)` }}>
        {qrCells.map((on, i) => (
          <div key={i} className="h-3 w-3 rounded-[2px]" style={{ background: on ? INK : "transparent" }} />
        ))}
      </div>
      <motion.div
        className="absolute inset-x-3 h-8 rounded"
        style={{ top: 12, background: `linear-gradient(180deg, transparent, ${RED}55, transparent)`, borderBottom: `2px solid ${RED}` }}
        {...loop({ y: [0, 150, 0] }, { duration: 2.6, ease: "easeInOut" })}
      />
      <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white" style={{ background: RED }}>
        Table 12
      </div>
    </div>
  );
}

// ── AR: placement brackets + ring over the card's photo ─────────────────────
function ArVisual() {
  const loop = useLoop();
  const corner = "absolute h-8 w-8 border-white";
  return (
    <div className="relative h-52 w-52">
      <motion.div className="absolute inset-0" {...loop({ scale: [1, 0.92, 1] }, { duration: 2.2, ease: "easeInOut" })}>
        <div className={`${corner} left-0 top-0 rounded-tl-xl border-l-[3px] border-t-[3px]`} />
        <div className={`${corner} right-0 top-0 rounded-tr-xl border-r-[3px] border-t-[3px]`} />
        <div className={`${corner} bottom-0 left-0 rounded-bl-xl border-b-[3px] border-l-[3px]`} />
        <div className={`${corner} bottom-0 right-0 rounded-br-xl border-b-[3px] border-r-[3px]`} />
      </motion.div>
      <motion.div
        className="absolute inset-x-6 bottom-6 h-10 rounded-[50%] border-2 border-dashed border-white/80"
        {...loop({ rotate: [0, 360] }, { duration: 8, ease: "linear" })}
      />
      <div className="absolute left-1/2 top-3 -translate-x-1/2 rounded-full bg-black/50 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur">
        ● 3D live
      </div>
    </div>
  );
}

// ── Analytics: bars that grow, plus a headline metric ───────────────────────
function AnalyticsVisual() {
  const loop = useLoop();
  const bars = [38, 55, 46, 70, 62, 84, 96];
  return (
    <div className="w-60">
      <div className="mb-3 flex items-end justify-between text-white">
        <div>
          <div className="text-[10px] uppercase tracking-widest text-white/60">QR scans</div>
          <div className="text-4xl leading-none" style={{ fontFamily: DISPLAY }}>
            4,280
          </div>
        </div>
        <div className="rounded-full bg-white px-2.5 py-1 text-xs font-bold" style={{ color: RED }}>
          +18%
        </div>
      </div>
      <div className="flex h-36 items-end gap-2 rounded-2xl bg-black/15 p-3">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-t-md"
            style={{ height: `${h}%`, background: i === bars.length - 1 ? "#fff" : "rgba(255,255,255,0.45)", originY: 1 }}
            {...loop({ scaleY: [0.15, 1, 1, 0.15] }, { duration: 4, times: [0, 0.3, 0.85, 1], delay: i * 0.08, ease: "easeOut" })}
          />
        ))}
      </div>
    </div>
  );
}

const visuals: Record<FeatureVisualId, () => React.ReactElement> = {
  "ai-menu": AiMenuVisual,
  qr: QrVisual,
  ar: ArVisual,
  analytics: AnalyticsVisual,
};

/** Molecule: the animated illustration at the top of a feature card. */
export function FeatureVisual({ id }: Readonly<{ id: FeatureVisualId }>) {
  const Visual = visuals[id];
  return <Visual />;
}
