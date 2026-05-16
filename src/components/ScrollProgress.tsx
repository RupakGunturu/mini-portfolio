"use client";
import { useScroll, motion } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  // Optimization: Animate hardware-accelerated 'scaleX' instead of layout 'width'
  // to avoid layout thrashing and costly paint operations. Redundant useTransform
  // is removed as scrollYProgress maps [0, 1] directly to scaleX [0, 1].

  return (
    <motion.div
      className="fixed top-0 left-0 h-[2px] w-full z-[1000] origin-left"
      style={{ scaleX: scrollYProgress, backgroundColor: "hsl(var(--primary-sky))" }}
    />
  );
}
