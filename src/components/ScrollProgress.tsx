"use client";
import { useScroll, motion } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      // Optimization: use hardware-accelerated scaleX instead of layout-thrashing width.
      // Set w-full as the base size so scaleX has a reference dimension.
      className="fixed top-0 left-0 w-full h-[2px] z-[1000] origin-left"
      style={{ scaleX: scrollYProgress, backgroundColor: "hsl(var(--primary-sky))" }}
    />
  );
}
