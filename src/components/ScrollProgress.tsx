"use client";
import { useScroll, motion } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  // Optimization: Animate `scaleX` instead of `width` to prevent layout thrashing
  // and utilize hardware-accelerated composition. Set base dimension `w-full`.
  // Redundant `useTransform` removed since `scrollYProgress` natively outputs 0-1, matching `scaleX`.
  return (
    <motion.div
      className="fixed top-0 left-0 h-[2px] w-full z-[1000] origin-left"
      style={{ scaleX: scrollYProgress, backgroundColor: "hsl(var(--primary-sky))" }}
    />
  );
}
