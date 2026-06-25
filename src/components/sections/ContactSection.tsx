"use client";
import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { useScrollContainer } from "@/lib/scroll-context";
import Link from "next/link";
import { portfolioConfig } from "@/config/portfolio.config";

export default function ContactSection() {
  const ref = useRef<HTMLElement>(null);
  const containerRef = useScrollContainer();
  const { scrollYProgress } = useScroll({
    container: containerRef ?? undefined,
    target: ref,
    offset: ["start start", "end start"],
    layoutEffect: false,
  });

  const bgText1X = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const bgText2X = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const centerScale = useTransform(scrollYProgress, [0, 0.25], [0.88, 1]);
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.15, 0.85, 1],
    [0, 1, 1, 0]
  );

  return (
    <section ref={ref} id="section-contact" className="relative" style={{ height: "150vh" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Ghost bg text */}
        <motion.div
          style={{ x: bgText1X }}
          className="absolute pointer-events-none select-none font-rubik font-bold text-[clamp(6rem,14vw,17rem)] text-foreground/[0.04] tracking-tighter whitespace-nowrap top-[8%] left-[-2%]"
          aria-hidden
        >
          CONTACT
        </motion.div>
        <motion.div
          style={{ x: bgText2X }}
          className="absolute pointer-events-none select-none font-rubik font-bold text-[clamp(6rem,14vw,17rem)] text-foreground/[0.03] tracking-tighter whitespace-nowrap bottom-[5%] right-[-2%]"
          aria-hidden
        >
          ME
        </motion.div>

        {/* Orbit ring 1 (clockwise) */}
        <div className="absolute left-1/2 top-1/2 w-[340px] h-[340px]" style={{ transform: "translate(-50%,-50%)" }}>
          <div className="w-full h-full border border-[hsl(var(--primary-sky))]/[0.08] rounded-full animate-spin [animation-duration:12s]" />
        </div>

        {/* Orbit ring 2 (counter-clockwise, dashed) */}
        <div className="absolute left-1/2 top-1/2 w-[520px] h-[520px]" style={{ transform: "translate(-50%,-50%)" }}>
          <div className="w-full h-full border border-dashed border-[hsl(var(--primary-sky))]/[0.05] rounded-full animate-spin [animation-duration:20s] [animation-direction:reverse]" />
        </div>

        {/* Center content */}
        <motion.div
          style={{ scale: centerScale, opacity }}
          className="relative z-10 flex flex-col items-center text-center px-6"
        >
          {/* Availability */}
          <div className="flex items-center gap-2.5 font-poppins text-[10px] tracking-[0.42em] text-[hsl(var(--primary-sky))] uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            Open to Work
          </div>

          {/* Headline */}
          <h2 className="font-rubik font-bold text-[clamp(3rem,9vw,9rem)] leading-[.88] tracking-tighter mb-10 max-w-[800px]">
            Let&apos;s{" "}
            <em className="italic text-[hsl(var(--primary-sky))]">Build</em>
            <br />
            Together
          </h2>

          {/* Email */}
          <a
            href={`mailto:${portfolioConfig.email}`}
            className="font-poppins text-[clamp(.75rem,1.3vw,.95rem)] tracking-[0.18em] text-muted-foreground border-b border-border/40 pb-1 mb-11 hover:text-[hsl(var(--primary-sky))] hover:border-[hsl(var(--primary-sky))] transition-all duration-200"
          >
            {portfolioConfig.email}
          </a>

          {/* Social + contact links */}
          <div className="flex gap-4 flex-wrap justify-center">
            {portfolioConfig.socialLinks.linkedin && (
              <Link
                href={portfolioConfig.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="font-poppins text-[10px] tracking-[0.2em] uppercase border border-border/60 px-6 py-3 text-muted-foreground hover:border-[hsl(var(--primary-sky))] hover:text-[hsl(var(--primary-sky))] hover:-translate-y-0.5 transition-all duration-200"
              >
                LinkedIn
              </Link>
            )}
            {portfolioConfig.socialLinks.github && (
              <Link
                href={portfolioConfig.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-poppins text-[10px] tracking-[0.2em] uppercase border border-border/60 px-6 py-3 text-muted-foreground hover:border-[hsl(var(--primary-sky))] hover:text-[hsl(var(--primary-sky))] hover:-translate-y-0.5 transition-all duration-200"
              >
                GitHub
              </Link>
            )}
            <Link
              href="/contact"
              className="font-poppins text-[10px] tracking-[0.2em] uppercase border border-[hsl(var(--primary-sky))]/60 px-6 py-3 text-[hsl(var(--primary-sky))] hover:bg-[hsl(var(--primary-sky))] hover:text-white hover:-translate-y-0.5 transition-all duration-200"
            >
              Send a Message →
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
