import { MotionValue, useReducedMotion, useTransform } from "motion/react";

/**
 * Scroll-linked transform that collapses to its first output value for users
 * who prefer reduced motion.
 */
export function useMotionRange<T extends number | string>(
  progress: MotionValue<number>,
  input: number[],
  output: T[],
) {
  const reduce = useReducedMotion();
  return useTransform(progress, input, reduce ? output.map(() => output[0]) : output);
}
