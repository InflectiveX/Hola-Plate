import React from "react";
import { INK, RED } from "../tokens";

type Variant = "ink" | "red" | "white" | "ghost";

const styles: Record<Variant, { className: string; style?: React.CSSProperties }> = {
  ink: { className: "text-white", style: { background: INK } },
  red: { className: "text-white", style: { background: RED } },
  white: { className: "bg-white", style: { color: RED } },
  ghost: { className: "border border-white/20 text-white hover:bg-white/5" },
};

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  icon?: React.ReactNode;
};

/** Atom: rounded uppercase call-to-action button. */
export function PillButton({ variant = "ink", icon, className = "", children, ...rest }: Readonly<Props>) {
  const v = styles[variant];
  return (
    <button
      {...rest}
      className={`inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 py-3.5 text-sm font-bold uppercase tracking-wider transition-transform hover:scale-105 ${v.className} ${className}`}
      style={v.style}
    >
      {children}
      {icon}
    </button>
  );
}
