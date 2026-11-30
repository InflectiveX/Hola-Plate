import { useEffect } from "react";
import { useReducedMotion } from "motion/react";

type Options = {
  /** 0–1: fraction of the remaining distance covered per frame. Lower = slower glide. */
  ease?: number;
  /** Multiplier on each wheel step. Lower = less distance per notch. */
  speed?: number;
};

/**
 * Eased mouse-wheel scrolling for long scroll-animated pages.
 * Native scrolling is kept for touch devices, keyboard, scrollbar dragging,
 * pinch-zoom (ctrl+wheel), nested scroll areas and reduced-motion users.
 */
export function useSmoothScroll({ ease = 0.075, speed = 0.75 }: Options = {}) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || window.matchMedia("(pointer: coarse)").matches) return;

    const html = document.documentElement;
    const prevBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";

    let target = window.scrollY;
    let current = window.scrollY;
    let running = false;
    let raf = 0;

    const maxScroll = () => html.scrollHeight - window.innerHeight;

    const step = () => {
      current += (target - current) * ease;
      if (Math.abs(target - current) < 0.5) {
        current = target;
        running = false;
      }
      window.scrollTo(0, current);
      if (running) raf = requestAnimationFrame(step);
    };

    const insideScrollable = (node: EventTarget | null) => {
      let el = node as HTMLElement | null;
      while (el && el !== document.body) {
        const oy = getComputedStyle(el).overflowY;
        if ((oy === "auto" || oy === "scroll") && el.scrollHeight > el.clientHeight) return true;
        el = el.parentElement;
      }
      return false;
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.defaultPrevented || insideScrollable(e.target)) return;
      // Scroll is locked (e.g. intro splash or a modal): leave it alone.
      if (getComputedStyle(document.body).overflow === "hidden") return;
      e.preventDefault();
      if (!running) target = current = window.scrollY;
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
      target = Math.max(0, Math.min(maxScroll(), target + e.deltaY * unit * speed));
      if (!running) {
        running = true;
        raf = requestAnimationFrame(step);
      }
    };

    // Keyboard / scrollbar / anchor jumps: resync so the next wheel starts from there.
    const onScroll = () => {
      if (!running) target = current = window.scrollY;
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      html.style.scrollBehavior = prevBehavior;
    };
  }, [reduce, ease, speed]);
}
