"use client";
import { useScroll, motion } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  // Optimization:
  // 1. Removed useTransform, applying scrollYProgress (0-1) directly to scaleX (0-1).
  // 2. Animating scaleX instead of width prevents costly layout recalculations
  //    and repaints on every frame, leveraging GPU hardware acceleration.

  return (
    <motion.div
      className="fixed top-0 left-0 h-[2px] w-full z-[1000] origin-left"
      style={{ scaleX: scrollYProgress, backgroundColor: "hsl(var(--primary-sky))" }}
    />
  );
}
