import React from "react";
import { ArrowRight, QrCode } from "lucide-react";
import { DISPLAY, INK, RED } from "../tokens";

type Props = { onPreview: () => void };

/** Molecule: ticket-style table order card (cinema "booking" card). */
export function OrderTicket({ onPreview }: Readonly<Props>) {
  const cells = [
    ["Guests", "4"],
    ["Time", "7:30 PM"],
    ["Kitchen", "Ready"],
    ["Total", "LKR 8,650"],
  ];
  return (
    <div className="relative w-[300px]">
      <div
        className="absolute -top-5 left-1/2 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full text-white shadow-lg"
        style={{ background: RED }}
      >
        <QrCode size={18} />
      </div>
      <div className="rounded-[1.75rem] p-5 pt-8 text-white shadow-2xl" style={{ background: INK }}>
        <div className="text-center text-[10px] uppercase tracking-[0.3em] text-white/50">Table</div>
        <div className="text-center text-5xl leading-none" style={{ fontFamily: DISPLAY }}>
          12
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className="col-span-2 flex items-center justify-between rounded-xl bg-white/5 p-3">
            <div>
              <div className="text-[10px] uppercase tracking-widest text-white/40">Now viewing</div>
              <div className="text-sm font-semibold">Classic Cheeseburger</div>
            </div>
            <div className="rounded-full px-2 py-1 text-[10px] font-bold" style={{ background: "rgba(220,38,38,0.2)", color: "#FCA5A5" }}>
              3D
            </div>
          </div>
          {cells.map(([k, v]) => (
            <div key={k} className="rounded-xl bg-white/5 p-3 text-center">
              <div className="text-[10px] uppercase tracking-widest text-white/40">{k}</div>
              <div className="text-sm font-semibold">{v}</div>
            </div>
          ))}
        </div>
        <button
          onClick={onPreview}
          className="mt-3 flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-opacity hover:opacity-90"
          style={{ background: RED }}
        >
          Preview in AR <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
