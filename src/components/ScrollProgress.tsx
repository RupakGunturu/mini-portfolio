"use client";
import { useScroll, motion } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 w-full h-[2px] z-[1000] origin-left"
      style={{
        // Animates scaleX instead of width for hardware acceleration to prevent layout thrashing.
        // Direct assignment of scrollYProgress avoids useTransform overhead.
        scaleX: scrollYProgress,
        backgroundColor: "hsl(var(--primary-sky))"
      }}
    />
  );
}
