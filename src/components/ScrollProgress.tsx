"use client";
import { useScroll, motion } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  // BOLT OPTIMIZATION: Removed redundant useTransform and animating scaleX instead of width.
  // Animating width triggers expensive layout recalcs. Using scaleX is hardware-accelerated.
  // Using w-full establishes the base dimension for the scale transform.

  return (
    <motion.div
      className="fixed top-0 left-0 h-[2px] w-full z-[1000] origin-left"
      style={{ scaleX: scrollYProgress, backgroundColor: "hsl(var(--primary-sky))" }}
    />
  );
}
