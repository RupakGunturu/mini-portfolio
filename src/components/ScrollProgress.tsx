"use client";
import { useScroll, motion } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      // OPTIMIZATION: Replaced layout-based `width` animation with hardware-accelerated `scaleX`
      // mapping `scrollYProgress` directly to avoid `useTransform` overhead and layout thrashing.
      className="fixed top-0 left-0 h-[2px] w-full z-[1000] origin-left"
      style={{ scaleX: scrollYProgress, backgroundColor: "hsl(var(--primary-sky))" }}
    />
  );
}
