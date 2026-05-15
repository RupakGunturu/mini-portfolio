"use client";
import { useScroll, motion } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  // Performance Optimization:
  // Replaced layout-based 'width' animation with hardware-accelerated 'scaleX' to avoid layout thrashing and costly paint operations.
  // Directly assigning scrollYProgress removes redundant useTransform calculation overhead.
  return (
    <motion.div
      className="fixed top-0 left-0 w-full h-[2px] z-[1000] origin-left"
      style={{ scaleX: scrollYProgress, backgroundColor: "hsl(var(--primary-sky))" }}
    />
  );
}
