import React from "react";

type Props = { title: string; subtitle: string; align?: "left" | "right" };

/** Molecule: label + hairline ending in a node, pointing at the hero dish. */
export function HeroCallout({ title, subtitle, align = "left" }: Readonly<Props>) {
  const node = <div className="h-3.5 w-3.5 shrink-0 rounded-full border-2 border-white bg-white/20" />;
  const line = <div className="h-px flex-1 bg-white/40" />;
  return (
    <div className={align === "right" ? "text-right" : ""}>
      <div className="text-sm font-semibold text-white">{title}</div>
      <div className="text-xs text-white/60">{subtitle}</div>
      <div className="mt-2 flex items-center">
        {align === "left" ? (
          <>
            {line}
            {node}
          </>
        ) : (
          <>
            {node}
            {line}
          </>
        )}
      </div>
    </div>
  );
}
