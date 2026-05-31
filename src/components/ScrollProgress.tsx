"use client";
import { useScroll, motion } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      // Added w-full as the base size so scaleX has a correct reference.
      className="fixed top-0 left-0 h-[2px] w-full z-[1000] origin-left"
      style={{
        // Performance optimization:
        // 1. Using scaleX instead of width to leverage hardware-accelerated compositor animations,
        //    avoiding expensive layout and paint recalculations on every frame.
        // 2. Applying scrollYProgress directly since it perfectly maps [0,1] to [0,1] for scale,
        //    removing the need for a redundant useTransform calculation.
        scaleX: scrollYProgress,
        backgroundColor: "hsl(var(--primary-sky))"
      }}
    />
  );
}
