"use client";
import { useScroll, motion } from "framer-motion";

// Bolt Optimization:
// Replaced layout-triggering 'width' animation with hardware-accelerated 'scaleX'.
// Removed redundant 'useTransform' since scrollYProgress (0-1) maps perfectly to scaleX (0-1).
// Added 'w-full' to provide a base dimension for the scale transform to reference.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 w-full h-[2px] z-[1000] origin-left"
      style={{ scaleX: scrollYProgress, backgroundColor: "hsl(var(--primary-sky))" }}
    />
  );
}
