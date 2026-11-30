import React from "react";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import { EASE, INK, RED } from "../tokens";

type Props = { q: string; a: string; open: boolean; onToggle: () => void };

/** Molecule: accordion row. */
export function FaqItem({ q, a, open, onToggle }: Readonly<Props>) {
  return (
    <div>
      <button onClick={onToggle} aria-expanded={open} className="flex w-full items-center justify-between gap-6 py-6 text-left">
        <span className="text-lg font-semibold text-stone-900">{q}</span>
        <span
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors"
          style={{ background: open ? RED : "transparent", color: open ? "#fff" : INK, border: open ? "none" : "1px solid #d6d3d1" }}
        >
          {open ? <Minus size={14} /> : <Plus size={14} />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="overflow-hidden"
          >
            <p className="max-w-xl pb-6 text-sm leading-relaxed text-stone-600">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
