"use client";
import { useScroll, motion } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  // Optimization: Replacing layout-thrashing width animation with hardware-accelerated scaleX.
  // Also passing scrollYProgress directly to scaleX as it maps 0-1 to 0-1, avoiding redundant useTransform calculation.
  return (
    <motion.div
      className="fixed top-0 left-0 h-[2px] w-full z-[1000] origin-left"
      style={{ scaleX: scrollYProgress, backgroundColor: "hsl(var(--primary-sky))" }}
    />
  );
}
