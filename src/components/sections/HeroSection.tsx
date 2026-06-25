"use client";
import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { useScrollContainer } from "@/lib/scroll-context";
import HeroTexts from "@/components/HeroTexts";
import HeroImage from "@/components/HeroImage";
import SocialLinks from "@/components/SocialLinks";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const containerRef = useScrollContainer();
  const { scrollYProgress } = useScroll({
    container: containerRef ?? undefined,
    target: ref,
    offset: ["start start", "end start"],
    layoutEffect: false,
  });

  // Scroll-exit: everything rises + fades together — clean, professional
  const scrollY   = useTransform(scrollYProgress, [0, 0.5],  [0, -80]);
  const opacity   = useTransform(scrollYProgress, [0, 0.45], [1, 0]);
  // Image drifts slightly faster for depth
  const imageY    = useTransform(scrollYProgress, [0, 0.5],  [0, -120]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);

  return (
    <section ref={ref} id="section-hero" className="relative" style={{ height: "120vh" }}>
      {/* Scroll-fade wrapper — opacity fades on scroll */}
      <motion.div
        style={{ opacity }}
        className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-between px-40 pt-14 pb-4 max-md:px-6 max-sm:pt-20 max-lg:flex-col max-lg:justify-center max-lg:gap-4"
      >
        {/* Left: Texts — scroll exit only; entrance handled inside HeroTexts */}
        <motion.div
          style={{ y: scrollY }}
          className="h-full flex flex-col justify-center gap-4 max-lg:h-auto max-lg:items-center"
        >
          <HeroTexts />

          {/* Socials — staggered after name */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7, ease: EASE }}
            className="h-fit w-full p-4 flex gap-4 max-lg:justify-center"
          >
            <SocialLinks />
          </motion.div>
        </motion.div>

        {/* Right: Image — deeper parallax + scale-in entrance */}
        <motion.div
          style={{ y: imageY }}
          initial={{ opacity: 0, scale: 0.93, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.18, ease: EASE }}
          className="h-full w-[47%] relative block max-lg:h-auto max-lg:w-auto"
        >
          <HeroImage />
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          style={{ opacity: cueOpacity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
        >
          <div className="w-px h-9 bg-gradient-to-b from-[hsl(var(--primary-sky))] to-transparent" />
          <span className="font-poppins text-[9px] tracking-[0.3em] uppercase text-muted-foreground">
            Scroll
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
