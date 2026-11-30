import React from "react";
import { motion } from "motion/react";
import { EASE } from "../tokens";

type Props = {
  children: React.ReactNode;
  delay?: number;
  x?: number;
  y?: number;
  className?: string;
};

/** Atom: fades and slides its content in once it enters the viewport. */
export function Reveal({ children, delay = 0, x = 0, y = 32, className = "" }: Readonly<Props>) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
