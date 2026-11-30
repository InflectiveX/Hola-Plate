import React, { useId } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE } from "../tokens";

/**
 * - "static": no motion
 * - "idle":   cube hovers gently and the beam shimmers (navbar)
 * - "intro":  Lottie-style build — plate, ring, beam, then cube drops in (splash)
 */
export type LogoAnimation = "static" | "idle" | "intro";

type MarkProps = { size?: number; className?: string; animation?: LogoAnimation };

// Timeline for the intro build (seconds).
const T = { plate: 0, ring: 0.4, beam: 0.8, cube: 1.15, settle: 1.9 };

/**
 * Atom: HoloPlate mark — a plate projecting a holographic 3D cube (the dish in AR).
 * Drawn in SVG; gradient ids are unique per instance.
 */
export function HoloPlateMark({ size = 36, className = "", animation = "static" }: Readonly<MarkProps>) {
  const id = useId().replace(/:/g, "");
  const reduce = useReducedMotion();
  const mode: LogoAnimation = reduce ? "static" : animation;
  const intro = mode === "intro";
  const idle = mode === "idle" || intro;

  // Helper: intro-only enter animation; elements render in final state otherwise.
  const enter = (from: Record<string, number>, to: Record<string, number | number[]>, delay: number, duration = 0.6) =>
    intro ? { initial: from, animate: to, transition: { delay, duration, ease: EASE } } : {};

  const loop = (props: Record<string, number[]>, duration: number, delay = 0) =>
    idle ? { animate: props, transition: { duration, delay, repeat: Infinity, ease: "easeInOut" as const } } : {};

  const cubeDelay = intro ? T.settle : 0;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="HoloPlate"
      style={{ overflow: "visible" }}
    >
      <defs>
        <linearGradient id={`${id}-beam`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#EF4444" stopOpacity="0.6" />
          <stop offset="1" stopColor="#EF4444" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-plate`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E11D2E" />
          <stop offset="1" stopColor="#8B1414" />
        </linearGradient>
        <linearGradient id={`${id}-top`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFE4E4" />
          <stop offset="1" stopColor="#FCA5A5" />
        </linearGradient>
      </defs>

      {/* projection beam — grows up out of the plate */}
      <motion.g style={{ originY: 1, originX: 0.5 }} {...enter({ scaleY: 0, opacity: 0 }, { scaleY: 1, opacity: [0, 1, 0.5, 1] }, T.beam, 0.7)}>
        <motion.path d="M21 45 L11 5 H53 L43 45 Z" fill={`url(#${id}-beam)`} {...loop({ opacity: [1, 0.55, 1] }, 2.8, cubeDelay)} />
      </motion.g>

      {/* holographic cube — faces drop in one by one, then hover */}
      <motion.g {...loop({ y: [0, -2.5, 0] }, 3.2, cubeDelay)}>
        <motion.path d="M32 11 L43 17 L32 23 L21 17 Z" fill={`url(#${id}-top)`} {...enter({ opacity: 0, y: -12 }, { opacity: 1, y: 0 }, T.cube)} />
        <motion.path d="M21 17 L32 23 V35 L21 29 Z" fill="#DC2626" {...enter({ opacity: 0, y: -12 }, { opacity: 1, y: 0 }, T.cube + 0.14)} />
        <motion.path d="M43 17 L32 23 V35 L43 29 Z" fill="#991B1B" {...enter({ opacity: 0, y: -12 }, { opacity: 1, y: 0 }, T.cube + 0.28)} />
        <motion.path d="M32 23 V35" stroke="#fff" strokeOpacity="0.35" strokeWidth="0.8" {...enter({ opacity: 0 }, { opacity: 1 }, T.cube + 0.4)} />
      </motion.g>

      {/* plate — expands from the centre, then the rim ring draws itself */}
      <motion.g style={{ originX: 0.5, originY: 0.5 }} {...enter({ scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1 }, T.plate)}>
        <ellipse cx="32" cy="49.5" rx="23" ry="7" fill="#6B1212" />
        <ellipse cx="32" cy="46" rx="28" ry="9" fill={`url(#${id}-plate)`} />
      </motion.g>
      <motion.ellipse
        cx="32"
        cy="45.4"
        rx="17"
        ry="4.6"
        stroke="#fff"
        strokeWidth="2.2"
        strokeLinecap="round"
        {...enter({ pathLength: 0, opacity: 0 }, { pathLength: 1, opacity: 1 }, T.ring, 0.7)}
      />
    </svg>
  );
}

type Props = MarkProps & {
  /** "full" = mark + wordmark, "mark" = icon only */
  variant?: "full" | "mark";
  /** "light" for dark backgrounds, "dark" for light backgrounds */
  tone?: "light" | "dark";
};

/** Atom: HoloPlate logo lockup. */
export function HoloPlateLogo({ variant = "full", tone = "dark", size = 36, className = "", animation = "static" }: Readonly<Props>) {
  if (variant === "mark") return <HoloPlateMark size={size} className={className} animation={animation} />;
  const light = tone === "light";
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      {light ? (
        // On dark/red backgrounds the red mark sits on a white tile for contrast.
        <span className="flex items-center justify-center rounded-xl bg-white shadow-md" style={{ width: size, height: size }}>
          <HoloPlateMark size={size * 0.82} animation={animation} />
        </span>
      ) : (
        <HoloPlateMark size={size} animation={animation} />
      )}
      <span className="tracking-tight" style={{ fontFamily: "Outfit, sans-serif", fontSize: size * 0.55, lineHeight: 1 }}>
        <span className="font-extrabold" style={{ color: light ? "#fff" : "#141110" }}>
          Holo
        </span>
        <span className={light ? "font-normal" : "font-extrabold"} style={{ color: light ? "#fff" : "#B91C1C" }}>
          Plate
        </span>
      </span>
    </span>
  );
}
