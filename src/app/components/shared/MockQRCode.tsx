import React from 'react';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';

export function MockQRCode({
  text = "holoplate",
  size = 120,
}: {
  text?: string;
  size?: number;
}) {
  const cells = 21;
  const seed = text
    .split("")
    .reduce((a, c, i) => a + c.charCodeAt(0) * (i + 1), 0);
  const rand = (i: number) => ((seed ^ (i * 2654435761)) >>> 0) % 3 !== 0;

  const finderCell = (r: number, c: number): boolean => {
    if (r === 0 || r === 6 || c === 0 || c === 6) return true;
    if (r >= 2 && r <= 4 && c >= 2 && c <= 4) return true;
    return false;
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${cells} ${cells}`}
      shapeRendering="crispEdges"
    >
      <rect width={cells} height={cells} fill="white" />
      {Array.from({ length: cells }, (_, r) =>
        Array.from({ length: cells }, (_, c) => {
          let filled = false;
          if (r < 7 && c < 7) filled = finderCell(r, c);
          else if (r < 7 && c >= cells - 7)
            filled = finderCell(r, c - (cells - 7));
          else if (r >= cells - 7 && c < 7)
            filled = finderCell(r - (cells - 7), c);
          else if ((r === 6 || c === 6) && !(r >= cells - 7 && c >= cells - 7))
            filled = (r + c) % 2 === 0;
          else if (r >= 8 && c >= 8 && r < cells - 7 && c < cells - 7) {
            if (r >= 9 && r <= 11 && c >= 9 && c <= 11)
              filled = (r + c) % 2 === 0;
            else filled = rand(r * cells + c);
          } else filled = rand(r * cells + c);
          return filled ? (
            <rect
              key={`${r}-${c}`}
              x={c}
              y={r}
              width={1}
              height={1}
              fill="#1C1917"
            />
          ) : null;
        }),
      )}
    </svg>
  );
}

