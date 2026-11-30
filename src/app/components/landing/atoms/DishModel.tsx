// @ts-nocheck — <model-viewer> is a custom element
import React, { useEffect, useRef } from "react";
import "@google/model-viewer";

type Props = {
  src: string;
  alt: string;
  orbit?: string;
  onLoad?: () => void;
  onError?: () => void;
};

/** Atom: non-interactive, auto-rotating 3D dish (Google model-viewer). */
export function DishModel({ src, alt, orbit = "0deg 75deg 105%", onLoad, onError }: Readonly<Props>) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const load = () => onLoad?.();
    const fail = () => onError?.();
    el.addEventListener("load", load);
    el.addEventListener("error", fail);
    return () => {
      el.removeEventListener("load", load);
      el.removeEventListener("error", fail);
    };
  }, [onLoad, onError]);

  return (
    <model-viewer
      ref={ref}
      src={src}
      alt={alt}
      auto-rotate
      auto-rotate-delay={0}
      rotation-per-second="22deg"
      camera-orbit={orbit}
      interaction-prompt="none"
      disable-zoom
      shadow-intensity="1.1"
      shadow-softness="0.8"
      exposure="1.15"
      environment-image="neutral"
      style={{ width: "100%", height: "100%", background: "transparent", "--poster-color": "transparent" }}
    />
  );
}
