import React from "react";
import { RED } from "../tokens";

/** Atom: small uppercase label with a ringed red dot. */
export function Kicker({ children, light = false }: Readonly<{ children: React.ReactNode; light?: boolean }>) {
  return (
    <div
      className={`inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] ${light ? "text-white/60" : "text-stone-500"}`}
    >
      <span className="relative flex h-3 w-3 items-center justify-center rounded-full border" style={{ borderColor: RED }}>
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: RED }} />
      </span>
      {children}
    </div>
  );
}
