import React from "react";
import { DISPLAY } from "../tokens";

type Props = {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3" | "div";
  /** CSS font-size, e.g. a clamp() */
  size?: string;
  className?: string;
};

/** Atom: condensed uppercase display type. */
export function DisplayHeading({ children, as: Tag = "h2", size = "clamp(2.5rem, 6vw, 4.75rem)", className = "" }: Readonly<Props>) {
  return (
    <Tag className={`uppercase leading-[0.95] ${className}`} style={{ fontFamily: DISPLAY, fontSize: size }}>
      {children}
    </Tag>
  );
}
