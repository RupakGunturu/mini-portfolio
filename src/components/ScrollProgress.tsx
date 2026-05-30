"use client";
import { useScroll, motion } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  // PERFORMANCE OPTIMIZATION:
  // 1. Removed redundant `useTransform` hook. `scrollYProgress` directly maps 0-1, matching `scaleX` requirements.
  // 2. Switched from animating layout `width` to animating hardware-accelerated `scaleX` to prevent expensive layout thrashing and paint operations during scrolling.

  return (
    <motion.div
      className="fixed top-0 left-0 h-[2px] w-full z-[1000] origin-left"
      style={{ scaleX: scrollYProgress, backgroundColor: "hsl(var(--primary-sky))" }}
    />
  );
}
