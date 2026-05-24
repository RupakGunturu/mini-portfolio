"use client";
import { useScroll, motion } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  // Optimization:
  // 1. Replaced layout-triggering `width` animation with hardware-accelerated `scaleX`
  // 2. Removed redundant `useTransform` since scrollYProgress (0-1) maps directly to scaleX (0-1)
  // 3. Added `w-full` class to provide a base dimension for the scale transform

  return (
    <motion.div
      className="fixed top-0 left-0 h-[2px] w-full z-[1000] origin-left"
      style={{ scaleX: scrollYProgress, backgroundColor: "hsl(var(--primary-sky))" }}
    />
  );
}
