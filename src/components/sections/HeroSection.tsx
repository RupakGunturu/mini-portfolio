"use client";
import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import HeroTexts from "@/components/HeroTexts";
import HeroImage from "@/components/HeroImage";
import SocialLinks from "@/components/SocialLinks";

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const leftX = useTransform(scrollYProgress, [0, 1], [0, -280]);
  const rightX = useTransform(scrollYProgress, [0, 1], [0, 280]);
  const opacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);

  return (
    <section ref={ref} id="section-hero" style={{ height: "300vh" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-between px-40 pt-14 pb-4 max-md:px-6 max-sm:pt-20">
        {/* Left: Texts + socials */}
        <motion.div
          style={{ x: leftX, opacity }}
          className="h-full flex flex-col justify-center gap-4"
        >
          <HeroTexts />
          <div className="h-fit w-full p-4 flex gap-4">
            <SocialLinks />
          </div>
        </motion.div>

        {/* Right: Image */}
        <motion.div
          style={{ x: rightX, opacity }}
          className="h-full w-[47%] relative block max-lg:hidden"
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
      </div>
    </section>
  );
}
