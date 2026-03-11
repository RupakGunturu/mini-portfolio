"use client";
import { useScroll, useTransform, motion } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const width = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <motion.div
      className="fixed top-0 left-0 h-[2px] z-[1000] origin-left"
      style={{ width, backgroundColor: "hsl(var(--primary-sky))" }}
    />
  );
}
