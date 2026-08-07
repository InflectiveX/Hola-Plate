// @ts-nocheck
import React, { useRef, useEffect } from "react";
import "@google/model-viewer";

/**
 * Atom: renders a GLB model in a web component viewer.
 * Used in public menu cards — auto-rotating preview.
 */
export function PublicMenuModelViewer({
  modelSrc,
  alt,
}: {
  modelSrc: string;
  alt: string;
}) {
  const ref = useRef<any>(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.cameraOrbit = "0deg 75deg 105%";
    }
  }, [modelSrc]);

  return (
    <model-viewer
      ref={ref}
      src={modelSrc}
      alt={alt}
      auto-rotate
      auto-rotate-delay={1500}
      rotation-per-second="25deg"
      camera-controls
      shadow-intensity="1"
      shadow-softness="0.5"
      exposure="1"
      interaction-prompt="none"
      style={{
        width: "100%",
        height: "100%",
        background: "transparent",
        "--poster-color": "transparent",
      } as React.CSSProperties}
    />
  );
}
