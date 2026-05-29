"use client";
import { useScroll, motion } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      // Optimization: Replaced layout-based `width` animation with `scaleX` and added `w-full`.
      // Animate `scaleX` over `width` to avoid layout thrashing and costly paint operations, relying instead on hardware-accelerated composition.
      // Optimization: Applied `scrollYProgress` directly to `scaleX` and removed redundant `useTransform` hook to reduce calculation overhead.
      className="fixed top-0 left-0 w-full h-[2px] z-[1000] origin-left"
      style={{ scaleX: scrollYProgress, backgroundColor: "hsl(var(--primary-sky))" }}
    />
  );
}
