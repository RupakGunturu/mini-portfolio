"use client";
import { useScroll, motion } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 w-full h-[2px] z-[1000] origin-left"
      // Optimization: Using `scaleX` instead of `width` for hardware-accelerated
      // animation, preventing layout thrashing and costly paint operations.
      // Mapped `scrollYProgress` directly to `scaleX` (0-1) avoiding `useTransform` overhead.
      style={{ scaleX: scrollYProgress, backgroundColor: "hsl(var(--primary-sky))" }}
    />
  );
}
