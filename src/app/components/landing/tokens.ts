/** Landing-page design tokens. Brand red from theme.css; editorial neutrals. */
export const RED = "#B91C1C";
export const RED_HOT = "#DC2626";
export const RED_DEEP = "#6B1212";
export const RED_SOFT = "#F87171";
export const AMBER = "#D97706";
export const INK = "#141110";
export const BONE = "#F4F1EC";

/** Condensed display face (loaded in styles/fonts.css). */
export const DISPLAY = "'Anton', 'Bebas Neue', Impact, sans-serif";

export const EASE = [0.22, 1, 0.36, 1] as const;

export const redField = (origin = "50% 35%") =>
  `radial-gradient(120% 90% at ${origin}, ${RED_HOT} 0%, ${RED} 45%, ${RED_DEEP} 100%)`;

export const pad2 = (n: number) => String(n).padStart(2, "0");
