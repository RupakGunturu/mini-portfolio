"use client";
import { useScroll, motion } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      // Performance optimization:
      // 1. Added w-full to provide base dimension for scale transform.
      // 2. Swapped width animation to scaleX for hardware-accelerated composition, avoiding layout thrashing.
      // 3. Passed scrollYProgress (0-1) directly to scaleX (0-1), eliminating redundant useTransform calculation.
      className="fixed top-0 left-0 w-full h-[2px] z-[1000] origin-left"
      style={{ scaleX: scrollYProgress, backgroundColor: "hsl(var(--primary-sky))" }}
    />
  );
}
