"use client";
import { useScroll, motion } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 h-[2px] w-full z-[1000] origin-left"
      // Optimization: using hardware-accelerated scaleX instead of layout-triggering width.
      // We pass the 0-1 mapped scrollYProgress directly to scaleX to avoid useTransform overhead.
      style={{ scaleX: scrollYProgress, backgroundColor: "hsl(var(--primary-sky))" }}
    />
  );
}
