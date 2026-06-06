"use client";
import { useScroll, motion } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    // Optimization: Animate scaleX instead of width to prevent layout thrashing and use hardware acceleration.
    <motion.div
      className="fixed top-0 left-0 h-[2px] z-[1000] origin-left w-full"
      style={{ scaleX: scrollYProgress, backgroundColor: "hsl(var(--primary-sky))" }}
    />
  );
}
