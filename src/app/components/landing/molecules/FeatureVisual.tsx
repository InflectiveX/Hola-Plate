import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { Building2, ChefHat, ConciergeBell, LineChart, Sparkles, Store } from "lucide-react";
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

// ── Multi-restaurant: hub with pulsing locations ────────────────────────────
function MultiVisual() {
  const loop = useLoop();
  const nodes = [
    { x: 30, y: 40 },
    { x: 190, y: 30 },
    { x: 40, y: 170 },
    { x: 200, y: 160 },
  ];
  const hub = { x: 115, y: 100 };
  return (
    <div className="relative h-[210px] w-[240px]">
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)", backgroundSize: "14px 14px" }} />
      <svg className="absolute inset-0" width="240" height="210" aria-hidden>
        {nodes.map((n, i) => (
          <motion.line
            key={i}
            x1={hub.x}
            y1={hub.y}
            x2={n.x}
            y2={n.y}
            stroke={RED}
            strokeWidth="2"
            strokeDasharray="5 6"
            {...loop({ strokeDashoffset: [0, -22] }, { duration: 1.2, ease: "linear" })}
          />
        ))}
      </svg>
      {nodes.map((n, i) => (
        <div key={i} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: n.x, top: n.y }}>
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{ background: RED }}
            {...loop({ scale: [1, 2.2], opacity: [0.5, 0] }, { duration: 2, delay: i * 0.4, ease: "easeOut" })}
          />
          <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-lg">
            <Store size={16} style={{ color: RED }} />
          </div>
        </div>
      ))}
      <div className="absolute flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl text-white shadow-xl" style={{ left: hub.x, top: hub.y, background: RED }}>
        <Building2 size={24} />
      </div>
    </div>
  );
}

// ── Staff portals: floating role chips ──────────────────────────────────────
function StaffVisual() {
  const loop = useLoop();
  const chips = [
    { icon: ConciergeBell, role: "Reception", note: "4 tables waiting", rot: -4, x: -24 },
    { icon: ChefHat, role: "Kitchen", note: "2 orders cooking", rot: 3, x: 18 },
    { icon: LineChart, role: "Manager", note: "Revenue LKR 96k today", rot: -2, x: -8 },
  ];
  return (
    <div className="flex flex-col gap-3">
      {chips.map(({ icon: Icon, role, note, rot, x }, i) => (
        <motion.div
          key={role}
          className="flex w-60 items-center gap-3 rounded-2xl bg-white p-3 shadow-xl"
          style={{ rotate: rot, x }}
          {...loop({ y: [0, -8, 0] }, { duration: 3, delay: i * 0.5, ease: "easeInOut" })}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl text-white" style={{ background: i === 1 ? RED : INK }}>
            <Icon size={18} />
          </div>
          <div>
            <div className="text-sm font-bold text-stone-900">{role}</div>
            <div className="text-xs text-stone-500">{note}</div>
          </div>
          <span className="ml-auto h-2 w-2 rounded-full bg-emerald-500" />
        </motion.div>
      ))}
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
          <div className="text-[10px] uppercase tracking-widest text-white/60">Revenue</div>
          <div className="text-4xl leading-none" style={{ fontFamily: DISPLAY }}>
            LKR 5.5M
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
  multi: MultiVisual,
  staff: StaffVisual,
  analytics: AnalyticsVisual,
};

/** Molecule: the animated illustration at the top of a feature card. */
export function FeatureVisual({ id }: Readonly<{ id: FeatureVisualId }>) {
  const Visual = visuals[id];
  return <Visual />;
}
