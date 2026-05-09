"use client";
import { useScroll, motion } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      // BOLT OPTIMIZATION:
      // 1. Added `w-full` for base dimension
      // 2. Using `scaleX` instead of `width` to avoid layout thrashing (hardware-accelerated)
      // 3. Mapped `scrollYProgress` directly to `scaleX` without `useTransform` to reduce calculation overhead
      className="fixed top-0 left-0 h-[2px] z-[1000] origin-left w-full"
      style={{ scaleX: scrollYProgress, backgroundColor: "hsl(var(--primary-sky))" }}
    />
  );
}
