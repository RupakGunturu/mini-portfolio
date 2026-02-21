"use client";
import React, { useMemo } from "react";
import { motion } from "framer-motion";

type FramerMotionProps = {
    children: React.ReactNode,
    className?: string,
    y?: number
    x?: number
    delay?: number
    duration?: number
    scale?: number
}

function FramerWrapper({ children, delay = 0.25, y = 15, x = 0, duration = 0.20, scale = 0, className }: FramerMotionProps) {
  const initial = useMemo(() =>
    scale === 0 ? { opacity: 0, y: y, x: x } : { opacity: 0, y: y, x: x, scale: scale },
  [scale, y, x]);

  const animate = useMemo(() =>
    scale === 0 ? { opacity: 1, y: 0, x: 0 } : { opacity: 1, y: 0, x: 0, scale: 1 },
  [scale]);

  const transition = useMemo(() => ({ delay: delay, duration: duration }), [delay, duration]);

  return (
    <motion.div
      initial={initial}
      animate={animate}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default FramerWrapper;
