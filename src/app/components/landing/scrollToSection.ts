import { animate } from "motion/react";

const NAV_OFFSET = 64; // fixed navbar height

/**
 * Eased scroll to an in-page section ("#pricing"). Duration grows with distance
 * so long jumps (past the pinned gallery) still read as a glide, not a teleport.
 */
export function scrollToSection(hash: string) {
  const el = document.querySelector<HTMLElement>(hash);
  if (!el) return;
  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduce) {
    window.scrollTo(0, top);
  } else {
    const distance = Math.abs(top - window.scrollY);
    animate(window.scrollY, top, {
      duration: Math.min(2.2, 0.7 + distance / 5000),
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => window.scrollTo(0, v),
    });
  }
  window.history.replaceState(null, "", hash);
}

/** onClick handler for <a href="#section"> links. */
export function handleSectionLink(e: React.MouseEvent<HTMLAnchorElement>) {
  const hash = e.currentTarget.getAttribute("href");
  if (!hash?.startsWith("#") || hash === "#") return;
  e.preventDefault();
  scrollToSection(hash);
}
