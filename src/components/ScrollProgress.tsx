"use client";
import { useScroll, motion } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  // Optimization: Animate `scaleX` instead of `width` to avoid layout thrashing and costly paints.
  // The element has a fixed `w-full` base dimension for the scale transform to reference.
  // `scrollYProgress` natively outputs a 0-1 value which maps directly to `scaleX`, removing the need for `useTransform`.
  return (
    <motion.div
      className="fixed top-0 left-0 h-[2px] w-full z-[1000] origin-left"
      style={{ scaleX: scrollYProgress, backgroundColor: "hsl(var(--primary-sky))" }}
    />
  );
}
