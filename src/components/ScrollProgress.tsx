"use client";
import { useScroll, motion } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 w-full h-[2px] z-[1000] origin-left"
      // Performance optimization: Animate hardware-accelerated scaleX instead of width to prevent layout thrashing
      // We can pass scrollYProgress directly to scaleX since it maps from 0 to 1
      style={{ scaleX: scrollYProgress, backgroundColor: "hsl(var(--primary-sky))" }}
    />
  );
}
