import React from "react";
import { INK } from "../tokens";

type Props = { initials: string; bg?: string; fg?: string; ring?: string; size?: number };

/** Atom: circular initials avatar. */
export function InitialsAvatar({ initials, bg = INK, fg = "#fff", ring, size = 40 }: Readonly<Props>) {
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-full font-bold"
      style={{
        width: size,
        height: size,
        background: bg,
        color: fg,
        fontSize: size * 0.3,
        border: ring ? `2px solid ${ring}` : undefined,
      }}
    >
      {initials}
    </div>
  );
}
