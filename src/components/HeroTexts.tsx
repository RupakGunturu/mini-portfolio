"use client";
import { motion } from "framer-motion";
import TextRotator from "./TextRotator";
import { portfolioConfig } from "@/config/portfolio.config";

const EASE = [0.16, 1, 0.3, 1] as const;

const HeroTexts = () => {
  const nameParts = portfolioConfig.name.split(" ");
  const firstName = nameParts[0];
  const middleName = nameParts.length > 2 ? nameParts[1] : "";
  const lastName = nameParts.length > 2 ? nameParts[2] : nameParts[1];

  return (
    <div className="relative z-10 max-lg:text-center">
      {/* Label */}
      <motion.h3
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="font-poppins text-2xl ml-2 max-sm:text-xl max-lg:ml-0"
      >
        Myself -
      </motion.h3>

      {/* Name */}
      <motion.h1
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.1, ease: EASE }}
        className="font-rubik text-8xl text-primary max-sm:text-6xl"
      >
        {firstName} {middleName} <br /> {lastName}
      </motion.h1>

      {/* Blue accent bar — draws in from left */}
      {/* Optimization: Use hardware-accelerated scaleX instead of width to prevent layout thrashing. Combine with fixed base width (w-24 = 6rem) and max-lg:origin-center for correct mobile centering. Expected Performance Impact: Reduces main thread blocking during animation by avoiding repaints. */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.55, delay: 0.38, ease: EASE }}
        className="h-[0.6rem] w-24 bg-[hsl(var(--primary-sky))] mt-3 mb-2 origin-left max-lg:origin-center max-lg:mx-auto"
      />

      {/* Role rotator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.55 }}
      >
        <TextRotator />
      </motion.div>
    </div>
  );
};
export default HeroTexts;
