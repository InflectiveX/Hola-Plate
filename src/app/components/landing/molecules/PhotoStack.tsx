import React from "react";
import { motion, MotionValue } from "motion/react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { BONE } from "../tokens";

type Photo = { src: string; alt: string };
type Props = { photos: [Photo, Photo]; side: "left" | "right"; y: MotionValue<number> };

/** Molecule: two overlapping food photos with parallax. */
export function PhotoStack({ photos, side, y }: Readonly<Props>) {
  const [a, b] = photos;
  const edge = side === "left" ? "left" : "right";
  return (
    <motion.div style={{ y }} className="relative hidden h-72 lg:block">
      <div className="absolute top-0 h-52 w-40 overflow-hidden rounded-xl shadow-xl" style={{ [edge]: 0 }}>
        <ImageWithFallback src={a.src} alt={a.alt} className="h-full w-full object-cover" />
      </div>
      <div
        className="absolute top-24 h-48 w-36 overflow-hidden rounded-xl border-4 shadow-xl"
        style={{ [edge]: "7rem", borderColor: BONE }}
      >
        <ImageWithFallback src={b.src} alt={b.alt} className="h-full w-full object-cover" />
      </div>
    </motion.div>
  );
}
