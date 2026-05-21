"use client";
import { useScroll, motion } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      // Optimization: Using w-full and scaleX instead of width prevents layout thrashing
      // during scroll, relying on hardware-accelerated composition instead.
      // Additionally, applying scrollYProgress directly to scaleX removes the need
      // for useTransform overhead since both values map exactly from 0 to 1.
      className="fixed top-0 left-0 h-[2px] w-full z-[1000] origin-left"
      style={{ scaleX: scrollYProgress, backgroundColor: "hsl(var(--primary-sky))" }}
    />
  );
}
